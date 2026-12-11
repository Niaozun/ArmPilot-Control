/**
 * arm.js — port of the original `Me` class from me.py.
 * Talks to the local WCF service (WindowsService1.exe / JxbService) that drives the
 * mechanical arm over serial. All coordinates: phone pixel space (camera frame) ->
 * physical millimetres via calibration config.
 *
 * Protocol: GET {url}?duankou=0&hco={资源号}&daima=X{mm}Y{mm} | Z{mm} | X0Y0Z0 | 0
 */
'use strict';

const http = require('http');

const { EventEmitter } = require('events');
const { bezierTrajectory, pround } = require('./bezier');

class AbortError extends Error {
  constructor() {
    super('aborted');
    this.name = 'AbortError';
  }
}

/**
 * Thrown when a motion would use calibration values that are still at factory
 * defaults (pen centre / controllable region / ruler card all zero). The arm
 * must be calibrated with the original config.exe before any coordinate is sent.
 */
class CalibrationError extends Error {
  constructor(kind, missing = []) {
    super(`UNCALIBRATED:${kind}`);
    this.name = 'CalibrationError';
    this.code = 'UNCALIBRATED';
    this.kind = kind; // 'mm' | 'px'
    this.missing = missing;
  }
}

function randUniform(a, b) {
  return Math.random() * (b - a) + a;
}

function randInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * CPython 3.10 `random.sample` rejection-set path (used whenever the pool has
 * <= 21 entries — always the case in ai_swipe): keep the pool size fixed and
 * re-draw against the original n until an unused index is picked. The previous
 * shrinking-pool implementation consumed a different number of RNG draws and
 * shifted every later random value.
 */
function sample(arr, k) {
  const n = arr.length;
  const picked = new Set();
  const out = [];
  for (let i = 0; i < k; i++) {
    let j;
    do {
      j = Math.floor(Math.random() * n);
    } while (picked.has(j));
    picked.add(j);
    out.push(arr[j]);
  }
  return out;
}

/** If a number is NaN return 0, else truncate to int (numpy NaN guard, mirrors change_int). */
function changeInt(n) {
  if (Number.isNaN(n)) return 0;
  return Math.trunc(n);
}

class ArmEngine extends EventEmitter {
  constructor() {
    super();
    this.config = null;
    this.abortFlag = false;
    this.busy = false;
    this._deviceName = null;
  }

  log(level, msg) {
    this.emit('log', { level, msg, ts: Date.now() });
  }

  setConfig(cfg, deviceName) {
    this.config = cfg;
    this._deviceName = deviceName || null;
  }

  /**
   * Refuse to drive the arm while the profile is still at factory defaults.
   * With pen centre (0,0) every preset start/end collapses to coordinates tens
   * or hundreds of millimetres off — the arm "runs wild". The original config
   * suite must calibrate the rig before any of these actions can work.
   * Guard covers mm-space gestures/clicks; the px guard adds ruler-card checks.
   */
  requireMmCalibration() {
    const c = this.config;
    const missing = [];
    if (!c) { missing.push('配置'); throw new CalibrationError('mm', missing); }
    const pc = c['触控笔中心'];
    if (!Array.isArray(pc) || !(pc[0] > 0) || !(pc[1] > 0)) missing.push('触控笔中心');
    if (!(c['触控笔可控区最右侧位置___'] > c['触控笔可控区最左侧位置___'])) missing.push('可控区左右边界');
    if (!(c['触控笔可控区最底部位置___'] > c['触控笔可控区最顶部位置___'])) missing.push('可控区顶底边界');
    const drop = c['触控笔下降距离_'];
    if (!Array.isArray(drop) || !(drop[1] > 0)) missing.push('下降距离');
    if (!(c['资源号'] > 0)) missing.push('资源号');
    if (missing.length) throw new CalibrationError('mm', missing);
  }

  requirePxCalibration() {
    this.requireMmCalibration();
    const c = this.config;
    const missing = [];
    const ruler = c['标尺卡宽高像素'];
    if (!Array.isArray(ruler) || !(ruler[0] > 0) || !(ruler[1] > 9)) missing.push('标尺卡宽高');
    if (!(c['图像分辨率宽度像素_'] > 0) || !(c['图像分辨率高度像素_'] > 0)) missing.push('图像分辨率');
    if (missing.length) throw new CalibrationError('px', missing);
  }

  get url() {
    return (this.config && this.config['url地址']) || 'http://127.0.0.1:8082/MyWcfService/getstring';
  }

  /** Python `str()`-compatible number rendering for the `daima` payload. */
  fmt(n) {
    if (typeof n !== 'number') return String(n);
    if (Number.isNaN(n) || !Number.isFinite(n)) return '0';
    if (Number.isInteger(n)) return Number.isSafeInteger(n) ? String(n) : String(n);
    return String(n);
  }

  async httpGet(params, timeoutMs = 8000) {
    // 资源号(hco)<=0 时主板会忽略一切指令——提前拒绝并给出可操作的提示，
    // 避免"界面显示成功、机械臂却不动"的静默失败（新建空机位常见）。
    if (!(this.config && this.config['资源号'] > 0)) {
      throw new Error('资源号(hco) 未设置——机械臂不会响应任何指令。请在"数值参数"中填写资源号后点"保存机位"');
    }
    const u = new URL(this.url);
    for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
    // WCF 服务对 Accept/User-Agent 等头敏感，必须用裸 http 请求（不发送任何额外头）。
    return new Promise((resolve, reject) => {
      const ctrl = setTimeout(() => {
        req.destroy(new Error('timeout'));
      }, timeoutMs);
      const req = http.get(
        { hostname: u.hostname, port: u.port, path: u.pathname + u.search },
        (res) => {
          let data = '';
          res.on('data', (c) => (data += c));
          res.on('end', () => {
            clearTimeout(ctrl);
            resolve(data);
          });
        }
      );
      req.on('error', (e) => {
        clearTimeout(ctrl);
        reject(e.name === 'AbortError' ? e : new Error('HTTP_ERROR:' + e.message));
      });
    });
  }

  sleep(ms) {
    return new Promise((resolve, reject) => {
      if (this.abortFlag) return reject(new AbortError());
      const step = 20;
      let waited = 0;
      const timer = setInterval(() => {
        if (this.abortFlag) {
          clearInterval(timer);
          return reject(new AbortError());
        }
        waited += step;
        if (waited >= ms) {
          clearInterval(timer);
          resolve();
        }
      }, Math.min(step, ms));
    });
  }

  checkAbort() {
    if (this.abortFlag) throw new AbortError();
  }

  stop() {
    this.abortFlag = true;
  }

  // ---------------------------------------------------------------- protocol

  /** Power-on / go home: X0Y0Z0 (mirrors `_init`). */
  async init() {
    this.checkAbort();
    return this.httpGet({ duankou: '0', hco: this.config['资源号'], daima: 'X0Y0Z0' });
  }

  /** Close port (mirrors `_close_pot`). */
  async closePort() {
    return this.httpGet({ duankou: '0', hco: this.config['资源号'], daima: '0' });
  }

  /**
   * Move pen to absolute mm position. Returns response text, or false when out of
   * the configured working envelope (mirrors `_move`).
   */
  async move(x, y) {
    this.checkAbort();
    const cfg = this.config;
    const limit = cfg['触控笔宽高极限位置'];
    if (limit) {
      if (x > limit[0] || x < -2) {
        this.log('warn', 'x轴超限 (x-axis over limit): ' + x);
        return false;
      }
      if (y > limit[1] || y < -2) {
        this.log('warn', 'y轴超限 (y-axis over limit): ' + y);
        return false;
      }
    }
    const params = { duankou: '0', hco: cfg['资源号'], daima: `X${this.fmt(x)}Y${this.fmt(y)}` };
    if (!cfg['资源号'] || cfg['资源号'] <= 0) {
      this.log('warn', `资源号(hco)=${cfg['资源号']}，机械臂不会响应指令；请在数值参数中填写正确的资源号并保存`);
    }
    const text = await this.httpGet(params);
    this.emit('pos', { x, y });
    return text;
  }

  /** Pen down by `di` mm (random depth from config when null). Mirrors `touch_down`. */
  async touchDown(di = null) {
    this.checkAbort();
    const cfg = this.config;
    let res;
    if (typeof di === 'number') {
      res = di;
    } else {
      const range = cfg['触控笔下降距离_'] || [0, 0];
      res = pround(randUniform(range[0], range[1]), 1);
    }
    if (res > 20) {
      this.log('error', '触控笔下降距离异常,超过了20mm! (pen drop > 20mm)');
      throw new Error('pen drop distance > 20mm');
    }
    await this.httpGet({ duankou: '0', hco: cfg['资源号'], daima: `Z${this.fmt(res)}` });
    return res;
  }

  /** Pen up (mirrors `touch_up`). */
  async touchUp() {
    return this.httpGet({ duankou: '0', hco: this.config['资源号'], daima: 'Z0' });
  }

  // ------------------------------------------------------------ coordinates

  /**
   * Camera pixel -> physical mm around the pen centre (mirrors `_px_mm`).
   * Anchor pixel: 图像中心像素 (feed-picked phone centre) when calibrated —
   * pen centre mm is then tied to THAT pixel, not the frame centre. Falls
   * back to the frame centre for legacy profiles.
   */
  px2mm(x, y) {
    const cfg = this.config;
    const fx = 50 / cfg['标尺卡宽高像素'][0];
    const fy = 50 / (cfg['标尺卡宽高像素'][1] - 9);
    const ic = Array.isArray(cfg['图像中心像素']) && (cfg['图像中心像素'][0] || cfg['图像中心像素'][1])
      ? cfg['图像中心像素']
      : [cfg['图像分辨率宽度像素_'] / 2, cfg['图像分辨率高度像素_'] / 2];
    const xMm = cfg['触控笔中心'][0] + (x - ic[0]) * fx;
    const yMm = cfg['触控笔中心'][1] + (y - ic[1]) * fy;
    return [xMm, yMm];
  }

  /** Phone pixel -> mm relative to pen centre (mirrors `px_mm_by_swipe`). */
  px2mmSwipe(x, y) {
    const cfg = this.config;
    const fx = 94 / cfg['手机实际像素宽'];
    const fy = 170 / cfg['手机实际像素高'];
    const xMm = x * fx;
    const yMm = y * fy;
    const fxr = pround(xMm - cfg['触控笔中心'][0] + 47.0, 1);
    const fyr = pround(yMm - cfg['触控笔中心'][1] + 85.0, 1);
    return [fxr, fyr];
  }

  // ----------------------------------------------------------------- clicks

  /**
   * Physical click at mm coordinates. d1/d2 = press duration range (ms).
   * offset = random ±0.2mm landing jitter (mirrors `_click`).
   */
  async click(x, y, { d1 = 130, d2 = 150, di = null, offset = false } = {}) {
    try {
      this.checkAbort();
      if (offset) {
        const n1 = pround(randUniform(0, 0.2), 1);
        const n2 = pround(randUniform(0, 0.2), 1);
        const o1 = pround(randUniform(-n1, n1), 1);
        const o2 = pround(randUniform(-n2, n2), 1);
        x += o1;
        y += o2;
        if ((await this.move(x, y)) === false) return false;
      } else {
        if ((await this.move(x, y)) === false) return false;
      }
      await this.touchDown(di);
      if (d1 !== 0 && d2 !== 0) {
        const res = randUniform(d1, d2) / 1000;
        await this.sleep(res * 1000);
      }
      await this.touchUp();
      return true;
    } catch (e) {
      // 任何异常都兜底抬笔（touchDown 成功后 touchUp/网络失败等），防止笔压在屏幕上
      await this.touchUp().catch(() => {});
      throw e;
    }
  }

  /** Press pen down at mm coords and keep it there (mirrors `_touch_down`). */
  async touchDownMove(x, y, { d1 = 0, d2 = 0, di = null, offset = true } = {}) {
    try {
      this.checkAbort();
      if (offset) {
        const n1 = pround(randUniform(0, 1), 1);
        const n2 = pround(randUniform(0, 1), 1);
        x += pround(randUniform(-n1, n1), 1);
        y += pround(randUniform(-n2, n2), 1);
      }
      if ((await this.move(x, y)) === false) return false;
      await this.touchDown(di);
      return true;
    } catch (e) {
      if (e instanceof AbortError) {
        await this.touchUp().catch(() => {});
      }
      throw e;
    }
  }

  /** Move pen without touching (mirrors `_pen_move`). */
  async penMove(x, y, { offset = true } = {}) {
    this.checkAbort();
    if (offset) {
      const n1 = pround(randUniform(0, 1), 1);
      const n2 = pround(randUniform(0, 1), 1);
      x += pround(randUniform(-n1, n1), 1);
      y += pround(randUniform(-n2, n2), 1);
    }
    return this.move(x, y);
  }

  /** Tap at camera pixel coordinates (mirrors `tap`). */
  async tap(px, py) {
    this.requirePxCalibration();
    const [mx, my] = this.px2mm(px, py);
    return this.click(mx, my);
  }

  /**
   * Tap an on-screen Android nav key (Back/Home/Menu) at the pixel coordinate
   * stored in the slot profile. `field` is the Chinese config key.
   */
  async navKey(field) {
    this.requirePxCalibration();
    const p = this.config && this.config[field];
    if (!Array.isArray(p) || !(p[0] > 0) || !(p[1] > 0)) {
      const e = new Error(`nav key coordinate missing: ${field}`);
      e.code = 'NAVKEY_MISSING';
      throw e;
    }
    const [mx, my] = this.px2mm(p[0], p[1]);
    return this.click(mx, my);
  }

  /**
   * Kill all background apps (main.exe 后台全杀): open the recents list via the
   * Menu key, wait for the animation, then tap the configured clear-all button.
   */
  async killBackground() {
    await this.navKey('menu键坐标___');
    await this.sleep(900);
    await this.navKey('后台全杀键坐标___');
    return true;
  }

  /**
   * Repeated taps with random offset each time (mirrors `mul_click`).
   * px/py in camera pixels, count repetitions, intv ms pause (or [min,max]),
   * posOffset pixel jitter radius.
   */
  async mulClick(px, py, count, intv = 0, posOffset = null) {
    this.checkAbort();
    this.requirePxCalibration();
    // 0705: pos_offset falls back to the profile key 连点偏移像素 (default 10).
    if (!posOffset) posOffset = (this.config && this.config['连点偏移像素']) || 10;
    for (let i = 0; i < count; i++) {
      const x1 = px + randInt(-posOffset, posOffset);
      const y1 = py + randInt(-posOffset, posOffset);
      const [mx, my] = this.px2mm(x1, y1);
      await this.click(mx, my);
      let iv = intv;
      if (Array.isArray(iv)) iv = randInt(iv[0], iv[1]) / 1000;
      if (iv) await this.sleep(iv * 1000);
    }
  }

  // ----------------------------------------------------------------- swipes

  /**
   * Human-like swipe between two points.
   * mode 2: start/end given in physical mm (presets). mode 1: start/end in phone
   * pixels (vision), converted via px2mmSwipe. Mirrors `ai_swipe`.
   */
  async aiSwipe({
    start,
    end,
    numberList = 50,
    le = 6,
    deviation = 3,
    bias = 0.5,
    type = 1,
    cbb = 0,
    yhh = 10,
    delay = null,
    sort = '',
    pauseTime = null,
    mode = 2,
  } = {}) {
    try {
      this.checkAbort();
      let t = type;
      if (t === 4) t = randInt(1, 3);
      // One bezier solve -> filtered point set (mirrors _get_point/__get_point).
      const genPoints = () => {
        const data = new bezierTrajectory().trackArray(
          start, end, numberList, le, deviation, bias, t, cbb, yhh
        ).trackArray;
        if (mode === 1) {
          return data
            .filter((i) => i[0] > 0 && i[1] > 0)
            .map((i) => [changeInt(i[0]), changeInt(i[1])])
            .map((i) => this.px2mmSwipe(i[0], i[1]));
        }
        // __get_point mode2 listcomp (dis_traj.txt 1806-1837): x keeps 1 decimal
        // (round(i[0],1)) but y is rounded with NO digits argument — round(i[1]) —
        // i.e. whole millimetres, half-to-even. Rounding y to 0.1 made every
        // preset point deviate from the original commands.
        return data.filter((i) => i[0] > 0 && i[1] > 0).map((i) => [pround(i[0], 1), pround(i[1])]);
      };
      let L;
      if (mode === 1) {
        L = genPoints();
      } else {
        // Mode 2 retries the solve up to 5 times until > 1 point survives
        // (ai_swipe 658-663); mode 1 calls _get_point exactly once.
        for (let attempt = 0; attempt < 5; attempt++) {
          L = genPoints();
          if (L && L.length > 1) break;
        }
      }
      if (!L || L.length <= 1) return false;
      if (mode === 1) {
        const cfg = this.config;
        L = L.filter(
          (i) => i[0] <= cfg['触控笔可控区最右侧位置___'] && i[1] <= cfg['触控笔可控区最底部位置___']
        );
        L = L.filter(
          (i) => i[0] >= cfg['触控笔可控区最左侧位置___'] && i[1] >= cfg['触控笔可控区最顶部位置___']
        );
        if (sort === 'x-') L.sort((a, b) => b[0] - a[0]);
        else if (sort === 'x+') L.sort((a, b) => a[0] - b[0]);
        else if (sort === 'y-') L.sort((a, b) => b[1] - a[1]);
        else if (sort === 'y+') L.sort((a, b) => a[1] - b[1]);
      }
      await this.move(L[0][0], L[0][1]);
      const di = await this.touchDown();
      const t0 = pround(randUniform(0.1, 0.2), 2);
      const decayRate = pround(randUniform(0.6, 0.7), 2);
      const pool = [];
      for (let i = 0; i < Math.floor((L.length + 1) / 3); i++) pool.push(i);
      const numLst = sample(pool, randInt(0, 2)).sort((a, b) => a - b);
      const lst = [];
      const drop = this.config['触控笔下降距离_'] || [0, 0];
      for (let v = drop[0]; v < drop[1]; v += 0.1) lst.push(pround(v, 1));
      let downDi = di;
      for (let idx = 0; idx < L.length; idx++) {
        const i = idx + 1;
        const pt = L[idx];
        this.checkAbort();
        await this.move(pt[0], pt[1]);
        if (numLst.includes(i) && lst.length > 0) {
          const pickIdx = Math.floor(Math.random() * lst.length);
          downDi = lst[pickIdx];
          lst.splice(pickIdx, 1);
          if (downDi !== di && pauseTime) {
            await this.sleep(randUniform(pauseTime[0], pauseTime[1]) * 1000);
          }
        }
        if (t === 1) {
          const waitTime = t0 * Math.exp(-decayRate * i);
          await this.sleep(waitTime * 1000);
        }
      }
      if (delay) {
        const ret = Array.isArray(delay) ? randUniform(delay[0], delay[1]) : delay;
        await this.sleep(ret * 1000);
      }
      await this.touchUp();
      return L;
    } catch (e) {
      if (e instanceof AbortError) {
        await this.touchUp().catch(() => {});
      }
      throw e;
    }
  }

  // ---------------------------------------------------------------- presets

  /**
   * Recorded-script swipe: absolute camera-pixel start/end, converted to mm and
   * replayed through the human-like aiSwipe trajectory (mode 2, no tail hold —
   * the inter-step interval comes from the script itself).
   */
  async swipePx(px1, py1, px2, py2) {
    this.requirePxCalibration();
    const [x1, y1] = this.px2mm(px1, py1);
    const [x2, y2] = this.px2mm(px2, py2);
    return this.aiSwipe({
      start: [pround(x1, 1), pround(y1)],
      end: [pround(x2, 1), pround(y2)],
      numberList: 20,
      le: 6,
      deviation: 2,
      bias: 0.5,
      type: 1,
      mode: 2,
      delay: null,
    });
  }

  // ---------------------------------------------------------------- presets
  // Faithful ports of the 0705 me.py swipe_hp / swipe_hd / swipe_l / swipe_r.
  // All accept an optional custom start point (x, y in mm, from 划动起点) and
  // delay (number or [min,max] seconds); no args = default edge start.

  /** Resolve the swipe tail-hold delay (mirrors `delay or uniform(1.2,1.3)`). */
  _swipeDelay(delay) {
    if (Array.isArray(delay)) return randUniform(delay[0], delay[1]);
    if (delay) return delay;
    return randUniform(1.2, 1.3);
  }

  /**
   * Sanity check: the marked region MUST contain the pen centre — the pen
   * physically sits on the phone centre, so a region excluding it is stale
   * calibration and would drag every swipe off-screen. Throws with guidance.
   */
  _checkRegion(left, top, right, bottom, pc) {
    if (!(pc[0] > left && pc[0] < right && pc[1] > top && pc[1] < bottom)) {
      throw new Error(
        `可控区 [左${left}, 顶${top}, 右${right}, 底${bottom}] 未包含触控笔中心 [${pc[0]}, ${pc[1]}]，标定已失效。` +
        '请在机位设置重新捕捉可控区左/顶/右/底（四边都必须围绕触控笔中心），然后保存机位。'
      );
    }
  }

  /** 向上滑动 (bottom -> top), mirrors swipe_hp. */
  async swipeHp(x = 0, y = 0, delay = null) {
    this.requireMmCalibration();
    delay = this._swipeDelay(delay);
    const cfg = this.config;
    const left = cfg['触控笔可控区最左侧位置___'];
    const top = cfg['触控笔可控区最顶部位置___'];
    const right = cfg['触控笔可控区最右侧位置___'];
    const bottom = cfg['触控笔可控区最底部位置___'];
    const pc = cfg['触控笔中心'];
    this._checkRegion(left, top, right, bottom, pc);
    // RNG draw order below is byte-for-byte aligned with me.py swipe_hp
    // (dis_me_cmd.txt 1264-1521); do not reorder. pc[0] is clamped into the
    // region so a stale pen-centre can't start the swipe outside it.
    const baseX = clamp(x || pc[0], left + 5, right - 5);
    const startX = randUniform(baseX - 2, baseX + 2);
    const bottomRange = randUniform(0, 6);
    const startY = x && y ? y - bottomRange : bottom - 30 - bottomRange;
    const offsetPercentX = randUniform(0.02, 0.5);
    // Original computes offset_percent_y = uniform(0.01, 0.015) but never uses
    // it. The draw still advances the RNG stream, so it must stay.
    randUniform(0.01, 0.015);
    const regionWidth = right - left;
    const targetOffsetX = Math.trunc(regionWidth * offsetPercentX) * (Math.random() < 0.5 ? -1 : 1);
    const targetOffsetY = -randInt(80, 88);
    let endX = pc[0] + targetOffsetX;
    let endY = startY + targetOffsetY;
    endX = clamp(endX, left + 5, right - 5);
    endY = clamp(endY, top + 5, bottom - 5);
    const start = [Math.trunc(startX), Math.trunc(startY)];
    const end = [Math.trunc(endX), Math.trunc(endY)];
    const numPoints = randInt(15, 20);
    const pauseTime = [randUniform(0, 0.4), randUniform(0, 0.5)];
    return this.aiSwipe({
      start,
      end,
      numberList: numPoints,
      le: randInt(6, 8),
      deviation: randInt(1, 3),
      bias: 0.5,
      type: 1,
      delay,
      pauseTime,
      mode: 2,
    });
  }

  /** 向下滑动 (top -> bottom), mirrors swipe_hd. */
  async swipeHd(x = 0, y = 0, delay = null) {
    this.requireMmCalibration();
    delay = this._swipeDelay(delay);
    const cfg = this.config;
    const left = cfg['触控笔可控区最左侧位置___'];
    const top = cfg['触控笔可控区最顶部位置___'];
    const right = cfg['触控笔可控区最右侧位置___'];
    const bottom = cfg['触控笔可控区最底部位置___'];
    const pc = cfg['触控笔中心'];
    this._checkRegion(left, top, right, bottom, pc);
    // RNG draw order aligned with me.py swipe_hd (dis_me_cmd.txt 1524-1778).
    // pc[0] is clamped into the region (same guard as swipe_hp).
    const baseX = clamp(x || pc[0], left + 5, right - 5);
    const startX = randUniform(baseX - 2, baseX + 2);
    const topRange = randUniform(0, 6);
    // 0705 quirk: the original default branch used the constant 30 (not
    // top + 30) — that only worked because main.exe always passed a captured
    // 划动起点. Our slots start with unset 起点, so anchor the default to the
    // marked top edge + 30mm to keep the swipe inside the calibrated region.
    const startY = x && y ? y + topRange : top + 30 + topRange;
    const offsetPercentX = randUniform(0.02, 0.5);
    // Dead in the original too (uniform 0.01-0.015); kept for RNG parity.
    randUniform(0.01, 0.015);
    const regionWidth = right - left;
    const targetOffsetX = Math.trunc(regionWidth * offsetPercentX) * (Math.random() < 0.5 ? -1 : 1);
    const targetOffsetY = randInt(80, 88);
    let endX = pc[0] + targetOffsetX;
    let endY = startY + targetOffsetY;
    endX = clamp(endX, left + 5, right - 5);
    endY = clamp(endY, top + 5, bottom - 5);
    const start = [Math.trunc(startX), Math.trunc(startY)];
    const end = [Math.trunc(endX), Math.trunc(endY)];
    const numPoints = randInt(15, 20);
    const pauseTime = [randUniform(0, 0.4), randUniform(0, 0.5)];
    return this.aiSwipe({
      start,
      end,
      numberList: numPoints,
      le: randInt(6, 8),
      deviation: randInt(1, 3),
      bias: 0.5,
      type: 1,
      delay,
      pauseTime,
      mode: 2,
    });
  }

  /** 向右滑动 (left -> right), mirrors swipe_r. */
  async swipeR(x = 0, y = 0, delay = null) {
    this.requireMmCalibration();
    delay = this._swipeDelay(delay);
    const cfg = this.config;
    const left = cfg['触控笔可控区最左侧位置___'];
    const top = cfg['触控笔可控区最顶部位置___'];
    const right = cfg['触控笔可控区最右侧位置___'];
    const bottom = cfg['触控笔可控区最底部位置___'];
    const pc = cfg['触控笔中心'];
    this._checkRegion(left, top, right, bottom, pc);
    // RNG draw order aligned with me.py swipe_r (dis_me_cmd.txt 1781-2027).
    // pc[1] is clamped into the region's vertical span so a stale pen-centre
    // can't start the swipe above/below the marked area.
    const edgeRange = randUniform(5, 8);
    const baseY = clamp(y || pc[1], top + 5, bottom - 5);
    const startY = randUniform(baseY - 2, baseY + 2);
    const startX = x ? x + edgeRange : left + edgeRange;
    const offsetPercentX = randUniform(0.02, 0.03);
    const offsetPercentY = randUniform(0.02, 0.03);
    const regionWidth = right - left;
    const regionHeight = bottom - top;
    const targetOffsetX = Math.trunc(regionWidth * offsetPercentX) * (Math.random() < 0.5 ? -1 : 1);
    const targetOffsetY = Math.trunc(regionHeight * offsetPercentY) * (Math.random() < 0.5 ? -1 : 1);
    let endX = right - edgeRange + targetOffsetX;
    let endY = startY + targetOffsetY;
    endX = clamp(endX, left + 5, right - 5);
    endY = clamp(endY, top + 5, bottom - 5);
    const start = [Math.trunc(startX), Math.trunc(startY)];
    const end = [Math.trunc(endX), Math.trunc(endY)];
    const numPoints = randInt(10, 15);
    const pauseTime = [randUniform(0, 0.4), randUniform(0, 0.5)];
    return this.aiSwipe({
      start,
      end,
      numberList: numPoints,
      le: randInt(6, 8),
      deviation: randInt(1, 3),
      bias: 0.5,
      type: 1,
      delay,
      pauseTime,
      mode: 2,
    });
  }

  /** 向左滑动 (right -> left), mirrors swipe_l. */
  async swipeL(x = 0, y = 0, delay = null) {
    this.requireMmCalibration();
    delay = this._swipeDelay(delay);
    const cfg = this.config;
    const left = cfg['触控笔可控区最左侧位置___'];
    const top = cfg['触控笔可控区最顶部位置___'];
    const right = cfg['触控笔可控区最右侧位置___'];
    const bottom = cfg['触控笔可控区最底部位置___'];
    const pc = cfg['触控笔中心'];
    this._checkRegion(left, top, right, bottom, pc);
    // RNG draw order aligned with me.py swipe_l (dis_me_cmd.txt 2030-2270).
    // pc[1] is clamped into the region's vertical span (same guard as swipe_r).
    const edgeRange = randUniform(5, 8);
    const baseY = clamp(y || pc[1], top + 5, bottom - 5);
    const startY = randUniform(baseY - 2, baseY + 2);
    const startX = x ? x - edgeRange : right - edgeRange;
    const offsetPercentX = randUniform(0.02, 0.03);
    const offsetPercentY = randUniform(0.02, 0.03);
    const regionWidth = right - left;
    const regionHeight = bottom - top;
    const targetOffsetX = Math.trunc(regionWidth * offsetPercentX) * (Math.random() < 0.5 ? -1 : 1);
    const targetOffsetY = Math.trunc(regionHeight * offsetPercentY) * (Math.random() < 0.5 ? -1 : 1);
    let endX = left + edgeRange + targetOffsetX;
    let endY = startY + targetOffsetY;
    endX = clamp(endX, left + 5, right - 5);
    endY = clamp(endY, top + 5, bottom - 5);
    const start = [Math.trunc(startX), Math.trunc(startY)];
    const end = [Math.trunc(endX), Math.trunc(endY)];
    const numPoints = randInt(10, 15);
    const pauseTime = [randUniform(0, 0.4), randUniform(0, 0.5)];
    return this.aiSwipe({
      start,
      end,
      numberList: numPoints,
      le: randInt(6, 8),
      deviation: randInt(1, 3),
      bias: 0.5,
      type: 1,
      delay,
      pauseTime,
      mode: 2,
    });
  }

  /** 下拉刷新: downward swipe with a 1.3-1.5 s tail hold (mirrors 下拉 mapping). */
  pullDown(x = 0, y = 0) {
    return this.swipeHd(x, y, [1.3, 1.5]);
  }

  /** Move pen back to the calibrated image centre (HOME). */
  async home() {
    const c = this.config['图像中心'];
    return this.move(c[0], c[1]);
  }
}

module.exports = { ArmEngine, AbortError, CalibrationError, pround, randUniform, randInt };
