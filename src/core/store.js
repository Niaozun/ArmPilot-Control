/**
 * store.js — configuration storage, fully compatible with the original
 * main.exe / config.exe `me_config` layout:
 *
 *   me_config/
 *     <unique_id>/            one folder per physical arm
 *       config.json           {name, com, unique_id, camera}
 *       <alias>.json          per-phone-slot calibration profile
 */
'use strict';

const fs = require('fs');
const path = require('path');

const DEFAULT_URL = 'http://127.0.0.1:8082/MyWcfService/getstring';

/** Default per-phone profile — mirrors Me.json_congig_dict + config.exe defaults. */
function defaultPhoneConfig() {
  return {
    机位_: 0,
    图像中心: [0, 0],
    触控笔中心: [0, 0],
    触控笔可控区最左侧位置___: 0,
    触控笔可控区最顶部位置___: 0,
    触控笔可控区最右侧位置___: 540,
    触控笔可控区最底部位置___: 960,
    标尺卡宽高像素: [0, 0],
    图像分辨率宽度像素_: 540,
    图像分辨率高度像素_: 960,
    触控笔下降距离_: [4.5, 5.0],
    卡饭输入法键盘像素数据: [0, 0, [0, 0], [0, 0]],
    资源号: 0,
    url地址: DEFAULT_URL,
    机械臂截图路径: '',
    触控笔宽高极限位置: [499, 499],
  };
}

class Store {
  constructor() {
    this.root = null; // me_config directory
  }

  setRoot(dir) {
    this.root = dir;
    fs.mkdirSync(dir, { recursive: true });
    this.migrateScripts();
  }

  /**
   * 共享目录：脚本（录制/制作）等与机械臂参数无关的数据存这里，
   * 所有窗口/所有机械臂可见，方便任意机械臂直接执行已有自动化脚本。
   */
  sharedDir() {
    return path.join(this.root, '_shared');
  }

  /** 旧版脚本按机械臂存放（<uniqueId>/scripts/*.json）→ 一次性迁入共享目录。 */
  migrateScripts() {
    const dst = path.join(this.sharedDir(), 'scripts');
    try {
      for (const entry of fs.readdirSync(this.root, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === '_shared') continue;
        const srcDir = path.join(this.root, entry.name, 'scripts');
        if (!fs.existsSync(srcDir)) continue;
        fs.mkdirSync(dst, { recursive: true });
        for (const f of fs.readdirSync(srcDir)) {
          if (!f.endsWith('.json')) continue;
          const to = path.join(dst, f);
          if (!fs.existsSync(to)) fs.renameSync(path.join(srcDir, f), to);
        }
        // 迁移完删除空的旧目录
        try { fs.rmdirSync(srcDir); } catch (_) {}
      }
    } catch (_) {}
  }

  ensureRoot(fallback) {
    if (!this.root) this.root = fallback;
    fs.mkdirSync(this.root, { recursive: true });
    return this.root;
  }

  // ------------------------------------------------------------------ json io

  readJson(file) {
    // utf-8-sig compatible: strip BOM if present
    const txt = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
    return txt.trim() ? JSON.parse(txt) : null;
  }

  writeJson(file, data) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    // 原子写：先写临时文件再替换，进程崩溃/并发写不会留下半个 JSON
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 4), 'utf8');
    fs.renameSync(tmp, file);
  }

  // -------------------------------------------------------------------- arms

  /** Ensure me_config/<uniqueId>/ + config.json exist; returns arm meta list. */
  syncArms(arms) {
    const out = [];
    for (const arm of arms) {
      const dir = path.join(this.root, arm.uniqueId);
      const cfgFile = path.join(dir, 'config.json');
      if (!fs.existsSync(cfgFile)) {
        this.writeJson(cfgFile, {
          name: arm.name,
          com: arm.com,
          unique_id: arm.uniqueId,
        });
      } else {
        // refresh com port (usb slot may map to a different COM number)
        const cfg = this.readJson(cfgFile);
        cfg.com = arm.com;
        this.writeJson(cfgFile, cfg);
      }
      const slots = fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.json') && f !== 'config.json');
      out.push({ ...arm, configDir: dir, slots: slots.map((f) => f.replace(/\.json$/, '')) });
    }
    return out;
  }

  armDir(uniqueId) {
    return path.join(this.root, uniqueId);
  }

  // ------------------------------------------------------------- arm meta

  /** Read me_config/<uniqueId>/config.json ({name, com, unique_id, camera}). */
  readArmMeta(uniqueId) {
    const file = path.join(this.armDir(uniqueId), 'config.json');
    if (!fs.existsSync(file)) return null;
    return this.readJson(file);
  }

  writeArmMeta(uniqueId, meta) {
    const file = path.join(this.armDir(uniqueId), 'config.json');
    this.writeJson(file, meta);
    return meta;
  }

  /** Bind the selected camera name to this arm's config.json (camera key). */
  bindCamera(uniqueId, cameraName) {
    const meta = this.readArmMeta(uniqueId) || {};
    meta.camera = cameraName;
    return this.writeArmMeta(uniqueId, meta);
  }

  /** Remove the camera binding from this arm. */
  unbindCamera(uniqueId) {
    const meta = this.readArmMeta(uniqueId);
    if (!meta) return null;
    delete meta.camera;
    return this.writeArmMeta(uniqueId, meta);
  }

  /**
   * Rebind a camera already owned by another arm. Mirrors the 0705 换绑 logic:
   * scan every arm, swap the `camera` fields of this arm and the arm that
   * currently owns the camera. When nobody owns it, plain bind.
   */
  rebindCamera(uniqueId, cameraName) {
    const dirs = fs.existsSync(this.root) ? fs.readdirSync(this.root) : [];
    let myMeta = null;
    let cameraOwner = null;
    for (const d of dirs) {
      const file = path.join(this.root, d, 'config.json');
      if (!fs.existsSync(file)) continue;
      const meta = this.readJson(file);
      if (!meta) continue;
      if (meta.unique_id === uniqueId || d === uniqueId) myMeta = meta;
      if (meta.camera && meta.camera === cameraName && meta !== myMeta) cameraOwner = meta;
    }
    if (!myMeta) myMeta = { unique_id: uniqueId };
    if (!cameraOwner) {
      myMeta.camera = cameraName;
      this.writeArmMeta(uniqueId, myMeta);
      return { mode: 'bound', name: cameraName };
    }
    const otherName = cameraOwner.name || '';
    const myCamera = myMeta.camera;
    if (myCamera) cameraOwner.camera = myCamera;
    else delete cameraOwner.camera;
    myMeta.camera = cameraName;
    if (cameraOwner.unique_id) this.writeArmMeta(cameraOwner.unique_id, cameraOwner);
    this.writeArmMeta(uniqueId, myMeta);
    return { mode: 'swapped', name: cameraName, otherName };
  }

  // --------------------------------------------------------- batch slots

  /**
   * Batch-generate calibration slots (0705 comboBox_16). Input text form:
   * `1,r,3,92` — from base slot 1, direction r(ight)/d(own), create 3 slots,
   * zero-point spacing 92 mm.
   *
   * Right: image/pen centre x and controllable-region left/right shift +spacing.
   * Down:  y axis and region top/bottom shift +spacing. Each step 机位_ += 1,
   * 机械臂截图路径 = `<机位_>.png`, saved as `<机位_>.json`.
   */
  batchGenerateSlots({ uniqueId, baseSlot, dir, count, spacing }) {
    const file = path.join(this.armDir(uniqueId), `${baseSlot}.json`);
    if (!fs.existsSync(file)) {
      const err = new Error(`base slot ${baseSlot}.json not found`);
      err.code = 'BASE_NOT_FOUND';
      throw err;
    }
    const cfg = this.readJson(file);
    const created = [];
    if (dir === 'd') {
      // 0705 quirk: downward numbering restarts from the number of slot files.
      cfg['机位_'] = this.listSlots(uniqueId).length;
    }
    for (let n = 0; n < count; n++) {
      cfg['机位_'] = (cfg['机位_'] || 0) + 1;
      if (dir === 'r') {
        cfg['图像中心'][0] += spacing;
        cfg['触控笔中心'][0] += spacing;
        cfg['触控笔可控区最左侧位置___'] += spacing;
        cfg['触控笔可控区最右侧位置___'] += spacing;
      } else {
        cfg['图像中心'][1] += spacing;
        cfg['触控笔中心'][1] += spacing;
        cfg['触控笔可控区最顶部位置___'] += spacing;
        cfg['触控笔可控区最底部位置___'] += spacing;
      }
      cfg['机械臂截图路径'] = `${cfg['机位_']}.png`;
      this.writePhone(uniqueId, String(cfg['机位_']), cfg);
      created.push(String(cfg['机位_']));
    }
    return created;
  }

  /** Write 触控笔宽高极限位置 into every slot of an arm (0705 comboBox_17). */
  writeLimitAll(uniqueId, mx, my) {
    let saved = 0;
    for (const slot of this.listSlots(uniqueId)) {
      const file = path.join(this.armDir(uniqueId), `${slot}.json`);
      const cfg = this.readJson(file);
      if (!cfg) continue;
      cfg['触控笔宽高极限位置'] = [mx, my];
      this.writeJson(file, cfg);
      saved++;
    }
    return saved;
  }

  listSlots(uniqueId) {
    const dir = this.armDir(uniqueId);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json') && f !== 'config.json')
      .map((f) => f.replace(/\.json$/, ''));
  }

  /** Read a phone profile; creates a default one when missing. */
  readPhone(uniqueId, slot) {
    const file = path.join(this.armDir(uniqueId), `${slot}.json`);
    if (!fs.existsSync(file)) {
      const cfg = defaultPhoneConfig();
      cfg.机位_ = parseInt(slot, 10) || 0;
      cfg.机械臂截图路径 = `${slot}.png`;
      this.writeJson(file, cfg);
      return cfg;
    }
    return this.readJson(file);
  }

  writePhone(uniqueId, slot, data) {
    const file = path.join(this.armDir(uniqueId), `${slot}.json`);
    this.writeJson(file, data);
  }

  deletePhone(uniqueId, slot) {
    const file = path.join(this.armDir(uniqueId), `${slot}.json`);
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }

  // ----------------------------------------------------------- tap scripts
  // 录制脚本存于共享目录 me_config/_shared/scripts/<id>.json（所有机械臂可见）：
  // { id, name, createdAt, updatedAt, recordSlot, resW, resH,
  //   steps: [{ x, y, delay }] }  x/y=点击像素；delay=与上一步间隔(ms)，首步为 0

  /** 脚本存共享目录（_shared/scripts），所有机械臂/窗口可见。uniqueId 参数保留但不再使用。 */
  scriptsDir() {
    const dir = path.join(this.sharedDir(), 'scripts');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    return dir;
  }

  static sanitizeScriptName(name) {
    return String(name || '').replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 80);
  }

  listScripts() {
    const dir = this.scriptsDir();
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const s = this.readJson(path.join(dir, f)) || {};
        return {
          id: s.id || f.replace(/\.json$/, ''),
          name: s.name || f.replace(/\.json$/, ''),
          createdAt: s.createdAt || 0,
          updatedAt: s.updatedAt || 0,
          recordSlot: s.recordSlot ?? null,
          made: !!s.made,
          steps: Array.isArray(s.steps) ? s.steps.length : 0,
        };
      })
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }

  readScript(uniqueId, id) {
    const file = path.join(this.scriptsDir(), `${id}.json`);
    if (!fs.existsSync(file)) return null;
    return this.readJson(file);
  }

  /** Create (id omitted) or overwrite (id given) a script. Returns stored object. */
  writeScript(uniqueId, data) {
    const now = Date.now();
    const made = !!data.made; // 制作脚本：富字段步骤原样保留
    let id = data.id ? String(data.id).replace(/[^\w-]/g, '') : '';
    const name = Store.sanitizeScriptName(data.name) || `script_${now}`;
    if (!id) id = `${made ? 'm' : 's'}_${now}_${Math.floor(Math.random() * 1e4)}`;
    const obj = {
      id,
      name,
      made,
      createdAt: data.createdAt || now,
      updatedAt: now,
      recordSlot: data.recordSlot ?? null,
      resW: data.resW || null,
      resH: data.resH || null,
      steps: Array.isArray(data.steps)
        ? made
          ? // 制作脚本：步骤含 type/then/else/body/tpl 等富字段，原样深拷贝
            JSON.parse(JSON.stringify(data.steps))
          : data.steps.map((s) => {
            const base = {
              x: Math.round(Number(s.x) || 0),
              y: Math.round(Number(s.y) || 0),
              delay: Math.max(0, Math.round(Number(s.delay) || 0)),
            };
            if (s.swipe) {
              return {
                ...base,
                swipe: true,
                x2: Math.round(Number(s.x2) || 0),
                y2: Math.round(Number(s.y2) || 0),
                dur: Math.max(0, Math.round(Number(s.dur) || 0)),
              };
            }
            if (s.dbl) return { ...base, dbl: true };
            return base;
          })
        : [],
    };
    this.writeJson(path.join(this.scriptsDir(), `${id}.json`), obj);
    return obj;
  }

  renameScript(uniqueId, id, name) {
    const s = this.readScript(uniqueId, id);
    if (!s) return null;
    s.name = Store.sanitizeScriptName(name) || s.name;
    return this.writeScript(uniqueId, s);
  }

  deleteScript(uniqueId, id) {
    const file = path.join(this.scriptsDir(), `${id}.json`);
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }

  /** Write hco into 资源号 of every profile of this arm (mirrors server_check). */
  writeHco(uniqueId, hco) {
    const dir = this.armDir(uniqueId);
    for (const slot of this.listSlots(uniqueId)) {
      const file = path.join(dir, `${slot}.json`);
      const cfg = this.readJson(file);
      cfg['资源号'] = hco;
      this.writeJson(file, cfg);
    }
  }

  // ----------------------------------------------------- global calibration
  // 整机（机械臂+相机）一次性标定，存入 config.json.global：
  //   env        运动包络 [X上限, Y上限]（硬件参数）
  //   ruler      标尺卡宽高像素 [w,h]（50mm 标尺卡，相机焦距固定→整机常量）
  //   imgPx      全局标定时的图像中心像素 [x,y]
  //   penMm      笔尖点到该物理点时的机械臂坐标 [x,y]（mm）——px→mm 锚点
  //   homeOffset 图像中心(HOME 停靠位) 与触控笔中心的固定机械偏移 [dx,dy]（mm）
  // 原工程语义中两者是不同物理点（机位#1 实测 [50,-48]）：
  //   触控笔中心 = 笔尖对准手机屏幕中心（px→mm 换算原点）
  //   图像中心   = 切换机位/回中时机械臂的 HOME 停靠位
  // 有了锚点对 + 标尺卡比例，任意新机位只需点击图像中心像素：
  //   penMm(slot)  = global.penMm + (imgPx(slot) − global.imgPx) × (50/ruler)
  //   图像中心(slot, HOME) = penMm(slot) + global.homeOffset

  /**
   * 从已有机位学习 HOME 偏移 = 图像中心(mm) − 触控笔中心(mm)。
   * 跳过两者相同（差值全 0，未被独立标定/被旧逻辑误写）的机位。
   */
  learnHomeOffset(uniqueId) {
    for (const slot of this.listSlots(uniqueId)) {
      const cfg = this.readJson(path.join(this.armDir(uniqueId), `${slot}.json`));
      if (!cfg) continue;
      const ic = cfg['图像中心'];
      const pc = cfg['触控笔中心'];
      if (!Array.isArray(ic) || !Array.isArray(pc)) continue;
      if (!(ic[0] > 0 && ic[1] > 0 && pc[0] > 0 && pc[1] > 0)) continue;
      const dx = Math.round((ic[0] - pc[0]) * 10) / 10;
      const dy = Math.round((ic[1] - pc[1]) * 10) / 10;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) return [dx, dy];
    }
    return null;
  }

  readGlobal(uniqueId) {
    const meta = this.readArmMeta(uniqueId);
    if (!meta || !meta.global) return null;
    const g = { ...meta.global };
    // 缺省时从已有标定机位自动学习固定偏移（学习值经前端保存后落盘）
    if (!Array.isArray(g.homeOffset)) g.homeOffset = this.learnHomeOffset(uniqueId) || [0, 0];
    return g;
  }

  writeGlobal(uniqueId, g) {
    const meta = this.readArmMeta(uniqueId) || { unique_id: uniqueId };
    meta.global = g;
    return this.writeArmMeta(uniqueId, meta);
  }

  /**
   * Persist global calibration and stamp it into every slot profile:
   * ruler + envelope always; pen centre / image centre (mm) recomputed for
   * every slot whose 图像中心像素 is known. Returns updated slot count.
   */
  applyGlobalCalibration(uniqueId, g) {
    // 旧锚点对先读出：为缺 图像中心像素 的机位做增量迁移。
    // 相机随机臂移动，px↔mm 映射以锚点对为原点；标尺不变时，新旧映射之差是
    // 常量平移 shift = (newPenMm − oldPenMm) − (newImgPx − oldImgPx) × (50/ruler)，
    // 与该机位的屏幕中心像素无关（推导见 applyGlobalCalibration 设计注释）。
    const prev = this.readGlobal(uniqueId);
    this.writeGlobal(uniqueId, g);
    const fx = 50 / g.ruler[0];
    const fy = 50 / (g.ruler[1] - 9);
    let shift = null;
    if (prev && Array.isArray(prev.penMm) && Array.isArray(prev.imgPx) &&
        Array.isArray(prev.ruler) &&
        prev.ruler[0] === g.ruler[0] && prev.ruler[1] === g.ruler[1]) {
      const dx = (g.penMm[0] - prev.penMm[0]) - (g.imgPx[0] - prev.imgPx[0]) * fx;
      const dy = (g.penMm[1] - prev.penMm[1]) - (g.imgPx[1] - prev.imgPx[1]) * fy;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        shift = [Math.round(dx * 10) / 10, Math.round(dy * 10) / 10];
      }
    }
    let saved = 0;
    for (const slot of this.listSlots(uniqueId)) {
      const file = path.join(this.armDir(uniqueId), `${slot}.json`);
      const cfg = this.readJson(file);
      if (!cfg) continue;
      cfg['标尺卡宽高像素'] = [g.ruler[0], g.ruler[1]];
      cfg['触控笔宽高极限位置'] = [g.env[0], g.env[1]];
      const ip = cfg['图像中心像素'];
      if (Array.isArray(ip) && (ip[0] > 0 || ip[1] > 0)) {
        const off = Array.isArray(g.homeOffset) ? g.homeOffset : [0, 0];
        const pen = [
          Math.round((g.penMm[0] + (ip[0] - g.imgPx[0]) * fx) * 10) / 10,
          Math.round((g.penMm[1] + (ip[1] - g.imgPx[1]) * fy) * 10) / 10,
        ];
        cfg['触控笔中心'] = pen;
        // HOME 停靠位 = 触控笔中心 + 固定机械偏移（两者物理位置不同，见类注释）
        cfg['图像中心'] = [
          Math.round((pen[0] + off[0]) * 10) / 10,
          Math.round((pen[1] + off[1]) * 10) / 10,
        ];
      } else if (shift && Array.isArray(cfg['触控笔中心']) &&
                 cfg['触控笔中心'][0] > 0 && cfg['触控笔中心'][1] > 0) {
        // 无图像中心像素的机位：按锚点差整体平移（保留该机位原有的 笔↔停靠 相对关系）
        const pc = cfg['触控笔中心'];
        cfg['触控笔中心'] = [
          Math.round((pc[0] + shift[0]) * 10) / 10,
          Math.round((pc[1] + shift[1]) * 10) / 10,
        ];
        if (Array.isArray(cfg['图像中心']) && cfg['图像中心'][0] > 0) {
          const ic = cfg['图像中心'];
          cfg['图像中心'] = [
            Math.round((ic[0] + shift[0]) * 10) / 10,
            Math.round((ic[1] + shift[1]) * 10) / 10,
          ];
        }
      }
      this.writeJson(file, cfg);
      saved++;
    }
    return saved;
  }
}

module.exports = { Store, defaultPhoneConfig, DEFAULT_URL };
