/**
 * core/atloop.js — AI 单任务视觉代理循环（P6）。
 * 行为等价复刻自 app.decoded.js：
 *   atCallGemini (15508-15538)、atCallAction (15539-15541)、atDescribeAction (15542-15614)、
 *   atRunGoal (15615-16567)、AT_SYS_PROMPT (15402-15437)、AT_MAX_ITERS (13799)。
 *
 * 与原版差异（均为模块接口适配，不改语义/文案/时序/阈值）：
 *   1. 全局 atChatAdd 改为 App.aitaskUI.chatAdd（缺失时静默跳过）；轮次仍写
 *      state.at.iter（对应页面 #atIter 文本由 aitaskUI/atStart 渲染，本模块不直写 DOM）。
 *   2. 视觉小工具一律调用 App.atvision.*（atSleep/atFrameDiff/atWaitStable/atQdbg/
 *      atFrameToDataUrl/atRefineTap/atApplyRefineDelta/atEnsureImeMode/atTypeSymbol/
 *      atSplitAsciiForInput/atKbBounds/atNormalizePts/atQwenActionToCam/atScreenBoundsLine/
 *      atBiasPromptLine/atTimeout），元素表构建走 App.atvision.atBuildInspectTable。
 *   3. 原 navMap（底稿中为未定义全局）按底稿同段 navKey 映射补为本地 NAV_FIELD
 *      {back/home/menu → "…键坐标___"}，避免强制 Home 分支抛 ReferenceError。
 *   4. px2mmLocal 走 App.camera.px2mmLocal；aiNormCoords → App.ai.normCoords()；
 *      run → App.run；aiCallGeminiJson → App.ai.callGeminiJson。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const state = App.state;
  const zh = () => App.i18n.lang === 'zh';
  const logLine = App.log.logLine;

  const AT_MAX_ITERS = 30;
  const AT_UPSCALE = 1;
  const NAV_FIELD = {
    back: 'back键坐标___',
    home: 'home键坐标___',
    menu: 'menu键坐标___',
  };

  const atClamp = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

  function chatAdd(role, text, tag) {
    const ui = App.aitaskUI;
    if (ui && typeof ui.chatAdd === 'function') ui.chatAdd(role, text, tag);
  }

  function aiNormCoords() {
    return !!(App.ai && typeof App.ai.normCoords === 'function' && App.ai.normCoords());
  }

  function px2mmLocal(px, py) {
    if (App.camera && typeof App.camera.px2mmLocal === 'function') {
      return App.camera.px2mmLocal(px, py);
    }
    return [NaN, NaN];
  }

  function buildInspectTable(frame) {
    const fn =
      (App.aitaskUI && App.aitaskUI.buildInspectTable) ||
      (App.atvision && App.atvision.atBuildInspectTable);
    if (typeof fn !== 'function') {
      return Promise.reject(new Error('atBuildInspectTable unavailable'));
    }
    return fn(frame);
  }

  // ===== AI 系统提示词（AT_SYS_PROMPT 15402-15437）==============================
  function atSysPrompt(task, actions, feedback) {
    const norm = aiNormCoords();
    const W = norm ? 1000 : Math.round(AT_UPSCALE * 540);
    const Hh = norm ? 1000 : Math.round(AT_UPSCALE * 960);
    const dockY = norm ? 780 : Math.round(AT_UPSCALE * 960 * 0.78);
    const dockRange = norm ? '480–730' : '460–700';
    const iconW = norm ? 148 : Math.round(AT_UPSCALE * 80);
    const boundsLine = norm
      ? App.atvision.atScreenBoundsLine(1000 / (state.resW || 540), 1000 / (state.resH || 960), true)
      : App.atvision.atScreenBoundsLine(AT_UPSCALE);
    const biasLine = norm
      ? App.atvision.atBiasPromptLine(1000 / (state.resW || 540), 1000 / (state.resH || 960), true)
      : App.atvision.atBiasPromptLine(AT_UPSCALE);
    const axisHint = norm
      ? '- READ the target position against these labels and interpolate. Return coordinates in NORMALIZED 0..1000 space on BOTH axes (the grid labels ARE these values). Every x/y/x2/y2 in your JSON must be an integer 0..1000.'
      : "- READ the target position against these labels and interpolate. Return coordinates in THIS image's actual pixel space.";
    const absHint = norm
      ? 'After EVERY action the arm lifts the pen and returns to the image centre before the next photo, so every image is unobstructed. Coordinates are ABSOLUTE normalized 0..1000 values in the CURRENT image (not relative deltas).'
      : 'After EVERY action the arm lifts the pen and returns to the image centre before the next photo, so every image is unobstructed. Coordinates are ABSOLUTE pixels in the CURRENT image.';
    const coordNote = norm
      ? '\nNOTE ON FEEDBACK/HISTORY COORDINATES: coordinates quoted in SYSTEM FEEDBACK and in "Actions already taken" are CAMERA PIXELS (540 wide × 960 tall), which differ from your 0..1000 reply convention. Translate: x_reply = round(x_cam/540*1000), y_reply = round(y_cam/960*1000); and 80 camera pixels ≈ 148 of your x-units (≈83 y-units).'
      : '';
    return (
      'You are the vision brain of a robotic arm that physically operates a smartphone lying face-up under a top-down camera.\n' +
      'The attached image is a sharpened, contrast-enhanced camera photo of the phone screen with a faint BLUE COORDINATE GRID overlaid.\n' +
      (norm
        ? '- The image is 540 physical pixels WIDE and 960 TALL, but you MUST express ALL coordinates in NORMALIZED 0..1000 space (the labels printed on the blue grid show 0,100,…,1000).'
        : '- The image you see is ' +
          Math.round(AT_UPSCALE * 540) +
          ' pixels WIDE (horizontal) and ' +
          Math.round(AT_UPSCALE * 960) +
          ' pixels TALL (vertical).') +
      '\n- **COORDINATE AXES (read carefully — do NOT swap them):**\n  - **x** = HORIZONTAL axis (left ↔ right). x=0 is the LEFT edge, x=' +
      W +
      ' is the RIGHT edge. x increases as you go RIGHT.\n  - **y** = VERTICAL axis (top ↔ bottom). y=0 is the TOP edge, y=' +
      Hh +
      ' is the BOTTOM edge. y increases as you go DOWN.\n  - Numbers printed along the TOP edge are x values; numbers printed along the LEFT edge are y values.\n  - ASCII map of this image:\n    ```\n    x=0                              x=' +
      W +
      '\n    +----------------------------------+  y=0 (TOP)\n    |         ↑ y increases DOWN       |\n    |         |                        |\n    |  x increases RIGHT →             |\n    |                                  |\n    +----------------------------------+  y=' +
      Hh +
      ' (BOTTOM)\n    ```\n' +
      axisHint +
      '\n- Place the crosshair precisely on the element CENTRE.\n- **To move a tap LEFT/RIGHT, change x. To move a tap UP/DOWN, change y. Never swap them.**\n' +
      boundsLine +
      biasLine +
      '\n' +
      absHint +
      coordNote +
      '\n\nTASK TO COMPLETE:\n' +
      task +
      '\n\n' +
      (feedback || 'SYSTEM FEEDBACK: (first action)') +
      '\n\nActions already taken (most recent last):\n' +
      (actions.length ? actions.map((a, idx) => idx + 1 + '. ' + a).join('\n') : '(none yet)') +
      '\n\nGROUNDING RULES (critical — previous versions failed by tapping empty space):\n' +
      '1. READ the exact text label printed under/beside the target icon or button, and put that text in "targetLabel". Its centre pixel must be the coordinate you return.\n' +
      '2. When looking for an app icon / button / link, first enumerate every plausible candidate in "candidates": [{"label":"exact visible text","x":..,"y":..,"conf":0-1}], then set x,y to the BEST candidate.\n' +
      '3. **Folder vs app icon (CRITICAL)**: on the home screen, some icons are FOLDERS (文件夹) that contain multiple apps inside. Folder icons often have a "folder" visual style, show multiple small icons peeking out, or have a generic label like "Tools"/"工具"/"实用工具"/"工具箱". Browsers (Chrome, Chrome wheel, 网络浏览器) are INDIVIDUAL app icons — a colourful spinning wheel or blue globe, NOT inside a folder. If you tap and the screen opens a folder, you chose the WRONG icon: go back and find the REAL app icon. Never label a folder as "browser" or "浏览器".\n' +
      '4. Do NOT guess or tap from memory. If the target is not clearly VISIBLE and READABLE:\n   - on a home screen: swipe LEFT to check the next home page; swipe UP from the bottom half to open the app drawer;\n   - in the app drawer: tap the search box, use "input" to type the app name, then tap the result;\n   - if a page is loading: use "wait". Only return "fail" after trying these.\n' +
      '5. Ambiguous targets: if several apps match a generic category (e.g. "浏览器"/browser and both "网络浏览器" and Chrome are visible), prefer the system-default vendor app (the colourful Chrome wheel for browser; green bubble for SMS; blue camera for camera). Quote both labels in "thought".\n' +
      '6. **Dock vs home screen (CRITICAL)**: in a portrait phone, the bottom ~22% of the screen (y > ' +
      dockY +
      " in THIS image's " +
      (norm ? 'normalized 0..1000' : 'pixel') +
      ' space) is the fixed app dock. **The dock almost always contains Gallery/Photos, Camera, Phone, Messages — NOT browser apps like Chrome or 网络浏览器**. If you label an element as "Chrome", "browser", "浏览器", or "网络浏览器" but its y is in the dock zone (y > ' +
      dockY +
      '), you are DEFINITELY looking at the wrong icon — re-scan the MAIN home-screen area ABOVE the dock for the actual browser app icon (y ≈ ' +
      dockRange +
      '). Prefer home-screen candidates (y < ' +
      dockY +
      ') over dock candidates unless the goal explicitly asks for a dock shortcut. When multiple candidates share the same label, pick the highest (smallest y) one with conf ≥ 0.6.\n' +
      '7. Confidence: if you cannot read the label or conf < 0.6, do NOT tap — search for it per rule 4 instead.\n' +
      '8. **SELF-CORRECTION AFTER A MIS-TAP (CRITICAL)**: If you tapped a coordinate and the NEXT screen shows you opened the WRONG app/folder (e.g. you wanted "网络浏览器" but a "Tools" folder opened), your coordinate was OFF. Do NOT just go back and tap the same x again. Instead:\n   - Identify which icon you ACTUALLY hit (the wrong one that opened).\n   - Work out its position relative to your TRUE target on the home screen (e.g. "Tools is one icon to the RIGHT of 网络浏览器").\n   - A single app icon on this phone is about **' +
      iconW +
      ' ' +
      (norm ? 'normalized x-units wide in THIS image' : 'pixels wide in THIS image') +
      '**. If the wrong icon is to the RIGHT of your target, subtract ~' +
      iconW +
      ' from x; if to the LEFT, add ~' +
      iconW +
      '. Adjust y similarly if the wrong icon is above/below.\n   - Re-tap at the CORRECTED coordinate. Put the reasoning and the correction in "thought".\n' +
      '9. **Coordinate precision**: The grid labels on this image ARE accurate ' +
      (norm ? 'normalized positions' : 'pixel positions') +
      ". To read an icon's centre, find which two vertical grid lines the icon spans, and pick the midpoint. Do not round to the nearest grid line — interpolate. An icon centred between x=" +
      (norm ? 700 : 378) +
      ' and x=' +
      (norm ? 800 : 432) +
      ' has centre x≈' +
      (norm ? 750 : 405) +
      ', not ' +
      (norm ? 800 : 432) +
      '.\n' +
      '10. **ICON CENTRE vs TEXT LABEL (CRITICAL for home-screen apps)**: On the home screen, each app has a square PICTURE (the icon graphic) on top and a TEXT LABEL printed UNDER it. You MUST aim at the CENTRE OF THE SQUARE PICTURE, NOT at the text label and NOT at the combined picture+text bounding box. Long labels like "网络浏览器" (5 chars) are WIDER than the icon picture — if you use the text centre or the combined box centre, your x will be WRONG (usually shifted right onto the next icon). For keyboard keys, the letter IS centred in the key, so the letter centre = key centre — this is why keys are easier. For home-screen icons, IGNORE the text label\'s horizontal position; read only the square picture\'s centre.\n' +
      '11. **NO GRID EXTRAPOLATION (CRITICAL)**: NEVER compute a uniform grid of icon positions and fill in coordinates arithmetically (previous runs produced impossible perfect ' +
      (norm ? '170-unit' : '92px') +
      ' spacing). Home screens have varying margins and gaps. Read EACH icon\'s centre individually against the grid labels. Two icons in the same row may have different x-spacing than icons in another row. If you notice your candidate x-values form an exact arithmetic sequence, you are extrapolating — STOP and re-read each icon separately.\n' +
      '12. **KEYBOARD INPUT (CRITICAL)**: When a virtual keyboard is visible on screen and you need to enter text (URL, search query, etc.), use the "input" action with the full text string — do NOT tap individual keys one by one. The "input" action uses the arm\'s pen input method which is faster and more accurate. Only tap individual keys if "input" fails or you need a special key (backspace, enter, shift). Keyboard key taps MUST land within the KEYBOARD REGION specified above.\n' +
      '13. **TERMINATION RULE — DONE IS A VALID ACTION (CRITICAL)**: Return action="done" as soon as the goal is VISIBLY accomplished. Do NOT keep typing or tapping after the goal is met. Specifically:\n    - If the goal is to type text and that text is ALREADY VISIBLE in the input field (even if you just typed it), return "done" immediately — do NOT type it again.\n    - If you see a previous input of yours is now shown in the text field (e.g. "abcd" is now visible where it wasn\'t before), that input succeeded — return "done".\n    - NEVER type the same text twice. If the same text you just input still shows no visible change, return "done" — it is almost certainly already there.\n    - If you see the text you want already in the input field BEFORE any action, return "done" immediately — don\'t re-type it.\n' +
      '14. **TEXT IN INPUT FIELDS IS NOT TAPPABLE**: Text that appears inside an input field/search box/browser URL bar is NOT a clickable UI element. Never set targetLabel to text you see inside an input field. If the text is already there, the goal is done — return action="done".\n' +
      '\nDecide the SINGLE next physical action. Return STRICT JSON only (no markdown):\n{\n "thought": "what screen this is, the exact label you read, and why this action",\n "targetLabel": "exact on-screen text under the target, or \'\'",\n "candidates": [{"label":"", "x":0, "y":0, "conf":0.0}],\n "action": "tap" | "longPress" | "swipe" | "input" | "navKey" | "wait" | "done" | "fail",\n "x": 0, "y": 0,\n "x2": 0, "y2": 0,\n "ms": 0,\n "text": "",\n "key": "back",\n "message": ""\n}\nField rules:\n- tap: x,y = centre of the labelled element.\n- longPress: x,y + ms (400-3000).\n- swipe: x,y = finger start, x2,y2 = end (home-page paging = horizontal drag across the middle; app drawer = drag from bottom to top).\n- input: text typed via the on-screen Kafan IME — ONLY when a text field is focused and the keyboard is visible.\n- navKey: key = back / home / menu.\n- wait: ms to wait for loading/animation, max 5000.\n- done: goal VISIBLY accomplished (message = proof). fail: blocked even after search (message = what is on screen).\n' +
      (norm
        ? '- ALL coordinate fields (x,y,x2,y2 and every candidate x,y) are NORMALIZED INTEGERS 0..1000 on both axes. Never output pixel numbers larger than 1000.'
        : '') +
      '\nUse the fewest actions; re-read the grid every round.'
    );
  }

  // ===== AI 调用（15508-15541）=================================================
  async function atCallGemini(prompt, imageUrl, retries = 2, timeoutMs = 45000) {
    if (!imageUrl) {
      throw new Error(zh() ? '摄像头未开启/无画面' : 'no camera frame');
    }
    logLine('info', '[AI-Task] PROMPT head: ' + prompt.slice(0, 400).replace(/\n/g, ' '));
    let lastErr = null;
    for (let attempt = 1; attempt <= retries; attempt++) {
      logLine('info', '[AI-Task] → Gemini call attempt ' + attempt + '/' + retries);
      try {
        const res = await App.atvision.atTimeout(
          App.ai.callGeminiJson(prompt, imageUrl),
          timeoutMs,
          'gemini attempt ' + attempt
        );
        logLine('info', '[AI-Task] ← Gemini returned OK');
        return res;
      } catch (e) {
        lastErr = e;
        logLine('warn', '[AI-Task] Gemini attempt ' + attempt + ' failed: ' + e.message);
        if (attempt < retries) {
          await App.atvision.atSleep(600);
        }
      }
    }
    throw lastErr;
  }

  async function atCallAction(goal, history, frameUrl, feedback) {
    return atCallGemini(atSysPrompt(goal, history, feedback), frameUrl);
  }

  // ===== 动作描述（15542-15614）================================================
  function atDescribeAction(a) {
    const isZh = zh();
    switch (a.action) {
      case 'tap':
        if (isZh) {
          return '点击 (' + a.x + ', ' + a.y + ')';
        } else {
          return 'tap (' + a.x + ', ' + a.y + ')';
        }
      case 'longPress':
        if (isZh) {
          return '长按 (' + a.x + ', ' + a.y + ') ' + a.ms + 'ms';
        } else {
          return 'long-press (' + a.x + ', ' + a.y + ') ' + a.ms + 'ms';
        }
      case 'swipe':
        if (isZh) {
          return '滑动 (' + a.x + ',' + a.y + ')→(' + a.x2 + ',' + a.y2 + ')';
        } else {
          return 'swipe (' + a.x + ',' + a.y + ')→(' + a.x2 + ',' + a.y2 + ')';
        }
      case 'input':
        if (isZh) {
          return '输入 "' + a.text + '"';
        } else {
          return 'input "' + a.text + '"';
        }
      case 'navKey':
        if (isZh) {
          return '导航键 ' + a.key;
        } else {
          return 'nav ' + a.key;
        }
      case 'wait':
        if (isZh) {
          return '等待 ' + a.ms + 'ms';
        } else {
          return 'wait ' + a.ms + 'ms';
        }
      case 'done':
        if (isZh) {
          return '✓ 完成：' + (a.message || '');
        } else {
          return '✓ done: ' + (a.message || '');
        }
      case 'fail':
        if (isZh) {
          return '✗ 失败：' + (a.message || '');
        } else {
          return '✗ fail: ' + (a.message || '');
        }
      default:
        return a.action;
    }
  }

  // ===== 主循环（15615-16567）==================================================
  async function atRunGoal(goal) {
    if (!state.at) state.at = {};
    const at = state.at;
    const history = [];
    let prevFrame = null;
    let lastActionKind = '';
    let lastTapPos = null;
    let lastInputText = '';
    let inputNoChangeStreak = 0;
    let repeatStreak = 0;
    let samePosHitStreak = 0;
    let waitStreak = 0;
    let stallStreak = 0;
    let pendingFeedback = '';
    const wrongTaps = [];

    logLine('info', '[AI-Task] runGoal: goal="' + goal + '"');
    try {
      logLine('info', '[AI-Task] → centre (home)');
      const r = await App.run('centre');
      logLine('info', '[AI-Task] centre result=' + JSON.stringify(r));
    } catch (e) {
      logLine('error', '[AI-Task] centre THREW: ' + (e && e.message) + '\n' + (e && e.stack));
      return 'error';
    }
    state.atTableFd = null;
    at._tableRebuilds = 0;
    try {
      await App.atvision.atSleep(600);
      const frame0 = await App.atvision.atWaitStable();
      if (frame0) {
        logLine('info', '[AI-Task] → auto-inspect (pre-run, building element table)');
        const table = await buildInspectTable(frame0);
        state.atTableFd = frame0;
        state.atMarkers = table.elements.map((el, idx) => ({
          n: idx + 1,
          x: atClamp(el.x, state.resW),
          y: atClamp(el.y, state.resH),
          label: el.label || '',
          unverified: !!el.unverified,
          until: Date.now() + 120000,
        }));
        table.elements.forEach((el, idx) => {
          logLine(
            'info',
            '[AI-Task] inspect#' +
              (idx + 1) +
              ' label="' +
              (el.label || '?') +
              '" type=' +
              (el.type || '?') +
              ' cam=(' +
              Math.round(el.x) +
              ',' +
              Math.round(el.y) +
              ') conf=' +
              (el.conf ?? '?')
          );
        });
        logLine(
          'ok',
          '[AI-Task] 识别表建好: ' + (table.screen || '') + ' — ' + table.elements.length + ' 元素'
        );
        chatAdd(
          'sys',
          zh()
            ? '已识别当前画面 ' + table.elements.length + ' 个可点元素（含逐行精修），AI 将按名称查表点击。'
            : 'Recognized ' +
              table.elements.length +
              ' tappable elements (with per-row refine). AI will tap by name from the table.'
        );
      }
    } catch (e) {
      logLine('warn', '[AI-Task] auto-inspect failed: ' + e.message);
    }

    const maxIter = Number(state.atMaxIter) > 0 ? Number(state.atMaxIter) : AT_MAX_ITERS;
    for (let i = 0; i < maxIter; i++) {
      if (at.cancel) {
        return 'aborted';
      }
      if (state.atRunningCancel && state.atRunningCancel()) {
        return 'aborted';
      }
      at.iter = i + 1;
      if (stallStreak >= 3) {
        logLine(
          'warn',
          '[AI-Task] r' + (i + 1) + ' 已连续 ' + stallStreak + ' 轮无有效动作 → 强制 navKey=home 回主屏'
        );
        chatAdd(
          'ai',
          zh()
            ? '连续 ' +
              stallStreak +
              ' 轮所有提议都被拒绝或原地等待，系统强制按 Home 键回到主屏，请重新在主屏上找目标。'
            : stallStreak +
              ' stalled rounds — system pressed HOME for you. Re-locate the target on the home screen.',
          'failact'
        );
        const field = NAV_FIELD.home;
        if (field) {
          try {
            const r = await App.run('navKey', { field });
            logLine('info', '[AI-Task] r' + (i + 1) + ' 强制 home result=' + JSON.stringify(r));
          } catch (e) {
            logLine('warn', '[AI-Task] r' + (i + 1) + ' 强制 home 失败: ' + e.message);
          }
        }
        wrongTaps.length = 0;
        at._wrongTapBlockStreak = 0;
        at._refineFailStreak = 0;
        waitStreak = 0;
        stallStreak = 0;
        lastActionKind = '';
        lastTapPos = null;
        pendingFeedback =
          'SYSTEM FEEDBACK: you failed to make any valid progress for 3 rounds (all taps rejected or repeated waits) — the system pressed HOME for you. The phone is NOW on the home screen. Look at the CURRENT image carefully, find the target icon, give a PRECISE coordinate AND a non-empty targetLabel (the icon\'s exact name).';
        history.push('FORCED navKey:home (stalled 3 rounds)');
        await App.atvision.atSleep(1200);
        continue;
      }
      logLine('info', '[AI-Task] r' + (i + 1) + ' → atWaitStable');
      const frame = await App.atvision.atWaitStable();
      if (at.cancel) {
        return 'aborted';
      }
      if (!frame) {
        logLine('error', '[AI-Task] r' + (i + 1) + ' atWaitStable returned null ImageData → abort');
        return 'error';
      }
      logLine('info', '[AI-Task] r' + (i + 1) + ' stable frame ' + frame.width + 'x' + frame.height);
      let feedback = 'SYSTEM FEEDBACK: (first action)';
      if (prevFrame && lastActionKind) {
        const diff = App.atvision.atFrameDiff(prevFrame, frame);
        if (diff >= 2.5) {
          repeatStreak = 0;
          inputNoChangeStreak = 0;
          const wasTap = lastActionKind === 'tap' || lastActionKind === 'longPress';
          let samePosHit = false;
          if (wasTap && lastTapPos && at._lastTapPos) {
            samePosHit = Math.hypot(lastTapPos.x - at._lastTapPos.x, lastTapPos.y - at._lastTapPos.y) < 30;
          }
          if (wasTap && lastTapPos) {
            at._lastTapPos = { x: lastTapPos.x, y: lastTapPos.y };
          } else if (!wasTap) {
            at._lastTapPos = null;
          }
          if (samePosHit) {
            samePosHitStreak++;
          } else {
            samePosHitStreak = 0;
          }
          feedback =
            'SYSTEM FEEDBACK: your previous ' +
            lastActionKind +
            ' at camera-pixel (x=' +
            (lastTapPos ? lastTapPos.x : '?') +
            ', y=' +
            (lastTapPos ? lastTapPos.y : '?') +
            ') CHANGED the screen (frame diff ' +
            diff.toFixed(1) +
            '%).' +
            (wasTap
              ? ' Look at the current screen: did you open the CORRECT app for the goal, or the WRONG one (e.g. a folder or a different app)?' +
                (samePosHitStreak >= 1
                  ? ' **WARNING: you tapped almost the SAME coordinate (x=' +
                    lastTapPos.x +
                    ', y=' +
                    lastTapPos.y +
                    ') ' +
                    (samePosHitStreak + 1) +
                    ' time(s) in a row and each time it opened a DIFFERENT app than your goal. You are NOT following rule 8 (self-correction). Re-read rule 8 now: identify which wrong icon you actually hit, work out its position relative to your TRUE target on the home screen, and CORRECT the coordinate. Remember: x is HORIZONTAL (left-right), y is VERTICAL (up-down). If the wrong icon is to the RIGHT of your target, DECREASE x by ~80. If to the LEFT, INCREASE x by ~80. If above/below, adjust y by ~80 instead. Do NOT tap (x=' +
                    lastTapPos.x +
                    ', y=' +
                    lastTapPos.y +
                    ') again — change x or y by at least 60.'
                  : ' If wrong, your tap coordinate was OFF — identify the wrong icon\'s position relative to your TRUE target and CORRECT the coordinate. Remember: x is HORIZONTAL (left-right), y is VERTICAL (up-down). If the wrong icon is to the RIGHT of your target, DECREASE x by ~80; if to the LEFT, INCREASE x by ~80. Do NOT tap the same coordinate again.')
              : ' Verify progress toward the goal.');
        } else if (lastActionKind === 'input') {
          inputNoChangeStreak++;
          if (inputNoChangeStreak >= 1) {
            feedback =
              'SYSTEM FEEDBACK: your previous input of "' +
              lastInputText +
              '" produced NO visible change for the SECOND time in a row (frame diff ' +
              diff.toFixed(1) +
              '%). **The text "' +
              lastInputText +
              '" is ALREADY in the input field or the goal is ALREADY accomplished.** Do NOT type "' +
              lastInputText +
              '" again. Look at the text field on screen — does it already contain "' +
              lastInputText +
              '"? If yes, return action="done" with message="text already present". If no, the input method may have rejected it — try a different approach (e.g. tap the keyboard keys individually, or press Enter/Search if the text is already correct).';
          } else {
            feedback =
              'SYSTEM FEEDBACK: your previous input of "' +
              lastInputText +
              '" produced little visible change (frame diff ' +
              diff.toFixed(1) +
              '%). This usually means the text was already present in the input field or the IME rejected it. Look at the current screen — does the input field already contain "' +
              lastInputText +
              '"? If yes, the goal may be ALREADY accomplished — return action="done". If not, consider whether the text is actually visible in the field, or try tapping Enter/Search to submit.';
          }
        } else if (lastActionKind === 'navKey') {
          feedback =
            'SYSTEM FEEDBACK: your previous navKey press produced NO visible change (frame diff ' +
            diff.toFixed(1) +
            '%). This may mean the key press was absorbed by a dialog. Try a different key or tap the dialog\'s action button.';
        } else if (lastActionKind === 'wait') {
          feedback =
            'SYSTEM FEEDBACK: after waiting, the screen still shows the same content. Proceed with your intended action — do NOT wait again.';
        } else {
          if (lastActionKind === 'tap' || lastActionKind === 'longPress') {
            repeatStreak++;
          }
          samePosHitStreak = 0;
          at._lastTapPos = null;
          feedback =
            'SYSTEM FEEDBACK: your previous ' +
            lastActionKind +
            ' at (' +
            (lastTapPos ? lastTapPos.x + ',' + lastTapPos.y : '?') +
            ') produced NO visible change (frame diff ' +
            diff.toFixed(1) +
            '%) — you missed the target. Do NOT tap the same coordinate again. Re-read the label, choose a DIFFERENT candidate, or swipe / search instead.';
        }
        logLine(
          'info',
          '[AI-Task] r' +
            (i + 1) +
            ' frameDiff=' +
            diff.toFixed(1) +
            '% after ' +
            lastActionKind +
            ' repeatStreak=' +
            repeatStreak +
            ' samePosHitStreak=' +
            samePosHitStreak
        );
      }
      if (pendingFeedback) {
        feedback = pendingFeedback + '\n' + feedback;
        pendingFeedback = '';
      }
      const frameUrl = App.atvision.atFrameToDataUrl(frame);
      prevFrame = frame;
      if (wrongTaps.length > 0) {
        let mem;
        if (aiNormCoords()) {
          const list = wrongTaps
            .map(
              (p, idx) =>
                '#' +
                (idx + 1) +
                ' (x=' +
                Math.round((p.x / 540) * 1000) +
                ', y=' +
                Math.round((p.y / 960) * 1000) +
                ')'
            )
            .join('; ');
          mem =
            '\n\n**WRONG-TAP MEMORY (do NOT repeat these — they opened the WRONG app):** You previously tapped ' +
            list +
            ' (coordinates in YOUR 0..1000 reply space) and each time it opened a DIFFERENT app than your goal. A single app icon is ~148 x-units wide × ~83 y-units tall in your 0..1000 space. To correct, you MUST shift your tap coordinate by AT LEAST one full icon width (~148 x-units) away from each wrong position — shifting by less will land you back on the same wrong icon. If the wrong icon was to the RIGHT of your true target, decrease x by ≥148; if to the LEFT, increase x by ≥148; if above/below, adjust y by ≥83.';
        } else {
          const list = wrongTaps.map((p, idx) => '#' + (idx + 1) + ' (x=' + p.x + ', y=' + p.y + ')').join('; ');
          mem =
            '\n\n**WRONG-TAP MEMORY (do NOT repeat these — they opened the WRONG app):** You previously tapped ' +
            list +
            ' and each time it opened a DIFFERENT app than your goal. A single app icon is ~80px wide × ~80px tall. To correct, you MUST shift your tap coordinate by AT LEAST one full icon width (~80px) away from each wrong position — shifting by less than 80px will land you back on the same wrong icon. If the wrong icon was to the RIGHT of your true target, decrease x by ≥80; if to the LEFT, increase x by ≥80; if above/below, adjust y by ≥80.';
        }
        feedback = (feedback || '') + mem;
      }
      if (feedback && feedback !== 'SYSTEM FEEDBACK: (first action)') {
        logLine('info', '[AI-Task] r' + (i + 1) + ' FEEDBACK: ' + feedback.slice(0, 300));
      }
      let decision;
      try {
        decision = await atCallAction(goal, history, frameUrl, feedback);
      } catch (e) {
        chatAdd('ai', (zh() ? 'AI 识别失败：' : 'AI error: ') + e.message, 'fail');
        logLine('error', '[AI-Task] ' + e.message);
        return 'error';
      }
      if (aiNormCoords() && frameUrl) {
        await App.atvision.atQdbg('action_r' + (i + 1), frameUrl, null);
      }
      decision = decision || {};
      App.atvision.atQwenActionToCam(decision);
      logLine(
        'info',
        '[AI-Task] r' +
          (i + 1) +
          ' raw JSON keys=[' +
          Object.keys(decision).join(',') +
          '] action="' +
          (decision.action || '') +
          '" x=' +
          decision.x +
          ' y=' +
          decision.y +
          ' thought=' +
          (decision.thought || '').slice(0, 200)
      );
      try {
        const actLower = String(decision.action || '').toLowerCase();
        decision.action = actLower;
        const invalidAct =
          !decision.action ||
          ['tap', 'longpress', 'swipe', 'input', 'navkey', 'wait', 'done', 'fail'].indexOf(
            decision.action
          ) === -1;
        if (invalidAct && Array.isArray(decision.candidates) && decision.candidates.length) {
          const c0 = decision.candidates[0];
          if (Number.isFinite(+c0.x) && Number.isFinite(+c0.y)) {
            logLine(
              'warn',
              '[AI-Task] r' +
                (i + 1) +
                ' action="' +
                (decision.action || '(missing)') +
                '" — 用候选#1 "' +
                (c0.label || '?') +
                '" (' +
                c0.x +
                ',' +
                c0.y +
                ') 补成 tap'
            );
            decision.action = 'tap';
            decision.x = +c0.x;
            decision.y = +c0.y;
            if (!decision.targetLabel) {
              decision.targetLabel = String(c0.label || '');
            }
          }
        }
        if (
          !decision.action ||
          ['tap', 'longpress', 'swipe', 'input', 'navkey', 'wait', 'done', 'fail'].indexOf(
            decision.action
          ) === -1
        ) {
          logLine(
            'warn',
            '[AI-Task] r' +
              (i + 1) +
              ' 无法判定动作，要求模型重答：原始JSON=' +
              JSON.stringify(decision).slice(0, 200)
          );
          pendingFeedback =
            'SYSTEM FEEDBACK: your reply did NOT include a valid "action" field — please reply again with a strict JSON including action=tap/longPress/swipe/input/navKey/wait/done/fail. Make ONE physical decision. Your previous candidates were: ' +
            JSON.stringify(decision.candidates || []).slice(0, 300);
          if (history.length > 0) {
            history.pop();
          }
          await App.atvision.atSleep(400);
          continue;
        }
        if (decision.action === 'done') {
          chatAdd('ai', decision.thought || (zh() ? '任务已完成。' : 'Task completed.'), 'done');
          if (decision.message) {
            chatAdd('ai', decision.message, 'done');
          }
          logLine('ok', '[AI-Task] done: ' + (decision.message || ''));
          return 'done';
        }
        if (decision.action === 'fail') {
          chatAdd(
            'ai',
            (decision.thought ? decision.thought + '\n' : '') +
              (decision.message || (zh() ? 'AI 判定无法完成。' : 'AI reported failure.')),
            'fail'
          );
          logLine('warn', '[AI-Task] fail: ' + (decision.message || ''));
          return 'fail';
        }
        if (decision.thought) {
          chatAdd('ai', decision.thought, null);
        }
        if (
          ['tap', 'longpress', 'swipe'].indexOf(decision.action) !== -1 &&
          Array.isArray(decision.candidates) &&
          decision.candidates.length >= 1
        ) {
          const maxCandX = decision.candidates.reduce((m, c) => Math.max(m, +c.x || 0), 0);
          const upscaled = maxCandX > state.resW * 1.2;
          const dockY = upscaled ? Math.round(1123.2) : Math.round(state.resH * 0.78);
          const labelKey = String(decision.targetLabel || '').trim();
          const kb = App.atvision.atKbBounds();
          const inKb = (cx, cy) => {
            if (!kb) {
              return false;
            }
            const scale = upscaled ? AT_UPSCALE : 1;
            const x = cx / scale;
            const y = cy / scale;
            return x >= kb.x1 - 15 && x <= kb.x2 + 15 && y >= kb.y1 - 10 && y <= kb.y2 + 10;
          };
          let cands = decision.candidates.filter((c) => {
            const label = String(c.label || '').trim();
            return label && (label === labelKey || (labelKey && label.indexOf(labelKey) >= 0));
          });
          if (cands.length === 0) {
            cands = decision.candidates.slice();
          }
          cands.sort((a, b) => {
            const aDock = +a.y >= dockY && !inKb(+a.x, +a.y) ? 1 : 0;
            const bDock = +b.y >= dockY && !inKb(+b.x, +b.y) ? 1 : 0;
            if (aDock !== bDock) {
              return aDock - bDock;
            }
            const aConf = Number(a.conf ?? 0);
            const bConf = Number(b.conf ?? 0);
            if (Math.abs(aConf - bConf) > 0.05) {
              return bConf - aConf;
            }
            return +a.y - +b.y;
          });
          const best = cands[0];
          const dist = (c) =>
            Math.hypot((+c.x || 0) - (+decision.x || 0), (+c.y || 0) - (+decision.y || 0));
          const nearest = cands.reduce((m, c) => (dist(c) < dist(m) ? c : m), best);
          const nearestDock = nearest && +nearest.y >= dockY && !inKb(+nearest.x, +nearest.y);
          const modelInKb = inKb(+decision.x, +decision.y);
          const bestInKb = inKb(+best.x, +best.y);
          const keepModel = (modelInKb && !bestInKb) || (nearest && dist(nearest) <= 70 && !nearestDock);
          if (best && keepModel && (+best.x !== +decision.x || +best.y !== +decision.y)) {
            logLine(
              'info',
              '[AI-Task] r' +
                (i + 1) +
                ' 候选选优：保留模型显式选择 (' +
                decision.x +
                ',' +
                decision.y +
                ')' +
                (modelInKb ? ' [键盘键]' : '') +
                '，不替换为 "' +
                (best.label || '?') +
                '" (' +
                best.x +
                ',' +
                best.y +
                ')'
            );
          } else if (best && (+best.x !== +decision.x || +best.y !== +decision.y)) {
            logLine(
              'info',
              '[AI-Task] r' +
                (i + 1) +
                ' 候选选优：模型选 (' +
                decision.x +
                ',' +
                decision.y +
                ') → 改为 "' +
                (best.label || '?') +
                '" (' +
                best.x +
                ',' +
                best.y +
                ') dockY=' +
                dockY +
                (inKb(+best.x, +best.y) ? ' [键盘区内]' : '')
            );
            decision.x = +best.x;
            decision.y = +best.y;
            decision.rawX = +best.x;
            decision.rawY = +best.y;
          }
        }
        const normInfo = App.atvision.atNormalizePts(decision);
        if (decision.targetLabel) {
          const [mmx, mmy] = px2mmLocal(atClamp(decision.x, state.resW), atClamp(decision.y, state.resH));
          logLine(
            'info',
            '[AI-Task] r' +
              (i + 1) +
              ' target="' +
              decision.targetLabel +
              '" raw=(' +
              decision.rawX +
              ',' +
              decision.rawY +
              ') space=' +
              (normInfo.norm1000 ? 'norm1000' : normInfo.up ? '810x1440' : '540x960') +
              ' cam=(' +
              atClamp(decision.x, state.resW) +
              ',' +
              atClamp(decision.y, state.resH) +
              ') mm=(' +
              mmx.toFixed(1) +
              ',' +
              mmy.toFixed(1) +
              ')'
          );
        }
        let actOk = true;
        let postSleep = 900;
        let acted = false;
        if (decision.action === 'tap' || decision.action === 'longPress') {
          decision.x = atClamp(decision.x, state.resW);
          decision.y = atClamp(decision.y, state.resH);
          if (repeatStreak >= 2 && lastTapPos && Math.hypot(decision.x - lastTapPos.x, decision.y - lastTapPos.y) < 25) {
            chatAdd(
              'ai',
              zh()
                ? 'AI 已连续点 (' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') 附近且屏幕毫无反应，已暂停以免乱点。请把要求说得更具体（带上图标下方的文字，例如“点‘网络浏览器’”），或先点「识别画面元素」确认。'
                : 'Repeated tap near (' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') with no screen change — blocked. Rephrase with the exact icon label or use Inspect first.',
              'fail'
            );
            return 'fail';
          }
          const glass = state.cfg && state.cfg['手机屏幕像素区域'];
          if (
            Array.isArray(glass) &&
            glass.length === 4 &&
            (decision.x < glass[0] - 8 ||
              decision.x > glass[2] + 8 ||
              decision.y < glass[1] - 8 ||
              decision.y > glass[3] + 8)
          ) {
            chatAdd(
              'ai',
              zh()
                ? '坐标 (' + decision.x + ',' + decision.y + ') 在手机屏幕外，已要求 AI 重看网格。'
                : '(' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') is outside the phone glass — asking the AI to re-read the grid.',
              'failact'
            );
            history.push(
              'tap@(' +
                decision.x +
                ',' +
                decision.y +
                ') REJECTED: outside screen glass [' +
                glass[0] +
                ',' +
                glass[1] +
                ',' +
                glass[2] +
                ',' +
                glass[3] +
                ']'
            );
            pendingFeedback =
              'SYSTEM FEEDBACK: your proposed tap (' +
              decision.x +
              ',' +
              decision.y +
              ') is OUTSIDE the phone glass and was NOT executed. Re-read the grid and the bounds, and answer with an in-screen coordinate or search for the target.';
            lastActionKind = '';
            await App.atvision.atSleep(400);
            continue;
          }
          const targetTrim = String(decision.targetLabel || '').trim();
          if (targetTrim) {
            if (state.atTableFd && frame && App.atvision.atFrameDiff(state.atTableFd, frame) > 4) {
              logLine('info', '[AI-Task] r' + (i + 1) + ' 画面较建表时变化 >4% → 识别表作废');
              state.atMarkers = [];
              state.atTableFd = null;
            }
            if ((!state.atMarkers || !state.atMarkers.length) && (at._tableRebuilds || 0) < 2) {
              at._tableRebuilds = (at._tableRebuilds || 0) + 1;
              chatAdd('sys', zh() ? '— 识别表为空，正在现场重建… —' : '— rebuilding element table… —');
              try {
                const table = await buildInspectTable(frame);
                state.atTableFd = frame;
                state.atMarkers = table.elements.map((el, idx) => ({
                  n: idx + 1,
                  x: atClamp(el.x, state.resW),
                  y: atClamp(el.y, state.resH),
                  label: el.label || '',
                  unverified: !!el.unverified,
                  until: Date.now() + 120000,
                }));
                logLine(
                  'ok',
                  '[AI-Task] r' + (i + 1) + ' 识别表重建: ' + table.elements.length + ' 元素'
                );
              } catch (e) {
                logLine('warn', '[AI-Task] r' + (i + 1) + ' 识别表重建失败: ' + e.message);
              }
            }
            const matches = (state.atMarkers || []).filter(
              (m) =>
                m.label &&
                (m.label === targetTrim ||
                  (targetTrim.length >= 2 && m.label.includes(targetTrim)) ||
                  (m.label.length >= 2 && targetTrim.includes(m.label)))
            );
            const sorted = [...matches].sort(
              (a, b) => (a.unverified ? 1 : 0) - (b.unverified ? 1 : 0)
            );
            const hit = sorted.find(
              (m) => !wrongTaps.some((p) => Math.abs(p.x - m.x) < 15 && Math.abs(p.y - m.y) < 15)
            );
            if (hit) {
              logLine(
                'info',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 查表命中: "' +
                  targetTrim +
                  '" → #' +
                  hit.n +
                  ' "' +
                  hit.label +
                  '" (' +
                  hit.x +
                  ',' +
                  hit.y +
                  ')' +
                  (hit.unverified ? ' [未验证]' : '') +
                  ' [AI 原读数 (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ')]'
              );
              decision.x = Math.round(hit.x);
              decision.y = Math.round(hit.y);
              decision._fromTable = true;
            } else if (matches.length) {
              logLine(
                'info',
                '[AI-Task] r' +
                  (i + 1) +
                  ' "' +
                  targetTrim +
                  '" 的表内候选都点错过 → 沿用 AI 坐标 (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ')'
              );
            } else {
              logLine(
                'info',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 查表未命中 "' +
                  targetTrim +
                  '"（表 ' +
                  (state.atMarkers ? state.atMarkers.length : 0) +
                  ' 项）→ 用 AI 坐标 (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ') 走精修'
              );
            }
          }
          const kb = App.atvision.atKbBounds();
          if (kb) {
            logLine(
              'info',
              '[AI-Task] 键盘校验: tap=(' + decision.x + ',' + decision.y + ') kb=' + JSON.stringify(kb)
            );
            if (decision.y >= kb.y1 - 10 && decision.y <= kb.y2 + 10) {
              if (decision.x < kb.x1 - 15 || decision.x > kb.x2 + 15) {
                logLine(
                  'warn',
                  '[AI-Task] r' +
                    (i + 1) +
                    ' 键盘区域拦截: tap y=' +
                    decision.y +
                    ' 在键盘 y[' +
                    kb.y1 +
                    '..' +
                    kb.y2 +
                    '] 内但 x=' +
                    decision.x +
                    ' 超出键盘 x[' +
                    kb.x1 +
                    '..' +
                    kb.x2 +
                    ']'
                );
                chatAdd(
                  'ai',
                  zh()
                    ? '坐标 (' +
                        decision.x +
                        ',' +
                        decision.y +
                        ') 的 y 在键盘区域内但 x 超出了键盘范围 [' +
                        kb.x1 +
                        '..' +
                        kb.x2 +
                        ']。如果你想点键盘按键，x 必须在键盘框内（橙色虚线框）。建议改用 input 动作输入完整文字。'
                    : 'Tap y=' +
                        decision.y +
                        ' is within keyboard y-range but x=' +
                        decision.x +
                        ' is outside keyboard x-range [' +
                        kb.x1 +
                        '..' +
                        kb.x2 +
                        ']. If targeting a key, x must be inside the keyboard rectangle (orange dashed). Consider using the "input" action instead.',
                  'failact'
                );
                history.push(
                  'tap@(' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') REJECTED: x outside keyboard region [' +
                    kb.x1 +
                    '..' +
                    kb.x2 +
                    ']'
                );
                pendingFeedback =
                  'SYSTEM FEEDBACK: your tap at (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ') has y inside the keyboard region [y ' +
                  kb.y1 +
                  '..' +
                  kb.y2 +
                  '] but x=' +
                  decision.x +
                  ' is OUTSIDE the keyboard x-range [' +
                  kb.x1 +
                  '..' +
                  kb.x2 +
                  ']. That point is NOT on a keyboard key. Re-read the grid: keyboard keys are inside the ORANGE DASHED RECTANGLE. Better yet, use the "input" action with the full text string instead of tapping individual keys.';
                lastActionKind = '';
                await App.atvision.atSleep(400);
                continue;
              }
            }
          }
          const glass2 = state.cfg && state.cfg['手机屏幕像素区域'];
          if (
            Array.isArray(glass2) &&
            glass2.length === 4 &&
            (decision.action === 'tap' || decision.action === 'longPress' || decision.action === 'swipe')
          ) {
            const margin = 10;
            const pts =
              decision.action === 'swipe'
                ? [[decision.x, decision.y], [decision.x2, decision.y2]]
                : [[decision.x, decision.y]];
            const out = pts.find(
              ([px, py]) =>
                !(px >= glass2[0] - margin) ||
                !(px <= glass2[2] + margin) ||
                !(py >= glass2[1] - margin) ||
                !(py <= glass2[3] + margin)
            );
            if (out) {
              logLine(
                'warn',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 玻璃边界拦截: (' +
                  out[0] +
                  ',' +
                  out[1] +
                  ') 超出玻璃 [' +
                  glass2[0] +
                  ',' +
                  glass2[1] +
                  ']-[' +
                  glass2[2] +
                  ',' +
                  glass2[3] +
                  ']'
              );
              chatAdd(
                'ai',
                zh()
                  ? '坐标 (' +
                      out[0] +
                      ',' +
                      out[1] +
                      ') 在屏幕玻璃范围 [' +
                      glass2[0] +
                      ',' +
                      glass2[1] +
                      ']-[' +
                      glass2[2] +
                      ',' +
                      glass2[3] +
                      '] 之外——那是边框不是屏幕。你的读数向右/下漂移了，请以绿色虚线框为屏幕边界重新读坐标。'
                  : '(' +
                      out[0] +
                      ',' +
                      out[1] +
                      ') is OUTSIDE the phone glass [' +
                      glass2[0] +
                      ',' +
                      glass2[1] +
                      ']-[' +
                      glass2[2] +
                      ',' +
                      glass2[3] +
                      "] — that's the bezel. Your reading drifted; re-read using the green dashed rectangle as the screen boundary.",
                'failact'
              );
              history.push(
                'tap@(' + decision.x + ',' + decision.y + ') REJECTED: outside glass bounds'
              );
              pendingFeedback =
                'SYSTEM FEEDBACK: your coordinate (' +
                out[0] +
                ',' +
                out[1] +
                ') in camera pixels is OUTSIDE the phone glass x[' +
                glass2[0] +
                '..' +
                glass2[2] +
                '] y[' +
                glass2[1] +
                '..' +
                glass2[3] +
                ']. That point is on the physical bezel — NO icon can be there. The green dashed rectangle drawn on the image IS the screen edge. Your readings drift rightward and accumulate over columns (spacing overestimate). RE-COMPUTE: the glass is ' +
                (glass2[2] - glass2[0]) +
                'px wide; divide it by the number of columns you see to get the true column spacing, and anchor each column from the LEFT glass edge inward. This tap was NOT executed.';
              lastActionKind = '';
              await App.atvision.atSleep(400);
              continue;
            }
          }
          const dockZone = Math.round(state.resH * 0.78);
          const goalMentionsDock = goal && /\bdock\b|底部栏|dock栏|固定栏/i.test(goal);
          const kb2 = App.atvision.atKbBounds();
          const inKb2 =
            kb2 &&
            decision.x >= kb2.x1 - 15 &&
            decision.x <= kb2.x2 + 15 &&
            decision.y >= kb2.y1 - 10 &&
            decision.y <= kb2.y2 + 10;
          if (!decision._fromTable && !goalMentionsDock && !inKb2 && decision.y >= dockZone) {
            chatAdd(
              'ai',
              zh()
                ? '坐标 (' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') 落在底部 dock 栏（常放相册/相机），你说要找"' +
                    (decision.targetLabel || '目标') +
                    '"但它大概率在主屏区。请往上看主屏页面重新选。'
                : '(' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') is in the bottom dock bar (where Gallery/Photos usually lives). You labelled it "' +
                    (decision.targetLabel || 'target') +
                    "\" but it's probably on the main home screen higher up. Re-scan.",
              'failact'
            );
            history.push(
              'tap@(' + decision.x + ',' + decision.y + ') REJECTED: dock zone (y>=' + dockZone + ') — wrong icon'
            );
            pendingFeedback =
              'SYSTEM FEEDBACK: your tap at camera-pixel (' +
              decision.x +
              ',' +
              decision.y +
              ') is in the bottom dock zone (y >= ' +
              dockZone +
              '). The dock usually contains Gallery/Photos/Camera shortcuts. You labelled it "' +
              (decision.targetLabel || '') +
              '" but the real ' +
              (decision.targetLabel || 'target') +
              ' icon is almost certainly higher up on the main home-screen pages. Re-read the grid and pick the CORRECT icon, or swipe to the next home page if needed. Do NOT tap the dock zone unless the goal explicitly asks for a dock shortcut.';
            lastActionKind = '';
            stallStreak++;
            await App.atvision.atSleep(400);
            continue;
          }
          const wrongHit = wrongTaps.find(
            (p) => Math.abs(decision.x - p.x) < 15 && Math.abs(decision.y - p.y) < 15
          );
          if (wrongHit) {
            at._wrongTapBlockStreak = (at._wrongTapBlockStreak || 0) + 1;
            if (at._wrongTapBlockStreak >= 3) {
              logLine(
                'warn',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 错误坐标拦截连续 ' +
                  at._wrongTapBlockStreak +
                  ' 次，降级直接执行 (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ')'
              );
              at._wrongTapBlockStreak = 0;
            } else {
              logLine(
                'warn',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 错误坐标拦截: AI 又点了 (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ')，与之前点错的 (' +
                  wrongHit.x +
                  ',' +
                  wrongHit.y +
                  ') 距离 < 15px (第' +
                  at._wrongTapBlockStreak +
                  '次)'
              );
              chatAdd(
                'ai',
                zh()
                  ? '坐标 (' +
                      decision.x +
                      ',' +
                      decision.y +
                      ') 和你之前点错过的 (' +
                      wrongHit.x +
                      ',' +
                      wrongHit.y +
                      ') 几乎完全相同。请偏移到其他位置。'
                  : '(' +
                      decision.x +
                      ',' +
                      decision.y +
                      ') is almost identical to your previous wrong tap (' +
                      wrongHit.x +
                      ',' +
                      wrongHit.y +
                      '). Please shift to a different position.',
                'failact'
              );
              history.push(
                'tap@(' +
                  decision.x +
                  ',' +
                  decision.y +
                  ') REJECTED: same as previous wrong tap (' +
                  wrongHit.x +
                  ',' +
                  wrongHit.y +
                  ')'
              );
              pendingFeedback =
                'SYSTEM FEEDBACK: your proposed tap (' +
                decision.x +
                ',' +
                decision.y +
                ') is almost identical to your PREVIOUS WRONG tap (' +
                wrongHit.x +
                ',' +
                wrongHit.y +
                ') which opened the wrong app. This was NOT executed. Choose a DIFFERENT coordinate. Look at the home screen carefully: is the icon you want to the LEFT, RIGHT, ABOVE, or BELOW the one you mistakenly tapped? Adjust accordingly.';
              lastActionKind = '';
              stallStreak++;
              await App.atvision.atSleep(400);
              continue;
            }
          } else {
            at._wrongTapBlockStreak = 0;
          }
          const wideRe = /地址|address|网址|url\b|搜索框|search bar|输入框|text ?field|编辑框/i;
          const isWide = wideRe.test(String(decision.targetLabel || ''));
          if (isWide) {
            logLine(
              'info',
              '[AI-Task] r' +
                (i + 1) +
                ' "' +
                decision.targetLabel +
                '" 为横长控件 → 跳过二次精修，直接用 AI 坐标 (' +
                decision.x +
                ',' +
                decision.y +
                ')'
            );
          }
          if (
            (decision.action === 'tap' || decision.action === 'longPress') &&
            !decision._fromTable &&
            !isWide
          ) {
            if (
              at._lastRefineRejectPos &&
              Math.hypot(
                decision.x - at._lastRefineRejectPos.x,
                decision.y - at._lastRefineRejectPos.y
              ) > 100
            ) {
              logLine(
                'info',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 新坐标 (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ') 与上次被拒 (' +
                  at._lastRefineRejectPos.x +
                  ',' +
                  at._lastRefineRejectPos.y +
                  ') 相距 >100px → 重置精修失败计数'
              );
              at._refineFailStreak = 0;
              at._lastRefineRejectPos = null;
            }
            if (at._refineFailStreak >= 2) {
              const labelTrim = String(decision.targetLabel || '').trim();
              const validMarkers = (state.atMarkers || []).filter((m) => Date.now() <= m.until);
              const marker = labelTrim
                ? validMarkers.find(
                    (m) =>
                      m.label === labelTrim ||
                      (labelTrim && m.label && m.label.indexOf(labelTrim) >= 0)
                  )
                : null;
              if (marker) {
                logLine(
                  'info',
                  '[AI-Task] r' +
                    (i + 1) +
                    ' 精修连续失败 → 用 inspect 元素 #' +
                    marker.n +
                    ' "' +
                    marker.label +
                    '" (' +
                    marker.x +
                    ',' +
                    marker.y +
                    ') 替换 AI 坐标 (' +
                    decision.x +
                    ',' +
                    decision.y +
                    ')'
                );
                decision.x = marker.x;
                decision.y = marker.y;
                at._refineFailStreak = 0;
                try {
                  const ref = await App.atvision.atRefineTap(
                    frame,
                    decision.x,
                    decision.y,
                    decision.targetLabel
                  );
                  if (ref && ref.found && (Math.abs(ref.dx) > 2 || Math.abs(ref.dy) > 2)) {
                    const adj = App.atvision.atApplyRefineDelta(
                      decision.x,
                      decision.y,
                      ref.dx,
                      ref.dy,
                      'r' + (i + 1) + ' inspect替换后'
                    );
                    if (adj.applied) {
                      logLine(
                        'info',
                        '[AI-Task] r' +
                          (i + 1) +
                          ' inspect替换后精修修正 dx=' +
                          ref.dx.toFixed(0) +
                          ' dy=' +
                          ref.dy.toFixed(0) +
                          ' → (' +
                          adj.x +
                          ',' +
                          adj.y +
                          ')'
                      );
                      decision.x = adj.x;
                      decision.y = adj.y;
                    }
                  }
                } catch (e) {
                  logLine('warn', '[AI-Task] r' + (i + 1) + ' inspect替换后精修异常: ' + e.message);
                }
              } else {
                logLine(
                  'warn',
                  '[AI-Task] r' +
                    (i + 1) +
                    ' 精修连续失败 ' +
                    at._refineFailStreak +
                    ' 次，且无 inspect 数据可用 → 拒绝执行，要求 AI 重新定位'
                );
                chatAdd(
                  'ai',
                  zh()
                    ? '精修连续 2 次拒绝你的坐标 (' +
                        decision.x +
                        ',' +
                        decision.y +
                        ')，画面上找不到"' +
                        (decision.targetLabel || '目标') +
                        '"。请彻底重新读图——你的 x=' +
                        decision.x +
                        ' 对应的图标大概率在 x=' +
                        (decision.x + 150) +
                        '~' +
                        (decision.x + 250) +
                        ' 区间，y=' +
                        decision.y +
                        ' 对应的图标大概率在 y=' +
                        (decision.y + 150) +
                        '~' +
                        (decision.y + 300) +
                        ' 区间。不要用微调，直接读正确的图标位置。'
                    : 'Refine rejected your coordinate (' +
                        decision.x +
                        ',' +
                        decision.y +
                        ') twice — "' +
                        (decision.targetLabel || 'target') +
                        '" is NOT there. Re-read the ENTIRE image — the icon is probably ~150-250px right and ~150-300px below where you looked. Do NOT nudge; read the correct position from scratch.',
                  'failact'
                );
                history.push(
                  'tap@(' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') REJECTED: refine x2 — no inspect data to recover'
                );
                stallStreak++;
                pendingFeedback =
                  'SYSTEM FEEDBACK: your coordinate (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ') for "' +
                  (decision.targetLabel || '') +
                  '" was REJECTED twice by the zoom check. There is NO element matching "' +
                  (decision.targetLabel || '') +
                  '" within 180 camera-pixels of that point. You are reading the WRONG icon. Re-scan the ENTIRE home screen carefully — look at EVERY icon, NOT just the one near (' +
                  decision.x +
                  ',' +
                  decision.y +
                  '). The correct "浏览器/browser" icon is almost certainly about 150-250px RIGHT and 150-300px BELOW your current estimate. Do NOT return a coordinate within 100px of (' +
                  decision.x +
                  ',' +
                  decision.y +
                  ') — that will be rejected again.';
                at._refineFailStreak = 0;
                lastActionKind = '';
                await App.atvision.atSleep(400);
                continue;
              }
            } else {
              try {
                const ref = await App.atvision.atRefineTap(
                  frame,
                  decision.x,
                  decision.y,
                  decision.targetLabel
                );
                if (ref && !ref.found) {
                  at._refineFailStreak = (at._refineFailStreak || 0) + 1;
                  at._lastRefineRejectPos = { x: decision.x, y: decision.y };
                  logLine(
                    'warn',
                    '[AI-Task] r' +
                      (i + 1) +
                      ' 精修: "' +
                      (decision.targetLabel || '?') +
                      '" 目标不在 (' +
                      decision.x +
                      ',' +
                      decision.y +
                      ') 附近的裁剪区内 → 拒绝执行 (连续第' +
                      at._refineFailStreak +
                      '次)'
                  );
                  chatAdd(
                    'ai',
                    zh()
                      ? '放大检查发现 (' +
                          decision.x +
                          ',' +
                          decision.y +
                          ') 附近没有"' +
                          (decision.targetLabel || '目标') +
                          '"——你的粗定位偏离了裁剪区。请重新读网格给出更接近的坐标。'
                      : 'Zoom check: "' +
                          (decision.targetLabel || 'target') +
                          '" is NOT within the crop of (' +
                          decision.x +
                          ',' +
                          decision.y +
                          '). Your coarse reading is off — re-read the grid and give a closer coordinate.',
                    'failact'
                  );
                  history.push(
                    'tap@(' +
                      decision.x +
                      ',' +
                      decision.y +
                      ') REJECTED: zoom-check target not found near this point'
                  );
                  stallStreak++;
                  pendingFeedback =
                    'SYSTEM FEEDBACK: a zoomed crop centred at your coordinate (' +
                    decision.x +
                    ',' +
                    decision.y +
                    ') does NOT contain "' +
                    (decision.targetLabel || '') +
                    '" anywhere. Your reading is more than ~180 camera-pixels away from the true icon. Look at the FULL image again: find "' +
                    (decision.targetLabel || '') +
                    '", read its row (y) FIRST against the left labels, then its column (x) against the top labels. Remember the phone glass is y in [' +
                    Math.round((state.cfg?.['手机屏幕像素区域'] || [0, 48, 0, 914])[1]) +
                    '..' +
                    Math.round((state.cfg?.['手机屏幕像素区域'] || [0, 48, 0, 914])[3]) +
                    '] camera px. This tap was NOT executed.';
                  lastActionKind = '';
                  await App.atvision.atSleep(400);
                  continue;
                }
                if (ref && ref.found) {
                  at._refineFailStreak = 0;
                }
                if (ref && (Math.abs(ref.dx) > 2 || Math.abs(ref.dy) > 2)) {
                  const adj = App.atvision.atApplyRefineDelta(
                    decision.x,
                    decision.y,
                    ref.dx,
                    ref.dy,
                    'r' + (i + 1)
                  );
                  if (adj.applied) {
                    logLine(
                      'info',
                      '[AI-Task] r' +
                        (i + 1) +
                        ' 精修: "' +
                        (decision.targetLabel || '?') +
                        '" (' +
                        decision.x +
                        ',' +
                        decision.y +
                        ') → dx=' +
                        ref.dx.toFixed(0) +
                        ' dy=' +
                        ref.dy.toFixed(0) +
                        ' → (' +
                        adj.x +
                        ',' +
                        adj.y +
                        ')'
                    );
                    decision.x = adj.x;
                    decision.y = adj.y;
                  }
                }
              } catch (e) {
                logLine('warn', '[AI-Task] r' + (i + 1) + ' 精修失败（忽略，按粗定位执行）: ' + e.message);
              }
            }
          }
          const desc = atDescribeAction(decision);
          chatAdd('ai', '', desc);
          state.atMarker = {
            kind: 'tap',
            x: decision.x,
            y: decision.y,
            until: Date.now() + 8000,
          };
          await App.atvision.atSleep(800);
          if (at.cancel) {
            break;
          }
          if (decision.action === 'tap') {
            let mm = [NaN, NaN];
            try {
              mm = px2mmLocal(decision.x, decision.y);
            } catch (_) {}
            const cfg = state.cfg || {};
            logLine(
              'info',
              '[DIAG-R] r' +
                (i + 1) +
                ' tap px=(' +
                decision.x +
                ',' +
                decision.y +
                ') → px2mmLocal=(' +
                mm[0]?.toFixed(1) +
                ',' +
                mm[1]?.toFixed(1) +
                ') imgPx=[' +
                cfg['图像中心像素'] +
                '] penMm=[' +
                cfg.触控笔中心 +
                '] ruler=[' +
                cfg['标尺卡宽高像素'] +
                ']'
            );
            const r = await App.run('tap', { px: decision.x, py: decision.y });
            logLine(
              r === false ? 'warn' : r === null ? 'error' : 'ok',
              '[AI-Task] r' +
                (i + 1) +
                ' arm.tap px=(' +
                decision.x +
                ',' +
                decision.y +
                ') → ' +
                (r === true ? 'MOVED+touched' : r === false ? 'BLOCKED by envelope' : 'NOT SENT: ' + r)
            );
            if (r === null || r === false) {
              actOk = false;
            }
          } else {
            decision.ms = Math.max(400, Math.min(3000, Number(decision.ms) || 800));
            const r = await App.run('longPressPx', { px: decision.x, py: decision.y, ms: decision.ms });
            if (r === null || r === false) {
              actOk = false;
            }
          }
          history.push(decision.action + '@(' + decision.x + ',' + decision.y + ')');
          acted = true;
        } else if (decision.action === 'swipe') {
          decision.x = atClamp(decision.x, state.resW);
          decision.y = atClamp(decision.y, state.resH);
          decision.x2 = atClamp(decision.x2, state.resW);
          decision.y2 = atClamp(decision.y2, state.resH);
          chatAdd('ai', '', atDescribeAction(decision));
          state.atMarker = {
            kind: 'swipe',
            x: decision.x,
            y: decision.y,
            x2: decision.x2,
            y2: decision.y2,
            until: Date.now() + 8000,
          };
          await App.atvision.atSleep(800);
          if (at.cancel) {
            break;
          }
          const r = await App.run('swipePx', {
            sx: decision.x,
            sy: decision.y,
            ex: decision.x2,
            ey: decision.y2,
          });
          if (r === null || r === false) {
            actOk = false;
          }
          history.push(
            'swipe(' + decision.x + ',' + decision.y + ')→(' + decision.x2 + ',' + decision.y2 + ')'
          );
          acted = true;
        } else if (decision.action === 'input') {
          const text = String(decision.text || '');
          if (!text) {
            actOk = false;
            chatAdd(
              'ai',
              zh() ? 'AI 要输入但 text 为空，跳过本轮' : 'input action missing text',
              'failact'
            );
          } else {
            chatAdd('ai', '', atDescribeAction(decision));
            const isAscii = /^[\x20-\x7e]+$/.test(text);
            let enImeOk = false;
            if (isAscii) {
              try {
                enImeOk = await App.atvision.atEnsureImeMode('en');
              } catch (e) {
                logLine('warn', '[AI-Task] IME 英文模式确保失败: ' + e.message);
              }
            }
            if (!isAscii) {
              try {
                await App.atvision.atEnsureImeMode('zh');
              } catch (e) {
                logLine('warn', '[AI-Task] IME 中文模式确保失败: ' + e.message);
              }
            }
            if (isAscii && enImeOk && /[./]/.test(text)) {
              const segs = App.atvision.atSplitAsciiForInput(text);
              logLine(
                'info',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 分段输入 ' +
                  segs.length +
                  ' 段: ' +
                  segs.map((s) => (s.t === 'sym' ? '[' + s.v + ']' : s.v)).join('|')
              );
              for (const seg of segs) {
                if (at.cancel) {
                  break;
                }
                if (seg.t === 'sym') {
                  const okSym = await App.atvision.atTypeSymbol(seg.v);
                  if (!okSym) {
                    actOk = false;
                  }
                } else {
                  const r = await App.run('inputText', {
                    text: seg.v,
                    switchNum: true,
                    skipToggle: true,
                  });
                  if (r === null || r === false) {
                    actOk = false;
                  }
                }
              }
            } else {
              const r = await App.run('inputText', {
                text,
                switchNum: true,
                skipToggle: isAscii && enImeOk,
              });
              if (r === null || r === false) {
                actOk = false;
              }
            }
            postSleep = 1300;
            history.push('input:"' + text.slice(0, 20) + '"');
            lastInputText = text;
            acted = true;
          }
        } else if (decision.action === 'navkey') {
          const field = NAV_FIELD[String(decision.key || '').toLowerCase()];
          if (!field) {
            actOk = false;
          } else {
            if (
              (decision.key === 'back' || decision.key === 'home') &&
              (lastActionKind === 'tap' || lastActionKind === 'longPress') &&
              lastTapPos
            ) {
              wrongTaps.push({ x: lastTapPos.x, y: lastTapPos.y });
              logLine(
                'info',
                '[AI-Task] r' +
                  (i + 1) +
                  ' 记录错误点按记忆: (' +
                  lastTapPos.x +
                  ',' +
                  lastTapPos.y +
                  ') —— 上一步点中了错误应用'
              );
            }
            if (decision.key === 'home') {
              if (wrongTaps.length > 0) {
                logLine(
                  'info',
                  '[AI-Task] r' +
                    (i + 1) +
                    ' navKey:home → 清空 wrongTaps (' +
                    wrongTaps.length +
                    ' 条)，画面已重置'
                );
                wrongTaps.length = 0;
              }
              at._wrongTapBlockStreak = 0;
            }
            chatAdd('ai', '', atDescribeAction(decision));
            const r = await App.run('navKey', { field });
            if (r === null || r === false) {
              actOk = false;
            }
            postSleep = 1100;
            history.push('navKey:' + decision.key);
            acted = true;
          }
        } else if (decision.action === 'wait') {
          waitStreak++;
          if (waitStreak >= 2) {
            logLine(
              'warn',
              '[AI-Task] r' + (i + 1) + ' 连续 wait ' + waitStreak + ' 次，建议按 navKey=home 回到主屏'
            );
            chatAdd(
              'ai',
              zh()
                ? 'AI 连续等待，建议先 navKey=home 回到主屏再重新定位。'
                : 'Consecutive waits — suggesting navKey=home to return to home screen first.',
              'failact'
            );
            pendingFeedback =
              "SYSTEM FEEDBACK: you've been waiting " +
              waitStreak +
              ' times. STOP waiting. You may be stuck inside a WRONG APP (not the browser). Press navKey="home" to return to the phone\'s home screen, then look for the browser icon again. If the home screen shows a browser icon, tap it.';
            waitStreak = 0;
            stallStreak++;
            lastActionKind = '';
            await App.atvision.atSleep(400);
            continue;
          }
          decision.ms = Math.max(200, Math.min(5000, Number(decision.ms) || 1000));
          chatAdd('ai', '', atDescribeAction(decision));
          postSleep = decision.ms + 300;
          history.push('wait ' + decision.ms + 'ms');
          stallStreak++;
        } else {
          chatAdd(
            'ai',
            zh()
              ? '无法识别的动作 "' + decision.action + '"，重试中…'
              : 'unknown action "' + decision.action + '", retrying…',
            'failact'
          );
          await App.atvision.atSleep(500);
          continue;
        }
        if (!actOk) {
          if (at.cancel) {
            return 'aborted';
          }
          chatAdd('ai', zh() ? '动作被中止或未标定，停止本任务。' : 'action blocked/aborted — stopping.', 'fail');
          return 'fail';
        }
        logLine('info', '[AI-Task] r' + (i + 1) + ' ' + history[history.length - 1]);
        stallStreak = 0;
        lastTapPos =
          decision.action === 'tap' || decision.action === 'longPress'
            ? { x: decision.x, y: decision.y }
            : null;
        lastActionKind = decision.action === 'navkey' ? 'navKey' : decision.action;
        if (acted && !at.cancel) {
          await App.run('centre');
        }
        await App.atvision.atSleep(postSleep);
      } catch (e) {
        logLine(
          'error',
          '[AI-Task] r' + (i + 1) + ' CHAIN EXCEPTION: ' + (e && e.message) + '\n' + (e && e.stack)
        );
        chatAdd(
          'ai',
          zh()
            ? '执行链异常：' + (e && e.message) + '\n已记录日志，正在重答。'
            : 'execution chain exception: ' + (e && e.message) + '\nretrying...',
          'failact'
        );
        pendingFeedback =
          'SYSTEM FEEDBACK: previous reply threw a JS exception (' +
          (e && e.message) +
          '). Please re-examine the image and answer with a simpler, physically safe action.';
        await App.atvision.atSleep(500);
        continue;
      }
    }
    chatAdd(
      'ai',
      zh()
        ? '达到最大 ' + AT_MAX_ITERS + ' 轮，自动停止（可继续发送要求）。'
        : 'Reached ' + AT_MAX_ITERS + ' rounds — stopped.',
      'fail'
    );
    return 'maxiter';
  }

  App.atloop = {
    runGoal: atRunGoal,
    callAction: atCallAction,
    describeAction: atDescribeAction,
    AT_MAX_ITERS,
  };
  App.ai = App.ai || {};
  App.ai.runGoal = (goal) => App.atloop.runGoal(goal);
})();
