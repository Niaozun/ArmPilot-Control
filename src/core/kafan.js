/**
 * kafan.js — port of the original `utils` input engine (init_jian / input_kafan /
 * str_group / get_coding_w) from utils.py.
 *
 * Types text onto the phone by physically tapping the "卡饭输入法" (Kafan IME)
 * keyboard through the mechanical arm. Chinese chars are entered with Wubi-86
 * shortest codes; 232 special chars use the scrambled-code table (lbduanyu.json).
 *
 * Keyboard geometry (all derived from init_jian disassembly):
 *   config['卡饭输入法键盘像素数据'] = [kbWidth, kbHeight, [originX, originY]]
 *   Row anchors: q=(orgX + W*0.0597, orgY + H*0.135)
 *                a=(q + W*0.049, q_y + H*0.228)
 *                z=(q + W*0.151, q_y + H*0.485)
 *   Key pitch: 0.099 * W horizontally within a letter row.
 */
'use strict';

const path = require('path');
const wubi86 = require('./data/wubi86.json');
const lbduanyu = require('./data/lbduanyu.json');

function randInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Char classification mirroring Python semantics (str_group / input_kafan). */
function classify(w) {
  if (/[a-z]/i.test(w)) return 'z'; // islower() || isupper()
  if (/[0-9]/.test(w)) return 's'; // isdigit()
  // Python \W = not a Unicode word char (letters/digits/underscore).
  // CJK ideographs ARE word chars in Python 3 -> fall into the 'q' bucket.
  if (!/[\p{L}\p{N}_]/u.test(w)) return 'f';
  return 'q';
}

/** Python str.isdigit() equivalent for a single char (covers common digits). */
function isDigit(w) {
  return /[0-9]/.test(w) || /[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/.test(w);
}

/** Mirrors utils.is_chinese: URO + Ext-A (3400-9FFF) and Ext-B (20000-2A6DF). */
function isChinese(ch) {
  const c = ch.codePointAt(0);
  return (c >= 0x3400 && c <= 0x9fff) || (c >= 0x20000 && c <= 0x2a6df);
}

/** Mirrors utils.str_group: group consecutive same-type chars. */
function strGroup(strs) {
  const lst = [];
  let lastType = null;
  let seg = '';
  for (const w of strs) {
    const cur = classify(w);
    if (lastType === null) {
      lastType = cur;
      seg = w;
      continue;
    }
    if (cur !== lastType) {
      lst.push(seg);
      seg = w;
      lastType = cur;
    } else {
      seg += w;
    }
  }
  if (seg) lst.push(seg);
  return lst;
}

/** Special chars routed through the scrambled-code table instead of wubi. */
const TI_CHARS = new Set(Object.keys(lbduanyu));

class KafanInput {
  /**
   * @param {import('./arm').ArmEngine} arm engine used for physical taps
   */
  constructor(arm) {
    this.arm = arm;
    this.jian = null; // key name -> [px, py]
  }

  log(level, msg) {
    this.arm.log(level, msg);
  }

  /**
   * Mirrors utils.init_jian. Builds this.jian from the calibrated keyboard
   * rectangle. All proportions come straight from the init_jian disassembly.
   */
  initJian() {
    const kb = this.arm.config['卡饭输入法键盘像素数据'];
    if (!kb) throw new Error('config missing 卡饭输入法键盘像素数据 (keyboard rect)');
    // 兜底：旧标定数据 w/h=0 但坐标对 → 从坐标反算宽高，避免所有键位坍缩到原点
    let W = kb[0], H = kb[1];
    if ((!W || !H) && Array.isArray(kb[2]) && Array.isArray(kb[3])) {
      W = Math.max(0, kb[3][0] - kb[2][0]);
      H = Math.max(0, kb[3][1] - kb[2][1]);
      this.log('warn', `keyboard w/h was 0, recomputed from coords: ${W}×${H}`);
    }
    // 键盘矩形无效（未标定 / AI 自动检测失败写入的退化值）→ 直接拒绝输入。
    // 否则所有键位按 W*0.1/H*0.2 比例计算全部坍缩到区域原点附近，
    // 机械臂会在屏幕左上角反复乱点（2026-10-11 输入 hello 乱点事故根因）。
    if (!(W >= 120 && H >= 50)) {
      throw new Error(`卡饭键盘区域无效（${W}×${H} px）。请在「机位设置 → 区域工具」拖框重新标定卡饭键盘区域，保存机位后重试`);
    }
    const ox = kb[2][0];
    const oy = kb[2][1];

    const qx = ox + W * 0.0597;
    const qy = oy + H * 0.135;
    const ax = qx + W * 0.049;
    const ay = qy + H * 0.228;
    const zx = qx + W * 0.151;
    const zy = qy + H * 0.485;
    const x123 = qx + W * 0.237;
    const y123 = qy - H * 0.021;
    const x456 = qx + W * 0.237;
    const y456 = qy + H * 0.2362;
    const x789 = qx + W * 0.237;
    const y789 = qy + H * 0.4852;

    const row = (anchorX, anchorY, letters, pitch = 0.099) =>
      Object.fromEntries(letters.map((l, i) => [l, [anchorX + i * W * pitch, anchorY]]));

    const dic = {
      ...row(qx, qy, ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      ...row(ax, ay, ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']),
      ...row(zx, zy, ['z', 'x', 'c', 'v', 'b', 'n', 'm']),
      向上箭头: [qx + W * 0.026, qy + H * 0.4895],
      // NOTE: original merges key_coords3_2 then key_coords8; the later '退格'
      // (text-edit row) wins, so only that variant is kept here.
      // —— 底行键位按 2026-10-12 第二轮「键位叠加」双截图实测修正（卡饭 0.4.6 英文模式）——
      // 重大发现：聊天/发送模式底行实际是 7 键：123|中英|，|space宽条|·窄键|符|发送。
      // space 与 符 之间有一个窄键（旧'。'@0.66 恰好落在它上）。
      // 方法：两张截图（带圈/不带圈）各自用字母排(26键)拟合 scr→cam 映射（残差<2px），
      // 再按列中位数轮廓提取键缝，两图所有键缝交叉一致（<4px）：键缝 cam≈
      // 86|145|195|234|333|373|425|480 → 各键中心系数：
      // 123@0.084 中英@0.221 ，@0.333 space@0.507 ·@0.681 符@0.796 发送@0.925。
      // 旧值(0.046/0.327/0.445/0.612/0.798/0.938)把中英/，/space 各点偏右约42px（落到了右边邻键上）。
      // 行中心 y=qy+H*0.758（=oy+H*0.893，实测 823.7~828 vs 公式 824.9，保持不变）。
      // 注意：'·' 窄键具体输出字符未验证（可能是'。'/'、'），且搜索模式布局可能不同——
      // 任何路径不得盲点该键，'.' 仍走 atTypeSymbol 符号面板。
      123: [ox + W * 0.084, qy + H * 0.758],
      中英: [ox + W * 0.221, qy + H * 0.758],
      '，': [ox + W * 0.333, qy + H * 0.758],
      space: [ox + W * 0.507, qy + H * 0.758],
      '。': [ox + W * 0.681, qy + H * 0.758],
      符: [ox + W * 0.796, qy + H * 0.758],
      发送: [ox + W * 0.925, qy + H * 0.758],
      ...row(x123, y123, ['1', '2', '3'], 0.2083),
      ...row(x456, y456, ['4', '5', '6'], 0.2083),
      ...row(x789, y789, ['7', '8', '9'], 0.2083),
      0: [qx + W * 0.4479, qy + H * 0.7426],
      竖杠: [qx + W * 0.7292, qy - H * 0.2616],
      全选: [qx + W * 0.5547, qy + H * 0.0042],
      退格: [qx + W * 0.7812, qy + H * 0.0042],
      文字编辑x按钮: [qx + W * 0.875, qy - H * 0.2658],
    };
    this.jian = dic;
    return dic;
  }

  /** Tap a key by name with the standard ±2px jitter. */
  async tapKey(name, offset = randInt(-2, 2)) {
    const k = this.jian[name];
    if (!k) throw new Error(`keyboard has no key: ${name}`);
    this.log('key', name); // renderer lights up the key preview
    await this.cClick(k[0] + offset, k[1] + offset);
  }

  /** Mirrors utils.c_click: camera-pixel tap + 150ms pause. */
  async cClick(px, py) {
    const cfg = this.arm.config || {};
    const kb = cfg['卡饭输入法键盘像素数据'] || [];
    const [mx, my] = this.arm.px2mm(px, py);
    this.log(
      'info',
      `[DIAG] kafan px=(${Math.round(px)},${Math.round(py)}) → mm=(${mx.toFixed(1)},${my.toFixed(1)}) ` +
        `kb=[${kb.join(',')}] imgPx=[${(cfg['图像中心像素'] || []).join(',')}] ` +
        `penMm=[${(cfg['触控笔中心'] || []).join(',')}] ruler=[${(cfg['标尺卡宽高像素'] || []).join(',')}]`
    );
    const ok = await this.arm.click(mx, my, { d1: 80, d2: 90, offset: true });
    if (ok === false) {
      // move() rejected the target (out of envelope) — fail loudly instead of
      // silently tapping nothing (usually a corrupt 标尺卡 calibration).
      throw new Error(
        `键位换算超出行程: px(${Math.round(px)},${Math.round(py)})→mm(${Math.round(mx)},${Math.round(my)})，` +
          '请重新标定"①标尺卡(50mm)"'
      );
    }
    await sleep(150 + Math.random() * 10);
  }

  /**
   * 用户自定义键盘映射输入（cfg['键盘映射']，由「键盘设置」页配置）。
   * 数据结构：{ chars: { 'a': [px,py] }, special: { shift/switch/symbols/...: [px,py] } }
   * @param {string} text 要输入的文本
   * @param {object} [kmOverride] 换算后的映射（跨机位适配时由 main.js 传入）；缺省读当前机位配置
   * 规则：
   *  - 字符逐字查表点击（大小写敏感，绑定什么点什么）；
   *  - 大写字母未单独绑定、但有小写绑定且绑定了 special.shift → 先点 shift 再点小写键；
   *  - 数字归数字页：遇到数字且当前在字母页 → 先点 special.switch，反之亦然；
   *  - 空格/换行优先走 special.space / special.enter；
   *  - 未绑定的字符跳过并 warn。
   * 结束后若停在数字页且绑定了 switch，则切回字母页，保证下次输入起点一致。
   */
  async inputTextCustom(text, kmOverride) {
    const km = kmOverride || (this.arm.config && this.arm.config['键盘映射']) || {};
    const chars = km.chars || {};
    const special = km.special || {};
    if (!Object.keys(chars).length) throw new Error('键盘映射为空：请先在「键盘设置」页绑定键位');

    const tapPx = async (p, label) => {
      const off = randInt(-2, 2);
      this.log('key', label);
      await this.cClick(p[0] + off, p[1] + off);
    };
    const tapSpecial = async (name) => {
      const p = special[name];
      if (!p) throw new Error(`键盘映射缺少特殊键「${name}」`);
      await tapPx(p, name);
    };

    let numPage = false;
    const ensurePage = async (wantNum) => {
      if (wantNum === numPage) return;
      if (!special.switch) throw new Error('文本包含数字，但键盘映射未绑定「数字/字母切换」键');
      await tapSpecial('switch');
      await sleep(280);
      numPage = wantNum;
    };

    // ---- 切页键位状态机（键盘映射.pages，可自由添加多个子页） --------------------
    // curPage: -1=主页。输入页内字符：先点该页 switch，点完页内字符后点 back 回主页。
    const pages = Array.isArray(km.pages) ? km.pages : [];
    let curPage = -1;
    const backHome = async () => {
      if (curPage < 0) return;
      const pg = pages[curPage];
      if (pg.back) {
        await tapPx(pg.back, 'back');
        await sleep(280);
      }
      curPage = -1;
    };
    const gotoPage = async (idx) => {
      if (curPage === idx) return;
      await backHome();
      const pg = pages[idx];
      if (!pg || !pg.switch) throw new Error(`切页「${(pg && pg.name) || idx + 1}」未绑定切换按钮`);
      await tapPx(pg.switch, 'page:' + (pg.name || idx + 1));
      await sleep(300);
      curPage = idx;
    };
    const pageOf = (w) => {
      for (let i = 0; i < pages.length; i++) {
        if (pages[i].chars && pages[i].chars[w]) return i;
      }
      return -2;
    };

    for (const w of text) {
      if (w === ' ') {
        await backHome();
        if (special.space) { await tapSpecial('space'); await sleep(120); continue; }
        this.log('warn', 'space 未绑定，跳过');
        continue;
      }
      if (w === '\n') {
        await backHome();
        if (special.enter) { await tapSpecial('enter'); await sleep(120); continue; }
        this.log('warn', 'enter 未绑定，跳过');
        continue;
      }
      let p = chars[w];
      let useShift = false;
      const pi = p ? -2 : pageOf(w); // 主页优先；主页没绑才查子页
      if (pi >= 0) {
        await gotoPage(pi);
        await tapPx(pages[pi].chars[w], w);
        await sleep(120);
        continue;
      }
      if (!p && /[A-Z]/.test(w)) {
        // 大写未直接绑定：shift + 小写键
        const lower = w.toLowerCase();
        if (chars[lower] && special.shift) {
          p = chars[lower];
          useShift = true;
        }
      }
      if (!p) {
        this.log('warn', `字符 "${w}" 未绑定键位，跳过`);
        continue;
      }
      await backHome();
      await ensurePage(isDigit(w));
      if (useShift) {
        await tapSpecial('shift');
        await sleep(120);
      }
      await tapPx(p, w);
      await sleep(120);
    }
    await backHome();
    if (numPage && special.switch) {
      await tapSpecial('switch');
      await sleep(250);
    }
    this.log('info', `inputTextCustom done: "${text}"${kmOverride ? ' (adapted from another slot)' : ''}`);
  }

  /**
   * Mirrors utils.input_kafan. Types `text` through the Kafan IME.
   * @param {string} text text to type (letters/digits/Chinese/punct)
   * @param {boolean} [switchNum=true] switch to numeric layout for digits
   */
  async inputText(text, switchNum = true, opts = {}) {
    // 每次输入都按最新 arm.config 重建键位表：保存机位/重新标定键盘区域后，
    // 缓存里的旧键位表会让点击继续使用旧矩形（与界面叠加显示错位）。
    this.initJian();
    const lst = strGroup(text);

    // 纯 ASCII 文本（如 URL www.baidu.com）走专用路径：切英文模式 → 逐字输入 → 不按发送
    // skipToggle=true 时由调用方（视觉检测）保证当前已是英文模式，内部不再点"中英"键
    // （英文布局下该位置是逗号键，盲点会多打出逗号）
    const isAscii = /^[\x20-\x7e]+$/.test(text);
    if (isAscii) {
      await this._inputAscii(text, switchNum, !!opts.skipToggle);
      return;
    }

    for (const seg of lst) {
      let zimu = false; // letter segment was typed -> needs 发送
      let shuzi = false; // numeric layout is active -> needs switch back

      for (const w of seg) {
        const offset = randInt(-2, 2);

        if (!TI_CHARS.has(w)) {
          const isWordChar = /[\p{L}\p{N}_]/u.test(w);
          if (!isWordChar) {
            // punctuation / symbol bucket (\W in Python)
            if (w !== '[' && w !== ']') {
              await this.tapKey('，', offset);
            } else if (w === '[') {
              // special Kafan codes: kkkkl / kkkkr + space
              for (const c of 'kkkkl') await this.tapKey(c, offset);
              await this.tapKey('space', offset);
            } else if (w === ']') {
              for (const c of 'kkkkr') await this.tapKey(c, offset);
              await this.tapKey('space', offset);
            }
          } else if (/[a-z]/.test(w)) {
            await this.tapKey(w, offset);
            zimu = true;
          } else if (/[A-Z]/.test(w)) {
            await this.tapKey('向上箭头', offset); // shift
            await this.tapKey(w.toLowerCase(), offset);
            await this.tapKey('向上箭头', offset); // shift back
            zimu = true;
          } else if (isDigit(w)) {
            if (this.jian[w]) {
              if (!shuzi && switchNum) {
                await this.tapKey('123', offset);
                shuzi = true;
              }
              await this.tapKey(w, offset);
            }
          } else if (isChinese(w)) {
            // Wubi-86 shortest code (last entry of the multicode list)
            const codes = wubi86[w];
            if (!codes) {
              this.log('warn', `no wubi code for "${w}", skipped`);
              continue;
            }
            const code = codes[codes.length - 1];
            for (const c of code) await this.tapKey(c, offset);
            await this.tapKey('space', offset);
          }
        } else {
          // scrambled-code char: 5-letter code from lbduanyu table + space
          const code = lbduanyu[w];
          for (const c of code) await this.tapKey(c, offset);
          await this.tapKey('space', offset);
        }
      }

      if (zimu) {
        await this.tapKey('发送', randInt(-2, 2));
      }
      if (shuzi) {
        await this.tapKey('123', randInt(-2, 2)); // back to letters
      }
    }
  }

  /**
   * 纯 ASCII 文本输入专用路径（URL、英文、数字、基本标点）。
   *
   * 正确策略（卡饭输入法 0.4.6 实测）：
   *   1) **必须先点"中英"键切到英文模式**——否则按字母是拼音，
   *      再按 space 会把拼音候选上屏（www→呜呜呜 的教训）。
   *   2) 英文模式下字母直接上屏，**绝不要按 space 确认**（否则出真实空格）。
   *   3) 数字切 123 数字页，连续数字一次性输入，退出数字段再切回字母页。
   *   4) '.'/'/' 等符号：不能盲点。底行 space 右侧虽有窄键（'。'@0.681 位置），
   *      但其输出字符未验证（可能'。'/'、'），且搜索模式布局不同，一律经渲染层
   *      atTypeSymbol 视觉识别符号面板后点按；kafan 层遇到只跳过并告警。
   *   5) 只有文本里真的有空格才按 space。
   *   6) 结束点"中英"切回中文模式。
   */
  async _inputAscii(text, switchNum = true, skipToggle = false) {
    const kb = this.arm.config['卡饭输入法键盘像素数据'];
    this.log('info', `_inputAscii: text="${text}" kb=[${kb.join(',')}] skipToggle=${skipToggle}`);

    if (!this.jian) {
      this.log('error', '_inputAscii 但 initJian 尚未完成！');
      return;
    }

    const tapLog = async (name, label) => {
      const k = this.jian[name];
      if (!k) {
        this.log('warn', `  [ASCII] key '${name}' has no coord! skip`);
        return;
      }
      const off = randInt(-2, 2);
      this.log('info', `  [ASCII] ${label || name} → '${name}' @ (${(k[0] + off).toFixed(0)},${(k[1] + off).toFixed(0)})`);
      await this.tapKey(name, off);
    };

    // 1) 切英文模式（中英键坐标已按实测校准到键中心）。
    //    skipToggle=true：调用方已通过视觉确认处于英文模式，跳过——
    //    英文布局下该坐标是逗号键，盲点会在网址前打出逗号。
    if (!skipToggle) {
      await tapLog('中英', '切英文模式');
      await sleep(450);
    } else {
      this.log('info', '  [ASCII] skipToggle=true，假定已在英文模式，直接输入');
    }

    // 2) 逐字符输入；数字页用状态机管理（连续数字只切一次）
    let inNumPage = false;
    const leaveNumPage = async () => {
      if (!inNumPage) return;
      await tapLog('123', '数字页→字母页');
      await sleep(250);
      inNumPage = false;
    };

    for (let i = 0; i < text.length; i++) {
      const w = text[i];

      if (/[a-z]/.test(w)) {
        await leaveNumPage();
        await tapLog(w, `字母 '${w}'`);
        await sleep(120);
      } else if (/[A-Z]/.test(w)) {
        await leaveNumPage();
        // 大写：shift + 字母 + shift（英文模式下向上箭头 = shift）
        this.log('info', `  [ASCII] 大写 '${w}' → shift+${w.toLowerCase()}+shift`);
        await this.tapKey('向上箭头', randInt(-2, 2));
        await this.tapKey(w.toLowerCase(), randInt(-2, 2));
        await this.tapKey('向上箭头', randInt(-2, 2));
        await sleep(150);
      } else if (isDigit(w) && this.jian[w]) {
        if (!inNumPage && switchNum) {
          await tapLog('123', '字母页→数字页');
          await sleep(250);
          inNumPage = true;
        }
        await tapLog(w, `数字 '${w}'`);
        await sleep(120);
      } else if (w === ' ') {
        await leaveNumPage();
        await tapLog('space', '空格');
        await sleep(120);
      } else if (w === '.') {
        await leaveNumPage();
        // 底行 space 右侧窄键（'。'@0.681）输出字符未验证且搜索模式布局不同，
        // 绝不能盲点。渲染层应分段把 '.' 交给 atTypeSymbol 视觉符号面板处理；
        // 走到这里说明未分段，只能跳过。
        this.log('warn', `  [ASCII] '.' 需经"符"号面板视觉输入（atTypeSymbol），kafan 层跳过该字符`);
      } else if (w === ',') {
        await leaveNumPage();
        await tapLog('，', "逗号 ','");
        await sleep(150);
      } else if (w === '/') {
        await leaveNumPage();
        // 同 '.'：走渲染层符号面板视觉选取，kafan 层不做盲点
        this.log('warn', `  [ASCII] '/' 需经"符"号面板视觉输入（atTypeSymbol），kafan 层跳过该字符`);
      } else {
        await leaveNumPage();
        this.log('warn', `  [ASCII] char "${w}" (0x${w.charCodeAt(0).toString(16)}) not mapped → skip`);
      }
    }

    await leaveNumPage();

    // 3) 切回中文模式。skipToggle=true 时交给调用方视觉检测后再切，
    //    避免英文布局下盲点到逗号键（网址末尾多出逗号）。
    if (!skipToggle) {
      await tapLog('中英', '切回中文模式');
      await sleep(300);
    }
    this.log('info', `_inputAscii done: "${text}"`);
  }
}

module.exports = { KafanInput, strGroup, isChinese, classify, TI_CHARS };
