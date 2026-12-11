'use strict';

const _0x54cfa6 = _0xf086;
const _0x3ef6c5 = _0xf086;
(function (_0x23aa3f, _0x49dc64) {
  const _0x9d983e = {
    _0x21ef4c: 737,
    _0x32b17d: 1954
  };
  const _0x49be7a = _0xf086;
  const _0x12034d = _0xf086;
  const _0x5ede8a = _0x23aa3f();
  while (true) {
    try {
      const _0x520921 = -parseInt(_0x49be7a(1022)) / 1 * (-parseInt(_0x12034d(1582)) / 2) + -parseInt(_0x49be7a(1814)) / 3 * (-parseInt(_0x49be7a(1284)) / 4) + -parseInt(_0x12034d(2837)) / 5 * (parseInt(_0x12034d(1455)) / 6) + parseInt(_0x12034d(1015)) / 7 + -parseInt(_0x49be7a(_0x9d983e._0x21ef4c)) / 8 * (-parseInt(_0x12034d(3220)) / 9) + parseInt(_0x49be7a(871)) / 10 * (parseInt(_0x12034d(2170)) / 11) + -parseInt(_0x49be7a(3129)) / 12 * (parseInt(_0x12034d(_0x9d983e._0x32b17d)) / 13);
      if (_0x520921 === _0x49dc64) {
        break;
      } else {
        _0x5ede8a.push(_0x5ede8a.shift());
      }
    } catch (_0x29b6b8) {
      _0x5ede8a.push(_0x5ede8a.shift());
    }
  }
})(_0x237c, 668467);
const $ = (_0x4bca83, _0x1d1498 = document) => _0x1d1498.querySelector(_0x4bca83);
const $$ = (_0x362e6a, _0x3e83a4 = document) => [..._0x3e83a4.querySelectorAll(_0x362e6a)];
const I18N = {
  en: {
    "nav.dashboard": _0x54cfa6(1557),
    "nav.control": _0x54cfa6(1576),
    "nav.calib": _0x54cfa6(1745),
    "nav.scripts": _0x3ef6c5(2742),
    "nav.logs": "Logs",
    "nav.help": _0x54cfa6(2197),
    "nav.dev": "Bugs & Custom Dev",
    "help.title": _0x54cfa6(2555),
    "help.sub": _0x3ef6c5(855),
    "dev.title": _0x3ef6c5(2153),
    "dev.sub": _0x3ef6c5(2796),
    "dev.body": _0x54cfa6(638),
    "dev.price": _0x54cfa6(541),
    "dev.contact": _0x54cfa6(2706),
    "dev.note": "Clicking a button above opens Telegram or WhatsApp — no account information is shown here.",
    "help.contactTitle": _0x3ef6c5(2938),
    "help.contactBody": _0x3ef6c5(1473),
    "state.offline": _0x54cfa6(2754),
    "state.online": "Connected",
    "disconn.title": _0x3ef6c5(2165),
    "disconn.sub": "Select an arm at the top of the left sidebar and click \"Connect\". All features are disabled until connected.",
    "ai.layoutTitle": _0x3ef6c5(2285),
    "ai.title": "AI Config · Multimodal Vision Model",
    "ai.sub": "Pick a vision provider — used for AI auto-calibration, screen element recognition, IME detection and AI-task auto-tap. All three providers share the same prompting engine; switching is instant with no re-calibration.",
    "ai.providerTitle": _0x54cfa6(1942),
    "ai.providerLabel": _0x3ef6c5(1099),
    "ai.qwen": _0x54cfa6(2113),
    "ai.apiKey": _0x54cfa6(1805),
    "ai.apiKeyPh": _0x54cfa6(1034),
    "ai.model": _0x3ef6c5(413),
    "ai.temp": "Temperature (0-2, recommend 0.2)",
    "ai.baseUrl": _0x3ef6c5(1758),
    "ai.test": _0x3ef6c5(2511),
    "ai.save": _0x3ef6c5(974),
    "slot.aiAutoTitle": "🤖 AI Auto-Calibrate Slots",
    "slot.aiAutoSub": _0x3ef6c5(2176),
    "slot.aiAutoStart": _0x3ef6c5(1737),
    "ai.helpBlock": "<b>Usage notes:</b><br>1. Each provider stores its own key & model independently; switching providers auto-loads its own config, nothing is lost.<br>2. Apply for an API key at <a id=\"aiKeyLink\" href=\"#\" target=\"_blank\" style=\"color:var(--accent);word-break:break-all;\"></a><br>3. After saving, go to <b>Slot Setup</b> → click <b>AI Auto-Calibrate Slots</b>, or just use natural language in the <b>AI Tasks</b> page.<br>4. All keys stay in local localStorage only; nothing is uploaded except to the selected provider's official API.",
    "dash.title": "Slot Setup",
    "dash.sub": _0x3ef6c5(2650),
    "dash.service": _0x3ef6c5(2947),
    "dash.arm": _0x54cfa6(2299),
    "dash.slot": _0x3ef6c5(1567),
    "dash.envX": _0x54cfa6(2619),
    "dash.envY": "Y max",
    "dash.envSave": "Save",
    "dash.global": _0x54cfa6(2120),
    "global.title": _0x3ef6c5(2120),
    "global.sub": _0x54cfa6(471),
    "global.envTitle": _0x54cfa6(2232),
    "global.penTitle": "Pen Positioning (one-time rig calibration)",
    "global.penHint": _0x3ef6c5(2801),
    "global.penHintShort": _0x3ef6c5(569),
    "global.imgBtn": "Image centre",
    "global.penBtn": "Pen centre",
    "global.rulerBtn": _0x3ef6c5(267),
    "global.imgPx": _0x54cfa6(1559),
    "global.penMm": _0x3ef6c5(1005),
    "global.rulerPx": _0x54cfa6(1592),
    "global.homeOffset": _0x54cfa6(940),
    "global.save": _0x3ef6c5(1215),
    "global.calDone": "Calibrated",
    "global.calMissing": "Not calibrated",
    "global.needArm": _0x54cfa6(2772),
    "global.needConnect": _0x54cfa6(1995),
    "global.needAll": _0x54cfa6(2925),
    "global.needImg": _0x54cfa6(2369),
    "global.needPen": _0x54cfa6(3231),
    "global.needRuler": _0x54cfa6(2473),
    "global.GLOBAL_BAD": "Invalid calibration data",
    "global.GLOBAL_ENV": _0x54cfa6(1008),
    "global.GLOBAL_RULER": _0x54cfa6(1370),
    "global.GLOBAL_IMGPX": "Invalid image centre pixel",
    "global.GLOBAL_PENMM": _0x54cfa6(2392),
    "global.envBad": _0x54cfa6(1008),
    "global.pickHint": _0x54cfa6(3140),
    "global.rulerHint": _0x54cfa6(867),
    "global.imgSet": _0x54cfa6(580),
    "global.penSet": _0x54cfa6(270),
    "global.rulerSet": _0x3ef6c5(2573),
    "global.applied": _0x54cfa6(2980),
    "global.needCalibFirst": _0x3ef6c5(1937),
    "dash.connect": "Device Connection",
    "dash.armSelect": _0x3ef6c5(692),
    "dash.slotSelect": _0x54cfa6(1567),
    "dash.quick": _0x3ef6c5(877),
    "act.delSlot": _0x54cfa6(275),
    "del.title": _0x3ef6c5(1723),
    "del.ok": _0x3ef6c5(275),
    "new.title": _0x3ef6c5(3104),
    "new.sub": "Enter the new phone slot number (1-10, max 10 slots)",
    "new.ok": _0x3ef6c5(2135),
    "act.refresh": _0x3ef6c5(3088),
    "act.newSlot": _0x54cfa6(2013),
    "act.connect": _0x54cfa6(719),
    "act.newConn": _0x54cfa6(266),
    "act.disconnect": _0x54cfa6(1908),
    "act.stop": _0x54cfa6(610),
    "act.clear": _0x3ef6c5(2008),
    "act.save": _0x3ef6c5(2098),
    "act.reload": _0x54cfa6(697),
    "gest.home": _0x3ef6c5(929),
    "gest.pull": _0x54cfa6(3024),
    "gest.up": _0x3ef6c5(767),
    "gest.down": "Swipe down",
    "gest.right": "Swipe →",
    "gest.left": "Swipe ←",
    "nav.manual": _0x54cfa6(2259),
    "manual.title": _0x3ef6c5(2259),
    "manual.sub": _0x3ef6c5(651),
    "manual.gestureCard": "Gesture Exec",
    "manual.gesture": _0x3ef6c5(2483),
    "manual.run": "Run",
    "manual.gestureHint": "Reads the slot swipe-start (mm). After running, the pen returns to the image centre.",
    "manual.penCard": _0x3ef6c5(657),
    "manual.tapNow": _0x54cfa6(1859),
    "manual.centre": _0x54cfa6(1330),
    "manual.verify": _0x3ef6c5(2853),
    "manual.penHint": "Tap here = pen down/up at the current position.",
    "manual.navkeyHint": "Taps the calibrated nav-key pixel; arm returns to the image centre afterwards. Set coordinates in Script Parameters.",
    "nav.record": _0x3ef6c5(2274),
    "rec.title": "Script Recorder",
    "rec.sub": _0x3ef6c5(2417),
    "rec.feed": _0x54cfa6(958),
    "rec.idle": _0x54cfa6(3144),
    "rec.taps": _0x54cfa6(1209),
    "rec.feedHint": "Pick a slot, press Record, then interact on the feed: click = tap (every click records its own step, rapid clicks welcome); switch the mode to Double to record a double-tap; press-drag-release = swipe.",
    "rec.mode": "Tap mode",
    "rec.modeTap": "Single",
    "rec.modeDbl": _0x54cfa6(722),
    "rec.speed": _0x54cfa6(756),
    "rec.type": _0x3ef6c5(2652),
    "rec.recordSlot": _0x3ef6c5(2941),
    "rec.control": "Recording",
    "rec.namePh": _0x3ef6c5(1756),
    "rec.new": _0x3ef6c5(1095),
    "rec.start": _0x3ef6c5(728),
    "rec.stop": _0x54cfa6(1449),
    "rec.save": _0x54cfa6(3243),
    "rec.log": _0x54cfa6(3244),
    "rec.runCard": _0x54cfa6(1487),
    "rec.runSlots": _0x3ef6c5(2037),
    "rec.runScripts": _0x3ef6c5(2595),
    "rec.execute": _0x54cfa6(1448),
    "rec.abort": "Abort",
    "rec.mgr": _0x3ef6c5(746),
    "rec.mgrNew": "New script",
    "rec.editTitle": _0x54cfa6(2708),
    "rec.delayMs": "Delay (ms)",
    "rec.addStep": "+ Add step",
    "manual.camCard": "Screen Tap",
    "manual.camHint": _0x54cfa6(2139),
    "manual.slotCard": _0x54cfa6(369),
    "manual.slotHint": _0x3ef6c5(1991),
    "cam.title": "Live Camera",
    "cam.start": _0x54cfa6(1541),
    "cam.stop": "Stop",
    "cam.empty": _0x3ef6c5(516),
    "cam.bind": _0x3ef6c5(2580),
    "cam.unbind": _0x54cfa6(2689),
    "cam.rebind": _0x3ef6c5(2144),
    "cam.boundHere": "This arm is bound to {cam}",
    "cam.boundOther": _0x54cfa6(2143),
    "cam.notBound": _0x3ef6c5(3053),
    "cam.bindDone": _0x3ef6c5(2897),
    "cam.unbindDone": _0x54cfa6(3072),
    "cam.swapDone": _0x3ef6c5(2720),
    "cam.hint": _0x3ef6c5(599),
    "ctrl.title": _0x54cfa6(915),
    "ctrl.sub": _0x54cfa6(2806),
    "ctrl.dpad": _0x54cfa6(2015),
    "ctrl.step": _0x54cfa6(2691),
    "ctrl.depth": _0x3ef6c5(2564),
    "ctrl.click": _0x3ef6c5(2560),
    "ctrl.penDown": _0x54cfa6(1385),
    "ctrl.penUp": "Pen up",
    "ctrl.multi": _0x54cfa6(337),
    "ctrl.px": _0x3ef6c5(3236),
    "ctrl.py": _0x54cfa6(491),
    "ctrl.count": "Count",
    "ctrl.interval": "Interval ms",
    "ctrl.jitter": _0x3ef6c5(1236),
    "ctrl.runMulti": _0x54cfa6(2732),
    "ctrl.custom": "Custom Bezier Swipe (mm)",
    "ctrl.from": _0x3ef6c5(1664),
    "ctrl.to": _0x3ef6c5(990),
    "ctrl.points": _0x54cfa6(2676),
    "ctrl.profile": _0x3ef6c5(1672),
    "ctrl.overshoot": _0x3ef6c5(1359),
    "ctrl.runSwipe": _0x3ef6c5(2738),
    "ctrl.starts": _0x54cfa6(1108),
    "ctrl.startsHint": _0x54cfa6(2053),
    "start.set": _0x54cfa6(758),
    "start.cleared": "{name} start cleared",
    "prof.0": "Uniform",
    "prof.1": _0x3ef6c5(2145),
    "prof.2": _0x3ef6c5(1302),
    "prof.3": _0x54cfa6(980),
    "prof.4": _0x54cfa6(1642),
    "input.text": "Text to type",
    "input.switchNum": _0x3ef6c5(1100),
    "input.type": "Type via arm",
    "input.kbOverlay": "Key overlay",
    "input.hint": _0x54cfa6(1844),
    "input.preview": "Keystroke Preview",
    "calib.title": _0x3ef6c5(1191),
    "calib.sub": "Drag regions on the live feed, or capture the arm position — then save.",
    "calib.regions": _0x54cfa6(1273),
    "calib.capture": _0x54cfa6(1718),
    "calib.ruler": "Ruler card (50mm)",
    "calib.keyboard": _0x54cfa6(1667),
    "calib.screen": "Phone screen region",
    "calib.game": _0x3ef6c5(1392),
    "calib.rulerSize": _0x54cfa6(1729),
    "calib.kbSize": "Keyboard region (updated by dragging, px)",
    "calib.scrSize": "Phone screen region (updated by dragging, px)",
    "calib.gameSize": "Game region (updated by dragging, px)",
    "calib.imageCenter": "Image center",
    "calib.setImgCenter": _0x3ef6c5(1416),
    "calib.penCenter": _0x54cfa6(1521),
    "calib.left": _0x3ef6c5(1250),
    "calib.top": "Region top",
    "calib.right": _0x54cfa6(1526),
    "calib.bottom": _0x54cfa6(2078),
    "calib.pick": _0x3ef6c5(1030),
    "calib.imgCentreHint": _0x54cfa6(878),
    "calib.penCentreHint": _0x3ef6c5(1686),
    "calib.regionHint": "Region: click the edge on the feed — arm mm is auto-calculated",
    "calib.hint": _0x54cfa6(1041),
    "calib.numeric": "Numeric Parameters",
    "calib.res": _0x3ef6c5(1505),
    "calib.penCenterXY": "Pen centre X / Y (mm)",
    "calib.imageCenterXY": "Image centre X / Y (mm)",
    "calib.region": _0x54cfa6(1973),
    "calib.rulerWH": _0x3ef6c5(2672),
    "calib.dropMin": _0x54cfa6(1950),
    "calib.dropMax": _0x3ef6c5(1167),
    "calib.resW": "Frame width (px, rotated)",
    "calib.resH": _0x3ef6c5(2602),
    "frame.title": _0x54cfa6(3228),
    "frame.sub": _0x3ef6c5(2361),
    "frame.w": _0x3ef6c5(1815),
    "frame.h": "Height (px)",
    "frame.cancel": _0x3ef6c5(1474),
    "frame.ok": "OK",
    "calib.values": _0x3ef6c5(3122),
    "act.generate": _0x3ef6c5(2850),
    "calib.batch": "Batch Generate Slots",
    "calib.batchHint": _0x3ef6c5(2449),
    "calib.limitHint": _0x54cfa6(1491),
    "calib.camBind": _0x54cfa6(735),
    "calib.camBindHint": _0x3ef6c5(2808),
    "calib.shot": _0x3ef6c5(1560),
    "batch.ok": _0x3ef6c5(1864),
    "batch.BATCH_FORMAT": "Use 4 comma-separated parts: slot,r/d,count,spacing",
    "batch.BATCH_NUMBER": "Slot, count and spacing must be numbers",
    "batch.BATCH_DIR": _0x54cfa6(970),
    "batch.BASE_NOT_FOUND": _0x54cfa6(1158),
    "batch.BATCH_MAX": _0x54cfa6(2526),
    "limit.LIMIT_NUMBER": _0x54cfa6(1157),
    "limit.LIMIT_MAX": _0x3ef6c5(2873),
    "limit.ok": _0x54cfa6(2476),
    "shot.saved": _0x54cfa6(1021),
    "shot.camOff": _0x3ef6c5(2829),
    "script.title": _0x54cfa6(2617),
    "script.sub": _0x54cfa6(1147),
    "script.platform": _0x3ef6c5(872),
    "script.running": _0x3ef6c5(1011),
    "script.android": _0x54cfa6(1267),
    "script.ios": _0x3ef6c5(629),
    "script.harmony": _0x54cfa6(802),
    "script.keys": _0x3ef6c5(2401),
    "script.killall": _0x54cfa6(1463),
    "script.hint": _0x54cfa6(1213),
    "logs.title": _0x54cfa6(2147),
    "logs.sub": _0x3ef6c5(691),
    "logs.copy": _0x54cfa6(2734),
    "svc.installed": _0x3ef6c5(2182),
    "svc.off": _0x3ef6c5(686),
    "svc.running": _0x54cfa6(476),
    "svc.install": _0x54cfa6(1519),
    "arm.notFound": "No arm port found. Install the CH340 driver, replug USB, then refresh.",
    "arm.installDriver": "Install CH340 driver",
    "svc.reachable": _0x3ef6c5(362),
    "svc.unreachable": _0x54cfa6(1160),
    "svc.restart": "Restart service",
    "svc.restarting": _0x54cfa6(712),
    "svc.restartOk": _0x3ef6c5(537),
    "svc.restartCanceled": "Admin authorization canceled",
    "svc.restartFail": _0x54cfa6(1843),
    "svc.autoRestarted": _0x54cfa6(2156),
    "svc.autoRestartStillFails": _0x54cfa6(2235),
    "dash.changeConfig": _0x3ef6c5(2069),
    "dash.configChanged": _0x54cfa6(1094),
    "arm.uncalibratedMm": _0x3ef6c5(3250),
    "arm.uncalibratedPx": _0x54cfa6(2236),
    "nav.maker": _0x54cfa6(842),
    "nav.aitask": "AI Tasks",
    "at.title": "AI Tasks",
    "at.sub": _0x54cfa6(2365),
    "at.feed": _0x54cfa6(1953),
    "at.idle": _0x54cfa6(3144),
    "at.iter": "Round: 0",
    "at.inspect": _0x3ef6c5(3123),
    "at.feedHint": "The crosshair/circle shows exactly where the AI is about to tap. Keep the phone screen on and the keyboard ready if the task needs typing.",
    "at.slotCard": _0x54cfa6(2760),
    "at.chatCard": _0x54cfa6(931),
    "at.inputPh": "e.g. Open Messages and send 1234 to 10086",
    "at.send": _0x3ef6c5(2543),
    "at.stepsCard": _0x54cfa6(2517),
    "at.addStep": _0x54cfa6(1299),
    "at.runAll": _0x54cfa6(2788),
    "mk.title": "Script Maker",
    "mk.sub": _0x54cfa6(2496),
    "mk.feed": _0x3ef6c5(958),
    "mk.idle": _0x3ef6c5(3144),
    "mk.feedHint": _0x3ef6c5(1124),
    "mk.slotCard": _0x54cfa6(2968),
    "mk.control": "Making",
    "mk.start": _0x54cfa6(2366),
    "mk.stop": _0x3ef6c5(1504),
    "mk.addCard": _0x54cfa6(1299),
    "mk.tTap": _0x54cfa6(2560),
    "mk.tLong": _0x3ef6c5(3078),
    "mk.tSwipe": _0x54cfa6(1612),
    "mk.tInput": _0x54cfa6(1711),
    "mk.tNav": _0x54cfa6(1700),
    "mk.tWait": _0x54cfa6(3062),
    "mk.tImg": _0x3ef6c5(1599),
    "mk.tText": "Find text",
    "mk.tAI": "AI auto",
    "mk.tIf": _0x54cfa6(1647),
    "mk.tLoop": _0x54cfa6(2188),
    "mk.tVar": _0x3ef6c5(1262),
    "mk.stepsCard": _0x3ef6c5(358),
    "mk.import": _0x54cfa6(607),
    "mk.importTitle": _0x3ef6c5(2668),
    "mk.importSub": _0x54cfa6(2607),
    "mk.importDo": _0x54cfa6(2922),
    "mk.runCard": _0x54cfa6(782),
    "mk.runScripts": _0x54cfa6(227),
    "mk.regionPolicy": _0x3ef6c5(1447),
    "mk.rgAuto": _0x54cfa6(1669),
    "mk.rgAlways": "As saved",
    "mk.rgFull": _0x3ef6c5(2492)
  },
  zh: {
    "nav.dashboard": "机位设置",
    "nav.control": _0x3ef6c5(2750),
    "nav.calib": _0x3ef6c5(1077),
    "nav.scripts": "脚本参数",
    "nav.logs": _0x54cfa6(1856),
    "nav.help": _0x54cfa6(1924),
    "nav.dev": _0x3ef6c5(648),
    "help.title": _0x3ef6c5(1924),
    "help.sub": _0x54cfa6(1396),
    "dev.title": _0x54cfa6(648),
    "dev.sub": _0x54cfa6(1435),
    "dev.body": "ArmPilot Control 承接功能定制与二次开发：新增手势、定制自动化流程、AI 任务模板、多机械臂协同调度、对接外部系统等。如您在使用中发现 Bug，或需要软件暂未提供的功能，请联系我们并描述您的使用场景。",
    "dev.price": _0x54cfa6(3003),
    "dev.contact": _0x3ef6c5(2255),
    "dev.note": "点击上方按钮即可跳转到 Telegram 或 WhatsApp，此处不显示帐号信息。",
    "help.contactTitle": _0x3ef6c5(1963),
    "help.contactBody": _0x3ef6c5(256),
    "state.offline": _0x54cfa6(1471),
    "state.online": "已连接",
    "disconn.title": _0x54cfa6(318),
    "disconn.sub": "请在左侧导航顶部选择机械臂并点击「连接设备」，连接成功后即可使用全部功能。",
    "ai.layoutTitle": _0x54cfa6(709),
    "ai.title": _0x54cfa6(825),
    "ai.sub": _0x54cfa6(775),
    "ai.providerTitle": "AI 供应商设置",
    "ai.providerLabel": _0x54cfa6(307),
    "ai.qwen": "阿里云 · 通义千问 Qwen-VL",
    "ai.apiKey": _0x3ef6c5(1805),
    "ai.apiKeyPh": _0x54cfa6(1107),
    "ai.model": _0x54cfa6(288),
    "ai.temp": _0x54cfa6(3178),
    "ai.baseUrl": _0x54cfa6(1446),
    "ai.test": _0x3ef6c5(2178),
    "ai.save": "保存配置",
    "slot.aiAutoTitle": _0x54cfa6(3225),
    "slot.aiAutoSub": _0x3ef6c5(2737),
    "slot.aiAutoStart": _0x54cfa6(1655),
    "ai.helpBlock": _0x54cfa6(642),
    "dash.title": _0x3ef6c5(2579),
    "dash.sub": "连接机械臂、移动定位手机、捕捉并保存机位参数。",
    "dash.service": _0x54cfa6(1401),
    "dash.arm": _0x54cfa6(3084),
    "dash.slot": _0x3ef6c5(1091),
    "dash.envX": _0x54cfa6(1914),
    "dash.envY": _0x3ef6c5(574),
    "dash.envSave": "保存",
    "dash.global": _0x3ef6c5(1790),
    "global.title": "全局设置",
    "global.sub": _0x3ef6c5(3041),
    "global.envTitle": _0x54cfa6(1981),
    "global.penTitle": _0x3ef6c5(2394),
    "global.penHint": _0x3ef6c5(1744),
    "global.penHintShort": _0x3ef6c5(347),
    "global.imgBtn": _0x3ef6c5(2273),
    "global.penBtn": _0x54cfa6(2296),
    "global.rulerBtn": _0x3ef6c5(1082),
    "global.imgPx": "图像中心 (px)",
    "global.penMm": _0x54cfa6(1497),
    "global.rulerPx": _0x54cfa6(1552),
    "global.homeOffset": "HOME 停靠偏移 (mm)",
    "global.save": "保存并应用全部机位",
    "global.calDone": _0x54cfa6(3189),
    "global.calMissing": _0x54cfa6(925),
    "global.needArm": _0x3ef6c5(2824),
    "global.needConnect": _0x54cfa6(1694),
    "global.needAll": _0x3ef6c5(2822),
    "global.needImg": _0x3ef6c5(1613),
    "global.needPen": _0x54cfa6(1536),
    "global.needRuler": _0x54cfa6(2819),
    "global.GLOBAL_BAD": _0x3ef6c5(2318),
    "global.GLOBAL_ENV": _0x3ef6c5(710),
    "global.GLOBAL_RULER": _0x54cfa6(1086),
    "global.GLOBAL_IMGPX": _0x3ef6c5(1796),
    "global.GLOBAL_PENMM": _0x54cfa6(3180),
    "global.envBad": _0x54cfa6(710),
    "global.pickHint": _0x3ef6c5(1318),
    "global.rulerHint": _0x3ef6c5(2141),
    "global.imgSet": "全局图像中心 ← ({x}, {y}) px",
    "global.penSet": "全局触控笔中心 ← ({x}, {y}) mm",
    "global.rulerSet": _0x3ef6c5(2046),
    "global.applied": "全局设置已应用到 {n} 个机位",
    "global.needCalibFirst": "请先在「全局设置 → 触控笔定位」完成整机标定，再选取图像中心",
    "dash.connect": _0x3ef6c5(1272),
    "dash.armSelect": _0x54cfa6(1528),
    "dash.slotSelect": _0x3ef6c5(1091),
    "dash.quick": _0x3ef6c5(2499),
    "act.delSlot": "删除",
    "del.title": "删除机位",
    "del.ok": _0x54cfa6(2868),
    "new.title": _0x54cfa6(2611),
    "new.sub": _0x3ef6c5(2827),
    "new.ok": "创建",
    "act.refresh": "刷新",
    "act.newSlot": _0x54cfa6(2198),
    "act.connect": _0x3ef6c5(2076),
    "act.newConn": _0x54cfa6(807),
    "act.disconnect": _0x54cfa6(1951),
    "act.stop": _0x3ef6c5(1863),
    "act.clear": "清空",
    "act.save": _0x54cfa6(462),
    "act.reload": _0x3ef6c5(2985),
    "gest.home": "回零",
    "gest.pull": _0x3ef6c5(1254),
    "gest.up": "上滑",
    "gest.down": "下滑",
    "gest.right": "右滑",
    "gest.left": "左滑",
    "nav.manual": _0x3ef6c5(1807),
    "manual.title": _0x3ef6c5(1807),
    "manual.sub": _0x54cfa6(1877),
    "manual.gestureCard": "手势执行",
    "manual.gesture": _0x54cfa6(268),
    "manual.run": _0x3ef6c5(3215),
    "manual.gestureHint": _0x3ef6c5(1216),
    "manual.penCard": "手动笔",
    "manual.tapNow": "点击当前位置",
    "manual.centre": _0x3ef6c5(2373),
    "manual.verify": _0x3ef6c5(2452),
    "manual.penHint": _0x3ef6c5(510),
    "manual.navkeyHint": _0x54cfa6(1469),
    "nav.record": _0x3ef6c5(1372),
    "rec.title": _0x54cfa6(1372),
    "rec.sub": _0x54cfa6(263),
    "rec.feed": _0x54cfa6(2250),
    "rec.idle": "空闲",
    "rec.taps": _0x3ef6c5(945),
    "rec.feedHint": _0x3ef6c5(234),
    "rec.mode": "点击模式",
    "rec.modeTap": "单击",
    "rec.modeDbl": "双击",
    "rec.speed": "执行倍速（只快进间隔）",
    "rec.type": "类型",
    "rec.recordSlot": "录制机位",
    "rec.control": "录制控制",
    "rec.namePh": _0x54cfa6(1788),
    "rec.new": "新建",
    "rec.start": "开始录制",
    "rec.stop": _0x54cfa6(3038),
    "rec.save": "保存",
    "rec.log": _0x3ef6c5(857),
    "rec.runCard": "脚本执行",
    "rec.runSlots": _0x3ef6c5(2558),
    "rec.runScripts": _0x54cfa6(3117),
    "rec.execute": _0x54cfa6(2475),
    "rec.abort": _0x3ef6c5(2904),
    "rec.mgr": _0x54cfa6(1350),
    "rec.mgrNew": "新建脚本",
    "rec.editTitle": _0x3ef6c5(320),
    "rec.delayMs": _0x54cfa6(2881),
    "rec.addStep": _0x54cfa6(2358),
    "manual.camCard": _0x54cfa6(1849),
    "manual.camHint": _0x54cfa6(2360),
    "manual.slotCard": _0x3ef6c5(2982),
    "manual.slotHint": _0x54cfa6(1841),
    "cam.title": _0x3ef6c5(2017),
    "cam.start": "开启",
    "cam.stop": "关闭",
    "cam.empty": _0x54cfa6(2649),
    "cam.bind": "绑定",
    "cam.unbind": "解绑",
    "cam.rebind": "换绑",
    "cam.boundHere": "当前机械臂已绑定 {cam}",
    "cam.boundOther": _0x3ef6c5(1917),
    "cam.notBound": "未绑定 — 点击绑定将分配 {cam}",
    "cam.bindDone": _0x3ef6c5(2538),
    "cam.unbindDone": "已解绑摄像头",
    "cam.swapDone": _0x3ef6c5(414),
    "cam.hint": _0x3ef6c5(1653),
    "ctrl.title": _0x3ef6c5(2750),
    "ctrl.sub": _0x54cfa6(2346),
    "ctrl.dpad": _0x54cfa6(559),
    "ctrl.step": "步长",
    "ctrl.depth": _0x54cfa6(939),
    "ctrl.click": "点击",
    "ctrl.penDown": "落笔",
    "ctrl.penUp": "抬笔",
    "ctrl.multi": "连续点击",
    "ctrl.px": _0x3ef6c5(2310),
    "ctrl.py": _0x3ef6c5(377),
    "ctrl.count": "次数",
    "ctrl.interval": _0x3ef6c5(803),
    "ctrl.jitter": _0x54cfa6(1698),
    "ctrl.runMulti": _0x3ef6c5(440),
    "ctrl.custom": "自定义贝塞尔滑动 (mm)",
    "ctrl.from": _0x3ef6c5(1239),
    "ctrl.to": _0x3ef6c5(1581),
    "ctrl.points": _0x54cfa6(881),
    "ctrl.profile": _0x54cfa6(2317),
    "ctrl.overshoot": _0x3ef6c5(705),
    "ctrl.runSwipe": "执行滑动",
    "ctrl.starts": _0x54cfa6(1261),
    "ctrl.startsHint": _0x54cfa6(707),
    "start.set": _0x54cfa6(3031),
    "start.cleared": _0x54cfa6(2821),
    "prof.0": "匀速",
    "prof.1": _0x54cfa6(695),
    "prof.2": _0x54cfa6(2971),
    "prof.3": "慢快慢",
    "prof.4": "随机",
    "input.text": "要输入的文本",
    "input.switchNum": _0x3ef6c5(2515),
    "input.type": _0x3ef6c5(2679),
    "input.kbOverlay": _0x54cfa6(333),
    "input.hint": "需手机聚焦卡饭输入法 (卡饭输入法) 并完成键盘区域标定。",
    "input.preview": _0x54cfa6(3119),
    "calib.title": _0x3ef6c5(1077),
    "calib.sub": _0x54cfa6(2391),
    "calib.regions": _0x54cfa6(3124),
    "calib.capture": _0x54cfa6(892),
    "calib.ruler": _0x3ef6c5(794),
    "calib.keyboard": _0x3ef6c5(1371),
    "calib.screen": _0x3ef6c5(3169),
    "calib.game": _0x3ef6c5(1594),
    "calib.rulerSize": _0x54cfa6(415),
    "calib.kbSize": _0x3ef6c5(964),
    "calib.scrSize": "手机屏幕区域（拖框自动更新，px）",
    "calib.gameSize": _0x3ef6c5(1281),
    "calib.imageCenter": _0x3ef6c5(2273),
    "calib.setImgCenter": _0x3ef6c5(788),
    "calib.penCenter": _0x3ef6c5(2296),
    "calib.left": _0x54cfa6(1177),
    "calib.top": _0x3ef6c5(344),
    "calib.right": "可控区右",
    "calib.bottom": _0x3ef6c5(2879),
    "calib.pick": "画面取点",
    "calib.imgCentreHint": _0x3ef6c5(2488),
    "calib.penCentreHint": "触控笔中心：点动笔尖到手机中心后捕捉（自动校正图像中心）",
    "calib.regionHint": _0x54cfa6(1537),
    "calib.hint": _0x3ef6c5(649),
    "calib.numeric": _0x3ef6c5(406),
    "calib.res": _0x3ef6c5(2696),
    "calib.penCenterXY": _0x3ef6c5(1768),
    "calib.imageCenterXY": _0x54cfa6(2265),
    "calib.region": _0x54cfa6(873),
    "calib.rulerWH": _0x3ef6c5(1828),
    "calib.dropMin": _0x54cfa6(449),
    "calib.dropMax": _0x3ef6c5(1699),
    "calib.resW": _0x3ef6c5(1548),
    "calib.resH": _0x54cfa6(1043),
    "frame.title": "修改画面分辨率（像素坐标系）",
    "frame.sub": "画面旋转后的工作宽高，像素↔毫米换算以此为基准。竖屏一般为 540 × 960。",
    "frame.w": "画面宽 (px)",
    "frame.h": _0x54cfa6(296),
    "frame.cancel": "取消",
    "frame.ok": "确定",
    "calib.values": _0x3ef6c5(1983),
    "act.generate": "批量生成",
    "calib.batch": "批量生成机位",
    "calib.batchHint": _0x3ef6c5(3224),
    "calib.limitHint": _0x3ef6c5(693),
    "calib.camBind": _0x54cfa6(470),
    "calib.camBindHint": _0x3ef6c5(762),
    "calib.shot": "📷 拍照保存",
    "batch.ok": _0x54cfa6(3242),
    "batch.BATCH_FORMAT": "请输入 4 段逗号分隔内容：机位,r/d,数量,间距",
    "batch.BATCH_NUMBER": "机位、数量、间距必须为数字",
    "batch.BATCH_DIR": "方向只能是 r（向右）或 d（向下）",
    "batch.BASE_NOT_FOUND": _0x54cfa6(917),
    "batch.BATCH_MAX": "机位数量已达上限（每台机械臂最多 10 个）",
    "limit.LIMIT_NUMBER": _0x54cfa6(2874),
    "limit.LIMIT_MAX": "数值必须小于 500",
    "limit.ok": "限位已应用到 {n} 个机位",
    "shot.saved": _0x3ef6c5(353),
    "shot.camOff": _0x3ef6c5(1045),
    "script.title": _0x3ef6c5(583),
    "script.sub": _0x54cfa6(2150),
    "script.platform": _0x3ef6c5(1720),
    "script.running": _0x54cfa6(529),
    "script.android": "安卓",
    "script.ios": "苹果",
    "script.harmony": "鸿蒙",
    "script.keys": _0x54cfa6(2315),
    "script.killall": "后台全杀",
    "script.hint": "使用取点按钮或手动输入坐标。",
    "logs.title": "运行日志",
    "logs.sub": _0x3ef6c5(2225),
    "logs.copy": "复制",
    "svc.installed": _0x3ef6c5(2114),
    "svc.off": _0x3ef6c5(2965),
    "svc.running": _0x54cfa6(2541),
    "svc.install": _0x54cfa6(674),
    "arm.notFound": "未发现机械臂端口。请安装 CH340 驱动、重新插拔 USB 后再刷新。",
    "arm.installDriver": _0x54cfa6(708),
    "svc.reachable": _0x3ef6c5(1903),
    "svc.unreachable": "不可达",
    "svc.restart": _0x3ef6c5(469),
    "svc.restarting": _0x3ef6c5(2736),
    "svc.restartOk": _0x54cfa6(2238),
    "svc.restartCanceled": _0x3ef6c5(501),
    "svc.restartFail": _0x54cfa6(2093),
    "svc.autoRestarted": _0x54cfa6(1187),
    "svc.autoRestartStillFails": _0x3ef6c5(2079),
    "dash.changeConfig": "切换配置目录",
    "dash.configChanged": _0x54cfa6(1196),
    "arm.uncalibratedMm": _0x3ef6c5(523),
    "arm.uncalibratedPx": _0x54cfa6(556),
    "nav.maker": _0x54cfa6(2545),
    "nav.aitask": "AI任务",
    "at.title": _0x3ef6c5(2914),
    "at.sub": _0x54cfa6(2239),
    "at.feed": "手机画面（AI 视角）",
    "at.idle": "空闲",
    "at.iter": _0x3ef6c5(1418),
    "at.inspect": _0x54cfa6(2581),
    "at.feedHint": _0x54cfa6(1119),
    "at.slotCard": "机位",
    "at.chatCard": _0x3ef6c5(2396),
    "at.inputPh": _0x3ef6c5(1426),
    "at.send": "发送并执行",
    "at.stepsCard": _0x54cfa6(1492),
    "at.addStep": _0x54cfa6(1493),
    "at.runAll": _0x54cfa6(954),
    "mk.title": "脚本制作",
    "mk.sub": "可视化步骤编排：点击/长按/滑动/输入文字/找图/找文字，支持条件分支、循环、变量与容错——机械臂物理点击 + 摄像头识别执行。",
    "mk.feed": _0x54cfa6(2250),
    "mk.idle": "空闲",
    "mk.feedHint": _0x3ef6c5(502),
    "mk.slotCard": _0x3ef6c5(1162),
    "mk.control": _0x54cfa6(1443),
    "mk.start": "开始制作",
    "mk.stop": _0x3ef6c5(1036),
    "mk.addCard": _0x54cfa6(1493),
    "mk.tTap": "点击",
    "mk.tLong": "长按",
    "mk.tSwipe": "滑动",
    "mk.tInput": _0x3ef6c5(1585),
    "mk.tNav": _0x3ef6c5(1097),
    "mk.tWait": "等待",
    "mk.tImg": "找图",
    "mk.tText": _0x3ef6c5(1687),
    "mk.tAI": _0x3ef6c5(2972),
    "mk.tIf": _0x3ef6c5(1485),
    "mk.tLoop": "循环",
    "mk.tVar": _0x54cfa6(1652),
    "mk.stepsCard": "步骤列表",
    "mk.import": _0x3ef6c5(2792),
    "mk.importTitle": _0x54cfa6(2792),
    "mk.importSub": _0x3ef6c5(2151),
    "mk.importDo": "导入",
    "mk.runCard": _0x3ef6c5(1730),
    "mk.runScripts": _0x54cfa6(3149),
    "mk.regionPolicy": _0x54cfa6(2428),
    "mk.rgAuto": "自动",
    "mk.rgAlways": _0x3ef6c5(1137),
    "mk.rgFull": _0x3ef6c5(2614)
  },
  de: {
    "nav.dashboard": "Positionen",
    "nav.manual": "Manuell",
    "nav.record": "Aufnahme",
    "nav.maker": _0x54cfa6(1867),
    "nav.aitask": "KI-Aufgaben",
    "nav.ai": "KI-Konfig",
    "nav.logs": _0x54cfa6(2065),
    "nav.help": _0x54cfa6(2710),
    "nav.dev": _0x3ef6c5(2464),
    "act.connect": _0x54cfa6(2999),
    "act.disconnect": "Trennen",
    "act.refresh": _0x54cfa6(2457),
    "act.newConn": "Neue Verbindung",
    "act.newSlot": _0x3ef6c5(2142),
    "act.delSlot": _0x3ef6c5(1909),
    "act.stop": _0x54cfa6(280),
    "act.save": "Speichern",
    "act.clear": _0x3ef6c5(485),
    "act.reload": _0x54cfa6(2278),
    "dash.connect": _0x54cfa6(2133),
    "dash.armSelect": _0x3ef6c5(692),
    "dash.slotSelect": _0x3ef6c5(1451),
    "dash.quick": "Gesten",
    "state.online": _0x54cfa6(3022),
    "state.offline": _0x54cfa6(375),
    "disconn.title": "Gerät nicht verbunden",
    "help.title": _0x54cfa6(1115),
    "dev.title": _0x3ef6c5(2773)
  },
  es: {
    "nav.dashboard": "Posiciones",
    "nav.manual": _0x54cfa6(1173),
    "nav.record": _0x54cfa6(1087),
    "nav.maker": _0x3ef6c5(3196),
    "nav.aitask": "Tareas IA",
    "nav.ai": _0x3ef6c5(1138),
    "nav.logs": _0x54cfa6(1052),
    "nav.help": _0x3ef6c5(1226),
    "nav.dev": _0x54cfa6(2533),
    "act.connect": _0x3ef6c5(1771),
    "act.disconnect": _0x54cfa6(2756),
    "act.refresh": _0x3ef6c5(1311),
    "act.newConn": _0x54cfa6(1802),
    "act.newSlot": "+ Nuevo",
    "act.delSlot": "Eliminar",
    "act.stop": "■ Parar",
    "act.save": _0x3ef6c5(2208),
    "act.clear": _0x54cfa6(1400),
    "act.reload": "Recargar",
    "dash.connect": _0x54cfa6(2287),
    "dash.armSelect": _0x54cfa6(3168),
    "dash.slotSelect": _0x3ef6c5(1193),
    "dash.quick": _0x3ef6c5(704),
    "state.online": _0x3ef6c5(2599),
    "state.offline": _0x54cfa6(1244),
    "disconn.title": _0x3ef6c5(3096),
    "help.title": "Guía de uso",
    "dev.title": "Errores y desarrollo"
  },
  fr: {
    "nav.dashboard": _0x3ef6c5(781),
    "nav.manual": _0x54cfa6(1587),
    "nav.record": _0x54cfa6(2929),
    "nav.maker": _0x54cfa6(1376),
    "nav.aitask": _0x3ef6c5(1555),
    "nav.ai": "Config IA",
    "nav.logs": _0x3ef6c5(1636),
    "nav.help": _0x3ef6c5(1398),
    "nav.dev": _0x54cfa6(1503),
    "act.connect": _0x3ef6c5(2823),
    "act.disconnect": _0x54cfa6(2413),
    "act.refresh": _0x54cfa6(2956),
    "act.newConn": "Nouvelle connexion",
    "act.newSlot": _0x54cfa6(2043),
    "act.delSlot": _0x3ef6c5(3187),
    "act.stop": "■ Arrêt",
    "act.save": _0x3ef6c5(2446),
    "act.clear": _0x54cfa6(1940),
    "act.reload": _0x3ef6c5(1304),
    "dash.connect": _0x3ef6c5(3184),
    "dash.armSelect": _0x3ef6c5(644),
    "dash.slotSelect": "Position du téléphone",
    "dash.quick": _0x54cfa6(622),
    "state.online": "Connecté",
    "state.offline": _0x3ef6c5(2557),
    "disconn.title": _0x3ef6c5(3079),
    "help.title": _0x54cfa6(354),
    "dev.title": "Bugs & Dév sur mesure"
  },
  id: {
    "nav.dashboard": "Posisi",
    "nav.manual": _0x54cfa6(1173),
    "nav.record": _0x54cfa6(525),
    "nav.maker": "Editor skrip",
    "nav.aitask": _0x3ef6c5(1510),
    "nav.ai": _0x3ef6c5(1513),
    "nav.logs": _0x3ef6c5(1306),
    "nav.help": _0x3ef6c5(3020),
    "nav.dev": _0x3ef6c5(2001),
    "act.connect": _0x3ef6c5(981),
    "act.disconnect": "Putuskan",
    "act.refresh": "Segarkan",
    "act.newConn": _0x3ef6c5(573),
    "act.newSlot": "+ Baru",
    "act.delSlot": "Hapus",
    "act.stop": _0x3ef6c5(1990),
    "act.save": "Simpan",
    "act.clear": _0x3ef6c5(2924),
    "act.reload": "Muat ulang",
    "dash.connect": _0x54cfa6(1539),
    "dash.armSelect": "Lengan (CH340)",
    "dash.slotSelect": _0x54cfa6(2826),
    "dash.quick": "Gestur",
    "state.online": _0x54cfa6(1112),
    "state.offline": _0x3ef6c5(2303),
    "disconn.title": _0x3ef6c5(639),
    "help.title": "Panduan Penggunaan",
    "dev.title": _0x3ef6c5(2001)
  },
  it: {
    "nav.dashboard": _0x54cfa6(1890),
    "nav.manual": _0x54cfa6(1292),
    "nav.record": "Registrazione",
    "nav.maker": _0x54cfa6(2509),
    "nav.aitask": _0x54cfa6(2105),
    "nav.ai": _0x54cfa6(1138),
    "nav.logs": "Log",
    "nav.help": "Guida",
    "nav.dev": "Bug & Sviluppo",
    "act.connect": _0x3ef6c5(671),
    "act.disconnect": "Disconnetti",
    "act.refresh": _0x54cfa6(2723),
    "act.newConn": _0x3ef6c5(749),
    "act.newSlot": _0x54cfa6(1212),
    "act.delSlot": _0x54cfa6(232),
    "act.stop": _0x54cfa6(1346),
    "act.save": "Salva",
    "act.clear": _0x54cfa6(2377),
    "act.reload": _0x54cfa6(553),
    "dash.connect": _0x54cfa6(2877),
    "dash.armSelect": "Braccio (CH340)",
    "dash.slotSelect": "Posizione telefono",
    "dash.quick": _0x54cfa6(2502),
    "state.online": _0x54cfa6(1494),
    "state.offline": _0x54cfa6(1571),
    "disconn.title": "Dispositivo non connesso",
    "help.title": _0x3ef6c5(1763),
    "dev.title": _0x54cfa6(655)
  },
  ja: {
    "nav.dashboard": _0x54cfa6(1668),
    "nav.manual": _0x54cfa6(1837),
    "nav.record": _0x3ef6c5(765),
    "nav.maker": _0x3ef6c5(3083),
    "nav.aitask": _0x54cfa6(2261),
    "nav.ai": _0x54cfa6(979),
    "nav.logs": "ログ",
    "nav.help": _0x3ef6c5(1199),
    "nav.dev": "バグ・開発相談",
    "act.connect": "接続",
    "act.disconnect": "切断",
    "act.refresh": "更新",
    "act.newConn": _0x54cfa6(3106),
    "act.newSlot": _0x3ef6c5(2184),
    "act.delSlot": "削除",
    "act.stop": "■ 停止",
    "act.save": "保存",
    "act.clear": _0x3ef6c5(2934),
    "act.reload": "再読込",
    "dash.connect": "デバイス接続",
    "dash.armSelect": _0x54cfa6(1547),
    "dash.slotSelect": "スマホ位置",
    "dash.quick": _0x54cfa6(474),
    "state.online": "接続済み",
    "state.offline": _0x54cfa6(1155),
    "disconn.title": "デバイス未接続",
    "help.title": _0x54cfa6(1959),
    "dev.title": _0x54cfa6(1175)
  },
  ko: {
    "nav.dashboard": _0x54cfa6(2779),
    "nav.manual": "수동 테스트",
    "nav.record": _0x54cfa6(2767),
    "nav.maker": "스크립트 제작",
    "nav.aitask": _0x3ef6c5(1206),
    "nav.ai": _0x54cfa6(252),
    "nav.logs": "로그",
    "nav.help": _0x3ef6c5(1498),
    "nav.dev": _0x54cfa6(2839),
    "act.connect": "연결",
    "act.disconnect": _0x3ef6c5(920),
    "act.refresh": _0x3ef6c5(1979),
    "act.newConn": "새 연결",
    "act.newSlot": _0x3ef6c5(2163),
    "act.delSlot": "삭제",
    "act.stop": "■ 정지",
    "act.save": "저장",
    "act.clear": _0x3ef6c5(1421),
    "act.reload": _0x54cfa6(838),
    "dash.connect": _0x3ef6c5(1016),
    "dash.armSelect": _0x3ef6c5(1080),
    "dash.slotSelect": "휴대폰 위치",
    "dash.quick": _0x3ef6c5(1842),
    "state.online": _0x54cfa6(2425),
    "state.offline": _0x3ef6c5(1017),
    "disconn.title": "기기가 연결되지 않음",
    "help.title": _0x54cfa6(1734),
    "dev.title": "버그 · 개발"
  },
  ru: {
    "nav.dashboard": _0x3ef6c5(543),
    "nav.manual": _0x54cfa6(1379),
    "nav.record": _0x3ef6c5(1992),
    "nav.maker": "Редактор скриптов",
    "nav.aitask": _0x54cfa6(2433),
    "nav.ai": _0x3ef6c5(1438),
    "nav.logs": "Журнал",
    "nav.help": "Справка",
    "nav.dev": _0x54cfa6(1074),
    "act.connect": "Подключить",
    "act.disconnect": "Отключить",
    "act.refresh": "Обновить",
    "act.newConn": _0x3ef6c5(1883),
    "act.newSlot": _0x3ef6c5(2609),
    "act.delSlot": "Удалить",
    "act.stop": "■ Стоп",
    "act.save": _0x3ef6c5(2712),
    "act.clear": _0x3ef6c5(1630),
    "act.reload": _0x54cfa6(532),
    "dash.connect": _0x54cfa6(646),
    "dash.armSelect": _0x3ef6c5(1783),
    "dash.slotSelect": _0x3ef6c5(2834),
    "dash.quick": _0x54cfa6(3052),
    "state.online": _0x54cfa6(1046),
    "state.offline": _0x54cfa6(2016),
    "disconn.title": _0x54cfa6(998),
    "help.title": _0x54cfa6(445),
    "dev.title": _0x3ef6c5(1074)
  },
  th: {
    "nav.dashboard": _0x3ef6c5(299),
    "nav.manual": _0x54cfa6(1219),
    "nav.record": _0x54cfa6(2728),
    "nav.maker": _0x3ef6c5(576),
    "nav.aitask": _0x3ef6c5(1310),
    "nav.ai": _0x3ef6c5(2025),
    "nav.logs": "บันทึกการทำงาน",
    "nav.help": "วิธีใช้",
    "nav.dev": _0x3ef6c5(647),
    "act.connect": "เชื่อมต่อ",
    "act.disconnect": "ตัดการเชื่อมต่อ",
    "act.refresh": _0x3ef6c5(1762),
    "act.newConn": _0x3ef6c5(2337),
    "act.newSlot": _0x3ef6c5(2487),
    "act.delSlot": "ลบ",
    "act.stop": "■ หยุด",
    "act.save": _0x54cfa6(3025),
    "act.clear": _0x54cfa6(706),
    "act.reload": _0x3ef6c5(1436),
    "dash.connect": "การเชื่อมต่ออุปกรณ์",
    "dash.armSelect": _0x3ef6c5(242),
    "dash.slotSelect": "ตำแหน่งมือถือ",
    "dash.quick": "ท่าทาง",
    "state.online": _0x3ef6c5(3046),
    "state.offline": _0x54cfa6(1958),
    "disconn.title": _0x54cfa6(996),
    "help.title": _0x3ef6c5(1770),
    "dev.title": "รายงานบั๊ก · พัฒนาต่อ"
  }
};
let lang = localStorage[_0x3ef6c5(2670)](_0x3ef6c5(479)) || "en";
function t(_0x207db6) {
  return I18N[lang] && I18N[lang][_0x207db6] || I18N.en[_0x207db6] || _0x207db6;
}
function applyI18n() {
  const _0x14e977 = {
    _0x120474: 3141,
    _0x358bce: 2059,
    _0x44e39f: 3089,
    _0x290928: 2014,
    _0x251b02: 1186,
    _0xa37f90: 2412,
    _0x4cd83a: 1952,
    _0x3f42e0: 524,
    _0x141ef9: 1039,
    _0x229cea: 1365,
    _0x52042a: 1542,
    _0x4c643a: 1820,
    _0x1fbbde: 1486
  };
  const _0x4e8908 = {
    _0x253037: 2470,
    _0x339166: 3159
  };
  const _0x330cb1 = _0x54cfa6;
  const _0x4dfea8 = _0x54cfa6;
  $$(_0x330cb1(2957))[_0x330cb1(_0x14e977._0x120474)](_0x738477 => {
    const _0xd1f9e4 = _0x4dfea8;
    const _0x4c64e9 = _0x4dfea8;
    _0x738477.textContent = t(_0x738477[_0xd1f9e4(1393)][_0x4c64e9(2291)]);
  });
  $$(_0x330cb1(_0x14e977._0x358bce))[_0x330cb1(3141)](_0xca571a => {
    const _0x3319c6 = _0x330cb1;
    const _0xbab2dc = _0x330cb1;
    _0xca571a[_0x3319c6(_0x4e8908._0x253037)] = t(_0xca571a.dataset[_0xbab2dc(_0x4e8908._0x339166)]);
  });
  $(_0x4dfea8(3219))[_0x4dfea8(_0x14e977._0x44e39f)] = state[_0x330cb1(_0x14e977._0x290928)] ? t(_0x4dfea8(1772)) : t(_0x330cb1(_0x14e977._0x251b02));
  $(_0x4dfea8(_0x14e977._0xa37f90)).textContent = state[_0x330cb1(_0x14e977._0x4cd83a)] ? t(_0x4dfea8(1833)) : t("cam.start");
  const _0x47e09b = $(_0x4dfea8(518));
  if (_0x47e09b) {
    _0x47e09b[_0x4dfea8(_0x14e977._0x3f42e0)] = t(_0x4dfea8(_0x14e977._0x141ef9));
  }
  updateSaveBtnLabel();
  document.title = _0x4dfea8(_0x14e977._0x229cea);
  const _0x27d64a = $(_0x4dfea8(_0x14e977._0x52042a));
  if (_0x27d64a && _0x27d64a.value !== lang) {
    _0x27d64a.value = LANGUAGES[_0x330cb1(_0x14e977._0x4c643a)](([_0x4d139d]) => _0x4d139d === lang) ? lang : "en";
  }
  if (typeof renderHelp === _0x330cb1(_0x14e977._0x1fbbde)) {
    renderHelp();
  }
  if (typeof refreshCamBindState === _0x4dfea8(1486)) {
    refreshCamBindState();
  }
}
const state = {
  connected: false,
  camOn: false,
  kbOverlayOn: false,
  arms: [],
  armIdx: -1,
  slot: null,
  cfg: null,
  lastPos: null,
  camMode: "tap",
  armedBtn: null,
  camStream: null,
  camDeviceId: localStorage.getItem("ap_cam_id") || null,
  camAfOn: localStorage[_0x3ef6c5(2670)](_0x54cfa6(237)) === "1",
  camExpManual: localStorage[_0x54cfa6(2670)](_0x54cfa6(1705)) === "1",
  camCaps: null,
  camLandscape: localStorage[_0x3ef6c5(2670)](_0x54cfa6(231)) === "1",
  recLandscape: localStorage[_0x54cfa6(2670)](_0x3ef6c5(2421)) === "1",
  rot: 90,
  resW: 540,
  resH: 960,
  gcalLast: null,
  gDraft: null
};
function toast(_0x9e3207, _0x9c5f03 = "", _0xa2594a = 3200) {
  const _0x491ab4 = {
    _0xfe3acb: 2415,
    _0x4d251d: 1862
  };
  const _0x5066d9 = _0x3ef6c5;
  const _0x2bfd44 = _0x3ef6c5;
  const _0x22c817 = document[_0x5066d9(1156)]("div");
  _0x22c817[_0x5066d9(577)] = _0x2bfd44(_0x491ab4._0xfe3acb) + _0x9c5f03;
  _0x22c817[_0x2bfd44(3089)] = _0x9e3207;
  $(_0x5066d9(805))[_0x5066d9(1305)](_0x22c817);
  const _0x40b583 = setTimeout(() => _0x2f1ea2(), _0xa2594a);
  function _0x2f1ea2() {
    const _0xf760ba = _0x2bfd44;
    const _0x1f861d = _0x2bfd44;
    clearTimeout(_0x40b583);
    _0x22c817[_0xf760ba(2314)][_0xf760ba(3005)](_0xf760ba(2229));
    setTimeout(() => _0x22c817.remove(), 320);
  }
  _0x22c817[_0x2bfd44(_0x491ab4._0x4d251d)] = _0x2f1ea2;
  return _0x22c817;
}
let _confirmCb = null;
function showConfirm({
  title: _0x2dbaea,
  message: _0x5273fa,
  okText: _0x5a3c39,
  cancelText: _0x12fb53,
  onOk: _0x15f640
}) {
  const _0x31b838 = {
    _0x168d35: 327,
    _0x36dd8c: 3089,
    _0x115d3f: 2378,
    _0xd7ecb7: 1474,
    _0x2bbbd7: 2314,
    _0x44f261: 1225
  };
  const _0x21fa63 = _0x3ef6c5;
  const _0x1d49fa = _0x3ef6c5;
  const _0x4b069f = $(_0x21fa63(2928));
  $(_0x21fa63(1163))[_0x21fa63(3089)] = _0x2dbaea || "";
  $(_0x1d49fa(_0x31b838._0x168d35))[_0x1d49fa(_0x31b838._0x36dd8c)] = _0x5273fa || "";
  const _0x310313 = $(_0x1d49fa(_0x31b838._0x115d3f));
  const _0x496fa0 = $(_0x21fa63(2807));
  _0x310313[_0x1d49fa(_0x31b838._0x36dd8c)] = _0x5a3c39 || (lang === "zh" ? "确定" : "OK");
  _0x496fa0.textContent = _0x12fb53 || (lang === "zh" ? "取消" : _0x1d49fa(_0x31b838._0xd7ecb7));
  _confirmCb = _0x15f640 || null;
  _0x4b069f[_0x21fa63(_0x31b838._0x2bbbd7)][_0x1d49fa(3005)](_0x21fa63(_0x31b838._0x44f261));
}
function hideConfirm() {
  const _0x10a755 = {
    _0x152f38: 2928,
    _0x4d2002: 2314,
    _0x4e5161: 2116
  };
  const _0x23fd5f = _0x54cfa6;
  const _0x263242 = _0x54cfa6;
  $(_0x23fd5f(_0x10a755._0x152f38))[_0x23fd5f(_0x10a755._0x4d2002)][_0x23fd5f(_0x10a755._0x4e5161)](_0x263242(1225));
  _confirmCb = null;
}
function bindConfirmModal() {
  const _0xbe3c1a = {
    _0x2f9b09: 1278
  };
  const _0x59aa0d = _0x3ef6c5;
  const _0x3d356c = _0x3ef6c5;
  $(_0x59aa0d(2378))[_0x59aa0d(_0xbe3c1a._0x2f9b09)] = () => {
    const _0xe03419 = _confirmCb;
    hideConfirm();
    if (_0xe03419) {
      _0xe03419();
    }
  };
  $(_0x59aa0d(2807))[_0x3d356c(_0xbe3c1a._0x2f9b09)] = hideConfirm;
  $(_0x3d356c(2928))[_0x59aa0d(_0xbe3c1a._0x2f9b09)] = _0x3f88ca => {
    const _0x4c7638 = _0x3d356c;
    const _0x4236f8 = _0x3d356c;
    if (_0x3f88ca[_0x4c7638(2559)].id === _0x4c7638(3035)) {
      hideConfirm();
    }
  };
}
function logLine(_0x4a0db4, _0x296f54) {
  const _0x5956fd = {
    _0x261f24: 656,
    _0x4c6cf6: 792,
    _0x3898af: 1198,
    _0x3f69fe: 1402,
    _0x49cfcf: 1955,
    _0x1f8f2c: 2276,
    _0x58fed3: 2818,
    _0x144ac3: 2276
  };
  const _0x9c311e = _0x54cfa6;
  const _0x587c1e = _0x54cfa6;
  const _0x3c69ff = $(_0x9c311e(1439));
  const _0x15e638 = document.createElement(_0x9c311e(1611));
  const _0x440bbf = [_0x9c311e(_0x5956fd._0x261f24), _0x587c1e(1601)].includes(_0x4a0db4) ? _0x4a0db4 : /tap/[_0x9c311e(547)](_0x4a0db4) ? _0x9c311e(1920) : _0x4a0db4 === "ok" ? "ok" : _0x9c311e(1920);
  _0x15e638.className = _0x587c1e(1520) + _0x440bbf;
  const _0x2e2cfa = new Date().toTimeString()[_0x587c1e(_0x5956fd._0x4c6cf6)](0, 8);
  _0x15e638[_0x9c311e(_0x5956fd._0x3898af)] = _0x9c311e(2469) + _0x2e2cfa + _0x9c311e(3008) + _0x4a0db4.toUpperCase() + _0x9c311e(1853);
  _0x15e638[_0x9c311e(1506)](".m")[_0x9c311e(3089)] = _0x296f54;
  _0x3c69ff[_0x9c311e(1305)](_0x15e638);
  while (_0x3c69ff[_0x9c311e(_0x5956fd._0x3f69fe)][_0x587c1e(625)] > 500) {
    _0x3c69ff[_0x587c1e(499)][_0x9c311e(2116)]();
  }
  _0x3c69ff[_0x9c311e(628)] = _0x3c69ff.scrollHeight;
  if (_0x4a0db4 !== _0x9c311e(_0x5956fd._0x49cfcf)) {
    console[_0x587c1e(_0x5956fd._0x1f8f2c)]("[" + _0x4a0db4 + "] " + _0x296f54);
  }
  if (/^\[AI-Task\]|^\[AI\]|UNCALIBRATED|envelope limit|arm:|aiError/i[_0x587c1e(547)](_0x296f54) || _0x4a0db4 === _0x9c311e(1601)) {
    try {
      if (window.api && window[_0x9c311e(_0x5956fd._0x58fed3)][_0x9c311e(2276)]) {
        window.api[_0x9c311e(_0x5956fd._0x144ac3)][_0x587c1e(1459)](_0x4a0db4.toUpperCase() + " " + _0x296f54, _0x587c1e(1235));
      }
    } catch (_0x30228f) {}
  }
}
$$(".nav-item").forEach(_0x11b084 => {
  const _0x7a3080 = {
    _0x1b7438: 2875,
    _0xa73fe1: 844
  };
  const _0x49ad55 = {
    _0x2e74d4: 1064,
    _0x1d5345: 3102,
    _0x56f4cc: 3141,
    _0x2d321d: 2314,
    _0x2b3d54: 3005,
    _0x539d9b: 405,
    _0x32e846: 1276,
    _0x1e3e39: 1393,
    _0x4df588: 2049,
    _0x398a33: 1393
  };
  const _0x8b93f9 = _0x3ef6c5;
  const _0x45ba9c = _0x3ef6c5;
  _0x11b084[_0x8b93f9(_0x7a3080._0x1b7438)](_0x45ba9c(_0x7a3080._0xa73fe1), () => {
    const _0x47ae42 = _0x8b93f9;
    const _0x52e323 = _0x8b93f9;
    const _0x259e85 = document.getElementById(_0x47ae42(_0x49ad55._0x2e74d4) + _0x11b084.dataset[_0x52e323(405)]) || document.getElementById(_0x47ae42(_0x49ad55._0x1d5345));
    $$(".nav-item")[_0x47ae42(_0x49ad55._0x56f4cc)](_0x3ca96d => _0x3ca96d[_0x52e323(2314)][_0x47ae42(2116)](_0x47ae42(1876)));
    _0x11b084[_0x47ae42(_0x49ad55._0x2d321d)].add("active");
    $$(_0x52e323(763))[_0x47ae42(3141)](_0x536cec => _0x536cec[_0x52e323(2314)][_0x47ae42(2116)](_0x52e323(1876)));
    _0x259e85.classList[_0x52e323(_0x49ad55._0x2b3d54)](_0x47ae42(1876));
    updateDisconnMask();
    if (_0x11b084[_0x47ae42(1393)][_0x52e323(405)] === "manual") {
      updateManualStatus();
      renderManualSlots();
    }
    if (_0x11b084[_0x52e323(1393)][_0x52e323(_0x49ad55._0x539d9b)] === _0x52e323(_0x49ad55._0x32e846)) {
      refreshRecordPage();
    }
    if (_0x11b084[_0x52e323(_0x49ad55._0x1e3e39)][_0x47ae42(405)] === _0x52e323(_0x49ad55._0x4df588)) {
      refreshMakerPage();
    }
    if (_0x11b084.dataset[_0x52e323(405)] === _0x52e323(1235)) {
      refreshAtPage();
    }
    if (_0x11b084[_0x52e323(_0x49ad55._0x398a33)][_0x47ae42(405)] === "ai") {
      aiLoadConfig();
    }
  });
});
$(_0x54cfa6(2353))[_0x3ef6c5(2875)](_0x3ef6c5(844), () => api.win[_0x3ef6c5(2751)]());
$(_0x54cfa6(913))[_0x3ef6c5(2875)](_0x3ef6c5(844), () => api[_0x54cfa6(665)].max());
$(_0x54cfa6(863))[_0x3ef6c5(2875)](_0x54cfa6(844), () => api.win[_0x54cfa6(2758)]());
const LANGUAGES = [["zh", "中文"], ["en", _0x54cfa6(1070)], ["de", "Deutsch"], ["es", "Español"], ["fr", _0x3ef6c5(487)], ["id", "Bahasa Indonesia"], ["it", "Italiano"], ["ja", "日本語"], ["ko", _0x3ef6c5(927)], ["ru", _0x3ef6c5(3163)], ["th", _0x54cfa6(2891)]];
(function initLangSelect() {
  const _0x4ec189 = {
    _0x368ea7: 1542,
    _0x2bba81: 1156
  };
  const _0x3a71e6 = _0x54cfa6;
  const _0x4dd7d4 = _0x54cfa6;
  const _0x19903e = $(_0x3a71e6(_0x4ec189._0x368ea7));
  for (const [_0x3e22bf, _0x551639] of LANGUAGES) {
    const _0x2b5249 = document[_0x3a71e6(_0x4ec189._0x2bba81)](_0x4dd7d4(2739));
    _0x2b5249[_0x4dd7d4(1988)] = _0x3e22bf;
    _0x2b5249[_0x3a71e6(3089)] = _0x551639;
    _0x19903e[_0x3a71e6(1305)](_0x2b5249);
  }
  _0x19903e[_0x4dd7d4(1988)] = LANGUAGES[_0x3a71e6(1820)](([_0x2068c6]) => _0x2068c6 === lang) ? lang : "en";
})();
$(_0x54cfa6(1542))[_0x3ef6c5(2875)](_0x3ef6c5(2006), () => {
  const _0x4a1c8e = {
    _0x53b81e: 1542,
    _0x3a74b4: 479
  };
  const _0x324590 = _0x54cfa6;
  const _0x1727a6 = _0x54cfa6;
  lang = $(_0x324590(_0x4a1c8e._0x53b81e)).value || "en";
  localStorage[_0x1727a6(660)](_0x324590(_0x4a1c8e._0x3a74b4), lang);
  applyI18n();
  applyManualOrientation();
  applyRecordOrientation();
  applyMakerOrientation();
  refreshGlobalState();
});
function helpSections() {
  const _0x2c1586 = {
    _0x40d687: 292,
    _0x52b9a8: 2606,
    _0x515ff6: 1999,
    _0x401913: 2899,
    _0xb0f66d: 1091,
    _0x26e1d2: 1484,
    _0x537c92: 3124,
    _0x103438: 2666,
    _0x5381b1: 1295,
    _0x4584e5: 1790,
    _0x397ad3: 406,
    _0x25365b: 3055,
    _0x201856: 1901,
    _0x13a0be: 2927,
    _0x1c4854: 2399,
    _0x44a0e2: 360,
    _0x21d6c3: 315,
    _0x13269f: 2651,
    _0x1490a9: 2838,
    _0x2f4ef0: 2284,
    _0x18c7a2: 2539,
    _0x1bef17: 2629,
    _0x58bc22: 1348,
    _0x4a35d5: 2379,
    _0x5a14dc: 1830,
    _0x5d5d5c: 2992,
    _0x44e6ef: 530,
    _0x2ab0dd: 799,
    _0x38b37b: 2187,
    _0x3e839b: 2974,
    _0x115c57: 2659,
    _0x10b9f8: 1056,
    _0x43307e: 313,
    _0x51c51e: 2761,
    _0x40b809: 1132,
    _0x2e5c62: 2836,
    _0x3bd112: 2130,
    _0x53d345: 808,
    _0x3ceb66: 2347,
    _0x2479f4: 2952,
    _0x5c0245: 2193,
    _0x66fa9b: 1125,
    _0x4a971d: 846,
    _0x495c91: 900,
    _0x13ba35: 417,
    _0x178d8c: 983,
    _0x5d8c0f: 1170,
    _0x145438: 2414,
    _0x520f6c: 2641,
    _0x42cdbf: 480,
    _0x1ed852: 3058,
    _0x1f1189: 1605
  };
  const _0x36f7ac = _0x54cfa6;
  const _0x1eff83 = _0x54cfa6;
  if (lang === "zh") {
    return [["0. 快速上手", [_0x36f7ac(_0x2c1586._0x40d687)]], ["准备. 首次使用前的电脑与手机设置", [_0x1eff83(_0x2c1586._0x52b9a8), "【电脑】JxbService 驱动服务：连接设备时若提示未检测到驱动服务，按弹窗或服务卡片上的「安装驱动」一键安装（需在 UAC 中点\"是\"），文件已内置，无需另找。极少数精简版 Windows 若服务安装后启动失败，请在驱动文件夹运行 VC_redist.x86.exe 安装 VC++ 运行库后重启电脑。", _0x1eff83(2510), _0x1eff83(2591)]], [_0x36f7ac(_0x2c1586._0x515ff6), [_0x36f7ac(_0x2c1586._0x401913), _0x36f7ac(2177), _0x1eff83(229), "新建连接：再打开一个软件窗口，可独立连接另一台机械臂（可反复新建）。脚本等数据在所有窗口共享，机位标定按机械臂各自独立。"]], [_0x1eff83(2780), [[_0x36f7ac(_0x2c1586._0xb0f66d), _0x1eff83(_0x2c1586._0x26e1d2)], [_0x36f7ac(402), _0x36f7ac(289)], ["点动控制", _0x1eff83(609)], ["实时画面", _0x36f7ac(2625)], [_0x1eff83(_0x2c1586._0x537c92), _0x36f7ac(_0x2c1586._0x103438)], [_0x36f7ac(_0x2c1586._0x5381b1), _0x36f7ac(2172)], ["捕捉机械臂位置（mm）", _0x1eff83(2833)], [_0x36f7ac(_0x2c1586._0x4584e5), _0x36f7ac(1564)], [_0x1eff83(_0x2c1586._0x397ad3), _0x1eff83(_0x2c1586._0x25365b)]]], [_0x36f7ac(702), [_0x36f7ac(562)]], [_0x1eff83(_0x2c1586._0x201856), ["开启录制后对画面进行点击 / 滑动，操作自动记录为脚本步骤；支持回放、倍速执行、保存。脚本保存后所有机械臂共享。"]], [_0x1eff83(3222), [_0x1eff83(_0x2c1586._0x13a0be)]], [_0x36f7ac(_0x2c1586._0x1c4854), [_0x1eff83(2530), _0x36f7ac(_0x2c1586._0x44a0e2), _0x36f7ac(1866), _0x1eff83(1977)]], ["7. nav.ai", [_0x36f7ac(1518)]], ["8. AI 配置页", [_0x1eff83(1931)]], [_0x1eff83(1189), [_0x36f7ac(_0x2c1586._0x21d6c3)]], ["10. 原始机械臂 API 接口", [_0x1eff83(3090), _0x36f7ac(1194), ["指令表（daima）", _0x1eff83(_0x2c1586._0x13269f)], [_0x36f7ac(_0x2c1586._0x1490a9), _0x36f7ac(2503)], ["示例 1：浏览器直接调用", _0x36f7ac(584)], _0x36f7ac(348), [_0x1eff83(3202), _0x36f7ac(298)], "@@X297.6Y300.0   →  Z4.8   →（等待 100~200ms）→  Z0", [_0x1eff83(_0x2c1586._0x2f4ef0), _0x36f7ac(2341)], _0x1eff83(2258), [_0x36f7ac(_0x2c1586._0x18c7a2), "先移动到滑动起点 → 落笔 → 移动到终点（中间可多发几条 X/Y 形成轨迹）→ 抬笔："], _0x1eff83(_0x2c1586._0x1bef17), [_0x1eff83(1136), _0x36f7ac(316)], _0x36f7ac(376), [_0x36f7ac(2260), _0x36f7ac(_0x2c1586._0x58bc22)], "@@curl \"http://127.0.0.1:8082/MyWcfService/getstring?duankou=0&hco=1436&daima=X0Y0Z0\"", [_0x36f7ac(_0x2c1586._0x4a35d5), ""], "@@import time, requests\nBASE = \"http://127.0.0.1:8082/MyWcfService/getstring\"\nHCO = 1436\n\ndef cmd(daima):\n    r = requests.get(BASE, params={\"duankou\": \"0\", \"hco\": HCO, \"daima\": daima}, timeout=10)\n    print(daima, \"->\", r.text)\n    time.sleep(0.2)          # 等待机械运动完成\n\ncmd(\"X0Y0Z0\")               # 上电回零\ncmd(\"X297.6Y300.0\")         # 移动\ncmd(\"Z4.8\"); time.sleep(0.15)  # 落笔并按压 150ms\ncmd(\"Z0\")                   # 抬笔\ncmd(\"X0Y0Z0\"); cmd(\"0\")     # 回零并关闭串口", ["注意事项", _0x36f7ac(_0x2c1586._0x5a14dc)]]]];
  }
  return [["0. Quick start", [_0x36f7ac(3211)]], [_0x36f7ac(2266), [_0x36f7ac(_0x2c1586._0x5d5d5c), _0x1eff83(_0x2c1586._0x44e6ef), _0x1eff83(1407), _0x36f7ac(2776)]], [_0x36f7ac(_0x2c1586._0x2ab0dd), [_0x1eff83(_0x2c1586._0x38b37b), "Connect: opens the serial port and initializes the arm. Required for all features. On first use, if \"Driver service not found\" appears, click \"Install driver\" (or confirm the prompt when connecting) and approve the UAC dialog — the JxbService driver is bundled with the app and installs/starts automatically; no separate installer is needed.", "Disconnect: safe disconnect (pen lifts and returns to image centre).", _0x1eff83(2831)]], [_0x1eff83(_0x2c1586._0x3e839b), [["Phone slots", _0x1eff83(_0x2c1586._0x115c57)], [_0x1eff83(_0x2c1586._0x10b9f8), _0x36f7ac(1317)], [_0x1eff83(1406), _0x36f7ac(451)], [_0x1eff83(1214), _0x36f7ac(_0x2c1586._0x43307e)], [_0x36f7ac(1689), _0x1eff83(_0x2c1586._0x51c51e)], [_0x1eff83(1674), "Box ONLY the key area: top edge flush with the TOP of the first letter row (Q..P), bottom edge flush with the bottom of the bottom function row (123 / language toggle / space / symbol / enter). NEVER include the function strip above the letters — the candidate/suggestion word bar, emoji or settings toolbar are NOT part of the keyboard. Key coordinates are derived proportionally from this box, so any extra strip stretches every tap off target. After dragging, verify with \"Key overlay\" on Manual Test: the yellow circles must sit exactly on the real keys."], [_0x1eff83(_0x2c1586._0x40b809), _0x36f7ac(345)], [_0x1eff83(_0x2c1586._0x2e5c62), _0x1eff83(_0x2c1586._0x3bd112)], ["Numeric parameters", "Resource number (hco), pen centre X/Y, nav key coordinates (Back/Home/Menu/Kill-all), multi-click jitter px, phone platform (Android/iOS/HarmonyOS)."]]], [_0x36f7ac(254), [_0x36f7ac(_0x2c1586._0x53d345)]], [_0x36f7ac(_0x2c1586._0x3ceb66), [_0x1eff83(2430)]], ["5. Script Maker page", ["Build automation flows from scratch: tap / swipe / long-press / condition / loop rich steps, OCR text targeting, import recorded scripts, test runs. Scripts are shared by all arms."]], [_0x36f7ac(2252), [_0x36f7ac(_0x2c1586._0x2479f4), _0x1eff83(1432), _0x36f7ac(3030), _0x1eff83(1271)]], [_0x36f7ac(3227), [_0x36f7ac(1755)]], ["8. AI Config page", [_0x1eff83(_0x2c1586._0x5c0245)]], [_0x1eff83(_0x2c1586._0x66fa9b), ["Live engine telemetry and UI events with copy/clear; Kafan key logs also land in logs/aitask.log."]], [_0x1eff83(1116), ["The software drives the arm through a local Windows service (JxbService) via HTTP GET commands — the same interface as the original host software, callable from a browser / curl / your own program for secondary development.", _0x36f7ac(1754), [_0x1eff83(1757), "X0Y0Z0 = power-on go-home; X{mm}Y{mm} = move pen tip to (X,Y) in mm; Z{mm} = lower pen (Z axis) to the given mm; Z0 = lift pen; 0 = close serial port."], [_0x1eff83(1692), _0x1eff83(_0x2c1586._0x4a971d)], ["Example 1: call directly from a browser", "Paste the full URL into the address bar and press Enter (equivalent to clicking go-home in this app):"], _0x36f7ac(2911), [_0x1eff83(_0x2c1586._0x495c91), _0x1eff83(1433)], _0x36f7ac(3042), [_0x36f7ac(_0x2c1586._0x13ba35), "Same as a tap, but hold the pen down for 800-1500ms:"], _0x36f7ac(2901), ["Example 4: swipe (upward shown)", _0x1eff83(1072)], "@@X297.6Y350.0 (start) → Z4.8 (down)\n→ X297.6Y320.0 → X297.6Y290.0 → X297.6Y260.0 (trail)\n→ Z0 (up)", [_0x1eff83(_0x2c1586._0x178d8c), "Power-on go-home → several taps/swipes → go home (pen leaves the canvas) → close the port when done:"], _0x1eff83(_0x2c1586._0x5d8c0f), [_0x1eff83(_0x2c1586._0x145438), _0x1eff83(_0x2c1586._0x520f6c)], _0x1eff83(_0x2c1586._0x42cdbf), ["Example 7: Python (requests, sent serially)", ""], "@@import time, requests\nBASE = \"http://127.0.0.1:8082/MyWcfService/getstring\"\nHCO = 1436\n\ndef cmd(daima):\n    r = requests.get(BASE, params={\"duankou\": \"0\", \"hco\": HCO, \"daima\": daima}, timeout=10)\n    print(daima, \"->\", r.text)\n    time.sleep(0.2)          # wait for the motion to finish\n\ncmd(\"X0Y0Z0\")                  # power-on go-home\ncmd(\"X297.6Y300.0\")            # move\ncmd(\"Z4.8\"); time.sleep(0.15)  # pen down, hold 150ms\ncmd(\"Z0\")                      # pen up\ncmd(\"X0Y0Z0\"); cmd(\"0\")        # go home and close the port", [_0x36f7ac(_0x2c1586._0x1ed852), _0x36f7ac(_0x2c1586._0x1f1189)]]]];
}
function renderHelp() {
  const _0x210310 = {
    _0x2928c4: 3233,
    _0x7468e1: 3141,
    _0x54f2c1: 1677,
    _0x57b61e: 3210
  };
  const _0x2b76c5 = {
    _0x31829b: 2456,
    _0x505fea: 466,
    _0x466789: 752,
    _0x5c2c99: 1799,
    _0x2e55ed: 879,
    _0x56b1f7: 291,
    _0x361eec: 792,
    _0x38f966: 535
  };
  const _0x533071 = _0x3ef6c5;
  const _0x2b3209 = _0x3ef6c5;
  const _0x231171 = document[_0x533071(2171)](_0x533071(_0x210310._0x2928c4));
  if (!_0x231171) {
    return;
  }
  const _0x90a59f = _0x73456e => String(_0x73456e)[_0x2b3209(2569)](/&/g, "&amp;")[_0x533071(2569)](/</g, "&lt;")[_0x533071(2569)](/>/g, _0x533071(380));
  const _0x201bb9 = _0xc918e => _0x90a59f(_0xc918e)[_0x2b3209(2569)](/\n/g, "<br>");
  const _0x456f2c = [];
  const _0x476fc0 = helpSections();
  _0x476fc0[_0x533071(_0x210310._0x7468e1)]((_0x121fad, _0x15cc8b) => {
    const _0x1c6b4b = _0x533071;
    const _0x209e3a = _0x533071;
    const _0x1efe2f = String(_0x121fad[0])[_0x1c6b4b(2569)](/^\d+\.\s*/, "");
    _0x456f2c[_0x1c6b4b(_0x2b76c5._0x31829b)](_0x1c6b4b(_0x2b76c5._0x505fea) + (_0x15cc8b + 1) + ". " + _0x90a59f(_0x1efe2f) + _0x209e3a(779));
    for (const _0x3c9c69 of _0x121fad[1]) {
      if (Array[_0x209e3a(_0x2b76c5._0x466789)](_0x3c9c69)) {
        _0x456f2c[_0x1c6b4b(2456)](_0x1c6b4b(319) + _0x90a59f(_0x3c9c69[0]) + "</h3><p>" + _0x201bb9(_0x3c9c69[1]) + _0x209e3a(_0x2b76c5._0x5c2c99));
      } else if (String(_0x3c9c69)[_0x209e3a(_0x2b76c5._0x2e55ed)]("@@")) {
        _0x456f2c[_0x209e3a(2456)](_0x209e3a(_0x2b76c5._0x56b1f7) + _0x90a59f(String(_0x3c9c69).slice(2)) + "</pre>");
      } else if (String(_0x3c9c69)[_0x209e3a(879)]("##")) {
        _0x456f2c[_0x209e3a(2456)](_0x209e3a(2327) + String(_0x3c9c69)[_0x1c6b4b(_0x2b76c5._0x361eec)](2) + _0x209e3a(1746));
      } else {
        _0x456f2c[_0x1c6b4b(_0x2b76c5._0x31829b)](_0x209e3a(_0x2b76c5._0x38f966) + _0x201bb9(_0x3c9c69) + "</p>");
      }
    }
  });
  _0x456f2c.push(_0x533071(_0x210310._0x54f2c1) + _0x90a59f(t(_0x2b3209(1553))) + _0x533071(_0x210310._0x57b61e));
  _0x456f2c.push("<p>" + _0x90a59f(t(_0x2b3209(2383))) + _0x533071(1799));
  _0x456f2c[_0x2b3209(2456)](_0x2b3209(595));
  _0x231171[_0x2b3209(1198)] = _0x456f2c.join("");
}
const EXT_URLS = {
  tg: _0x3ef6c5(3019),
  wa: "https://wa.me/8613264588884"
};
async function openExt(_0x26f3b8) {
  const _0x2ee646 = {
    _0x33c299: 2420,
    _0x57fa86: 1601
  };
  const _0x3cea4d = {
    _0x208af5: 1887,
    _0x8522be: 2270,
    _0x565e1c: 2405,
    _0x4e490a: 1726,
    _0x47fe84: 2507,
    _0x33a919: 2674
  };
  const _0x93cc50 = _0x3ef6c5;
  const _0x338d8b = _0x3ef6c5;
  const _0x1d0600 = function () {
    let _0x1aa678 = true;
    return function (_0x1106ed, _0x954660) {
      const _0x3bea85 = _0x1aa678 ? function () {
        const _0x17db5f = _0xf086;
        if (_0x954660) {
          const _0x1b5405 = _0x954660[_0x17db5f(733)](_0x1106ed, arguments);
          _0x954660 = null;
          return _0x1b5405;
        }
      } : function () {};
      _0x1aa678 = false;
      return _0x3bea85;
    };
  }();
  const _0x2e0ecf = _0x1d0600(this, function () {
    const _0x581afc = _0xf086;
    const _0x3a41eb = _0xf086;
    if (_0x2e0ecf[_0x581afc(_0x3cea4d._0x208af5)]()[_0x581afc(2405)]()[_0x581afc(_0x3cea4d._0x8522be)]("\n") !== -1) {
      return;
    }
    return _0x2e0ecf[_0x581afc(_0x3cea4d._0x565e1c)]()[_0x581afc(2674)](_0x581afc(_0x3cea4d._0x4e490a)).toString()[_0x581afc(_0x3cea4d._0x47fe84)](_0x2e0ecf)[_0x3a41eb(_0x3cea4d._0x33a919)]("(((.+)+)+)+$");
  });
  _0x2e0ecf();
  try {
    const _0x29a7f4 = await api[_0x93cc50(_0x2ee646._0x33c299)][_0x93cc50(1465)](EXT_URLS[_0x26f3b8]);
    if (_0x29a7f4 && _0x29a7f4.ok === false) {
      toast(_0x338d8b(1425) + _0x29a7f4[_0x338d8b(_0x2ee646._0x57fa86)], "", 2500);
    }
  } catch (_0x45839d) {
    toast(_0x93cc50(1425) + _0x45839d[_0x338d8b(1665)], "", 2500);
  }
}
$(_0x54cfa6(2034)).addEventListener(_0x54cfa6(844), () => openExt("tg"));
$("#btnDevWa").addEventListener(_0x54cfa6(844), () => openExt("wa"));
$(_0x3ef6c5(1921))[_0x54cfa6(2875)]("click", _0x3838ab => {
  const _0x4b639a = {
    _0xc0cd01: 3121,
    _0x50ff47: 1393,
    _0x310cad: 614
  };
  const _0x30052b = {
    _0x10af08: 3048
  };
  const _0x48189e = _0x3ef6c5;
  const _0x3f9721 = _0x3ef6c5;
  const _0x496d0e = _0x3838ab[_0x48189e(2559)][_0x3f9721(_0x4b639a._0xc0cd01)](_0x48189e(2932));
  if (_0x496d0e) {
    return openExt(_0x496d0e[_0x48189e(_0x4b639a._0x50ff47)][_0x48189e(_0x4b639a._0x310cad)]);
  }
  const _0x101152 = _0x3838ab.target.closest(_0x48189e(1153));
  if (_0x101152) {
    api.vendor[_0x3f9721(2282)](_0x101152[_0x3f9721(_0x4b639a._0x50ff47)][_0x3f9721(2073)]).then(_0x427287 => {
      const _0xb7ec65 = _0x48189e;
      const _0x50f712 = _0x48189e;
      if (_0x427287 && _0x427287.ok === false) {
        toast((lang === "zh" ? _0xb7ec65(2335) : "Open failed: ") + _0x427287[_0x50f712(1601)], _0xb7ec65(_0x30052b._0x10af08), 3000);
      }
    });
  }
});
api.onArmEvent(_0x13aec2 => {
  const _0x49a821 = {
    _0x172c48: 2276,
    _0x499f04: 1307,
    _0xcbc1a4: 1154,
    _0xb90922: 3089,
    _0xd5492b: 379
  };
  const _0x581917 = _0x54cfa6;
  const _0x4aeee4 = _0x54cfa6;
  if (_0x13aec2.type === _0x581917(_0x49a821._0x172c48)) {
    logLine(_0x13aec2.level, _0x13aec2[_0x4aeee4(_0x49a821._0x499f04)]);
    if (_0x13aec2.level === _0x581917(1955) || _0x13aec2.level === _0x581917(261)) {
      lightKey(_0x13aec2[_0x4aeee4(1307)]);
    }
  } else if (_0x13aec2[_0x581917(699)] === _0x581917(_0x49a821._0xcbc1a4)) {
    state[_0x4aeee4(2451)] = {
      x: _0x13aec2.x,
      y: _0x13aec2.y
    };
    $(_0x581917(1620))[_0x581917(_0x49a821._0xb90922)] = Number(_0x13aec2.x)[_0x4aeee4(_0x49a821._0xd5492b)](1);
    $(_0x581917(1574))[_0x4aeee4(3089)] = Number(_0x13aec2.y).toFixed(1);
  }
});
async function refreshService() {
  const _0x424092 = {
    _0x598d8b: 2182,
    _0x41b250: 3089,
    _0x3f943b: 1325,
    _0x26260b: 997,
    _0x16aa25: 362,
    _0x430498: 986,
    _0x193ebf: 2782,
    _0x4a5450: 2721,
    _0x3df465: 2182,
    _0x3b1d1b: 1885
  };
  const _0x1e43e6 = _0x3ef6c5;
  const _0x14b4a5 = _0x3ef6c5;
  const _0x148fb2 = await api.service[_0x1e43e6(1415)]();
  const _0x1dd5d2 = $("#serviceState");
  if (!_0x148fb2[_0x14b4a5(_0x424092._0x598d8b)]) {
    _0x1dd5d2[_0x14b4a5(_0x424092._0x41b250)] = t(_0x14b4a5(_0x424092._0x3f943b));
    _0x1dd5d2[_0x1e43e6(577)] = _0x1e43e6(_0x424092._0x26260b);
  } else if (!_0x148fb2[_0x14b4a5(_0x424092._0x16aa25)]) {
    _0x1dd5d2[_0x14b4a5(_0x424092._0x41b250)] = t(_0x1e43e6(1461));
    _0x1dd5d2.className = _0x1e43e6(326);
  } else {
    _0x1dd5d2[_0x14b4a5(3089)] = "" + t(_0x14b4a5(_0x424092._0x430498)) + (_0x148fb2[_0x1e43e6(476)] ? _0x14b4a5(_0x424092._0x193ebf) + t("svc.running") : "");
    _0x1dd5d2.className = "tag good";
  }
  const _0x279431 = $(_0x14b4a5(_0x424092._0x4a5450));
  if (_0x279431) {
    _0x279431.style.display = _0x148fb2[_0x1e43e6(_0x424092._0x3df465)] ? _0x1e43e6(_0x424092._0x3b1d1b) : "";
  }
  return _0x148fb2;
}
async function installDriverService() {
  const _0x2acd18 = {
    _0x47913d: 833,
    _0x1303d3: 2426,
    _0x546d5a: 734,
    _0x3a4d33: 1601,
    _0x51a599: 1681,
    _0x5d828d: 432,
    _0x374ad1: 1601,
    _0x4175e6: 1601
  };
  const _0x413095 = _0x3ef6c5;
  const _0xd688c7 = _0x3ef6c5;
  const _0x3eea3e = toast(lang === "zh" ? _0x413095(_0x2acd18._0x47913d) : _0x413095(_0x2acd18._0x1303d3), "", 120000);
  let _0x4b0f14;
  try {
    _0x4b0f14 = await api[_0x413095(_0x2acd18._0x546d5a)][_0xd688c7(1532)]();
  } catch (_0x36d858) {
    _0x4b0f14 = {
      ok: false,
      error: _0x36d858.message
    };
  }
  _0x3eea3e._dismiss();
  if (_0x4b0f14 && _0x4b0f14.ok) {
    toast(lang === "zh" ? _0xd688c7(1410) : _0xd688c7(2381), "ok");
    await refreshService();
    return {
      ok: true
    };
  }
  if (_0x4b0f14 && _0x4b0f14[_0x413095(_0x2acd18._0x3a4d33)] === "ELEVATION_CANCELED") {
    toast(lang === "zh" ? _0xd688c7(_0x2acd18._0x51a599) : "Authorization canceled", "warn");
  } else if (_0x4b0f14 && _0x4b0f14.error === _0x413095(1085)) {
    toast(lang === "zh" ? _0x413095(_0x2acd18._0x5d828d) : _0x413095(1870), _0xd688c7(3048));
  } else {
    toast((lang === "zh" ? _0x413095(603) : "Service install failed: ") + (_0x4b0f14 && _0x4b0f14[_0xd688c7(_0x2acd18._0x374ad1)] || ""), "err", 5000);
  }
  await refreshService();
  return {
    ok: false,
    error: _0x4b0f14 && _0x4b0f14[_0x413095(_0x2acd18._0x4175e6)]
  };
}
$("#btnInstallSvc")[_0x3ef6c5(2875)](_0x3ef6c5(844), () => {
  const _0x274853 = {
    _0x4544b0: 1716,
    _0x1d17ae: 652,
    _0x518f30: 1646,
    _0x1d89a9: 2307,
    _0x2db4c8: 1452,
    _0x8943ac: 1474
  };
  const _0x5a484c = _0x54cfa6;
  const _0x345fd4 = _0x54cfa6;
  showConfirm({
    title: lang === "zh" ? _0x5a484c(_0x274853._0x4544b0) : _0x5a484c(_0x274853._0x1d17ae),
    message: lang === "zh" ? _0x5a484c(_0x274853._0x518f30) : _0x345fd4(_0x274853._0x1d89a9),
    okText: lang === "zh" ? _0x5a484c(1464) : _0x345fd4(_0x274853._0x2db4c8),
    cancelText: lang === "zh" ? "取消" : _0x345fd4(_0x274853._0x8943ac),
    onOk: async () => {
      const _0x41af26 = _0x345fd4;
      const _0x1471f0 = _0x345fd4;
      const _0x593242 = await installDriverService();
      if (_0x593242.ok) {
        $(_0x41af26(3190))[_0x1471f0(844)]();
      }
    }
  });
});
$(_0x54cfa6(518))[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0x2fef02 = {
    _0x3d16df: 2308,
    _0x34b12f: 1148,
    _0x18990a: 1862,
    _0xa7b0a5: 332,
    _0x243e86: 1475,
    _0x6f7877: 1628,
    _0x12fa08: 656,
    _0x184565: 1601,
    _0x4de6a5: 3048,
    _0x1232e9: 1601,
    _0x4a828f: 2174
  };
  const _0x1cb74c = _0x3ef6c5;
  const _0x34c178 = _0x3ef6c5;
  const _0x5e27ac = $(_0x1cb74c(518));
  _0x5e27ac[_0x34c178(_0x2fef02._0x3d16df)] = true;
  const _0x322b81 = toast(t("svc.restarting"), "", 60000);
  logLine("info", _0x1cb74c(963));
  let _0x28f3be;
  try {
    _0x28f3be = await api[_0x34c178(734)][_0x1cb74c(_0x2fef02._0x34b12f)]();
  } catch (_0x46575b) {
    _0x28f3be = {
      ok: false,
      error: _0x46575b.message
    };
  }
  _0x322b81[_0x1cb74c(_0x2fef02._0x18990a)]();
  _0x5e27ac[_0x34c178(2308)] = false;
  await refreshService();
  if (_0x28f3be.ok) {
    toast(t(_0x34c178(_0x2fef02._0xa7b0a5)), "ok");
    logLine("ok", _0x34c178(537) + (_0x28f3be.elevated ? _0x1cb74c(_0x2fef02._0x243e86) : ""));
  } else if (_0x28f3be[_0x34c178(2286)]) {
    toast(t(_0x34c178(_0x2fef02._0x6f7877)), _0x34c178(_0x2fef02._0x12fa08));
  } else {
    toast(t(_0x34c178(448))[_0x1cb74c(2569)]("{err}", _0x28f3be[_0x1cb74c(_0x2fef02._0x184565)] || ""), _0x34c178(_0x2fef02._0x4de6a5));
    logLine(_0x34c178(_0x2fef02._0x1232e9), _0x34c178(_0x2fef02._0x4a828f) + _0x28f3be.error);
  }
});
async function refreshArms(_0x1ded74 = true) {
  const _0x405c59 = {
    _0x5c00fb: 1198,
    _0x25b4bc: 3141,
    _0x3e6a82: 3089,
    _0x3f2735: 1481,
    _0x26407a: 3011,
    _0x4cb888: 625,
    _0x45065b: 1988,
    _0x47deb9: 1707
  };
  const _0x50ddbc = {
    _0x37349e: 1156,
    _0x159e2d: 2739,
    _0x3d3860: 2572,
    _0x481fe5: 2782,
    _0x1f7cdf: 1089,
    _0x238a0c: 1305
  };
  const _0x556784 = _0x3ef6c5;
  const _0x1b1d43 = _0x3ef6c5;
  state[_0x556784(3011)] = await api[_0x556784(3011)].list();
  const _0x565c2b = $(_0x1b1d43(1248));
  _0x565c2b[_0x556784(_0x405c59._0x5c00fb)] = "";
  state[_0x556784(3011)][_0x556784(_0x405c59._0x25b4bc)]((_0x171440, _0x3891dd) => {
    const _0x305f8e = _0x556784;
    const _0x42708d = _0x556784;
    const _0x3f516d = document[_0x305f8e(_0x50ddbc._0x37349e)](_0x42708d(_0x50ddbc._0x159e2d));
    _0x3f516d.value = _0x3891dd;
    _0x3f516d[_0x305f8e(3089)] = _0x171440[_0x305f8e(_0x50ddbc._0x3d3860)] + _0x305f8e(_0x50ddbc._0x481fe5) + _0x171440[_0x42708d(_0x50ddbc._0x1f7cdf)];
    _0x565c2b[_0x305f8e(_0x50ddbc._0x238a0c)](_0x3f516d);
  });
  if (!state[_0x1b1d43(3011)][_0x556784(625)]) {
    const _0x1114b3 = document.createElement(_0x1b1d43(2739));
    _0x1114b3[_0x1b1d43(_0x405c59._0x3e6a82)] = _0x556784(1054);
    _0x565c2b.appendChild(_0x1114b3);
  }
  const _0x54b99f = $("#noArmHint");
  if (_0x54b99f) {
    _0x54b99f[_0x1b1d43(_0x405c59._0x3f2735)].display = state[_0x556784(_0x405c59._0x26407a)][_0x1b1d43(_0x405c59._0x4cb888)] ? _0x1b1d43(1885) : "";
  }
  if (_0x1ded74 && state.armIdx >= 0 && state[_0x556784(1707)] < state[_0x556784(3011)][_0x556784(625)]) {
    _0x565c2b[_0x556784(_0x405c59._0x45065b)] = state[_0x556784(_0x405c59._0x47deb9)];
  }
  await refreshSlots();
  refreshCamBindState();
  refreshGlobalState();
}
function bindCh340Install() {
  const _0x23c04f = {
    _0x12844c: 2863
  };
  const _0x15604b = {
    _0x2d69a1: 2639,
    _0x4c6b40: 1532,
    _0x4f6136: 1684
  };
  const _0x21c542 = _0x3ef6c5;
  $("#btnInstallCh340").addEventListener(_0x21c542(844), () => {
    const _0x4be939 = _0x21c542;
    const _0x3c02bf = _0x21c542;
    showConfirm({
      title: lang === "zh" ? _0x4be939(1608) : _0x3c02bf(2854),
      message: lang === "zh" ? _0x3c02bf(366) : _0x4be939(_0x23c04f._0x12844c),
      okText: lang === "zh" ? "启动安装程序" : _0x3c02bf(527),
      cancelText: lang === "zh" ? "取消" : _0x3c02bf(1474),
      onOk: async () => {
        const _0x4901e3 = _0x3c02bf;
        const _0x38c8b4 = _0x3c02bf;
        const _0x3c039a = toast(lang === "zh" ? _0x4901e3(_0x15604b._0x2d69a1) : _0x38c8b4(2597), "", 300000);
        let _0xf9499d;
        try {
          _0xf9499d = await api.driver[_0x38c8b4(_0x15604b._0x4c6b40)]();
        } catch (_0x1c50ec) {
          _0xf9499d = {
            ok: false,
            error: _0x1c50ec.message
          };
        }
        _0x3c039a[_0x4901e3(1862)]();
        if (_0xf9499d && _0xf9499d.ok) {
          toast(lang === "zh" ? _0x38c8b4(_0x15604b._0x4f6136) : _0x4901e3(2459), "ok", 6000);
        } else if (_0xf9499d && _0xf9499d[_0x38c8b4(1601)] === _0x38c8b4(1229)) {
          toast(lang === "zh" ? _0x38c8b4(1180) : _0x4901e3(3203), "warn");
        } else if (_0xf9499d && _0xf9499d.error === "DRIVER_FILE_MISSING") {
          toast(lang === "zh" ? _0x38c8b4(1356) : _0x38c8b4(2018), "err");
        } else {
          toast((lang === "zh" ? _0x4901e3(2951) : "Driver install error: ") + (_0xf9499d && _0xf9499d[_0x4901e3(1601)] || _0xf9499d.code || ""), _0x4901e3(3048), 5000);
        }
      }
    });
  });
}
async function refreshSlots() {
  const _0x4b0139 = {
    _0x42d750: 672,
    _0x5583d5: 1198,
    _0x3754de: 1248,
    _0x5abb5d: 2847,
    _0x5b0b49: 2601,
    _0x31db68: 625,
    _0x8c681a: 1156,
    _0x34d3a6: 777,
    _0x4ea988: 1305
  };
  const _0x2c638c = {
    _0x5221f0: 1156,
    _0x58e036: 2635,
    _0xa6fd4: 577,
    _0x2b77a2: 1032,
    _0x40ed6f: 985,
    _0x51a243: 3089
  };
  const _0x120175 = _0x3ef6c5;
  const _0x1547fc = _0x3ef6c5;
  const _0x15fd72 = $(_0x120175(_0x4b0139._0x42d750));
  _0x15fd72[_0x1547fc(_0x4b0139._0x5583d5)] = "";
  const _0xfbd8e4 = state[_0x120175(3011)][+$(_0x1547fc(_0x4b0139._0x3754de))[_0x120175(1988)]] || state[_0x1547fc(3011)][0];
  let _0x228fc2 = _0xfbd8e4 ? await api.phones.list(_0xfbd8e4[_0x1547fc(_0x4b0139._0x5abb5d)]) : [];
  _0x228fc2[_0x120175(2280)]((_0x28d134, _0x1c12a6) => (parseInt(_0x28d134) || 0) - (parseInt(_0x1c12a6) || 0) || _0x28d134[_0x1547fc(678)](_0x1c12a6));
  state[_0x1547fc(_0x4b0139._0x5b0b49)] = _0x228fc2;
  _0x228fc2.forEach(_0x52a72b => {
    const _0x441bc1 = _0x120175;
    const _0x2e5883 = _0x120175;
    const _0x557356 = document[_0x441bc1(_0x2c638c._0x5221f0)](_0x441bc1(2635));
    _0x557356.type = _0x2e5883(_0x2c638c._0x58e036);
    _0x557356[_0x441bc1(_0x2c638c._0xa6fd4)] = _0x441bc1(_0x2c638c._0x2b77a2) + (String(_0x52a72b) === String(state[_0x441bc1(_0x2c638c._0x40ed6f)]) ? _0x441bc1(1774) : "");
    _0x557356[_0x2e5883(1393)].v = _0x52a72b;
    _0x557356[_0x441bc1(_0x2c638c._0x51a243)] = String(_0x52a72b);
    _0x15fd72[_0x441bc1(1305)](_0x557356);
  });
  if (!_0x228fc2[_0x1547fc(_0x4b0139._0x31db68)]) {
    const _0x381786 = document[_0x120175(_0x4b0139._0x8c681a)](_0x1547fc(1794));
    _0x381786[_0x120175(577)] = "slot-empty-hint";
    _0x381786[_0x1547fc(3089)] = lang === "zh" ? _0x120175(_0x4b0139._0x34d3a6) : _0x1547fc(1055);
    _0x15fd72[_0x1547fc(_0x4b0139._0x4ea988)](_0x381786);
  }
  renderManualSlots();
}
$(_0x3ef6c5(672))[_0x3ef6c5(2875)]("click", _0x1745b4 => {
  const _0x146e65 = {
    _0x4a5f05: 1393
  };
  const _0x7940e9 = _0x54cfa6;
  const _0x5b86c3 = _0x54cfa6;
  const _0x337523 = _0x1745b4[_0x7940e9(2559)][_0x7940e9(3121)](".slot-btn");
  if (!_0x337523) {
    return;
  }
  applySlot(_0x337523[_0x5b86c3(_0x146e65._0x4a5f05)].v);
});
function syncSlotChips() {
  const _0x3b14ca = {
    _0x19f47c: 797
  };
  const _0x3a43ad = _0x54cfa6;
  const _0x4ea3a1 = _0x54cfa6;
  $$(_0x3a43ad(_0x3b14ca._0x19f47c))[_0x4ea3a1(3141)](_0xf12c7c => _0xf12c7c.classList[_0x3a43ad(494)](_0x3a43ad(1876), String(_0xf12c7c[_0x4ea3a1(1393)].v) === String(state[_0x3a43ad(985)])));
}
$(_0x3ef6c5(2041))[_0x54cfa6(2875)]("click", async () => {
  const _0x119f66 = {
    _0xd676c0: 625,
    _0x5bdf8c: 3080,
    _0x296d5e: 3011,
    _0x3cea65: 3235
  };
  const _0x3d06c3 = _0x3ef6c5;
  const _0xd97de0 = _0x3ef6c5;
  await refreshArms(false);
  await refreshService();
  if (!state[_0x3d06c3(3011)][_0xd97de0(_0x119f66._0xd676c0)]) {
    toast(lang === "zh" ? _0x3d06c3(1580) : _0xd97de0(399), "warn", 6000);
  } else {
    toast(lang === "zh" ? _0x3d06c3(_0x119f66._0x5bdf8c) + state.arms.length + " 台机械臂" : _0x3d06c3(2915) + state[_0x3d06c3(_0x119f66._0x296d5e)].length + _0xd97de0(_0x119f66._0x3cea65), "ok", 1500);
  }
});
$(_0x54cfa6(2894))[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0x36b7cb = {
    _0xd3ba81: 1665
  };
  const _0x5b8161 = _0x54cfa6;
  const _0x1735a8 = _0x54cfa6;
  try {
    await api[_0x5b8161(665)].new();
  } catch (_0x5d4c8c) {
    toast(_0x1735a8(1264) + _0x5d4c8c[_0x5b8161(_0x36b7cb._0xd3ba81)], "", 2500);
  }
});
$(_0x3ef6c5(1248))[_0x3ef6c5(2875)]("change", () => {
  refreshSlots();
  refreshCamBindState();
  refreshGlobalState();
});
async function applySlot(_0x512faa) {
  const _0x1b9ff7 = {
    _0x474e87: 1988,
    _0x2d2a46: 2380,
    _0x3fe0a1: 2847,
    _0xa2aba6: 3166,
    _0x1a8370: 2885,
    _0x28d07e: 1261,
    _0x4b7636: 1025,
    _0x50164a: 1261,
    _0x442a91: 1261,
    _0x5f45ef: 1025,
    _0x3e33e5: 2014,
    _0x590d55: 3089,
    _0x9b71b2: 752,
    _0x3458e5: 2451,
    _0x4a6252: 379,
    _0x3c4f40: 1941,
    _0x5a850f: 1574,
    _0x3f331d: 1920,
    _0x35605b: 2975
  };
  const _0x50fb21 = _0x54cfa6;
  const _0x2804ed = _0x54cfa6;
  const _0x35e786 = state[_0x50fb21(3011)][+$(_0x2804ed(1248))[_0x50fb21(_0x1b9ff7._0x474e87)]];
  _0x512faa = String(_0x512faa || "1");
  if (!_0x35e786) {
    return;
  }
  state.slot = _0x512faa;
  try {
    state[_0x2804ed(1025)] = await api[_0x2804ed(_0x1b9ff7._0x2d2a46)].reload(_0x35e786[_0x50fb21(_0x1b9ff7._0x3fe0a1)], _0x512faa);
  } catch {
    const _0x11a97e = await api[_0x2804ed(2380)][_0x2804ed(_0x1b9ff7._0xa2aba6)](_0x35e786[_0x50fb21(2847)], _0x512faa);
    state.cfg = _0x11a97e[_0x50fb21(_0x1b9ff7._0x1a8370)];
  }
  if (!state[_0x2804ed(1025)][_0x50fb21(_0x1b9ff7._0x28d07e)] || typeof state[_0x2804ed(_0x1b9ff7._0x4b7636)][_0x50fb21(_0x1b9ff7._0x50164a)] !== _0x50fb21(3160)) {
    state[_0x50fb21(1025)][_0x50fb21(_0x1b9ff7._0x442a91)] = {
      竖屏: {},
      横屏: {}
    };
  } else if (!state[_0x2804ed(1025)].划动起点.竖屏) {
    state[_0x50fb21(_0x1b9ff7._0x5f45ef)][_0x50fb21(_0x1b9ff7._0x442a91)].竖屏 = {};
  }
  fillFormsFromCfg();
  renderCfg();
  updateSaveBtnLabel();
  renderManualSlots();
  updateManualStatus();
  syncSlotChips();
  if (state[_0x50fb21(_0x1b9ff7._0x3e33e5)]) {
    const _0x5ecafb = $(_0x50fb21(2893));
    _0x5ecafb[_0x50fb21(_0x1b9ff7._0x590d55)] = _0x35e786.name + " · #" + _0x512faa;
    const _0x122340 = $("#slotState");
    _0x122340[_0x2804ed(3089)] = "#" + _0x512faa;
    const _0x177b29 = state[_0x2804ed(1025)][_0x50fb21(2273)];
    if (Array[_0x50fb21(_0x1b9ff7._0x9b71b2)](_0x177b29) && (_0x177b29[0] !== 0 || _0x177b29[1] !== 0)) {
      const _0xbb796a = await run(_0x50fb21(2637), {
        x: _0x177b29[0],
        y: _0x177b29[1]
      });
      if (_0xbb796a !== false && _0xbb796a !== null) {
        state[_0x50fb21(_0x1b9ff7._0x3458e5)] = {
          x: _0x177b29[0],
          y: _0x177b29[1]
        };
        $("#posX")[_0x50fb21(3089)] = (+_0x177b29[0])[_0x2804ed(_0x1b9ff7._0x4a6252)](1);
        $(_0x2804ed(1574)).textContent = (+_0x177b29[1])[_0x50fb21(379)](1);
      }
      logLine("ok", "moved to slot #" + _0x512faa + _0x2804ed(_0x1b9ff7._0x3c4f40) + _0x177b29[0] + ", " + _0x177b29[1] + ")");
    } else {
      state.lastPos = {
        x: 0,
        y: 0
      };
      $(_0x50fb21(1620))[_0x2804ed(3089)] = _0x2804ed(738);
      $(_0x50fb21(_0x1b9ff7._0x5a850f))[_0x50fb21(_0x1b9ff7._0x590d55)] = _0x50fb21(738);
      logLine(_0x2804ed(_0x1b9ff7._0x3f331d), _0x50fb21(1397) + _0x512faa + _0x50fb21(_0x1b9ff7._0x35605b));
    }
  }
  logLine(_0x50fb21(1920), "switched to slot #" + _0x512faa);
}
async function renderManualSlots() {
  const _0x2e4033 = {
    _0x4708e4: 1905,
    _0x192dab: 1988,
    _0x5b6324: 3011,
    _0x1a1e39: 1029,
    _0x3e0ae6: 2847,
    _0x459845: 985,
    _0x102f4d: 2280,
    _0x3f551b: 3141
  };
  const _0xcaeb8b = {
    _0x530d6b: 1156,
    _0x37feb4: 577,
    _0x51a227: 1032,
    _0x1b531e: 2875,
    _0x52ed18: 844
  };
  const _0x23b3c8 = _0x54cfa6;
  const _0x47a76c = _0x54cfa6;
  const _0x38b3a9 = $(_0x23b3c8(_0x2e4033._0x4708e4));
  if (!_0x38b3a9) {
    return;
  }
  const _0x2061cb = state.arms[+$(_0x23b3c8(1248))[_0x23b3c8(_0x2e4033._0x192dab)]] || state[_0x47a76c(_0x2e4033._0x5b6324)][0];
  let _0x4210b5 = _0x2061cb ? await api[_0x47a76c(2380)][_0x23b3c8(_0x2e4033._0x1a1e39)](_0x2061cb[_0x47a76c(_0x2e4033._0x3e0ae6)]) : [];
  _0x4210b5 = [...new Set([..._0x4210b5, state[_0x23b3c8(_0x2e4033._0x459845)]].filter(Boolean))][_0x23b3c8(_0x2e4033._0x102f4d)]((_0x28ead4, _0x78b4c5) => (parseInt(_0x28ead4) || 0) - (parseInt(_0x78b4c5) || 0) || _0x28ead4[_0x23b3c8(678)](_0x78b4c5));
  _0x38b3a9.innerHTML = "";
  _0x4210b5[_0x47a76c(_0x2e4033._0x3f551b)](_0x3d31b4 => {
    const _0x1fdd5a = _0x23b3c8;
    const _0x350a23 = _0x23b3c8;
    const _0x190a8c = document[_0x1fdd5a(_0xcaeb8b._0x530d6b)]("button");
    _0x190a8c[_0x1fdd5a(699)] = _0x350a23(2635);
    _0x190a8c[_0x350a23(_0xcaeb8b._0x37feb4)] = _0x350a23(_0xcaeb8b._0x51a227) + (String(_0x3d31b4) === String(state.slot) ? _0x1fdd5a(1774) : "");
    _0x190a8c[_0x350a23(3089)] = _0x3d31b4;
    _0x190a8c[_0x1fdd5a(_0xcaeb8b._0x1b531e)](_0x1fdd5a(_0xcaeb8b._0x52ed18), async () => {
      await applySlot(String(_0x3d31b4));
    });
    _0x38b3a9[_0x1fdd5a(1305)](_0x190a8c);
  });
}
function updateSaveBtnLabel() {
  const _0x1121a4 = {
    _0xe0f73b: 1970,
    _0x34f907: 985,
    _0x46d8ec: 3089,
    _0x33a241: 1315,
    _0x21ce6e: 753
  };
  const _0x15afab = _0x54cfa6;
  const _0x367b67 = _0x54cfa6;
  const _0x4a1e96 = $(_0x15afab(_0x1121a4._0xe0f73b));
  if (!_0x4a1e96) {
    return;
  }
  const _0x202713 = state[_0x367b67(_0x1121a4._0x34f907)] || "1";
  _0x4a1e96[_0x15afab(_0x1121a4._0x46d8ec)] = lang === "zh" ? _0x15afab(_0x1121a4._0x33a241) + _0x202713 : _0x367b67(_0x1121a4._0x21ce6e) + _0x202713;
}
function closeNewModal() {
  const _0x9e122a = {
    _0x3c7fbb: 3089,
    _0x14d60d: 679,
    _0x2c74a9: 2314
  };
  const _0x3d009d = _0x54cfa6;
  const _0x1f2d5a = _0x54cfa6;
  $("#newModal").classList.remove("show");
  $("#newSlotErr")[_0x3d009d(_0x9e122a._0x3c7fbb)] = "";
  $(_0x3d009d(_0x9e122a._0x14d60d))[_0x1f2d5a(_0x9e122a._0x2c74a9)].remove(_0x1f2d5a(1217));
}
$("#btnNewSlot").addEventListener(_0x54cfa6(844), async () => {
  const _0x3cfed2 = {
    _0x1a052e: 2292,
    _0x7e115f: 1029,
    _0x23b340: 2847,
    _0x219308: 625,
    _0x303a85: 1225
  };
  const _0x206d2c = _0x3ef6c5;
  const _0x1f2e26 = _0x3ef6c5;
  const _0x180a65 = state.arms[+$(_0x206d2c(1248))[_0x1f2e26(1988)]];
  if (!_0x180a65) {
    return toast(_0x1f2e26(_0x3cfed2._0x1a052e), "warn");
  }
  const _0x4a57bb = await api.phones[_0x1f2e26(_0x3cfed2._0x7e115f)](_0x180a65[_0x1f2e26(_0x3cfed2._0x23b340)]);
  const _0x509402 = _0x4a57bb.map(_0x24a68d => parseInt(_0x24a68d) || 0)[_0x206d2c(1113)](_0x562273 => _0x562273 > 0);
  $(_0x1f2e26(679)).value = String((_0x509402[_0x206d2c(_0x3cfed2._0x219308)] ? Math[_0x1f2e26(1203)](..._0x509402) : 0) + 1);
  closeNewModal();
  $(_0x206d2c(3099))[_0x1f2e26(2314)].add(_0x206d2c(_0x3cfed2._0x303a85));
  setTimeout(() => $(_0x206d2c(679))[_0x1f2e26(810)](), 60);
});
$(_0x54cfa6(2021))[_0x3ef6c5(2875)](_0x3ef6c5(844), closeNewModal);
$(_0x54cfa6(3099))[_0x3ef6c5(2875)]("click", _0x1636f2 => {
  const _0x224e80 = {
    _0x4223ed: 2673
  };
  const _0x435488 = _0x3ef6c5;
  if (_0x1636f2.target.id === _0x435488(_0x224e80._0x4223ed)) {
    closeNewModal();
  }
});
$("#newSlotInput")[_0x3ef6c5(2875)](_0x3ef6c5(3229), _0x397c8d => {
  const _0x42076d = {
    _0x3e8902: 1773
  };
  const _0x5bc785 = _0x54cfa6;
  const _0x3cb653 = _0x54cfa6;
  if (_0x397c8d.key === _0x5bc785(_0x42076d._0x3e8902)) {
    $(_0x5bc785(496)).click();
  }
});
$(_0x54cfa6(496))[_0x54cfa6(2875)](_0x3ef6c5(844), async () => {
  const _0x234cd9 = {
    _0x200161: 1248,
    _0x501a40: 1988,
    _0x339afa: 2334,
    _0x582e91: 1442,
    _0x49b8c4: 2272,
    _0x50de66: 1736,
    _0x33a713: 2380,
    _0x4e8dcc: 2352,
    _0x26930c: 1488,
    _0x3bf682: 3131,
    _0x5c5432: 752,
    _0x231d4e: 3131,
    _0x2e88d2: 346,
    _0x4d4ae0: 346,
    _0x2e590c: 346,
    _0x99aa7b: 2847,
    _0x421684: 640
  };
  const _0x2b348f = {
    _0x1e22d8: 3005
  };
  const _0xc1e7a1 = _0x54cfa6;
  const _0x503913 = _0x54cfa6;
  const _0x3bf871 = state[_0xc1e7a1(3011)][+$(_0xc1e7a1(_0x234cd9._0x200161))[_0x503913(_0x234cd9._0x501a40)]];
  if (!_0x3bf871) {
    closeNewModal();
    return toast(_0x503913(2292), _0x503913(656));
  }
  const _0xe89da2 = $(_0x503913(679)).value[_0xc1e7a1(_0x234cd9._0x339afa)]();
  const _0xfac809 = parseInt(_0xe89da2, 10);
  const _0x424a49 = _0x2a9a1d => {
    const _0x179041 = _0xc1e7a1;
    const _0x2e2be9 = _0xc1e7a1;
    $("#newSlotErr")[_0x179041(3089)] = _0x2a9a1d;
    $(_0x179041(679)).classList[_0x2e2be9(_0x2b348f._0x1e22d8)](_0x2e2be9(1217));
  };
  if (!/^\d+$/.test(_0xe89da2) || _0xfac809 < 1 || _0xfac809 > 10) {
    return _0x424a49(lang === "zh" ? _0x503913(306) : _0x503913(_0x234cd9._0x582e91));
  }
  const _0x20a334 = await api[_0xc1e7a1(2380)][_0xc1e7a1(1029)](_0x3bf871[_0x503913(2847)]);
  if (_0x20a334[_0xc1e7a1(1820)](_0x57c7f5 => String(_0x57c7f5) === String(_0xfac809))) {
    return _0x424a49(lang === "zh" ? "编号 " + _0xfac809 + _0xc1e7a1(_0x234cd9._0x49b8c4) : "Slot " + _0xfac809 + _0x503913(_0x234cd9._0x50de66));
  }
  closeNewModal();
  const _0x2ba40c = String(_0xfac809);
  const _0x59a19e = await api[_0xc1e7a1(_0x234cd9._0x33a713)][_0xc1e7a1(3166)](_0x3bf871.uniqueId, _0x2ba40c);
  const _0x375dff = _0x59a19e[_0xc1e7a1(2885)] || {};
  _0x375dff[_0xc1e7a1(1490)] = 0;
  _0x375dff[_0x503913(_0x234cd9._0x4e8dcc)] = 0;
  if (state.hco > 0) {
    _0x375dff.资源号 = state[_0x503913(_0x234cd9._0x26930c)];
  }
  if (state[_0x503913(_0x234cd9._0x3bf682)] && Array[_0xc1e7a1(_0x234cd9._0x5c5432)](state[_0x503913(_0x234cd9._0x231d4e)][_0x503913(_0x234cd9._0x2e88d2)]) && state.gcalLast[_0x503913(346)][0] > 0) {
    _0x375dff[_0x503913(2784)] = [state.gcalLast[_0xc1e7a1(_0x234cd9._0x4d4ae0)][0], state[_0x503913(_0x234cd9._0x3bf682)][_0xc1e7a1(_0x234cd9._0x2e590c)][1]];
  }
  await api[_0xc1e7a1(2380)][_0xc1e7a1(1459)](_0x3bf871[_0xc1e7a1(_0x234cd9._0x99aa7b)], _0x2ba40c, _0x375dff);
  await stampEnv(_0x3bf871, [_0x2ba40c]);
  await refreshSlots();
  await applySlot(_0x2ba40c);
  toast(_0x503913(_0x234cd9._0x421684) + _0x2ba40c + _0x503913(2624), "ok", 1800);
});
$(_0x54cfa6(1183))[_0x3ef6c5(2875)](_0x3ef6c5(844), () => {
  const _0x29e6ad = {
    _0x34d66e: 3011,
    _0x3664e5: 1248,
    _0x2910be: 2292,
    _0x3c4ec2: 656,
    _0x2e7304: 2283,
    _0x37ccd7: 640,
    _0x15bbcc: 389,
    _0x287d98: 1848,
    _0x3a45c9: 1393,
    _0x5b5560: 985,
    _0x1e28aa: 1848,
    _0x3e8125: 2681,
    _0xf2bb60: 2847,
    _0x3a96d8: 1225
  };
  const _0x95cbe6 = _0x54cfa6;
  const _0x3f19c3 = _0x54cfa6;
  const _0x4a6c44 = state[_0x95cbe6(_0x29e6ad._0x34d66e)][+$(_0x3f19c3(_0x29e6ad._0x3664e5))[_0x95cbe6(1988)]];
  if (!_0x4a6c44) {
    return toast(_0x95cbe6(_0x29e6ad._0x2910be), _0x95cbe6(_0x29e6ad._0x3c4ec2));
  }
  const _0x54b61c = state[_0x3f19c3(2601)] || [];
  if (!_0x54b61c[_0x95cbe6(625)]) {
    return toast(lang === "zh" ? _0x95cbe6(_0x29e6ad._0x2e7304) : _0x95cbe6(2862), _0x95cbe6(656));
  }
  const _0xf47185 = String(state[_0x95cbe6(985)] || _0x54b61c[0]);
  $(_0x95cbe6(2002))[_0x3f19c3(3089)] = lang === "zh" ? "将删除机位 #" + _0xf47185 + " 的全部标定信息（图像中心、触控笔中心、键盘区域等），此操作不可恢复。确定删除？" : _0x95cbe6(_0x29e6ad._0x37ccd7) + _0xf47185 + _0x95cbe6(_0x29e6ad._0x15bbcc);
  $(_0x95cbe6(_0x29e6ad._0x287d98))[_0x95cbe6(_0x29e6ad._0x3a45c9)][_0x95cbe6(_0x29e6ad._0x5b5560)] = _0xf47185;
  $(_0x95cbe6(_0x29e6ad._0x1e28aa)).dataset[_0x3f19c3(_0x29e6ad._0x3e8125)] = _0x4a6c44[_0x3f19c3(_0x29e6ad._0xf2bb60)];
  $(_0x95cbe6(739)).classList[_0x3f19c3(3005)](_0x95cbe6(_0x29e6ad._0x3a96d8));
});
function closeDelModal() {
  const _0x36101b = _0x54cfa6;
  const _0x2c09eb = _0x54cfa6;
  $(_0x36101b(739))[_0x2c09eb(2314)][_0x2c09eb(2116)](_0x36101b(1225));
}
$("#btnDelCancel").addEventListener(_0x54cfa6(844), closeDelModal);
$("#delModal")[_0x54cfa6(2875)](_0x54cfa6(844), _0xdbc90f => {
  const _0x4e36b6 = _0x54cfa6;
  if (_0xdbc90f[_0x4e36b6(2559)].id === "delModal") {
    closeDelModal();
  }
});
$(_0x3ef6c5(1848))[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0x170b91 = {
    _0x38061e: 1848,
    _0xde6200: 1393,
    _0x5bda54: 2380,
    _0x924354: 3048,
    _0x5abe18: 1397,
    _0x165dbe: 1025,
    _0x1944c8: 3089,
    _0x4befd1: 1248,
    _0x14aa0c: 1988,
    _0x534aba: 2572,
    _0x2cddaf: 2892
  };
  const _0x538831 = _0x54cfa6;
  const _0x38c44c = _0x54cfa6;
  const {
    uid: _0x5c7be8,
    slot: _0x703f0b
  } = $(_0x538831(_0x170b91._0x38061e))[_0x538831(_0x170b91._0xde6200)];
  closeDelModal();
  try {
    await api[_0x38c44c(_0x170b91._0x5bda54)][_0x538831(2313)](_0x5c7be8, _0x703f0b);
  } catch (_0x3163b4) {
    return toast("Delete failed: " + (_0x3163b4.message || _0x3163b4), _0x38c44c(_0x170b91._0x924354));
  }
  toast(lang === "zh" ? "机位 #" + _0x703f0b + " 已删除" : _0x538831(640) + _0x703f0b + " deleted", "ok");
  logLine("ok", _0x538831(_0x170b91._0x5abe18) + _0x703f0b + _0x538831(1538));
  const _0x25c73b = (state.slots || []).filter(_0x59847b => String(_0x59847b) !== String(_0x703f0b));
  state[_0x38c44c(2601)] = _0x25c73b;
  if (String(state[_0x538831(985)]) === String(_0x703f0b)) {
    state.slot = null;
    if (_0x25c73b.length) {
      await applySlot(String(_0x25c73b[0]));
    } else {
      state[_0x38c44c(_0x170b91._0x165dbe)] = {};
      fillFormsFromCfg();
      renderCfg();
      updateSaveBtnLabel();
      renderManualSlots();
      updateManualStatus();
      syncSlotChips();
      if (state.connected) {
        $("#armState")[_0x38c44c(_0x170b91._0x1944c8)] = (state.arms[+$(_0x538831(_0x170b91._0x4befd1))[_0x538831(_0x170b91._0x14aa0c)]]?.[_0x38c44c(_0x170b91._0x534aba)] || "--") + _0x538831(718);
        $(_0x538831(1373)).textContent = "--";
      }
      logLine("info", _0x38c44c(_0x170b91._0x2cddaf));
    }
  }
  await refreshSlots();
});
const PAGES_NO_ARM = new Set(["ai", "logs", _0x54cfa6(593), _0x3ef6c5(1084)]);
function updateDisconnMask() {
  const _0x150c02 = {
    _0x4e106a: 2014,
    _0x4c3eb9: 2314,
    _0x4df324: 405
  };
  const _0x482d78 = _0x54cfa6;
  const _0x2dc1cf = _0x54cfa6;
  const _0x368d7f = $(_0x482d78(2039));
  if (!_0x368d7f) {
    return;
  }
  if (state[_0x2dc1cf(_0x150c02._0x4e106a)]) {
    _0x368d7f[_0x2dc1cf(_0x150c02._0x4c3eb9)][_0x2dc1cf(3005)](_0x482d78(1913));
    return;
  }
  const _0x544af1 = $(_0x2dc1cf(894))?.dataset.page || $$(".nav-item")[_0x2dc1cf(1437)](_0x34f01c => _0x34f01c[_0x2dc1cf(2314)][_0x482d78(2461)](_0x2dc1cf(1876)))?.[_0x2dc1cf(1393)][_0x482d78(_0x150c02._0x4df324)] || _0x2dc1cf(682);
  _0x368d7f.classList[_0x2dc1cf(494)]("hidden", PAGES_NO_ARM.has(_0x544af1));
}
function setConnected(_0x26deae, _0x277529, _0x595647) {
  const _0x371976 = {
    _0x589c31: 3219,
    _0x1eb8ec: 3089,
    _0x49feab: 1772,
    _0x38bd84: 1186,
    _0x43f07e: 2308,
    _0x5808e0: 3089,
    _0xd04335: 467,
    _0x466990: 577,
    _0x293354: 2071,
    _0x2e2ed9: 656,
    _0x21f616: 2314,
    _0xe85e8a: 1373
  };
  const _0x51ec6d = _0x3ef6c5;
  const _0x14fb00 = _0x3ef6c5;
  state[_0x51ec6d(2014)] = _0x26deae;
  $(_0x14fb00(2410))[_0x51ec6d(577)] = _0x51ec6d(1944) + (_0x26deae ? "on" : "");
  $(_0x14fb00(_0x371976._0x589c31))[_0x14fb00(_0x371976._0x1eb8ec)] = _0x26deae ? t(_0x51ec6d(_0x371976._0x49feab)) : t(_0x51ec6d(_0x371976._0x38bd84));
  $(_0x51ec6d(3190)).disabled = _0x26deae;
  $(_0x14fb00(2699))[_0x14fb00(_0x371976._0x43f07e)] = !_0x26deae;
  updateDisconnMask();
  const _0x4e0daf = $(_0x14fb00(2893));
  _0x4e0daf[_0x14fb00(_0x371976._0x5808e0)] = _0x26deae ? _0x277529 + _0x51ec6d(_0x371976._0xd04335) + _0x595647 : "--";
  _0x4e0daf[_0x51ec6d(_0x371976._0x466990)] = _0x14fb00(_0x371976._0x293354) + (_0x26deae ? "good" : _0x51ec6d(_0x371976._0x2e2ed9));
  const _0xf9703a = $(_0x14fb00(848));
  if (_0xf9703a) {
    _0xf9703a[_0x51ec6d(_0x371976._0x21f616)].toggle("connected", _0x26deae);
  }
  const _0xbddcf7 = $(_0x51ec6d(_0x371976._0xe85e8a));
  _0xbddcf7[_0x14fb00(3089)] = _0x26deae ? "#" + _0x595647 : "--";
  _0xbddcf7[_0x14fb00(577)] = "tag " + (_0x26deae ? _0x51ec6d(3165) : "");
}
$(_0x3ef6c5(3190))[_0x54cfa6(2875)](_0x54cfa6(844), async () => {
  const _0x4f1a68 = {
    _0x141fdb: 1988,
    _0x3563e6: 985,
    _0x5742b4: 1253,
    _0x41e950: 1862,
    _0x53f22b: 875,
    _0x38aa24: 1148,
    _0x591a7c: 656,
    _0x4e527f: 1148,
    _0x2f01d9: 2569,
    _0x466952: 1148,
    _0x5873e8: 3048,
    _0x3c1153: 755,
    _0x4f4e96: 1601,
    _0x2fe43d: 3026,
    _0x223fb0: 1415,
    _0x470a41: 2182,
    _0x440b2a: 1063,
    _0x10f5e4: 1464,
    _0x15f356: 1474,
    _0x2aaf88: 675,
    _0x7bc66f: 3048,
    _0x2c47dd: 1601,
    _0x51dcc9: 2884,
    _0x1e9b1a: 1707,
    _0xdbb510: 2905,
    _0xdfb9bf: 1025,
    _0x54ac61: 1025,
    _0x4a114c: 1261,
    _0x2b2a93: 1025,
    _0x2f50b5: 2572,
    _0x28aeff: 3013,
    _0x24ab00: 3199,
    _0x3ca5aa: 497,
    _0x5bd7b7: 1255
  };
  const _0x29fda1 = {
    _0x1bce14: 844
  };
  const _0x38ac2d = _0x54cfa6;
  const _0x4be7fb = _0x54cfa6;
  const _0x4a9410 = state[_0x38ac2d(3011)][+$("#armSelect")[_0x4be7fb(_0x4f1a68._0x141fdb)]];
  if (!_0x4a9410) {
    return toast("No CH340 arm detected — check cable/driver", "err");
  }
  const _0x17b36a = state[_0x38ac2d(_0x4f1a68._0x3563e6)] || $(_0x38ac2d(_0x4f1a68._0x5742b4))?.dataset.v || "1";
  const _0x1606e8 = toast(lang === "zh" ? "正在连接设备…" : "Connecting…", "", 180000);
  const _0xc705a5 = await api.arm.connect(_0x4a9410, _0x17b36a);
  _0x1606e8[_0x4be7fb(_0x4f1a68._0x41e950)]();
  if (!_0xc705a5.ok) {
    logLine(_0x38ac2d(1601), "connect failed: " + (_0xc705a5[_0x4be7fb(1601)] || _0x38ac2d(_0x4f1a68._0x53f22b)));
    if (_0xc705a5.restartAttempted && _0xc705a5[_0x38ac2d(_0x4f1a68._0x38aa24)]) {
      if (_0xc705a5[_0x4be7fb(1148)].canceled) {
        toast(t(_0x4be7fb(1628)), _0x4be7fb(_0x4f1a68._0x591a7c));
        await refreshService();
        return;
      }
      if (!_0xc705a5[_0x38ac2d(_0x4f1a68._0x4e527f)].ok) {
        toast(t("svc.restartFail")[_0x38ac2d(_0x4f1a68._0x2f01d9)]("{err}", _0xc705a5[_0x38ac2d(_0x4f1a68._0x466952)].error || ""), _0x38ac2d(_0x4f1a68._0x5873e8));
        await refreshService();
        return;
      }
      toast(t(_0x38ac2d(464))[_0x38ac2d(2569)](_0x38ac2d(_0x4f1a68._0x3c1153), _0xc705a5[_0x38ac2d(1601)]), "err");
      await refreshService();
      return;
    }
    if (_0xc705a5[_0x4be7fb(_0x4f1a68._0x4f4e96)] === _0x38ac2d(_0x4f1a68._0x2fe43d)) {
      if (_0xc705a5[_0x38ac2d(_0x4f1a68._0x223fb0)] && !_0xc705a5.status[_0x38ac2d(_0x4f1a68._0x470a41)]) {
        showConfirm({
          title: lang === "zh" ? _0x4be7fb(1658) : "Driver service not found",
          message: lang === "zh" ? "机械臂驱动服务 JxbService 尚未安装。点击确定后会弹出系统授权（UAC），允许后自动完成安装并启动，无需另找安装文件。" : _0x38ac2d(_0x4f1a68._0x440b2a),
          okText: lang === "zh" ? _0x4be7fb(_0x4f1a68._0x10f5e4) : _0x38ac2d(1452),
          cancelText: lang === "zh" ? "取消" : _0x38ac2d(_0x4f1a68._0x15f356),
          onOk: async () => {
            const _0x2765d4 = _0x4be7fb;
            const _0x2df0c1 = _0x4be7fb;
            const _0x6d8180 = await installDriverService();
            if (_0x6d8180.ok) {
              $(_0x2765d4(3190))[_0x2df0c1(_0x29fda1._0x1bce14)]();
            }
          }
        });
      } else {
        toast("JxbService unreachable — is the local server running?", _0x38ac2d(3048));
      }
    } else if (_0xc705a5.error === _0x4be7fb(_0x4f1a68._0x2aaf88)) {
      toast(_0x4be7fb(2033), _0x38ac2d(3048));
    } else if (_0xc705a5[_0x4be7fb(_0x4f1a68._0x4f4e96)] === "PORT_MISSING") {
      toast(_0x4be7fb(3183), _0x4be7fb(_0x4f1a68._0x7bc66f));
    } else {
      toast(_0x4be7fb(3054) + _0xc705a5[_0x38ac2d(_0x4f1a68._0x2c47dd)], _0x4be7fb(_0x4f1a68._0x5873e8));
    }
    await refreshService();
    return;
  }
  state.cfg = _0xc705a5[_0x38ac2d(_0x4f1a68._0x51dcc9)];
  state[_0x38ac2d(1488)] = _0xc705a5[_0x38ac2d(1488)] || 0;
  state[_0x38ac2d(_0x4f1a68._0x1e9b1a)] = +$(_0x4be7fb(1248))[_0x38ac2d(1988)];
  state[_0x4be7fb(_0x4f1a68._0xdbb510)] = _0x4a9410;
  state[_0x4be7fb(985)] = _0x17b36a;
  state[_0x4be7fb(2451)] = {
    x: 0,
    y: 0
  };
  if (!state[_0x4be7fb(_0x4f1a68._0xdfb9bf)][_0x4be7fb(1261)] || typeof state[_0x4be7fb(_0x4f1a68._0x54ac61)][_0x4be7fb(1261)] !== _0x38ac2d(3160)) {
    state[_0x4be7fb(1025)][_0x4be7fb(_0x4f1a68._0x4a114c)] = {
      竖屏: {},
      横屏: {}
    };
  } else if (!state[_0x38ac2d(_0x4f1a68._0x2b2a93)][_0x4be7fb(1261)].竖屏) {
    state.cfg[_0x38ac2d(1261)].竖屏 = {};
  }
  setConnected(true, _0x4a9410[_0x4be7fb(2572)], _0x17b36a);
  fillFormsFromCfg();
  renderCfg();
  updateSaveBtnLabel();
  renderManualSlots();
  updateManualStatus();
  refreshCamBindState();
  refreshGlobalState();
  logLine("ok", _0x4be7fb(2326) + _0x4a9410[_0x4be7fb(_0x4f1a68._0x2f50b5)] + " (" + _0x4a9410.com + _0x38ac2d(_0x4f1a68._0x28aeff) + _0x17b36a + _0x4be7fb(1596) + _0xc705a5.hco);
  if (_0xc705a5[_0x38ac2d(_0x4f1a68._0x24ab00)] && _0xc705a5[_0x38ac2d(3199)].ok) {
    toast(t(_0x4be7fb(_0x4f1a68._0x3ca5aa)), "ok", 4200);
    logLine("ok", _0x38ac2d(_0x4f1a68._0x5bd7b7));
    await refreshService();
  }
  toast(_0x4be7fb(2122) + _0xc705a5[_0x38ac2d(1488)], "ok");
});
$("#btnDisconnect")[_0x3ef6c5(2875)]("click", async () => {
  const _0x274610 = {
    _0x282064: 1088
  };
  const _0x54c889 = _0x54cfa6;
  const _0x121e3b = _0x54cfa6;
  await api.arm[_0x54c889(_0x274610._0x282064)]();
  setConnected(false);
  logLine("info", "disconnected");
  toast(_0x54c889(3094), "", 1800);
});
async function run(_0x55d6af, _0x6ac3c3, _0x13e994) {
  const _0x1e5648 = {
    _0x49da63: 500,
    _0x39a177: 3012,
    _0x2dd5c1: 2605,
    _0x42ad0e: 3100,
    _0x48b96b: 625,
    _0x168ef9: 1579,
    _0xb4f764: 2169,
    _0x899f32: 1623,
    _0x1c6141: 2203,
    _0xb9d2ed: 1825,
    _0x273809: 3048,
    _0x5a6708: 1601,
    _0x8ed21d: 1884,
    _0x3d4728: 992,
    _0x3aac9d: 656,
    _0x5c7353: 1399,
    _0xd48a40: 656,
    _0x136f8e: 587
  };
  const _0x23fed1 = _0x54cfa6;
  const _0xe2632b = _0x54cfa6;
  const _0x5e81ac = await api[_0x23fed1(1748)][_0xe2632b(_0x1e5648._0x49da63)](_0x55d6af, _0x6ac3c3);
  if (!_0x5e81ac.ok) {
    if (_0x5e81ac[_0x23fed1(_0x1e5648._0x39a177)] === _0xe2632b(_0x1e5648._0x2dd5c1)) {
      const _0x7935a6 = Array[_0xe2632b(752)](_0x5e81ac[_0xe2632b(_0x1e5648._0x42ad0e)]) && _0x5e81ac[_0xe2632b(3100)][_0xe2632b(_0x1e5648._0x48b96b)] ? _0x5e81ac.missing[_0xe2632b(_0x1e5648._0x168ef9)]("、") : null;
      let _0x251787;
      if (_0x5e81ac[_0x23fed1(_0x1e5648._0xb4f764)] === "px") {
        _0x251787 = lang === "zh" ? "画面点击未生效：还缺【" + (_0x7935a6 || "标尺卡") + _0x23fed1(1037) : "Tap blocked: missing [" + (_0x7935a6 || _0x23fed1(_0x1e5648._0x899f32)) + "]. Use \"① Ruler card (50mm)\" to drag a box first.";
      } else {
        _0x251787 = lang === "zh" ? _0x23fed1(_0x1e5648._0x1c6141) + (_0x7935a6 || _0xe2632b(2613)) + _0xe2632b(412) : _0x23fed1(_0x1e5648._0xb9d2ed) + (_0x7935a6 || _0x23fed1(3027)) + _0x23fed1(2883);
      }
      toast(_0x251787, _0xe2632b(_0x1e5648._0x273809), 6000);
      logLine(_0x23fed1(_0x1e5648._0x5a6708), _0x55d6af + " blocked: not calibrated (" + _0x5e81ac[_0xe2632b(_0x1e5648._0xb4f764)] + _0x23fed1(1929) + (_0x7935a6 || "-") + "]");
      return null;
    }
    if (_0x5e81ac[_0xe2632b(_0x1e5648._0x8ed21d)]) {
      toast(_0x23fed1(_0x1e5648._0x3d4728), "warn", 1600);
      logLine(_0xe2632b(_0x1e5648._0x3aac9d), _0x55d6af + _0xe2632b(_0x1e5648._0x5c7353));
    } else {
      toast(_0x55d6af + " failed: " + _0x5e81ac[_0xe2632b(1601)], "err");
      logLine("error", _0x55d6af + ": " + _0x5e81ac[_0xe2632b(1601)]);
    }
    return null;
  }
  if (_0x5e81ac.ok && _0x5e81ac[_0xe2632b(2885)] === false) {
    toast(lang === "zh" ? "已经达到设置上限，如需更多距离移动请修改移动上限（状态栏 X/Y 上限）" : _0x23fed1(1403), _0xe2632b(_0x1e5648._0xd48a40), 4000);
    logLine("warn", _0x55d6af + _0x23fed1(_0x1e5648._0x136f8e));
    return false;
  }
  if (_0x13e994) {
    toast(_0x13e994, "ok", 1600);
    logLine("ok", _0x13e994);
  }
  return _0x5e81ac[_0xe2632b(2885)];
}
const GESTURES = [["#gHome", _0x54cfa6(2768), null, _0x3ef6c5(929)], [_0x54cfa6(1695), _0x54cfa6(2942), _0x54cfa6(1141), _0x3ef6c5(754)], [_0x3ef6c5(843), _0x54cfa6(1120), _0x3ef6c5(1781), _0x3ef6c5(767)], [_0x3ef6c5(2215), _0x54cfa6(2859), "下划起点", _0x3ef6c5(2995)], [_0x54cfa6(2089), _0x3ef6c5(1523), _0x54cfa6(1211), "Swipe left"], [_0x54cfa6(309), _0x3ef6c5(764), _0x3ef6c5(1355), _0x3ef6c5(276)]];
GESTURES[_0x3ef6c5(3141)](([_0x34f66a, _0xd82e51, _0x617349, _0x50dd7a]) => {
  const _0xce7c54 = {
    _0x2d2462: 1025,
    _0x1501fb: 1261,
    _0x4e6926: 752
  };
  const _0x18c0c9 = _0x3ef6c5;
  $(_0x34f66a)[_0x18c0c9(2875)]("click", () => {
    const _0x1411e6 = _0x18c0c9;
    const _0x284d3d = _0x18c0c9;
    if (!requireConnected()) {
      return;
    }
    const _0x50cbdc = {};
    if (_0x617349 && state.cfg) {
      const _0x3ccf18 = state[_0x1411e6(1025)][_0x1411e6(1261)] && state.cfg.划动起点.竖屏 ? state[_0x284d3d(_0xce7c54._0x2d2462)][_0x1411e6(_0xce7c54._0x1501fb)].竖屏[_0x617349] : null;
      if (Array[_0x1411e6(_0xce7c54._0x4e6926)](_0x3ccf18) && _0x3ccf18[0] && _0x3ccf18[1]) {
        _0x50cbdc.x = _0x3ccf18[0];
        _0x50cbdc.y = _0x3ccf18[1];
      }
    }
    run(_0xd82e51, _0x50cbdc, _0x50dd7a + _0x1411e6(594));
  });
});
$("#btnStop")?.addEventListener("click", async () => {
  const _0x11bc25 = {
    _0x3b79d6: 1748,
    _0x4a1c60: 1918
  };
  const _0x50658e = _0x54cfa6;
  const _0x1add72 = _0x54cfa6;
  await api[_0x50658e(_0x11bc25._0x3b79d6)].call(_0x1add72(2058));
  toast(_0x50658e(_0x11bc25._0x4a1c60), "warn", 1600);
});
const MANUAL_MAP = {
  up: [_0x3ef6c5(1120), _0x3ef6c5(1781)],
  down: [_0x54cfa6(2859), "下划起点"],
  left: [_0x3ef6c5(1523), _0x3ef6c5(1211)],
  right: [_0x54cfa6(764), _0x3ef6c5(1355)],
  pull: [_0x3ef6c5(2942), _0x3ef6c5(1141)]
};
function updateManualStatus() {
  const _0x5b43d8 = {
    _0xcfa633: 2683
  };
  const _0x55a1e4 = _0x3ef6c5;
  const _0x10aa04 = _0x3ef6c5;
  const _0x19d667 = $(_0x55a1e4(_0x5b43d8._0xcfa633));
  if (_0x19d667) {
    _0x19d667.textContent = state[_0x55a1e4(985)] ? "#" + state.slot : "#--";
  }
}
async function manualHome() {
  const _0x25a211 = {
    _0x486154: 949,
    _0x585261: 2885
  };
  const _0x41e2e2 = _0x3ef6c5;
  const _0x2a3cab = _0x3ef6c5;
  const _0x3171c8 = await api[_0x41e2e2(1748)].call(_0x41e2e2(_0x25a211._0x486154), {});
  if (_0x3171c8.ok && _0x3171c8[_0x2a3cab(_0x25a211._0x585261)] !== false) {
    logLine(_0x41e2e2(1920), "manual: back at image centre");
  }
}
$(_0x3ef6c5(396))[_0x54cfa6(2875)](_0x54cfa6(844), () => {
  const _0x21cf10 = {
    _0xaffcb3: 1988,
    _0x25ba0c: 1261,
    _0x182e33: 1261,
    _0x164e3f: 1261,
    _0x533f6f: 752,
    _0x1afd52: 594
  };
  const _0x6b309a = _0x3ef6c5;
  const _0x8a284d = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  const _0x417692 = $("#manualGesture")[_0x6b309a(_0x21cf10._0xaffcb3)];
  const [_0x1777f1, _0x200303] = MANUAL_MAP[_0x417692] || [];
  if (!_0x1777f1) {
    return;
  }
  const _0x20dd59 = {};
  if (_0x200303 && state[_0x8a284d(1025)]) {
    const _0x4bebb2 = state.cfg[_0x6b309a(_0x21cf10._0x25ba0c)] && state.cfg[_0x6b309a(_0x21cf10._0x182e33)].竖屏 ? state[_0x8a284d(1025)][_0x6b309a(_0x21cf10._0x164e3f)].竖屏[_0x200303] : null;
    if (Array[_0x8a284d(_0x21cf10._0x533f6f)](_0x4bebb2) && _0x4bebb2[0] && _0x4bebb2[1]) {
      _0x20dd59.x = _0x4bebb2[0];
      _0x20dd59.y = _0x4bebb2[1];
    }
  }
  run(_0x1777f1, _0x20dd59, t("gest." + _0x417692) + _0x6b309a(_0x21cf10._0x1afd52));
});
$(_0x54cfa6(2984))[_0x54cfa6(2875)](_0x3ef6c5(844), async () => {
  const _0x524af0 = {
    _0xcf449: 1748,
    _0x319e88: 459,
    _0x402f08: 1601,
    _0x1e9b84: 2243,
    _0x2f0584: 1601,
    _0x4a6f1a: 500,
    _0x47ffd5: 321
  };
  const _0x3cbc0b = _0x54cfa6;
  const _0x506d8a = _0x54cfa6;
  if (!requireConnected()) {
    return;
  }
  const _0x407f0a = await api[_0x3cbc0b(_0x524af0._0xcf449)][_0x3cbc0b(500)]("penDown", {});
  if (!_0x407f0a.ok) {
    toast(_0x506d8a(_0x524af0._0x319e88) + _0x407f0a.error, _0x506d8a(3048));
    logLine(_0x3cbc0b(_0x524af0._0x402f08), _0x3cbc0b(_0x524af0._0x1e9b84) + _0x407f0a[_0x506d8a(_0x524af0._0x2f0584)]);
    return;
  }
  await new Promise(_0x3cbcd8 => setTimeout(_0x3cbcd8, 60));
  const _0x542944 = await api.arm[_0x3cbc0b(_0x524af0._0x4a6f1a)](_0x506d8a(1865));
  if (_0x542944.ok) {
    toast("Tap done", "ok", 1200);
    logLine("ok", _0x506d8a(_0x524af0._0x47ffd5));
    await manualHome();
  }
});
$(_0x54cfa6(1719))[_0x54cfa6(2875)]("click", () => {
  if (requireConnected()) {
    run("penDown", {}, "Pen down");
  }
});
$(_0x3ef6c5(938))[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0xc7fa6e = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  const _0x3d8d1e = await run("penUp", {}, _0xc7fa6e(1824));
  if (_0x3d8d1e !== null) {
    await manualHome();
  }
});
$(_0x54cfa6(2402))[_0x3ef6c5(2875)](_0x3ef6c5(844), () => {
  const _0x34ea42 = {
    _0x26ecc9: 949,
    _0x18f999: 1161
  };
  const _0x3bcdde = _0x54cfa6;
  const _0x315256 = _0x54cfa6;
  if (requireConnected()) {
    run(_0x3bcdde(_0x34ea42._0x26ecc9), {}, _0x315256(_0x34ea42._0x18f999));
  }
});
$(_0x54cfa6(1291))[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0x57d78c = {
    _0x3933bf: 1025,
    _0x12c1f9: 1861,
    _0x112f8e: 3048,
    _0x1d2196: 1920,
    _0x426faf: 379,
    _0x491a3e: 1955,
    _0x5a1da6: 2878,
    _0x5e226c: 3051,
    _0x3274b0: 3108,
    _0x409319: 286
  };
  const _0x33b47c = _0x3ef6c5;
  const _0x148d69 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  const _0x5edd96 = state[_0x33b47c(_0x57d78c._0x3933bf)] && state[_0x33b47c(_0x57d78c._0x3933bf)].图像中心像素;
  if (!Array.isArray(_0x5edd96) || !(_0x5edd96[0] > 0) || !(_0x5edd96[1] > 0)) {
    toast(lang === "zh" ? _0x33b47c(_0x57d78c._0x12c1f9) : _0x148d69(1935), _0x148d69(_0x57d78c._0x112f8e), 4000);
    return;
  }
  let _0x16c3b1 = [NaN, NaN];
  try {
    _0x16c3b1 = px2mmLocal(_0x5edd96[0], _0x5edd96[1]);
  } catch (_0x42e632) {}
  logLine(_0x148d69(_0x57d78c._0x1d2196), _0x33b47c(3015) + _0x5edd96[0] + "," + _0x5edd96[1] + _0x33b47c(745) + _0x16c3b1[0]?.toFixed(1) + "," + _0x16c3b1[1]?.[_0x148d69(_0x57d78c._0x426faf)](1) + ")");
  state[_0x33b47c(2355)] = {
    kind: _0x148d69(_0x57d78c._0x491a3e),
    x: _0x5edd96[0],
    y: _0x5edd96[1],
    until: Date[_0x33b47c(_0x57d78c._0x5a1da6)]() + 5000
  };
  const _0x1fd337 = await run(_0x148d69(1955), {
    px: _0x5edd96[0],
    py: _0x5edd96[1]
  });
  logLine(_0x1fd337 === false ? _0x148d69(656) : _0x1fd337 === null ? _0x33b47c(1601) : "ok", _0x148d69(_0x57d78c._0x5e226c) + _0x5edd96[0] + "," + _0x5edd96[1] + _0x148d69(3175) + (_0x1fd337 === true ? "MOVED+touched" : _0x1fd337 === false ? _0x148d69(_0x57d78c._0x3274b0) : _0x148d69(_0x57d78c._0x409319) + _0x1fd337));
});
const NAVKEY_LABEL = {
  back键坐标___: _0x3ef6c5(2612),
  home键坐标___: _0x3ef6c5(929),
  menu键坐标___: _0x3ef6c5(2655)
};
function navCoordReady(_0x1e861b) {
  const _0x1f0087 = {
    _0x5b09ab: 1025,
    _0x53ae84: 752
  };
  const _0x35a2e5 = _0x3ef6c5;
  const _0x213234 = _0x3ef6c5;
  const _0x233ea7 = state[_0x35a2e5(_0x1f0087._0x5b09ab)] && state[_0x35a2e5(1025)][_0x1e861b];
  return Array[_0x213234(_0x1f0087._0x53ae84)](_0x233ea7) && _0x233ea7[0] > 0 && _0x233ea7[1] > 0;
}
$$(_0x54cfa6(2294))[_0x54cfa6(3141)](_0x2b6ae4 => {
  const _0x810c0e = {
    _0x4faca8: 2875
  };
  const _0x6898c = {
    _0x2f27c1: 1393,
    _0xc751eb: 2841,
    _0x157ea6: 2588,
    _0x28d6ae: 2865,
    _0x20b1e1: 1024,
    _0x32927c: 2628,
    _0x1c4fb0: 1579,
    _0x389f45: 656,
    _0x582d3c: 3114,
    _0x2cde23: 2306
  };
  const _0x165ee8 = _0x54cfa6;
  _0x2b6ae4[_0x165ee8(_0x810c0e._0x4faca8)]("click", async () => {
    const _0x5bfbb4 = _0x165ee8;
    const _0x5c28d9 = _0x165ee8;
    if (!requireConnected()) {
      return;
    }
    const _0x50dead = _0x2b6ae4[_0x5bfbb4(_0x6898c._0x2f27c1)][_0x5c28d9(_0x6898c._0xc751eb)];
    const _0x1ba805 = _0x50dead === _0x5c28d9(_0x6898c._0x157ea6) ? t(_0x5bfbb4(1024)) : NAVKEY_LABEL[_0x50dead];
    if (_0x50dead === "__killAll__") {
      const _0x37f7c8 = [];
      if (!navCoordReady("menu键坐标___")) {
        _0x37f7c8[_0x5bfbb4(2456)](_0x5bfbb4(2655));
      }
      if (!navCoordReady(_0x5bfbb4(_0x6898c._0x28d6ae))) {
        _0x37f7c8.push(t(_0x5bfbb4(_0x6898c._0x20b1e1)));
      }
      if (_0x37f7c8.length) {
        toast(lang === "zh" ? _0x5bfbb4(_0x6898c._0x32927c) + _0x37f7c8[_0x5c28d9(1579)]("、") + _0x5bfbb4(2137) : _0x5c28d9(2563) + _0x37f7c8[_0x5c28d9(_0x6898c._0x1c4fb0)](", ") + _0x5bfbb4(2081), _0x5bfbb4(_0x6898c._0x389f45), 4200);
        return;
      }
      const _0x428fc8 = await run(_0x5c28d9(_0x6898c._0x582d3c), {}, _0x1ba805 + _0x5c28d9(594));
      if (_0x428fc8 !== null) {
        await manualHome();
      }
      return;
    }
    if (!navCoordReady(_0x50dead)) {
      toast(lang === "zh" ? _0x5c28d9(3017) + _0x1ba805 + _0x5bfbb4(3098) + _0x1ba805 + _0x5c28d9(630) : _0x1ba805 + _0x5bfbb4(_0x6898c._0x2cde23) + _0x1ba805 + " in Script Parameters and save", _0x5bfbb4(656), 4200);
      return;
    }
    const _0x31ce57 = await run(_0x5bfbb4(1387), {
      field: _0x50dead
    }, _0x1ba805 + _0x5c28d9(594));
    if (_0x31ce57 !== null && _0x31ce57 !== false) {
      await manualHome();
    }
  });
});
$$(_0x3ef6c5(2409))[_0x54cfa6(3141)](_0x213b8d => _0x213b8d[_0x54cfa6(2875)](_0x3ef6c5(844), _0x378486 => {
  const _0x476824 = {
    _0x16eacb: 2559,
    _0x30e41a: 1676,
    _0x11fdd8: 2753
  };
  const _0x3f92e6 = _0x54cfa6;
  const _0x142f2f = _0x54cfa6;
  const _0x208e8e = _0x378486[_0x3f92e6(_0x476824._0x16eacb)][_0x142f2f(3121)](_0x3f92e6(_0x476824._0x30e41a));
  if (!_0x208e8e || !_0x213b8d.contains(_0x208e8e)) {
    return;
  }
  _0x213b8d[_0x142f2f(_0x476824._0x11fdd8)](_0x3f92e6(1676)).forEach(_0x3b1cbc => _0x3b1cbc[_0x3f92e6(2314)][_0x3f92e6(494)](_0x3f92e6(1876), _0x3b1cbc === _0x208e8e));
}));
function segValue(_0x5c485d) {
  const _0xf63b43 = _0x54cfa6;
  const _0x51c3d1 = $("#" + _0x5c485d + _0xf63b43(1477));
  if (_0x51c3d1) {
    return _0x51c3d1.dataset.v;
  } else {
    return "";
  }
}
// 触控笔下降：手动输入优先，上限 15mm；为空时回落到预设按钮
const DEPTH_MAX = 15;
function depthValue() {
  const el = $("#depthManual");
  const v = el ? parseFloat(el.value) : NaN;
  if (Number.isFinite(v) && v > 0) return Math.min(v, DEPTH_MAX);
  return segValue("depthInput");
}
const depthManualEl = $("#depthManual");
if (depthManualEl) {
  const clampDepth = () => {
    const v = parseFloat(depthManualEl.value);
    if (!Number.isFinite(v)) return;
    if (v > DEPTH_MAX) depthManualEl.value = String(DEPTH_MAX);
    else if (v <= 0) depthManualEl.value = "";
  };
  depthManualEl.addEventListener("input", () => {
    clampDepth();
    $$("#depthInput .seg-btn").forEach(b => b.classList.remove("active"));
  });
  depthManualEl.addEventListener("change", clampDepth);
  const depthGroup = $("#depthInput");
  if (depthGroup) {
    depthGroup.addEventListener("click", e => {
      if (e.target.closest(".seg-btn")) depthManualEl.value = "";
    });
  }
}
$$(_0x3ef6c5(1618))[_0x54cfa6(3141)](_0x3a50e1 => {
  const _0x34149c = {
    _0x35279c: 844
  };
  const _0x50b91e = {
    _0x6a1247: 2312,
    _0x4a0eae: 2312,
    _0x51244b: 2637,
    _0x27a20c: 2451,
    _0x4c27ab: 1620,
    _0x1f8d49: 1574,
    _0x5a9525: 379
  };
  const _0x33fdf6 = _0x54cfa6;
  _0x3a50e1.addEventListener(_0x33fdf6(_0x34149c._0x35279c), async () => {
    const _0x32971f = _0x33fdf6;
    const _0x248670 = _0x33fdf6;
    if (!requireConnected()) {
      return;
    }
    const _0x53fa41 = parseFloat(segValue("stepSel"));
    const _0x1229f5 = +_0x3a50e1[_0x32971f(1393)].dx * _0x53fa41;
    const _0x48ca91 = +_0x3a50e1.dataset.dy * _0x53fa41;
    const _0x2cace6 = state.lastPos || {
      x: 0,
      y: 0
    };
    const _0x489a13 = Math[_0x248670(_0x50b91e._0x6a1247)]((_0x2cace6.x + _0x1229f5) * 10) / 10;
    const _0x112080 = Math[_0x32971f(_0x50b91e._0x4a0eae)]((_0x2cace6.y + _0x48ca91) * 10) / 10;
    const _0x1b9377 = await run(_0x32971f(_0x50b91e._0x51244b), {
      x: _0x489a13,
      y: _0x112080
    });
    if (_0x1b9377 !== false && _0x1b9377 !== null) {
      state[_0x248670(_0x50b91e._0x27a20c)] = {
        x: _0x489a13,
        y: _0x112080
      };
      $(_0x32971f(_0x50b91e._0x4c27ab))[_0x32971f(3089)] = _0x489a13.toFixed(1);
      $(_0x32971f(_0x50b91e._0x1f8d49)).textContent = _0x112080[_0x32971f(_0x50b91e._0x5a9525)](1);
    }
  });
});
$(_0x54cfa6(2044)).addEventListener(_0x3ef6c5(844), () => {
  const _0x32c025 = {
    _0x2f3f83: 2451,
    _0x2c399c: 1948
  };
  const _0x3f9890 = _0x3ef6c5;
  const _0x13f265 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  const _0x56092b = state[_0x3f9890(_0x32c025._0x2f3f83)] || {
    x: 0,
    y: 0
  };
  return run(_0x13f265(844), {
    x: _0x56092b.x,
    y: _0x56092b.y,
    di: parseFloat(depthValue()) || null
  }, "Click done");
});
$("#btnPenDown")[_0x54cfa6(2875)](_0x54cfa6(844), () => requireConnected() && run("penDown", {
  di: parseFloat(depthValue()) || null
}, _0x3ef6c5(1385)));
$(_0x54cfa6(2851)).addEventListener(_0x3ef6c5(844), () => requireConnected() && run(_0x54cfa6(1865), {}, "Pen up"));
$(_0x3ef6c5(2070))[_0x3ef6c5(2875)](_0x3ef6c5(844), _0x901468 => {
  const _0x347443 = {
    _0x4b120f: 2559,
    _0x2ee9bd: 1393,
    _0x2d95b8: 1988
  };
  const _0xbd496b = _0x54cfa6;
  const _0x4b433e = _0x54cfa6;
  const _0x1b9cbe = _0x901468[_0xbd496b(_0x347443._0x4b120f)][_0xbd496b(3121)](_0x4b433e(1676));
  if (!_0x1b9cbe) {
    return;
  }
  const _0x1a000a = parseFloat(_0x1b9cbe[_0x4b433e(_0x347443._0x2ee9bd)].v);
  if (!Number.isFinite(_0x1a000a)) {
    return;
  }
  $(_0x4b433e(2447))[_0xbd496b(_0x347443._0x2d95b8)] = _0x1a000a;
  $("#f_dropMax").value = _0x1a000a;
});
$(_0x54cfa6(1595))[_0x3ef6c5(2875)](_0x54cfa6(844), () => {
  const _0x419700 = {
    _0x45ff72: 623,
    _0x2ef8cb: 2937,
    _0x1007e2: 942,
    _0x370f3a: 1988
  };
  const _0x1dec30 = _0x3ef6c5;
  const _0x263db5 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  const _0x2624a2 = Math.max(0, +$(_0x1dec30(_0x419700._0x45ff72)).value || 0);
  return run(_0x263db5(_0x419700._0x2ef8cb), {
    px: +$(_0x1dec30(_0x419700._0x1007e2)).value,
    py: +$("#mulY")[_0x1dec30(_0x419700._0x370f3a)],
    count: +$("#mulCount")[_0x263db5(_0x419700._0x370f3a)],
    intv: [_0x2624a2, _0x2624a2],
    posOffset: +$("#mulJitter")[_0x1dec30(1988)]
  }, "Repeated tap finished");
});
$(_0x54cfa6(2991))[_0x3ef6c5(2875)]("click", () => {
  const _0x2ffa46 = {
    _0x1dae0b: 1988,
    _0x5d2b71: 625,
    _0x4e3e8f: 656,
    _0x46b342: 1104,
    _0x300734: 792,
    _0x5b78c1: 1336,
    _0x3cf8a5: 1845,
    _0x25a981: 991
  };
  const _0xc08540 = _0x3ef6c5;
  const _0x5e4f61 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  const _0x599b8e = _0x1a7abe => _0x1a7abe[_0xc08540(2531)](/[,\s]+/).filter(Boolean)[_0xc08540(1221)](Number);
  const _0x12d074 = _0x599b8e($(_0xc08540(886)).value);
  const _0x50aee8 = _0x599b8e($(_0x5e4f61(2333))[_0xc08540(_0x2ffa46._0x1dae0b)]);
  if (_0x12d074[_0x5e4f61(625)] < 2 || _0x50aee8[_0x5e4f61(_0x2ffa46._0x5d2b71)] < 2) {
    return toast("Invalid coordinates", _0xc08540(_0x2ffa46._0x4e3e8f));
  }
  return run(_0x5e4f61(_0x2ffa46._0x46b342), {
    start: _0x12d074[_0xc08540(792)](0, 2),
    end: _0x50aee8[_0x5e4f61(_0x2ffa46._0x300734)](0, 2),
    numberList: +$("#swPoints").value || 50,
    type: +$(_0x5e4f61(_0x2ffa46._0x5b78c1))[_0xc08540(1988)],
    cbb: +$(_0x5e4f61(_0x2ffa46._0x3cf8a5))[_0x5e4f61(1988)] || 0,
    delay: 0.5
  }, _0xc08540(_0x2ffa46._0x25a981));
});
function requireConnected() {
  const _0x2914e0 = {
    _0x1565ff: 1222,
    _0x4c7ebd: 656
  };
  const _0x63525f = _0x3ef6c5;
  const _0x16200d = _0x3ef6c5;
  if (state[_0x63525f(2014)]) {
    return true;
  }
  toast(_0x63525f(_0x2914e0._0x1565ff), _0x63525f(_0x2914e0._0x4c7ebd), 1800);
  return false;
}
const KB_LETTER_ROWS = [_0x3ef6c5(1457).split(""), _0x54cfa6(631)[_0x3ef6c5(2531)](""), _0x3ef6c5(2019)[_0x54cfa6(2531)](""), [_0x3ef6c5(531), "中英", "，", _0x54cfa6(2521), "。", "符", "发送"]];
const KB_NUMERIC_ROWS = [["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"], ["123", "中英", "，", "0", "。", "符", "发送"]];
let kbNumeric = false;
function buildKb(_0x4dd042) {
  const _0xc167b = {
    _0x484017: 3141
  };
  const _0x2f8ef8 = _0x54cfa6;
  kbNumeric = _0x4dd042;
  const _0x2b99f0 = _0x4dd042 ? KB_NUMERIC_ROWS : KB_LETTER_ROWS;
  _0x2b99f0[_0x2f8ef8(3141)]((_0x5cbae4, _0x496188) => {
    const _0x38dc05 = {
      _0x383f86: 1156,
      _0x595a7a: 1794,
      _0x3edca8: 1305
    };
    const _0x5f5891 = _0x2f8ef8;
    const _0x1a416c = _0x2f8ef8;
    const _0x523cd8 = $("#kbRow" + (_0x496188 + 1));
    _0x523cd8[_0x5f5891(1198)] = "";
    _0x5cbae4[_0x1a416c(_0xc167b._0x484017)](_0x1f6372 => {
      const _0x110206 = _0x1a416c;
      const _0x1f2d02 = _0x1a416c;
      const _0x1bfeda = document[_0x110206(_0x38dc05._0x383f86)](_0x110206(_0x38dc05._0x595a7a));
      _0x1bfeda.className = _0x1f2d02(261);
      _0x1bfeda[_0x110206(1393)][_0x1f2d02(261)] = _0x1f6372;
      _0x1bfeda[_0x1f2d02(3089)] = _0x1f6372 === _0x110206(2521) ? "␣" : _0x1f6372;
      _0x523cd8[_0x110206(_0x38dc05._0x3edca8)](_0x1bfeda);
    });
  });
}
buildKb(false);
function lightKey(_0xf3490c) {
  const _0xc1f529 = {
    _0x402ef6: 2583,
    _0x261f1a: 793
  };
  const _0x371390 = _0x54cfa6;
  const _0xf197f3 = _0x54cfa6;
  if (_0xf3490c === "123") {
    buildKb(!kbNumeric);
  }
  const _0x39840b = $(_0x371390(3176) + CSS[_0x371390(_0xc1f529._0x402ef6)](_0xf3490c) + "\"]");
  if (!_0x39840b) {
    return;
  }
  _0x39840b.classList[_0x371390(3005)](_0xf197f3(_0xc1f529._0x261f1a));
  setTimeout(() => _0x39840b.classList.remove(_0x371390(793)), 180);
}
$(_0x3ef6c5(1872))[_0x3ef6c5(2875)]("click", () => {
  const _0x3c4df5 = _0x3ef6c5;
  $("#typeText")[_0x3c4df5(1988)] = "";
});
$("#btnType")[_0x54cfa6(2875)](_0x54cfa6(844), async () => {
  const _0x1e0c33 = {
    _0x3ad57b: 463,
    _0x56060a: 1988,
    _0x29df1e: 1732,
    _0x6afb78: 2279,
    _0x424015: 625
  };
  const _0xe2d17b = _0x54cfa6;
  const _0x4e418c = _0x54cfa6;
  if (!requireConnected()) {
    return;
  }
  const _0xdfc86a = $(_0xe2d17b(_0x1e0c33._0x3ad57b))[_0x4e418c(_0x1e0c33._0x56060a)];
  if (!_0xdfc86a) {
    return toast(_0x4e418c(_0x1e0c33._0x29df1e), _0x4e418c(656));
  }
  const _0x427ecd = await run("inputText", {
    text: _0xdfc86a,
    switchNum: $(_0x4e418c(_0x1e0c33._0x6afb78)).checked,
    skipToggle: true
  }, _0xe2d17b(1922) + _0xdfc86a[_0xe2d17b(_0x1e0c33._0x424015)] + _0x4e418c(1050));
  if (_0x427ecd !== null) {
    await manualHome();
  }
});
$(_0x3ef6c5(1413))[_0x3ef6c5(2875)]("click", () => {
  const _0x1d3f92 = {
    _0x2f842f: 3198,
    _0x452b57: 1413,
    _0x3feb75: 494,
    _0x3f87b3: 3246
  };
  const _0x19a69f = _0x3ef6c5;
  const _0x3ae81e = _0x3ef6c5;
  state[_0x19a69f(3198)] = !state[_0x19a69f(_0x1d3f92._0x2f842f)];
  $(_0x19a69f(_0x1d3f92._0x452b57))[_0x19a69f(2314)][_0x3ae81e(_0x1d3f92._0x3feb75)](_0x19a69f(1876), state[_0x3ae81e(3198)]);
  toast(state[_0x3ae81e(3198)] ? "键位叠加：开 — 黄色圆圈=机械臂实际要点的坐标，对照真实键盘看偏差" : _0x3ae81e(_0x1d3f92._0x3f87b3));
});
const video = $(_0x54cfa6(1014));
const canvas = $(_0x3ef6c5(1625));
const ctx = canvas[_0x54cfa6(1509)]("2d");
const stage = $(_0x3ef6c5(2662));
const selRect = document.createElement("div");
selRect.id = _0x3ef6c5(604);
const selRectLabel = document[_0x54cfa6(1156)](_0x3ef6c5(1611));
selRectLabel.id = _0x3ef6c5(816);
selRectLabel[_0x54cfa6(1481)].cssText = "position:absolute;top:-22px;left:0;background:rgba(34,211,238,.9);color:#04111a;font-size:11px;font-weight:600;padding:1px 6px;border-radius:3px;white-space:nowrap;";
selRect.appendChild(selRectLabel);
stage.appendChild(selRect);
async function refreshCameras() {
  const _0x317258 = {
    _0x5c0f7d: 1987,
    _0x108d59: 1378,
    _0x2ae899: 1715,
    _0x1b769d: 2552,
    _0x126dd2: 1113
  };
  const _0x562f6b = {
    _0x1176ca: 2739,
    _0x109317: 841,
    _0xbebd8d: 966,
    _0x429b18: 1305
  };
  const _0x31c2aa = _0x3ef6c5;
  const _0x326c25 = _0x3ef6c5;
  const _0x9c8730 = (await navigator[_0x31c2aa(1911)][_0x31c2aa(771)]())[_0x326c25(1113)](_0x434dd9 => _0x434dd9.kind === "videoinput");
  const _0x35aede = $(_0x326c25(_0x317258._0x5c0f7d));
  _0x35aede[_0x326c25(1198)] = "";
  const _0x1f6eb5 = [_0x326c25(616), _0x31c2aa(_0x317258._0x108d59), "obs", _0x326c25(2181), _0x326c25(1801), _0x31c2aa(_0x317258._0x2ae899), _0x326c25(314), _0x31c2aa(_0x317258._0x1b769d), "vmware", "hyper-v", _0x31c2aa(1759), _0x31c2aa(539), _0x31c2aa(1910), "nvidia", "stream"];
  _0x9c8730[_0x31c2aa(_0x317258._0x126dd2)](_0x50ba45 => !_0x1f6eb5.some(_0x37dafe => (_0x50ba45[_0x31c2aa(3197)] || "")[_0x326c25(245)]()[_0x326c25(340)](_0x37dafe)))[_0x326c25(3141)]((_0xc797a4, _0x1ad9cc) => {
    const _0x590c2a = _0x326c25;
    const _0xaaccb8 = _0x326c25;
    const _0x137924 = document.createElement(_0x590c2a(_0x562f6b._0x1176ca));
    _0x137924.value = _0xc797a4[_0xaaccb8(_0x562f6b._0x109317)];
    _0x137924[_0xaaccb8(3089)] = _0xc797a4[_0xaaccb8(3197)] || _0x590c2a(_0x562f6b._0xbebd8d) + (_0x1ad9cc + 1);
    _0x35aede[_0x590c2a(_0x562f6b._0x429b18)](_0x137924);
  });
  refreshCamBindState();
}
async function startCam() {
  const _0x3a4bf5 = {
    _0x1e9dc9: 2314,
    _0x55d807: 1078,
    _0x2ba45a: 3089,
    _0x47994c: 1833,
    _0x2ad089: 841,
    _0x41792e: 431,
    _0xb5450b: 431,
    _0x5caf67: 1920,
    _0x268588: 1607,
    _0x5abc19: 2332,
    _0x3a1aaf: 1210,
    _0x4e2798: 2332,
    _0x413fdd: 2104,
    _0x52baca: 557,
    _0x53ec6a: 1665,
    _0x49e4b2: 3048
  };
  const _0x1daa41 = _0x54cfa6;
  const _0x4c1e42 = _0x54cfa6;
  try {
    const _0x82fc05 = state[_0x1daa41(3093)] ? {
      deviceId: {
        exact: state[_0x4c1e42(3093)]
      },
      width: {
        ideal: 1280
      },
      height: {
        ideal: 720
      }
    } : {
      width: {
        ideal: 1280
      },
      height: {
        ideal: 720
      }
    };
    const _0x4787b3 = {
      video: _0x82fc05
    };
    state[_0x4c1e42(398)] = await navigator[_0x4c1e42(1911)][_0x4c1e42(592)](_0x4787b3);
    video[_0x4c1e42(567)] = state.camStream;
    state[_0x4c1e42(1952)] = true;
    stage[_0x1daa41(_0x3a4bf5._0x1e9dc9)].add("live");
    const _0x4eed17 = $(_0x4c1e42(3213));
    if (_0x4eed17) {
      _0x4eed17.classList[_0x4c1e42(3005)](_0x4c1e42(_0x3a4bf5._0x55d807));
    }
    $(_0x4c1e42(2412))[_0x4c1e42(_0x3a4bf5._0x2ba45a)] = t(_0x4c1e42(_0x3a4bf5._0x47994c));
    await refreshCameras();
    const _0x52da01 = state.camStream.getVideoTracks()[0];
    const _0x4c1a68 = _0x52da01[_0x4c1e42(2268)]();
    if (_0x4c1a68[_0x4c1e42(_0x3a4bf5._0x2ad089)]) {
      $(_0x1daa41(1987))[_0x1daa41(1988)] = _0x4c1a68.deviceId;
    }
    state.camCaps = _0x52da01[_0x4c1e42(_0x3a4bf5._0x41792e)] ? _0x52da01[_0x1daa41(_0x3a4bf5._0xb5450b)]() : {};
    logLine(_0x1daa41(_0x3a4bf5._0x5caf67), _0x1daa41(2448) + (Object.keys(state[_0x4c1e42(2332)])[_0x4c1e42(1579)](", ") || _0x4c1e42(_0x3a4bf5._0x268588)));
    if (state[_0x4c1e42(_0x3a4bf5._0x5abc19)].focusMode) {
      logLine("info", _0x4c1e42(_0x3a4bf5._0x3a1aaf) + state[_0x4c1e42(_0x3a4bf5._0x4e2798)][_0x4c1e42(422)][_0x4c1e42(1579)]("/"));
    }
    if (state[_0x4c1e42(_0x3a4bf5._0x5abc19)][_0x1daa41(557)]) {
      logLine("info", _0x4c1e42(_0x3a4bf5._0x413fdd) + state[_0x1daa41(_0x3a4bf5._0x4e2798)][_0x1daa41(_0x3a4bf5._0x52baca)].join("/"));
    }
    await applyCamControls(_0x52da01);
    refreshCamBindState();
    logLine(_0x4c1e42(_0x3a4bf5._0x5caf67), "camera started " + _0x4c1a68.width + "x" + _0x4c1a68[_0x1daa41(757)]);
  } catch (_0x443c81) {
    toast("Camera failed: " + _0x443c81[_0x1daa41(_0x3a4bf5._0x53ec6a)], _0x4c1e42(_0x3a4bf5._0x49e4b2));
  }
}
async function applyCamControls(_0x4d741f) {
  const _0x488422 = {
    _0x189b06: 398,
    _0x4e000a: 398,
    _0x29c284: 2345,
    _0x214342: 340,
    _0x4c893c: 1860,
    _0x3aea5d: 2456,
    _0x363ee3: 557,
    _0x518dab: 2456,
    _0x1b83be: 2751,
    _0x208674: 1203,
    _0x3ac3c9: 590,
    _0x40fe72: 2456,
    _0x31eee1: 1860,
    _0x8922a1: 1860,
    _0x151c16: 625,
    _0x1df832: 2816
  };
  const _0x53515f = _0x54cfa6;
  const _0x1e25d0 = _0x54cfa6;
  _0x4d741f = _0x4d741f || state[_0x53515f(_0x488422._0x189b06)] && state[_0x53515f(_0x488422._0x4e000a)][_0x1e25d0(3109)]()[0];
  if (!_0x4d741f) {
    return;
  }
  const _0xcb95de = state[_0x1e25d0(2332)] || (_0x4d741f[_0x1e25d0(431)] ? _0x4d741f[_0x1e25d0(431)]() : {}) || {};
  const _0x18b8a1 = [];
  if (Array[_0x53515f(752)](_0xcb95de[_0x53515f(422)]) && _0xcb95de[_0x1e25d0(422)].length) {
    const _0x148774 = state[_0x1e25d0(_0x488422._0x29c284)] ? _0xcb95de[_0x1e25d0(422)][_0x1e25d0(_0x488422._0x214342)](_0x53515f(_0x488422._0x4c893c)) ? "continuous" : _0x1e25d0(367) : _0xcb95de.focusMode.includes("manual") ? "manual" : _0xcb95de[_0x1e25d0(422)][0];
    _0x18b8a1[_0x53515f(_0x488422._0x3aea5d)]({
      focusMode: _0x148774
    });
  }
  if (Array[_0x53515f(752)](_0xcb95de[_0x53515f(_0x488422._0x363ee3)]) && _0xcb95de[_0x53515f(557)][_0x53515f(625)]) {
    if (state[_0x53515f(1776)] && _0xcb95de[_0x53515f(557)][_0x1e25d0(340)]("manual")) {
      _0x18b8a1[_0x53515f(_0x488422._0x518dab)]({
        exposureMode: _0x53515f(2460)
      });
      if (_0xcb95de.exposureTime && _0x53515f(_0x488422._0x1b83be) in _0xcb95de[_0x1e25d0(590)] && _0x1e25d0(_0x488422._0x208674) in _0xcb95de[_0x1e25d0(_0x488422._0x3ac3c9)]) {
        const _0x23c20f = Math.round((_0xcb95de[_0x53515f(590)].min + _0xcb95de[_0x53515f(_0x488422._0x3ac3c9)][_0x1e25d0(1203)]) / 2);
        _0x18b8a1[_0x1e25d0(_0x488422._0x40fe72)]({
          exposureTime: _0x23c20f
        });
      }
    } else if (!state[_0x1e25d0(1776)] && _0xcb95de.exposureMode[_0x53515f(_0x488422._0x214342)](_0x53515f(_0x488422._0x31eee1))) {
      _0x18b8a1[_0x1e25d0(2456)]({
        exposureMode: _0x53515f(_0x488422._0x8922a1)
      });
    }
  }
  if (_0x18b8a1[_0x53515f(_0x488422._0x151c16)]) {
    try {
      await _0x4d741f[_0x53515f(_0x488422._0x1df832)]({
        advanced: _0x18b8a1
      });
    } catch (_0xd9d232) {
      logLine(_0x53515f(656), _0x53515f(2234) + _0xd9d232.message);
    }
  }
  updateCamControlBtns();
}
function updateCamControlBtns() {
  const _0x4518cb = {
    _0x2176db: 3065,
    _0x3927af: 3021,
    _0x39806c: 2332,
    _0x560d2e: 422,
    _0x3f8ef8: 2314,
    _0x498474: 494,
    _0x9b42fa: 1876,
    _0x3a7354: 2345,
    _0x3e8897: 2345,
    _0x3ffb81: 3089,
    _0x35d737: 1067,
    _0x3d2beb: 2604
  };
  const _0x575418 = _0x54cfa6;
  const _0x4cb22e = _0x54cfa6;
  const _0x1db284 = $(_0x575418(_0x4518cb._0x2176db));
  const _0x380605 = $(_0x4cb22e(_0x4518cb._0x3927af));
  const _0x447e06 = state[_0x4cb22e(_0x4518cb._0x39806c)] || {};
  const _0x43fabd = Array.isArray(_0x447e06[_0x4cb22e(_0x4518cb._0x560d2e)]) && _0x447e06.focusMode[_0x4cb22e(625)] > 0;
  const _0x5a93de = Array[_0x4cb22e(752)](_0x447e06[_0x575418(557)]) && _0x447e06[_0x4cb22e(557)][_0x575418(625)] > 0;
  _0x1db284[_0x4cb22e(_0x4518cb._0x3f8ef8)][_0x4cb22e(_0x4518cb._0x498474)](_0x4cb22e(_0x4518cb._0x9b42fa), !!state.camAfOn && _0x43fabd);
  _0x380605[_0x4cb22e(2314)][_0x4cb22e(494)](_0x4cb22e(1876), !!state[_0x4cb22e(1776)] && _0x5a93de);
  if (!_0x43fabd) {
    _0x1db284.textContent = lang === "zh" ? _0x4cb22e(1345) : _0x4cb22e(2638);
  } else {
    _0x1db284[_0x575418(3089)] = lang === "zh" ? state[_0x4cb22e(_0x4518cb._0x3a7354)] ? _0x575418(2574) : _0x575418(1303) : state[_0x4cb22e(_0x4518cb._0x3e8897)] ? _0x575418(2393) : "AF manual";
  }
  if (!_0x5a93de) {
    _0x380605[_0x4cb22e(_0x4518cb._0x3ffb81)] = lang === "zh" ? "EXP 不支持" : _0x575418(_0x4518cb._0x35d737);
  } else {
    _0x380605[_0x4cb22e(3089)] = lang === "zh" ? state[_0x575418(1776)] ? _0x4cb22e(_0x4518cb._0x3d2beb) : "EXP 自动" : state[_0x4cb22e(1776)] ? _0x4cb22e(1380) : _0x575418(1062);
  }
}
$(_0x54cfa6(3065))[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0x5d2e46 = {
    _0x2f7a54: 2332,
    _0x2a0212: 625,
    _0x1846e3: 1920,
    _0x3975ea: 660,
    _0x3e9420: 2345,
    _0x3adbf4: 566,
    _0x5b0bca: 1517,
    _0x21d1cf: 1529
  };
  const _0x303474 = _0x3ef6c5;
  const _0x69c755 = _0x3ef6c5;
  const _0x101020 = state[_0x303474(_0x5d2e46._0x2f7a54)] || {};
  if (!Array[_0x303474(752)](_0x101020.focusMode) || !_0x101020[_0x69c755(422)][_0x69c755(_0x5d2e46._0x2a0212)]) {
    toast(lang === "zh" ? "此摄像头为固定焦距镜头，无自动对焦功能，画面不会因对焦漂移（无需关闭）" : _0x303474(3118), _0x69c755(_0x5d2e46._0x1846e3), 4000);
    return;
  }
  state.camAfOn = !state.camAfOn;
  localStorage[_0x69c755(_0x5d2e46._0x3975ea)](_0x303474(237), state.camAfOn ? "1" : "0");
  await applyCamControls();
  toast(state[_0x303474(_0x5d2e46._0x3e9420)] ? lang === "zh" ? _0x69c755(_0x5d2e46._0x3adbf4) : _0x303474(_0x5d2e46._0x5b0bca) : lang === "zh" ? _0x69c755(_0x5d2e46._0x21d1cf) : _0x69c755(488), "", 2600);
});
$(_0x54cfa6(3021))[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0x2510f2 = {
    _0x148079: 752,
    _0x2b2489: 557,
    _0x5015ed: 302,
    _0x43f38e: 1324,
    _0xeffe29: 656,
    _0x44995d: 1776,
    _0x59332c: 513,
    _0x2c9efa: 661,
    _0x3e89c9: 908
  };
  const _0x36112d = _0x3ef6c5;
  const _0x46eae8 = _0x3ef6c5;
  const _0x4d7ab5 = state[_0x36112d(2332)] || {};
  if (!Array[_0x36112d(_0x2510f2._0x148079)](_0x4d7ab5.exposureMode) || !_0x4d7ab5[_0x46eae8(_0x2510f2._0x2b2489)][_0x36112d(340)](_0x36112d(2460))) {
    toast(lang === "zh" ? _0x46eae8(_0x2510f2._0x5015ed) : _0x46eae8(_0x2510f2._0x43f38e), _0x36112d(_0x2510f2._0xeffe29), 4000);
    return;
  }
  state.camExpManual = !state.camExpManual;
  localStorage[_0x46eae8(660)](_0x36112d(1705), state[_0x46eae8(1776)] ? "1" : "0");
  await applyCamControls();
  toast(state[_0x46eae8(_0x2510f2._0x44995d)] ? lang === "zh" ? _0x36112d(_0x2510f2._0x59332c) : "Exposure: manual" : lang === "zh" ? _0x46eae8(_0x2510f2._0x2c9efa) : _0x36112d(_0x2510f2._0x3e89c9), "", 2600);
});
function applyManualOrientation() {
  const _0x17ead8 = {
    _0x160495: 1906,
    _0x407825: 2403,
    _0x1a1eba: 2220,
    _0x514e1f: 1749,
    _0x15a050: 2220,
    _0x5a4d99: 2349,
    _0x8ef413: 2403,
    _0x365dd4: 950,
    _0x12dd05: 2314,
    _0x538fa1: 2403
  };
  const _0x10f03f = _0x54cfa6;
  const _0x5add8b = _0x54cfa6;
  const _0x264539 = $(_0x10f03f(832));
  const _0x3909e6 = $("#mStage");
  if (_0x264539) {
    _0x264539[_0x10f03f(_0x17ead8._0x160495)] = state[_0x10f03f(2403)] ? state[_0x5add8b(1749)] : state[_0x10f03f(2220)];
    _0x264539.height = state[_0x5add8b(_0x17ead8._0x407825)] ? state[_0x5add8b(_0x17ead8._0x1a1eba)] : state[_0x5add8b(_0x17ead8._0x514e1f)];
  }
  if (_0x3909e6) {
    _0x3909e6.style[_0x5add8b(2789)] = state.camLandscape ? state[_0x5add8b(1749)] + " / " + state[_0x5add8b(2220)] : state[_0x10f03f(_0x17ead8._0x15a050)] + " / " + state[_0x5add8b(1749)];
  }
  const _0x47bead = $(_0x5add8b(_0x17ead8._0x5a4d99));
  if (_0x47bead) {
    _0x47bead[_0x10f03f(2314)].toggle(_0x5add8b(1639), state[_0x10f03f(_0x17ead8._0x8ef413)]);
  }
  const _0x1e5f08 = $(_0x5add8b(2535));
  if (_0x1e5f08) {
    _0x1e5f08[_0x10f03f(3089)] = state[_0x5add8b(2403)] ? lang === "zh" ? "横屏" : _0x5add8b(_0x17ead8._0x365dd4) : lang === "zh" ? "竖屏" : _0x5add8b(1197);
    _0x1e5f08[_0x5add8b(_0x17ead8._0x12dd05)].toggle("active", state[_0x5add8b(_0x17ead8._0x538fa1)]);
  }
}
function applyRecordOrientation() {
  const _0xe96731 = {
    _0x18771c: 1424,
    _0x3f00b1: 1906,
    _0x9688a2: 757,
    _0x27c6a2: 350,
    _0x374ee9: 1749,
    _0x5e6b16: 494,
    _0x45e9ad: 1639,
    _0x315201: 350,
    _0x457dc3: 950,
    _0x3e00fc: 2314,
    _0x1c7256: 1876
  };
  const _0x136f9c = _0x3ef6c5;
  const _0x3134e1 = _0x3ef6c5;
  const _0x51b853 = $(_0x136f9c(1919));
  const _0x2b72dd = $(_0x3134e1(_0xe96731._0x18771c));
  if (_0x51b853) {
    _0x51b853[_0x136f9c(_0xe96731._0x3f00b1)] = state[_0x136f9c(350)] ? state[_0x3134e1(1749)] : state.resW;
    _0x51b853[_0x136f9c(_0xe96731._0x9688a2)] = state.recLandscape ? state[_0x3134e1(2220)] : state[_0x3134e1(1749)];
  }
  if (_0x2b72dd) {
    _0x2b72dd[_0x136f9c(1481)].aspectRatio = state[_0x136f9c(_0xe96731._0x27c6a2)] ? state[_0x136f9c(_0xe96731._0x374ee9)] + " / " + state[_0x136f9c(2220)] : state[_0x3134e1(2220)] + " / " + state[_0x136f9c(1749)];
  }
  const _0xf8b39f = $(_0x136f9c(540));
  if (_0xf8b39f) {
    _0xf8b39f.classList[_0x136f9c(_0xe96731._0x5e6b16)](_0x136f9c(_0xe96731._0x45e9ad), state[_0x136f9c(_0xe96731._0x27c6a2)]);
  }
  const _0x9d9886 = $("#rOrientBtn");
  if (_0x9d9886) {
    _0x9d9886[_0x3134e1(3089)] = state[_0x136f9c(_0xe96731._0x315201)] ? lang === "zh" ? "横屏" : _0x3134e1(_0xe96731._0x457dc3) : lang === "zh" ? "竖屏" : _0x3134e1(1197);
    _0x9d9886[_0x3134e1(_0xe96731._0x3e00fc)].toggle(_0x136f9c(_0xe96731._0x1c7256), state[_0x136f9c(350)]);
  }
}
function applyMakerOrientation() {
  const _0x493a2b = {
    _0x5c8df4: 1654,
    _0x321f6d: 757,
    _0xd05e44: 1749,
    _0x40e413: 1481,
    _0x1f7c79: 2789,
    _0x1b42d9: 2436,
    _0x233be0: 494,
    _0x291f68: 1639,
    _0x57abe0: 3089,
    _0x6520c2: 1654,
    _0x2342ef: 2314
  };
  const _0x203f1d = _0x3ef6c5;
  const _0x2a78c4 = _0x3ef6c5;
  const _0x3b018a = $("#mkCanvas");
  const _0x5436fb = $("#mkStage");
  if (_0x3b018a) {
    _0x3b018a.width = state[_0x203f1d(_0x493a2b._0x5c8df4)] ? state[_0x2a78c4(1749)] : state.resW;
    _0x3b018a[_0x203f1d(_0x493a2b._0x321f6d)] = state[_0x2a78c4(1654)] ? state.resW : state[_0x2a78c4(_0x493a2b._0xd05e44)];
  }
  if (_0x5436fb) {
    _0x5436fb[_0x2a78c4(_0x493a2b._0x40e413)][_0x203f1d(_0x493a2b._0x1f7c79)] = state[_0x203f1d(1654)] ? state.resH + _0x203f1d(_0x493a2b._0x1b42d9) + state[_0x203f1d(2220)] : state.resW + _0x2a78c4(_0x493a2b._0x1b42d9) + state[_0x2a78c4(1749)];
  }
  const _0x2b5ded = $(_0x2a78c4(1309));
  if (_0x2b5ded) {
    _0x2b5ded[_0x2a78c4(2314)][_0x203f1d(_0x493a2b._0x233be0)](_0x2a78c4(_0x493a2b._0x291f68), state[_0x2a78c4(1654)]);
  }
  const _0x1ef61a = $("#mkOrientBtn");
  if (_0x1ef61a) {
    _0x1ef61a[_0x2a78c4(_0x493a2b._0x57abe0)] = state[_0x2a78c4(_0x493a2b._0x6520c2)] ? lang === "zh" ? "横屏" : "Landscape" : lang === "zh" ? "竖屏" : _0x203f1d(1197);
    _0x1ef61a[_0x2a78c4(_0x493a2b._0x2342ef)][_0x203f1d(494)]("active", state.mkLandscape);
  }
}
function updateFrameSizeLabel() {
  const _0x47b357 = {
    _0x3ceefb: 1245,
    _0x14acac: 3089
  };
  const _0x1d6c57 = _0x54cfa6;
  const _0x54e325 = _0x54cfa6;
  const _0x1d1fb1 = $(_0x1d6c57(_0x47b357._0x3ceefb));
  if (_0x1d1fb1) {
    _0x1d1fb1[_0x1d6c57(_0x47b357._0x14acac)] = state[_0x54e325(2220)] + "×" + state[_0x54e325(1749)];
  }
  const _0x8fd0e6 = $(_0x1d6c57(1625));
  if (_0x8fd0e6) {
    _0x8fd0e6[_0x1d6c57(1906)] = state[_0x1d6c57(2220)];
    _0x8fd0e6[_0x1d6c57(757)] = state[_0x54e325(1749)];
  }
  const _0x44c109 = $("#camStage");
  if (_0x44c109) {
    _0x44c109[_0x54e325(1481)][_0x1d6c57(2789)] = state.resW + _0x54e325(2436) + state[_0x1d6c57(1749)];
  }
  applyManualOrientation();
  applyRecordOrientation();
  applyMakerOrientation();
}
function openFrameModal() {
  const _0x44599a = {
    _0x809222: 1988,
    _0x3dfa3b: 2220,
    _0x5995a2: 1988,
    _0x2d838f: 1749,
    _0x797e9b: 3005,
    _0x24c37a: 1225,
    _0x2c7a33: 2267,
    _0x45f239: 810
  };
  const _0x29eaad = _0x3ef6c5;
  const _0x2cbcc9 = _0x3ef6c5;
  $("#frameW")[_0x29eaad(_0x44599a._0x809222)] = state[_0x2cbcc9(_0x44599a._0x3dfa3b)];
  $(_0x29eaad(1126))[_0x29eaad(_0x44599a._0x5995a2)] = state[_0x2cbcc9(_0x44599a._0x2d838f)];
  $("#frameModal")[_0x2cbcc9(2314)][_0x29eaad(_0x44599a._0x797e9b)](_0x29eaad(_0x44599a._0x24c37a));
  $(_0x29eaad(_0x44599a._0x2c7a33))[_0x2cbcc9(1527)]();
  $(_0x2cbcc9(2267))[_0x2cbcc9(_0x44599a._0x45f239)]();
}
function closeFrameModal() {
  const _0x36c077 = {
    _0x4663be: 1961,
    _0x19dad4: 2314,
    _0x2a894a: 1225
  };
  const _0x279671 = _0x54cfa6;
  const _0x35488e = _0x54cfa6;
  $(_0x279671(_0x36c077._0x4663be))[_0x35488e(_0x36c077._0x19dad4)].remove(_0x35488e(_0x36c077._0x2a894a));
}
function applyFrameSize() {
  const _0x597166 = {
    _0x3bb550: 1988,
    _0x4cfa62: 1988,
    _0x57614: 800,
    _0x51dee8: 1025,
    _0x4e7132: 1651,
    _0x3bf44d: 1874,
    _0x41bdca: 2546
  };
  const _0x331639 = _0x54cfa6;
  const _0x1da254 = _0x54cfa6;
  const _0x388260 = parseInt($("#frameW")[_0x331639(_0x597166._0x3bb550)], 10);
  const _0x399fe0 = parseInt($(_0x331639(1126))[_0x331639(_0x597166._0x4cfa62)], 10);
  if (!Number.isFinite(_0x388260) || !Number[_0x331639(_0x597166._0x57614)](_0x399fe0) || _0x388260 < 2 || _0x399fe0 < 2) {
    toast(lang === "zh" ? "请输入有效的画面宽高（≥2 px）" : "Enter valid frame width/height (≥2 px)", _0x1da254(3048));
    return;
  }
  state[_0x331639(2220)] = _0x388260;
  state.resH = _0x399fe0;
  if (state[_0x1da254(1025)]) {
    state.cfg[_0x331639(1184)] = _0x388260;
    state[_0x1da254(_0x597166._0x51dee8)][_0x1da254(870)] = _0x399fe0;
  }
  updateFrameSizeLabel();
  renderCfg();
  closeFrameModal();
  toast(lang === "zh" ? _0x1da254(_0x597166._0x4e7132) + _0x388260 + "×" + _0x399fe0 + _0x331639(_0x597166._0x3bf44d) : _0x331639(_0x597166._0x41bdca) + _0x388260 + "×" + _0x399fe0 + " — save the slot to persist", "ok", 3600);
}
$(_0x54cfa6(1245)).addEventListener(_0x54cfa6(844), openFrameModal);
$("#frameCancel").addEventListener(_0x3ef6c5(844), closeFrameModal);
$(_0x3ef6c5(424))[_0x54cfa6(2875)](_0x54cfa6(844), applyFrameSize);
$(_0x3ef6c5(1961))[_0x54cfa6(2875)](_0x54cfa6(844), _0xa0aece => {
  const _0x3146f0 = _0x3ef6c5;
  if (_0xa0aece.target.id === _0x3146f0(3040)) {
    closeFrameModal();
  }
});
document[_0x54cfa6(2875)](_0x54cfa6(3229), _0x2863f3 => {
  const _0x376149 = {
    _0x57f48f: 2461,
    _0x488f44: 261,
    _0x2586d5: 2600,
    _0x4a1786: 739,
    _0x294a56: 2461,
    _0x1db94b: 1225,
    _0x4222d1: 1225,
    _0x5a7ebb: 2600,
    _0x2e5cf4: 2906,
    _0x5d6824: 2314,
    _0x182402: 2314
  };
  const _0x3da684 = _0x3ef6c5;
  const _0x159a61 = _0x3ef6c5;
  if (_0x2863f3[_0x3da684(261)] === _0x159a61(2600) && $(_0x3da684(1961))[_0x159a61(2314)][_0x159a61(_0x376149._0x57f48f)](_0x159a61(1225))) {
    closeFrameModal();
  }
  if (_0x2863f3[_0x3da684(_0x376149._0x488f44)] === _0x3da684(_0x376149._0x2586d5) && $(_0x3da684(_0x376149._0x4a1786))[_0x159a61(2314)][_0x3da684(_0x376149._0x294a56)](_0x3da684(_0x376149._0x1db94b))) {
    closeDelModal();
  }
  if (_0x2863f3[_0x3da684(_0x376149._0x488f44)] === _0x159a61(_0x376149._0x2586d5) && $(_0x3da684(3099))[_0x3da684(2314)][_0x3da684(2461)](_0x3da684(_0x376149._0x1db94b))) {
    closeNewModal();
  }
  if (_0x2863f3[_0x159a61(_0x376149._0x488f44)] === _0x159a61(2600) && $("#mkStepModal").classList.contains(_0x159a61(_0x376149._0x4222d1))) {
    mkStepCancel();
  }
  if (_0x2863f3[_0x3da684(_0x376149._0x488f44)] === _0x159a61(_0x376149._0x5a7ebb) && $("#mkImportModal")[_0x159a61(2314)].contains(_0x159a61(_0x376149._0x4222d1))) {
    $(_0x3da684(_0x376149._0x2e5cf4))[_0x3da684(_0x376149._0x5d6824)].remove(_0x3da684(1225));
  }
  if (_0x2863f3.key === _0x3da684(_0x376149._0x5a7ebb) && mkPickState.mode) {
    mkPickFinish(null);
  }
  if (_0x2863f3[_0x159a61(261)] === _0x159a61(1773) && $("#frameModal")[_0x159a61(_0x376149._0x182402)][_0x3da684(2461)](_0x159a61(1225))) {
    applyFrameSize();
  }
});
function stopCam() {
  const _0x40fc04 = {
    _0x365c7a: 398,
    _0x1f08ee: 2116,
    _0x144a2c: 1078,
    _0x3f8ce9: 3213,
    _0x3316ff: 3089,
    _0x3e6796: 3033
  };
  const _0x2ac969 = _0x3ef6c5;
  const _0x2b6931 = _0x3ef6c5;
  if (state[_0x2ac969(398)]) {
    state[_0x2b6931(398)][_0x2b6931(612)]()[_0x2b6931(3141)](_0x50e30e => _0x50e30e.stop());
  }
  state[_0x2b6931(_0x40fc04._0x365c7a)] = null;
  state[_0x2b6931(1952)] = false;
  stage[_0x2ac969(2314)][_0x2b6931(_0x40fc04._0x1f08ee)](_0x2b6931(_0x40fc04._0x144a2c));
  const _0x27e17b = $(_0x2ac969(_0x40fc04._0x3f8ce9));
  if (_0x27e17b) {
    _0x27e17b[_0x2ac969(2314)][_0x2b6931(2116)](_0x2b6931(_0x40fc04._0x144a2c));
  }
  $("#btnCamToggle")[_0x2b6931(_0x40fc04._0x3316ff)] = t(_0x2ac969(_0x40fc04._0x3e6796));
}
$("#btnCamToggle")[_0x3ef6c5(2875)](_0x3ef6c5(844), () => state[_0x54cfa6(1952)] ? stopCam() : startCam());
$(_0x54cfa6(1987))[_0x54cfa6(2875)]("change", async _0x45b0c6 => {
  const _0x24d213 = {
    _0x5e008d: 1988
  };
  const _0xb83f5d = _0x54cfa6;
  const _0x57a635 = _0x54cfa6;
  state.camDeviceId = _0x45b0c6[_0xb83f5d(2559)][_0xb83f5d(_0x24d213._0x5e008d)];
  localStorage.setItem("ap_cam_id", state[_0xb83f5d(3093)] || "");
  refreshCamBindState();
  if (state[_0x57a635(1952)]) {
    stopCam();
    await startCam();
  }
});
const mkPickState = {
  mode: null,
  resolve: null,
  start: null,
  cur: null,
  moved: false
};
function drawAiVis(_0x36660f) {
  const _0x25721d = {
    _0x3ffaf8: 1509,
    _0x3277ee: 1906,
    _0x482571: 2220,
    _0x5c18dd: 2664,
    _0x179c02: 811,
    _0x3e5fef: 314,
    _0x5a0277: 2508,
    _0x246350: 551,
    _0x3b5841: 1203,
    _0x443869: 680,
    _0x2b8c28: 3193,
    _0x4effb0: 641,
    _0x58c2a3: 551,
    _0x33bf52: 2878,
    _0xd12452: 680,
    _0x4905ab: 2192,
    _0x4c2569: 847,
    _0xa9f888: 814,
    _0x584f95: 891,
    _0x5f02ac: 2030,
    _0x525640: 1296,
    _0x18e651: 814,
    _0x296c02: 416,
    _0x30aad3: 555,
    _0xcf4a18: 2230
  };
  const _0x22209f = _0x54cfa6;
  const _0x24f8e3 = _0x54cfa6;
  const _0x5cbe46 = state.aiVis;
  if (!_0x5cbe46) {
    return;
  }
  const _0x174f8f = _0x36660f[_0x22209f(_0x25721d._0x3ffaf8)]("2d");
  const _0x3dbe4a = _0x36660f[_0x22209f(_0x25721d._0x3277ee)] / state[_0x24f8e3(_0x25721d._0x482571)];
  const _0x5880b9 = _0x36660f[_0x22209f(757)] / state[_0x22209f(1749)];
  _0x174f8f[_0x24f8e3(1650)]();
  if (_0x5cbe46[_0x22209f(314)]) {
    _0x174f8f[_0x22209f(1894)] = _0x24f8e3(801);
    _0x174f8f[_0x22209f(680)] = 2.5;
    _0x174f8f[_0x22209f(_0x25721d._0x5c18dd)]([8, 5]);
    _0x174f8f.strokeRect(_0x5cbe46.screen.x * _0x3dbe4a, _0x5cbe46.screen.y * _0x5880b9, _0x5cbe46[_0x24f8e3(314)].w * _0x3dbe4a, _0x5cbe46.screen.h * _0x5880b9);
    _0x174f8f.setLineDash([]);
    _0x174f8f.fillStyle = "rgba(52,211,153,0.10)";
    _0x174f8f[_0x22209f(_0x25721d._0x179c02)](_0x5cbe46[_0x22209f(314)].x * _0x3dbe4a, _0x5cbe46[_0x24f8e3(_0x25721d._0x3e5fef)].y * _0x5880b9, _0x5cbe46[_0x24f8e3(314)].w * _0x3dbe4a, _0x5cbe46[_0x22209f(314)].h * _0x5880b9);
    _0x174f8f[_0x22209f(297)] = _0x22209f(801);
    _0x174f8f[_0x22209f(_0x25721d._0x5a0277)] = _0x22209f(_0x25721d._0x246350);
    _0x174f8f[_0x24f8e3(602)](_0x22209f(2138), _0x5cbe46[_0x22209f(314)].x * _0x3dbe4a + 6, Math[_0x24f8e3(_0x25721d._0x3b5841)](16, _0x5cbe46.screen.y * _0x5880b9 + 18));
  }
  if (_0x5cbe46.kb) {
    _0x174f8f[_0x22209f(1894)] = "#fbbf24";
    _0x174f8f[_0x24f8e3(_0x25721d._0x443869)] = 2.5;
    _0x174f8f[_0x24f8e3(_0x25721d._0x2b8c28)](_0x5cbe46.kb.x1 * _0x3dbe4a, _0x5cbe46.kb.y1 * _0x5880b9, (_0x5cbe46.kb.x2 - _0x5cbe46.kb.x1) * _0x3dbe4a, (_0x5cbe46.kb.y2 - _0x5cbe46.kb.y1) * _0x5880b9);
    _0x174f8f.fillStyle = "rgba(251,191,36,0.10)";
    _0x174f8f[_0x24f8e3(811)](_0x5cbe46.kb.x1 * _0x3dbe4a, _0x5cbe46.kb.y1 * _0x5880b9, (_0x5cbe46.kb.x2 - _0x5cbe46.kb.x1) * _0x3dbe4a, (_0x5cbe46.kb.y2 - _0x5cbe46.kb.y1) * _0x5880b9);
    _0x174f8f[_0x22209f(297)] = _0x24f8e3(_0x25721d._0x4effb0);
    _0x174f8f.font = _0x22209f(_0x25721d._0x58c2a3);
    _0x174f8f[_0x24f8e3(602)]("KB", _0x5cbe46.kb.x1 * _0x3dbe4a + 6, _0x5cbe46.kb.y1 * _0x5880b9 + 18);
  }
  if (_0x5cbe46[_0x24f8e3(847)]) {
    const _0xb9b2b8 = 7 + Math[_0x24f8e3(1467)](Date[_0x24f8e3(_0x25721d._0x33bf52)]() / 160) * 3;
    _0x174f8f[_0x22209f(297)] = _0x24f8e3(560);
    _0x174f8f[_0x24f8e3(1894)] = _0x24f8e3(1778);
    _0x174f8f[_0x24f8e3(_0x25721d._0xd12452)] = 1.5;
    for (const _0x33312f of [_0x22209f(_0x25721d._0x4905ab), "top", "right", _0x24f8e3(2835)]) {
      const _0xd928fe = _0x5cbe46[_0x24f8e3(_0x25721d._0x4c2569)][_0x33312f];
      if (!_0xd928fe) {
        continue;
      }
      _0x174f8f[_0x24f8e3(_0x25721d._0xa9f888)]();
      _0x174f8f.arc(_0xd928fe[0] * _0x3dbe4a, _0xd928fe[1] * _0x5880b9, _0xb9b2b8, 0, Math.PI * 2);
      _0x174f8f[_0x22209f(1728)]();
      _0x174f8f.stroke();
    }
  }
  if (_0x5cbe46.center) {
    const _0x5d0995 = _0x5cbe46[_0x22209f(_0x25721d._0x584f95)][0] * _0x3dbe4a;
    const _0x1b31c6 = _0x5cbe46[_0x22209f(891)][1] * _0x5880b9;
    _0x174f8f[_0x22209f(1894)] = _0x22209f(_0x25721d._0x5f02ac);
    _0x174f8f[_0x24f8e3(_0x25721d._0x443869)] = 2.5;
    _0x174f8f[_0x24f8e3(_0x25721d._0xa9f888)]();
    _0x174f8f[_0x22209f(_0x25721d._0x525640)](_0x5d0995, _0x1b31c6, 13, 0, Math.PI * 2);
    _0x174f8f.stroke();
    _0x174f8f[_0x22209f(_0x25721d._0x18e651)]();
    _0x174f8f[_0x24f8e3(_0x25721d._0x296c02)](_0x5d0995 - 20, _0x1b31c6);
    _0x174f8f.lineTo(_0x5d0995 - 6, _0x1b31c6);
    _0x174f8f.moveTo(_0x5d0995 + 6, _0x1b31c6);
    _0x174f8f[_0x24f8e3(555)](_0x5d0995 + 20, _0x1b31c6);
    _0x174f8f[_0x24f8e3(416)](_0x5d0995, _0x1b31c6 - 20);
    _0x174f8f[_0x22209f(_0x25721d._0x30aad3)](_0x5d0995, _0x1b31c6 - 6);
    _0x174f8f[_0x24f8e3(416)](_0x5d0995, _0x1b31c6 + 6);
    _0x174f8f[_0x22209f(_0x25721d._0x30aad3)](_0x5d0995, _0x1b31c6 + 20);
    _0x174f8f[_0x24f8e3(_0x25721d._0xcf4a18)]();
  }
  _0x174f8f[_0x24f8e3(1898)]();
}
function cfgPreviewShapes() {
  const _0x49577d = {
    _0x388741: 1025,
    _0x3bb166: 3086,
    _0x37c555: 879,
    _0x865e42: 2148,
    _0xb61fd8: 1025,
    _0xae81c0: 454,
    _0x39f45d: 2456,
    _0x5cd8ad: 1490,
    _0x577c47: 2456,
    _0x5c9c61: 2456,
    _0x3ead32: 1301,
    _0x23f29d: 1335,
    _0x2bf069: 2835,
    _0x2bdad7: 2784,
    _0x1cbd79: 2748,
    _0x3e1fdd: 363,
    _0x46b1ee: 2192,
    _0x42a4cd: 1335,
    _0x3c77e6: 1301,
    _0x511126: 2152,
    _0x1ed168: 570
  };
  const _0x19f3ba = _0x3ef6c5;
  const _0x90c6ee = _0x3ef6c5;
  if (!state[_0x19f3ba(_0x49577d._0x388741)]) {
    return null;
  }
  let _0x1da39d = null;
  if (state[_0x19f3ba(_0x49577d._0x3bb166)] && (state.camMode[_0x90c6ee(_0x49577d._0x37c555)](_0x19f3ba(1381)) || state.camMode[_0x19f3ba(879)](_0x90c6ee(1166)))) {
    _0x1da39d = state.camMode;
  } else if (state[_0x90c6ee(2148)] && Date.now() < state[_0x90c6ee(_0x49577d._0x865e42)][_0x19f3ba(548)]) {
    _0x1da39d = state[_0x90c6ee(_0x49577d._0x865e42)][_0x90c6ee(2253)];
  }
  if (!_0x1da39d) {
    return null;
  }
  const _0x3f9761 = state[_0x19f3ba(_0x49577d._0xb61fd8)];
  const _0x38d9fa = _0x1da39d.slice(0, 4) === "pick" ? _0x90c6ee(1130) : _0x90c6ee(_0x49577d._0xae81c0);
  const _0x141290 = _0x1da39d[_0x90c6ee(792)](5);
  const _0x55ce2f = {
    pts: [],
    rects: []
  };
  const _0x594546 = _0x290364 => Array[_0x90c6ee(752)](_0x290364) && _0x290364[_0x19f3ba(625)] === 2 && (_0x290364[0] > 0 || _0x290364[1] > 0);
  const _0x5f21b9 = _0xd7dfff => Array.isArray(_0xd7dfff) && _0xd7dfff[_0x19f3ba(625)] === 4 && (_0xd7dfff[2] > _0xd7dfff[0] || _0xd7dfff[3] > _0xd7dfff[1]);
  if (_0x38d9fa === "rect") {
    if (_0x141290 === "卡饭输入法键盘像素数据") {
      const _0x3da886 = _0x3f9761[_0x90c6ee(2338)];
      if (_0x3da886 && _0x594546(_0x3da886[2]) && _0x594546(_0x3da886[3])) {
        _0x55ce2f.rects[_0x90c6ee(_0x49577d._0x39f45d)]({
          l: _0x3da886[2][0],
          t: _0x3da886[2][1],
          r: _0x3da886[3][0],
          b: _0x3da886[3][1],
          color: "#fbbf24",
          tag: "KB"
        });
      }
    } else if (_0x141290 === "手机屏幕像素区域") {
      const _0x426b84 = _0x3f9761.手机屏幕像素区域 || [_0x3f9761.触控笔可控区最左侧位置___, _0x3f9761[_0x90c6ee(349)], _0x3f9761[_0x19f3ba(_0x49577d._0x5cd8ad)], _0x3f9761[_0x19f3ba(2352)]];
      if (_0x5f21b9(_0x426b84) && _0x426b84.every(_0x5c00c4 => Math[_0x19f3ba(3239)](_0x5c00c4) > 0 && Math[_0x19f3ba(3239)](_0x5c00c4) <= Math[_0x90c6ee(1203)](state[_0x90c6ee(2220)], state[_0x90c6ee(1749)]))) {
        _0x55ce2f[_0x90c6ee(322)][_0x19f3ba(_0x49577d._0x39f45d)]({
          l: _0x426b84[0],
          t: _0x426b84[1],
          r: _0x426b84[2],
          b: _0x426b84[3],
          color: _0x90c6ee(801),
          tag: "SCREEN"
        });
      }
    } else if (_0x141290 === "游戏像素区域") {
      const _0x2a07a4 = _0x3f9761[_0x90c6ee(967)] || _0x3f9761.游戏区域;
      if (_0x5f21b9(_0x2a07a4)) {
        _0x55ce2f.rects[_0x19f3ba(_0x49577d._0x577c47)]({
          l: _0x2a07a4[0],
          t: _0x2a07a4[1],
          r: _0x2a07a4[2],
          b: _0x2a07a4[3],
          color: _0x90c6ee(1242),
          tag: "GAME"
        });
      }
    }
    return _0x55ce2f;
  }
  if (_0x141290 === _0x90c6ee(2273)) {
    let _0x1b2ba7 = _0x3f9761.图像中心像素;
    if (!_0x594546(_0x1b2ba7)) {
      _0x1b2ba7 = mmAnchorPx();
    }
    _0x55ce2f.pts[_0x90c6ee(_0x49577d._0x5c9c61)]({
      x: _0x1b2ba7[0],
      y: _0x1b2ba7[1],
      color: _0x19f3ba(2030),
      tag: _0x19f3ba(711)
    });
    return _0x55ce2f;
  }
  const _0x39a977 = {
    触控笔可控区最左侧位置___: ["L", _0x90c6ee(2192)],
    触控笔可控区最顶部位置___: ["T", _0x90c6ee(_0x49577d._0x3ead32)],
    触控笔可控区最右侧位置___: ["R", _0x90c6ee(_0x49577d._0x23f29d)],
    触控笔可控区最底部位置___: ["B", _0x90c6ee(_0x49577d._0x2bf069)]
  };
  if (_0x39a977[_0x141290]) {
    const _0x234522 = _0x3f9761[_0x90c6ee(2296)];
    const _0x44de10 = _0x3f9761[_0x90c6ee(_0x49577d._0x2bdad7)];
    if (Array[_0x90c6ee(752)](_0x234522) && _0x44de10 && _0x44de10[0] > 0) {
      const _0x5fb609 = mm2pxLocal(_0x3f9761[_0x90c6ee(1134)], _0x234522[1]);
      const _0x165b68 = mm2pxLocal(_0x3f9761.触控笔可控区最右侧位置___, _0x234522[1]);
      const _0x36258c = mm2pxLocal(_0x234522[0], _0x3f9761.触控笔可控区最顶部位置___);
      const _0x4c23d8 = mm2pxLocal(_0x234522[0], _0x3f9761[_0x90c6ee(2352)]);
      const _0x2a0c1a = _0x5fb609[0];
      const _0x4026a7 = _0x165b68[0];
      const _0x3f4192 = _0x36258c[1];
      const _0x9594c8 = _0x4c23d8[1];
      _0x55ce2f[_0x90c6ee(322)][_0x90c6ee(2456)]({
        l: _0x2a0c1a,
        t: _0x3f4192,
        r: _0x4026a7,
        b: _0x9594c8,
        color: _0x19f3ba(_0x49577d._0x1cbd79),
        tag: _0x90c6ee(_0x49577d._0x3e1fdd),
        faint: true
      });
      const _0x36fb76 = (_0x2a0c1a + _0x4026a7) / 2;
      const _0x3145c9 = (_0x3f4192 + _0x9594c8) / 2;
      const _0x301282 = _0x39a977[_0x141290][1];
      const _0x37d9f0 = _0x301282 === _0x90c6ee(_0x49577d._0x46b1ee) ? [_0x2a0c1a, _0x3145c9] : _0x301282 === _0x19f3ba(_0x49577d._0x42a4cd) ? [_0x4026a7, _0x3145c9] : _0x301282 === _0x19f3ba(_0x49577d._0x3c77e6) ? [_0x36fb76, _0x3f4192] : [_0x36fb76, _0x9594c8];
      _0x55ce2f[_0x19f3ba(_0x49577d._0x511126)][_0x19f3ba(2456)]({
        x: _0x37d9f0[0],
        y: _0x37d9f0[1],
        color: "#f0556b",
        tag: _0x39a977[_0x141290][0]
      });
    }
    return _0x55ce2f;
  }
  const _0x43905e = {
    back键坐标___: _0x19f3ba(2472),
    home键坐标___: _0x90c6ee(_0x49577d._0x1ed168),
    menu键坐标___: _0x19f3ba(1530),
    后台全杀键坐标___: _0x90c6ee(2140)
  };
  if (_0x43905e[_0x141290] && _0x594546(_0x3f9761[_0x141290])) {
    _0x55ce2f.pts[_0x19f3ba(_0x49577d._0x5c9c61)]({
      x: _0x3f9761[_0x141290][0],
      y: _0x3f9761[_0x141290][1],
      color: "#c084fc",
      tag: _0x43905e[_0x141290]
    });
  }
  return _0x55ce2f;
}
function drawCfgPreview(_0x2176d4) {
  const _0x1b1262 = {
    _0x50ac8e: 1509,
    _0x1a9309: 757,
    _0x150c77: 322,
    _0x159997: 2086,
    _0x375409: 680,
    _0x35ca05: 1320,
    _0x3ff881: 2664,
    _0x371814: 3193,
    _0x2734b2: 297,
    _0x231487: 1320,
    _0x343daf: 2508,
    _0x1b28c9: 3148,
    _0x4d1518: 1296,
    _0x50dc27: 416,
    _0x2ff5ad: 2086,
    _0x1e33e3: 1296,
    _0x835dc5: 2508,
    _0x2b82ab: 1898
  };
  const _0x9fa3de = _0x54cfa6;
  const _0x4f8e01 = _0x54cfa6;
  const _0x3eba0a = cfgPreviewShapes();
  if (!_0x3eba0a) {
    return;
  }
  const _0x515914 = _0x2176d4[_0x9fa3de(_0x1b1262._0x50ac8e)]("2d");
  const _0x276b27 = _0x2176d4[_0x9fa3de(1906)] / state.resW;
  const _0x546857 = _0x2176d4[_0x4f8e01(_0x1b1262._0x1a9309)] / state[_0x9fa3de(1749)];
  const _0x87ce23 = 8 + Math.sin(Date[_0x4f8e01(2878)]() / 160) * 3;
  _0x515914[_0x4f8e01(1650)]();
  for (const _0x17145c of _0x3eba0a[_0x9fa3de(_0x1b1262._0x150c77)]) {
    const _0x5689cc = _0x17145c.l * _0x276b27;
    const _0x27ef15 = _0x17145c.t * _0x546857;
    const _0x3aed92 = (_0x17145c.r - _0x17145c.l) * _0x276b27;
    const _0x47018f = (_0x17145c.b - _0x17145c.t) * _0x546857;
    _0x515914.strokeStyle = _0x17145c[_0x4f8e01(_0x1b1262._0x159997)];
    _0x515914[_0x9fa3de(_0x1b1262._0x375409)] = _0x17145c[_0x4f8e01(_0x1b1262._0x35ca05)] ? 1.5 : 2.5;
    _0x515914[_0x4f8e01(_0x1b1262._0x3ff881)](_0x17145c[_0x4f8e01(1320)] ? [4, 5] : [8, 5]);
    _0x515914[_0x9fa3de(_0x1b1262._0x371814)](_0x5689cc, _0x27ef15, _0x3aed92, _0x47018f);
    _0x515914[_0x9fa3de(2664)]([]);
    if (!_0x17145c[_0x4f8e01(1320)]) {
      const _0x5c1c8c = {
        "#34d399": _0x9fa3de(1939),
        "#22d3ee": _0x9fa3de(310),
        "#fbbf24": _0x4f8e01(1590)
      };
      _0x515914[_0x9fa3de(_0x1b1262._0x2734b2)] = _0x5c1c8c[_0x17145c.color] || _0x9fa3de(1703);
      _0x515914[_0x9fa3de(811)](_0x5689cc, _0x27ef15, _0x3aed92, _0x47018f);
    }
    _0x515914[_0x4f8e01(297)] = _0x17145c[_0x9fa3de(_0x1b1262._0x231487)] ? _0x9fa3de(1641) : _0x17145c.color;
    _0x515914[_0x4f8e01(_0x1b1262._0x343daf)] = "700 13px \"JetBrains Mono\", Consolas, sans-serif";
    _0x515914[_0x9fa3de(602)](_0x17145c[_0x9fa3de(_0x1b1262._0x1b28c9)], _0x5689cc + 6, Math.max(16, _0x27ef15 + 18));
  }
  for (const _0x3ea061 of _0x3eba0a[_0x4f8e01(2152)]) {
    const _0x105ab7 = _0x3ea061.x * _0x276b27;
    const _0x27e96b = _0x3ea061.y * _0x546857;
    _0x515914.strokeStyle = _0x3ea061[_0x4f8e01(2086)];
    _0x515914[_0x9fa3de(680)] = 2.5;
    _0x515914[_0x4f8e01(814)]();
    _0x515914[_0x9fa3de(_0x1b1262._0x4d1518)](_0x105ab7, _0x27e96b, _0x87ce23 + 5, 0, Math.PI * 2);
    _0x515914[_0x9fa3de(2230)]();
    _0x515914[_0x9fa3de(814)]();
    _0x515914[_0x9fa3de(_0x1b1262._0x50dc27)](_0x105ab7 - 22, _0x27e96b);
    _0x515914[_0x4f8e01(555)](_0x105ab7 - 12, _0x27e96b);
    _0x515914[_0x4f8e01(416)](_0x105ab7 + 12, _0x27e96b);
    _0x515914[_0x9fa3de(555)](_0x105ab7 + 22, _0x27e96b);
    _0x515914.moveTo(_0x105ab7, _0x27e96b - 22);
    _0x515914[_0x9fa3de(555)](_0x105ab7, _0x27e96b - 12);
    _0x515914[_0x9fa3de(416)](_0x105ab7, _0x27e96b + 12);
    _0x515914.lineTo(_0x105ab7, _0x27e96b + 22);
    _0x515914.stroke();
    _0x515914[_0x9fa3de(_0x1b1262._0x2734b2)] = _0x3ea061[_0x4f8e01(_0x1b1262._0x2ff5ad)];
    _0x515914[_0x4f8e01(814)]();
    _0x515914[_0x4f8e01(_0x1b1262._0x1e33e3)](_0x105ab7, _0x27e96b, 3.5, 0, Math.PI * 2);
    _0x515914[_0x4f8e01(1728)]();
    _0x515914[_0x9fa3de(_0x1b1262._0x835dc5)] = _0x4f8e01(551);
    _0x515914.fillText(_0x3ea061[_0x9fa3de(_0x1b1262._0x1b28c9)], _0x105ab7 + 14, _0x27e96b - 14);
  }
  _0x515914[_0x9fa3de(_0x1b1262._0x2b82ab)]();
}
function drawKbKeys(_0x397ab7) {
  const _0x1e1d6d = {
    _0x493a0f: 1025,
    _0x780cbb: 752,
    _0x352fe2: 1509,
    _0x205e06: 2007,
    _0x1c4b09: 1507,
    _0x40f208: 257,
    _0x1cd4ba: 1301,
    _0x292990: 2091,
    _0x58109c: 1898,
    _0x18461b: 3141,
    _0x5824dc: 531,
    _0x33bf9c: 2456,
    _0x5d80f4: 757,
    _0x3caf2a: 1749,
    _0x4179de: 1894,
    _0x13adbd: 3193,
    _0x220d66: 891,
    _0x25ca3f: 1296,
    _0x4806a1: 297,
    _0x379713: 2209,
    _0x39169: 2230,
    _0x861439: 1575,
    _0x2d6859: 2312,
    _0x48c3a5: 1038,
    _0x5bce09: 602
  };
  const _0x270761 = _0x54cfa6;
  const _0x9cdf = _0x54cfa6;
  const _0x25fa2b = state.cfg && state[_0x270761(_0x1e1d6d._0x493a0f)][_0x9cdf(2338)];
  if (!_0x25fa2b || !Array.isArray(_0x25fa2b[2]) || !Array[_0x9cdf(_0x1e1d6d._0x780cbb)](_0x25fa2b[3])) {
    const _0x4deb7a = _0x397ab7[_0x9cdf(_0x1e1d6d._0x352fe2)]("2d");
    _0x4deb7a[_0x270761(1650)]();
    _0x4deb7a[_0x9cdf(297)] = _0x9cdf(2248);
    _0x4deb7a[_0x9cdf(2508)] = _0x270761(_0x1e1d6d._0x205e06);
    _0x4deb7a[_0x9cdf(_0x1e1d6d._0x1c4b09)] = _0x270761(2192);
    _0x4deb7a[_0x9cdf(_0x1e1d6d._0x40f208)] = _0x270761(_0x1e1d6d._0x1cd4ba);
    _0x4deb7a.fillText(_0x9cdf(_0x1e1d6d._0x292990), 10, 24);
    _0x4deb7a[_0x9cdf(_0x1e1d6d._0x58109c)]();
    return;
  }
  let _0x378098 = _0x25fa2b[0];
  let _0x4afe2b = _0x25fa2b[1];
  if (!_0x378098 || !_0x4afe2b) {
    _0x378098 = _0x25fa2b[3][0] - _0x25fa2b[2][0];
    _0x4afe2b = _0x25fa2b[3][1] - _0x25fa2b[2][1];
  }
  if (!(_0x378098 >= 120) || !(_0x4afe2b >= 50)) {
    return;
  }
  const _0x484d16 = _0x25fa2b[2][0];
  const _0x16ecc4 = _0x25fa2b[2][1];
  const _0x44ebfb = _0x484d16 + _0x378098 * 0.0597;
  const _0x532849 = _0x16ecc4 + _0x4afe2b * 0.135;
  const _0x20fd76 = _0x44ebfb + _0x378098 * 0.049;
  const _0x340fb1 = _0x532849 + _0x4afe2b * 0.228;
  const _0x2c53ca = _0x44ebfb + _0x378098 * 0.151;
  const _0x30f1f7 = _0x532849 + _0x4afe2b * 0.485;
  const _0x394f87 = _0x532849 + _0x4afe2b * 0.758;
  const _0x53ebb1 = [];
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"].forEach((_0x2976a2, _0x27fbf2) => _0x53ebb1.push([_0x2976a2, _0x44ebfb + _0x27fbf2 * _0x378098 * 0.099, _0x532849]));
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"][_0x9cdf(_0x1e1d6d._0x18461b)]((_0x5f2f70, _0x3cd703) => _0x53ebb1[_0x270761(2456)]([_0x5f2f70, _0x20fd76 + _0x3cd703 * _0x378098 * 0.099, _0x340fb1]));
  ["z", "x", "c", "v", "b", "n", "m"][_0x270761(_0x1e1d6d._0x18461b)]((_0xde16d0, _0x272ad1) => _0x53ebb1[_0x9cdf(2456)]([_0xde16d0, _0x2c53ca + _0x272ad1 * _0x378098 * 0.099, _0x30f1f7]));
  _0x53ebb1.push(["⇧", _0x44ebfb + _0x378098 * 0.026, _0x532849 + _0x4afe2b * 0.4895]);
  _0x53ebb1[_0x9cdf(2456)]([_0x270761(_0x1e1d6d._0x5824dc), _0x484d16 + _0x378098 * 0.084, _0x394f87]);
  _0x53ebb1[_0x270761(2456)](["中英", _0x484d16 + _0x378098 * 0.221, _0x394f87]);
  _0x53ebb1[_0x270761(_0x1e1d6d._0x33bf9c)](["，", _0x484d16 + _0x378098 * 0.333, _0x394f87]);
  _0x53ebb1.push(["空格", _0x484d16 + _0x378098 * 0.507, _0x394f87]);
  _0x53ebb1[_0x9cdf(2456)](["·?", _0x484d16 + _0x378098 * 0.681, _0x394f87]);
  _0x53ebb1[_0x270761(_0x1e1d6d._0x33bf9c)](["符", _0x484d16 + _0x378098 * 0.796, _0x394f87]);
  _0x53ebb1[_0x9cdf(_0x1e1d6d._0x33bf9c)](["发送", _0x484d16 + _0x378098 * 0.925, _0x394f87]);
  const _0x4937dd = _0x397ab7[_0x9cdf(1509)]("2d");
  const _0x5d3ed7 = _0x397ab7[_0x9cdf(1906)] / state.resW;
  const _0x2bd727 = _0x397ab7[_0x9cdf(_0x1e1d6d._0x5d80f4)] / state[_0x270761(_0x1e1d6d._0x3caf2a)];
  const _0x1264a7 = Math[_0x9cdf(1203)](7, Math.min(_0x378098 * 0.042 * _0x5d3ed7, 15));
  _0x4937dd[_0x270761(1650)]();
  _0x4937dd[_0x270761(_0x1e1d6d._0x4179de)] = _0x9cdf(2926);
  _0x4937dd.lineWidth = 1.5;
  _0x4937dd[_0x270761(2664)]([5, 4]);
  _0x4937dd[_0x9cdf(_0x1e1d6d._0x13adbd)](_0x484d16 * _0x5d3ed7, _0x16ecc4 * _0x2bd727, _0x378098 * _0x5d3ed7, _0x4afe2b * _0x2bd727);
  _0x4937dd[_0x9cdf(2664)]([]);
  _0x4937dd[_0x9cdf(1507)] = _0x270761(_0x1e1d6d._0x220d66);
  _0x4937dd[_0x270761(_0x1e1d6d._0x40f208)] = "middle";
  for (const [_0x5bda40, _0x301f95, _0x400d74] of _0x53ebb1) {
    const _0x3b8ffb = _0x301f95 * _0x5d3ed7;
    const _0x3fa680 = _0x400d74 * _0x2bd727;
    _0x4937dd.beginPath();
    _0x4937dd[_0x270761(_0x1e1d6d._0x25ca3f)](_0x3b8ffb, _0x3fa680, _0x1264a7, 0, Math.PI * 2);
    _0x4937dd[_0x9cdf(_0x1e1d6d._0x4806a1)] = _0x270761(_0x1e1d6d._0x379713);
    _0x4937dd[_0x270761(1728)]();
    _0x4937dd[_0x9cdf(1894)] = "rgba(251,191,36,0.95)";
    _0x4937dd[_0x270761(680)] = 1.8;
    _0x4937dd[_0x9cdf(_0x1e1d6d._0x39169)]();
    _0x4937dd[_0x9cdf(297)] = "#fbbf24";
    _0x4937dd[_0x270761(2508)] = _0x9cdf(_0x1e1d6d._0x861439) + Math[_0x270761(1203)](8, Math[_0x9cdf(_0x1e1d6d._0x2d6859)](_0x1264a7 * 0.82)) + _0x270761(_0x1e1d6d._0x48c3a5);
    _0x4937dd[_0x9cdf(_0x1e1d6d._0x5bce09)](_0x5bda40, _0x3b8ffb, _0x3fa680 + 0.5);
  }
  _0x4937dd[_0x270761(1898)]();
}
function drawLoop() {
  const _0x2429b9 = {
    _0x9746c7: 1952,
    _0x3a8e82: 3198,
    _0x292156: 1040,
    _0x134a09: 2403,
    _0x573f9b: 2719,
    _0x1cb3ae: 350,
    _0x46c72d: 625,
    _0x571522: 3141,
    _0x513837: 1894,
    _0x381b7e: 2989,
    _0x14c9f2: 814,
    _0x34a526: 814,
    _0x54b31b: 1728,
    _0x132c18: 1898,
    _0x4c8cac: 2432,
    _0x2f8ce3: 1650,
    _0x271158: 2878,
    _0x52c639: 1894,
    _0x39e6fd: 2751,
    _0x2cb3e8: 3239,
    _0x5592f6: 297,
    _0x57cbf1: 1614,
    _0x40d3e4: 1769,
    _0x4d8288: 379,
    _0xdfac4f: 454,
    _0x2fb506: 3133,
    _0x1f4992: 1650,
    _0x7427ea: 1894,
    _0x4d9cdd: 680,
    _0x470d69: 2664,
    _0x4add32: 3239,
    _0x227ca0: 2253,
    _0x41e00d: 883,
    _0xa4db99: 1787,
    _0x203067: 3133,
    _0x1ae8f2: 3133,
    _0x58b165: 1650,
    _0x507f89: 416,
    _0x438c03: 555,
    _0x52bf93: 297,
    _0x27e5b3: 814,
    _0x2f74cd: 1296,
    _0x56ed12: 357,
    _0x913bb0: 1728,
    _0x39ccaa: 1898,
    _0x29f448: 1782,
    _0x47f20f: 2880,
    _0x1b3deb: 3133,
    _0x9e2a8e: 1650,
    _0x59cdc0: 814
  };
  const _0x4d2e41 = {
    _0x622454: 1680,
    _0x213d58: 416,
    _0x3f8538: 555,
    _0x7b6d83: 2230,
    _0x5970c1: 2664,
    _0x2fc227: 1467,
    _0x7823c1: 1894,
    _0x500764: 1728
  };
  const _0x5cf769 = {
    _0x3a9abe: 752,
    _0x34b783: 250,
    _0x4cb69a: 699,
    _0x934ecf: 1955,
    _0x3102a4: 699
  };
  const _0x218610 = {
    _0x56df64: 1894,
    _0x2be75c: 2223,
    _0x4fff83: 680,
    _0x27072b: 2664,
    _0x2e9145: 814,
    _0x18b6b8: 2745,
    _0x4aabf0: 1467,
    _0x5c6c14: 1728,
    _0x54c169: 2620,
    _0x707c9c: 1296
  };
  const _0x40aa49 = {
    _0x20a11b: 297,
    _0x46b030: 680,
    _0x2f4c7c: 1507,
    _0x365c96: 891,
    _0x4ae45b: 3212,
    _0x5761c2: 602
  };
  const _0x415792 = {
    _0x3aafee: 1650,
    _0x4589d6: 1906,
    _0x3e088f: 3002,
    _0x3e01e5: 987,
    _0x2b9041: 987,
    _0x200697: 1906,
    _0x2d5fd5: 1894,
    _0x4c2c83: 2030,
    _0x1f5ee4: 680,
    _0x246743: 814,
    _0xc42aa1: 1296,
    _0x526379: 2230,
    _0x4bce4c: 2230,
    _0x23b3a7: 297,
    _0x5a512a: 711,
    _0x36f5c3: 1898
  };
  const _0x366714 = _0x3ef6c5;
  const _0x42453c = _0x3ef6c5;
  if (state[_0x366714(_0x2429b9._0x9746c7)] && video[_0x366714(1479)]) {
    const _0x1c39a1 = (_0x356496, _0x47b2f5, _0x2f4770) => {
      const _0x1771b2 = _0x366714;
      const _0x1415a3 = _0x366714;
      const _0x2a213a = _0x356496.getContext("2d");
      _0x2a213a[_0x1771b2(_0x415792._0x3aafee)]();
      _0x2a213a[_0x1415a3(297)] = _0x1771b2(2903);
      _0x2a213a.fillRect(0, 0, _0x356496[_0x1415a3(_0x415792._0x4589d6)], _0x356496.height);
      if (_0x47b2f5) {
        if (_0x2f4770) {
          _0x2a213a.drawImage(video, 0, 0, _0x356496.width, _0x356496[_0x1415a3(757)]);
        } else {
          _0x2a213a.translate(_0x356496[_0x1771b2(1906)], _0x356496[_0x1771b2(757)]);
          _0x2a213a[_0x1771b2(608)](Math.PI);
          _0x2a213a.drawImage(video, 0, 0, _0x356496[_0x1415a3(1906)], _0x356496[_0x1771b2(757)]);
        }
      } else {
        _0x2a213a[_0x1415a3(1405)](_0x356496[_0x1415a3(1906)], 0);
        _0x2a213a[_0x1415a3(608)](Math.PI / 2);
        _0x2a213a.drawImage(video, 0, 0, _0x356496.height, _0x356496.width);
      }
      _0x2a213a.restore();
      if (!_0x47b2f5 && state[_0x1771b2(_0x415792._0x3e088f)] && Array[_0x1415a3(752)](state[_0x1771b2(_0x415792._0x3e088f)][_0x1415a3(_0x415792._0x3e01e5)]) && (state[_0x1415a3(3002)][_0x1415a3(987)][0] > 0 || state[_0x1771b2(_0x415792._0x3e088f)].imgPx[1] > 0)) {
        const _0x28b706 = state[_0x1771b2(3002)][_0x1415a3(_0x415792._0x2b9041)][0] / state.resW * _0x356496[_0x1771b2(_0x415792._0x200697)];
        const _0x982c2a = state[_0x1415a3(_0x415792._0x3e088f)][_0x1771b2(987)][1] / state[_0x1415a3(1749)] * _0x356496.height;
        _0x2a213a[_0x1771b2(1650)]();
        _0x2a213a[_0x1415a3(_0x415792._0x2d5fd5)] = _0x1771b2(_0x415792._0x4c2c83);
        _0x2a213a[_0x1415a3(_0x415792._0x1f5ee4)] = 2.5;
        _0x2a213a[_0x1771b2(_0x415792._0x246743)]();
        _0x2a213a[_0x1771b2(_0x415792._0xc42aa1)](_0x28b706, _0x982c2a, 13, 0, Math.PI * 2);
        _0x2a213a[_0x1415a3(_0x415792._0x526379)]();
        _0x2a213a[_0x1771b2(814)]();
        _0x2a213a.moveTo(_0x28b706 - 20, _0x982c2a);
        _0x2a213a[_0x1415a3(555)](_0x28b706 - 6, _0x982c2a);
        _0x2a213a.moveTo(_0x28b706 + 6, _0x982c2a);
        _0x2a213a[_0x1415a3(555)](_0x28b706 + 20, _0x982c2a);
        _0x2a213a.moveTo(_0x28b706, _0x982c2a - 20);
        _0x2a213a[_0x1771b2(555)](_0x28b706, _0x982c2a - 6);
        _0x2a213a.moveTo(_0x28b706, _0x982c2a + 6);
        _0x2a213a.lineTo(_0x28b706, _0x982c2a + 20);
        _0x2a213a[_0x1771b2(_0x415792._0x4bce4c)]();
        _0x2a213a[_0x1771b2(_0x415792._0x23b3a7)] = _0x1771b2(2030);
        _0x2a213a.font = _0x1415a3(1012);
        _0x2a213a[_0x1771b2(602)](_0x1771b2(_0x415792._0x5a512a), _0x28b706 + 17, _0x982c2a - 16);
        _0x2a213a[_0x1415a3(_0x415792._0x36f5c3)]();
      }
    };
    _0x1c39a1(canvas, false);
    drawCfgPreview(canvas);
    if (state[_0x366714(_0x2429b9._0x3a8e82)]) {
      drawKbKeys(canvas);
    }
    if (state[_0x42453c(_0x2429b9._0x292156)]) {
      drawAiVis(canvas);
    }
    const _0x36e8ce = $(_0x42453c(832));
    if (_0x36e8ce) {
      _0x1c39a1(_0x36e8ce, state[_0x366714(_0x2429b9._0x134a09)]);
      if (state[_0x42453c(3198)] && !state[_0x366714(2403)]) {
        drawKbKeys(_0x36e8ce);
      }
    }
    const _0xd7a0fe = $(_0x42453c(_0x2429b9._0x573f9b));
    if (_0xd7a0fe) {
      _0x1c39a1(_0xd7a0fe, false);
      drawAtOverlay(_0xd7a0fe);
    }
    const _0x4c08e4 = $(_0x42453c(1919));
    if (_0x4c08e4) {
      _0x1c39a1(_0x4c08e4, state[_0x366714(_0x2429b9._0x1cb3ae)], true);
      const _0x2b5436 = state[_0x42453c(1140)] && state[_0x366714(1140)][_0x366714(787)];
      if (_0x2b5436 && _0x2b5436[_0x366714(_0x2429b9._0x46c72d)]) {
        const _0x249d9b = _0x4c08e4[_0x366714(1509)]("2d");
        const _0x3713b5 = state[_0x366714(_0x2429b9._0x1cb3ae)] ? (_0x5216b0, _0x217392) => [_0x217392 / state.resH * _0x4c08e4[_0x366714(1906)], (1 - _0x5216b0 / state[_0x366714(2220)]) * _0x4c08e4.height] : (_0x3072c5, _0x5a440a) => [_0x3072c5 / state[_0x42453c(2220)] * _0x4c08e4[_0x42453c(1906)], _0x5a440a / state[_0x366714(1749)] * _0x4c08e4[_0x42453c(757)]];
        const _0x24916b = (_0x3809fe, _0x528a87, _0x1c3d1e) => {
          const _0x27fd68 = _0x366714;
          const _0x49b8ec = _0x366714;
          _0x249d9b[_0x27fd68(_0x40aa49._0x20a11b)] = "rgba(240,85,107,0.9)";
          _0x249d9b[_0x49b8ec(1894)] = _0x49b8ec(1778);
          _0x249d9b[_0x49b8ec(_0x40aa49._0x46b030)] = 1.5;
          _0x249d9b[_0x27fd68(814)]();
          _0x249d9b.arc(_0x3809fe, _0x528a87, 9, 0, Math.PI * 2);
          _0x249d9b[_0x27fd68(1728)]();
          _0x249d9b[_0x49b8ec(2230)]();
          _0x249d9b[_0x49b8ec(297)] = "#fff";
          _0x249d9b.font = _0x27fd68(2785);
          _0x249d9b[_0x27fd68(_0x40aa49._0x2f4c7c)] = _0x27fd68(_0x40aa49._0x365c96);
          _0x249d9b.textBaseline = _0x49b8ec(_0x40aa49._0x4ae45b);
          _0x249d9b[_0x49b8ec(_0x40aa49._0x5761c2)](_0x1c3d1e, _0x3809fe, _0x528a87 + 0.5);
        };
        _0x249d9b.save();
        _0x2b5436[_0x42453c(_0x2429b9._0x571522)]((_0x9961c, _0x141d85) => {
          const _0x334093 = _0x42453c;
          const _0x5d5dc1 = _0x42453c;
          const _0x2d77df = String(_0x141d85 + 1);
          if (_0x9961c[_0x334093(883)]) {
            const [_0xbbcf14, _0x342a45] = _0x3713b5(_0x9961c.x, _0x9961c.y);
            const [_0x323589, _0x546471] = _0x3713b5(_0x9961c.x2, _0x9961c.y2);
            _0x249d9b[_0x5d5dc1(_0x218610._0x56df64)] = _0x5d5dc1(_0x218610._0x2be75c);
            _0x249d9b[_0x5d5dc1(_0x218610._0x4fff83)] = 2.5;
            _0x249d9b[_0x334093(_0x218610._0x27072b)]([7, 5]);
            _0x249d9b[_0x334093(_0x218610._0x2e9145)]();
            _0x249d9b[_0x334093(416)](_0xbbcf14, _0x342a45);
            _0x249d9b[_0x334093(555)](_0x323589, _0x546471);
            _0x249d9b[_0x334093(2230)]();
            _0x249d9b.setLineDash([]);
            const _0x4821a6 = Math[_0x5d5dc1(357)](_0x546471 - _0x342a45, _0x323589 - _0xbbcf14);
            _0x249d9b[_0x5d5dc1(297)] = "rgba(240,85,107,0.95)";
            _0x249d9b.beginPath();
            _0x249d9b.moveTo(_0x323589, _0x546471);
            _0x249d9b.lineTo(_0x323589 - Math[_0x334093(_0x218610._0x18b6b8)](_0x4821a6 - 0.45) * 11, _0x546471 - Math.sin(_0x4821a6 - 0.45) * 11);
            _0x249d9b.lineTo(_0x323589 - Math[_0x334093(_0x218610._0x18b6b8)](_0x4821a6 + 0.45) * 11, _0x546471 - Math[_0x5d5dc1(_0x218610._0x4aabf0)](_0x4821a6 + 0.45) * 11);
            _0x249d9b[_0x334093(2622)]();
            _0x249d9b[_0x334093(_0x218610._0x5c6c14)]();
            _0x24916b(_0xbbcf14, _0x342a45, _0x2d77df);
          } else if (_0x9961c.dbl) {
            const [_0x10ce4c, _0x334399] = _0x3713b5(_0x9961c.x, _0x9961c.y);
            _0x249d9b.strokeStyle = _0x5d5dc1(_0x218610._0x54c169);
            _0x249d9b[_0x334093(_0x218610._0x4fff83)] = 1.5;
            _0x249d9b.beginPath();
            _0x249d9b[_0x334093(_0x218610._0x707c9c)](_0x10ce4c, _0x334399, 14, 0, Math.PI * 2);
            _0x249d9b[_0x5d5dc1(2230)]();
            _0x24916b(_0x10ce4c, _0x334399, _0x2d77df);
          } else {
            const [_0x5a0bc8, _0x90e103] = _0x3713b5(_0x9961c.x, _0x9961c.y);
            _0x24916b(_0x5a0bc8, _0x90e103, _0x2d77df);
          }
        });
        _0x249d9b[_0x366714(1898)]();
      }
      const _0x18fa8f = state[_0x42453c(1140)] && state[_0x42453c(1140)][_0x366714(1782)];
      if (_0x18fa8f && _0x18fa8f.moved) {
        const _0x9e8cbe = _0x4c08e4.getContext("2d");
        const _0x2ad7f9 = state[_0x42453c(350)] ? _0x358997 => [_0x358997.y / state[_0x366714(1749)] * _0x4c08e4[_0x42453c(1906)], (1 - _0x358997.x / state[_0x42453c(2220)]) * _0x4c08e4[_0x42453c(757)]] : _0x452cbd => [_0x452cbd.x / state[_0x366714(2220)] * _0x4c08e4[_0x366714(1906)], _0x452cbd.y / state[_0x42453c(1749)] * _0x4c08e4[_0x366714(757)]];
        const [_0x402b44, _0x56dfd7] = _0x2ad7f9(_0x18fa8f);
        const [_0x85b4d8, _0x2699e3] = _0x2ad7f9(_0x18fa8f[_0x42453c(3133)]);
        _0x9e8cbe[_0x366714(1650)]();
        _0x9e8cbe[_0x366714(_0x2429b9._0x513837)] = _0x42453c(_0x2429b9._0x381b7e);
        _0x9e8cbe[_0x366714(680)] = 2.5;
        _0x9e8cbe[_0x366714(2664)]([6, 5]);
        _0x9e8cbe[_0x42453c(_0x2429b9._0x14c9f2)]();
        _0x9e8cbe[_0x366714(416)](_0x402b44, _0x56dfd7);
        _0x9e8cbe[_0x42453c(555)](_0x85b4d8, _0x2699e3);
        _0x9e8cbe.stroke();
        _0x9e8cbe[_0x42453c(2664)]([]);
        _0x9e8cbe.fillStyle = _0x366714(2989);
        _0x9e8cbe[_0x42453c(_0x2429b9._0x34a526)]();
        _0x9e8cbe.arc(_0x402b44, _0x56dfd7, 5, 0, Math.PI * 2);
        _0x9e8cbe[_0x42453c(_0x2429b9._0x54b31b)]();
        _0x9e8cbe[_0x42453c(_0x2429b9._0x132c18)]();
      }
    }
    const _0x4c4342 = $(_0x42453c(_0x2429b9._0x4c8cac));
    if (_0x4c4342) {
      _0x1c39a1(_0x4c4342, state[_0x366714(1654)], true);
      const _0x1a0a26 = state.mk;
      const _0x1e2ba3 = _0x4c4342[_0x366714(1509)]("2d");
      const _0x1f0eb0 = state[_0x366714(1654)] ? (_0x57e24c, _0x133cbb) => [_0x133cbb / state[_0x366714(1749)] * _0x4c4342[_0x42453c(1906)], (1 - _0x57e24c / state[_0x42453c(2220)]) * _0x4c4342[_0x42453c(757)]] : (_0x15cbef, _0x351c5d) => [_0x15cbef / state[_0x42453c(2220)] * _0x4c4342.width, _0x351c5d / state.resH * _0x4c4342.height];
      if (_0x1a0a26 && !state[_0x366714(2520)]) {
        const _0x4cacac = [];
        const _0x5bcd28 = _0x460411 => _0x460411 && _0x460411[_0x42453c(3141)](_0x2f4c85 => {
          const _0x2814c9 = _0x42453c;
          const _0x17af87 = _0x42453c;
          if (Array[_0x2814c9(_0x5cf769._0x3a9abe)](_0x2f4c85[_0x17af87(250)])) {
            _0x5bcd28(_0x2f4c85[_0x17af87(_0x5cf769._0x34b783)]);
          }
          if (Array[_0x17af87(_0x5cf769._0x3a9abe)](_0x2f4c85[_0x2814c9(999)])) {
            _0x5bcd28(_0x2f4c85.else);
          }
          if (Array.isArray(_0x2f4c85.body)) {
            _0x5bcd28(_0x2f4c85.body);
          }
          if (_0x2f4c85[_0x17af87(_0x5cf769._0x4cb69a)] === _0x17af87(_0x5cf769._0x934ecf) || _0x2f4c85[_0x2814c9(_0x5cf769._0x4cb69a)] === "longPress") {
            _0x4cacac.push({
              x: _0x2f4c85.x,
              y: _0x2f4c85.y,
              t: _0x2f4c85.type
            });
          } else if (_0x2f4c85[_0x17af87(_0x5cf769._0x3102a4)] === _0x17af87(883)) {
            _0x4cacac[_0x17af87(2456)]({
              x: _0x2f4c85.x,
              y: _0x2f4c85.y,
              x2: _0x2f4c85.x2,
              y2: _0x2f4c85.y2,
              swipe: true
            });
          }
        });
        _0x5bcd28(_0x1a0a26[_0x42453c(1878)]);
        _0x1e2ba3[_0x366714(_0x2429b9._0x2f8ce3)]();
        _0x4cacac.forEach(_0x1e046e => {
          const _0x308f35 = _0x42453c;
          const _0x2cbc09 = _0x42453c;
          if (_0x1e046e.swipe) {
            const [_0x5b51a5, _0x22a4b0] = _0x1f0eb0(_0x1e046e.x, _0x1e046e.y);
            const [_0x54e925, _0x2ec0a3] = _0x1f0eb0(_0x1e046e.x2, _0x1e046e.y2);
            _0x1e2ba3[_0x308f35(1894)] = _0x2cbc09(_0x4d2e41._0x622454);
            _0x1e2ba3.lineWidth = 2;
            _0x1e2ba3[_0x308f35(2664)]([6, 5]);
            _0x1e2ba3.beginPath();
            _0x1e2ba3[_0x308f35(_0x4d2e41._0x213d58)](_0x5b51a5, _0x22a4b0);
            _0x1e2ba3[_0x308f35(_0x4d2e41._0x3f8538)](_0x54e925, _0x2ec0a3);
            _0x1e2ba3[_0x2cbc09(_0x4d2e41._0x7b6d83)]();
            _0x1e2ba3[_0x308f35(_0x4d2e41._0x5970c1)]([]);
            _0x1e2ba3[_0x2cbc09(297)] = _0x2cbc09(664);
            _0x1e2ba3[_0x308f35(814)]();
            _0x1e2ba3.arc(_0x5b51a5, _0x22a4b0, 4.5, 0, Math.PI * 2);
            _0x1e2ba3[_0x2cbc09(1728)]();
            const _0x92cb00 = Math[_0x308f35(357)](_0x2ec0a3 - _0x22a4b0, _0x54e925 - _0x5b51a5);
            _0x1e2ba3.beginPath();
            _0x1e2ba3[_0x308f35(416)](_0x54e925, _0x2ec0a3);
            _0x1e2ba3[_0x2cbc09(555)](_0x54e925 - Math[_0x2cbc09(2745)](_0x92cb00 - 0.42) * 9, _0x2ec0a3 - Math[_0x308f35(_0x4d2e41._0x2fc227)](_0x92cb00 - 0.42) * 9);
            _0x1e2ba3[_0x2cbc09(_0x4d2e41._0x3f8538)](_0x54e925 - Math[_0x2cbc09(2745)](_0x92cb00 + 0.42) * 9, _0x2ec0a3 - Math.sin(_0x92cb00 + 0.42) * 9);
            _0x1e2ba3.closePath();
            _0x1e2ba3[_0x2cbc09(1728)]();
          } else {
            const [_0x193649, _0x2f4b1e] = _0x1f0eb0(_0x1e046e.x, _0x1e046e.y);
            _0x1e2ba3.fillStyle = _0x1e046e.t === "longPress" ? _0x2cbc09(2060) : _0x2cbc09(2895);
            _0x1e2ba3[_0x308f35(_0x4d2e41._0x7823c1)] = "#fff";
            _0x1e2ba3[_0x308f35(680)] = 1.5;
            _0x1e2ba3.beginPath();
            _0x1e2ba3[_0x2cbc09(1296)](_0x193649, _0x2f4b1e, 7, 0, Math.PI * 2);
            _0x1e2ba3[_0x308f35(_0x4d2e41._0x500764)]();
            _0x1e2ba3[_0x2cbc09(2230)]();
          }
        });
        _0x1e2ba3[_0x42453c(_0x2429b9._0x132c18)]();
      }
      const _0x3de3db = state.mkFoundRect;
      if (_0x3de3db && Date[_0x42453c(_0x2429b9._0x271158)]() < _0x3de3db.until) {
        const [_0x59c417, _0x2a9607] = _0x1f0eb0(_0x3de3db.x, _0x3de3db.y);
        const [_0xf8568f, _0x4f0cfa] = _0x1f0eb0(_0x3de3db.x + _0x3de3db.w, _0x3de3db.y + _0x3de3db.h);
        _0x1e2ba3[_0x42453c(1650)]();
        _0x1e2ba3[_0x366714(_0x2429b9._0x52c639)] = "#34d399";
        _0x1e2ba3.lineWidth = 2.5;
        _0x1e2ba3.setLineDash([5, 4]);
        _0x1e2ba3[_0x42453c(3193)](Math[_0x42453c(2751)](_0x59c417, _0xf8568f), Math[_0x366714(_0x2429b9._0x39e6fd)](_0x2a9607, _0x4f0cfa), Math[_0x366714(_0x2429b9._0x2cb3e8)](_0xf8568f - _0x59c417), Math.abs(_0x4f0cfa - _0x2a9607));
        _0x1e2ba3[_0x366714(2664)]([]);
        _0x1e2ba3[_0x42453c(_0x2429b9._0x5592f6)] = _0x42453c(2134);
        _0x1e2ba3[_0x42453c(2508)] = _0x42453c(_0x2429b9._0x57cbf1);
        _0x1e2ba3.fillText("" + (_0x3de3db[_0x366714(_0x2429b9._0x40d3e4)] ?? 0)[_0x366714(_0x2429b9._0x4d8288)](2), Math.min(_0x59c417, _0xf8568f), Math[_0x42453c(_0x2429b9._0x39e6fd)](_0x2a9607, _0x4f0cfa) - 5);
        _0x1e2ba3[_0x42453c(1898)]();
      }
      if (mkPickState[_0x366714(2253)] === _0x366714(_0x2429b9._0xdfac4f) && mkPickState.start && mkPickState.cur) {
        const [_0x1db342, _0x1a3bc2] = _0x1f0eb0(mkPickState[_0x366714(1787)].x, mkPickState[_0x366714(1787)].y);
        const [_0x3bf90c, _0x3028b3] = _0x1f0eb0(mkPickState[_0x366714(3133)].x, mkPickState[_0x42453c(_0x2429b9._0x2fb506)].y);
        _0x1e2ba3[_0x366714(_0x2429b9._0x1f4992)]();
        _0x1e2ba3[_0x366714(_0x2429b9._0x7427ea)] = _0x366714(1242);
        _0x1e2ba3[_0x42453c(_0x2429b9._0x4d9cdd)] = 2;
        _0x1e2ba3[_0x42453c(_0x2429b9._0x470d69)]([6, 4]);
        _0x1e2ba3[_0x42453c(3193)](Math[_0x42453c(2751)](_0x1db342, _0x3bf90c), Math[_0x42453c(2751)](_0x1a3bc2, _0x3028b3), Math[_0x42453c(3239)](_0x3bf90c - _0x1db342), Math[_0x42453c(_0x2429b9._0x4add32)](_0x3028b3 - _0x1a3bc2));
        _0x1e2ba3[_0x42453c(1898)]();
      }
      if (mkPickState[_0x366714(_0x2429b9._0x227ca0)] === _0x42453c(_0x2429b9._0x41e00d) && mkPickState[_0x42453c(1787)] && mkPickState[_0x366714(_0x2429b9._0x2fb506)]) {
        const [_0x43b05c, _0x2a6753] = _0x1f0eb0(mkPickState[_0x366714(_0x2429b9._0xa4db99)].x, mkPickState[_0x366714(1787)].y);
        const [_0x524e91, _0x1a7b68] = _0x1f0eb0(mkPickState[_0x366714(_0x2429b9._0x203067)].x, mkPickState[_0x42453c(_0x2429b9._0x1ae8f2)].y);
        _0x1e2ba3[_0x366714(_0x2429b9._0x58b165)]();
        _0x1e2ba3[_0x42453c(1894)] = _0x366714(1242);
        _0x1e2ba3[_0x366714(680)] = 2.5;
        _0x1e2ba3[_0x366714(2664)]([7, 5]);
        _0x1e2ba3[_0x366714(_0x2429b9._0x34a526)]();
        _0x1e2ba3[_0x42453c(_0x2429b9._0x507f89)](_0x43b05c, _0x2a6753);
        _0x1e2ba3[_0x366714(_0x2429b9._0x438c03)](_0x524e91, _0x1a7b68);
        _0x1e2ba3.stroke();
        _0x1e2ba3[_0x366714(2664)]([]);
        _0x1e2ba3[_0x366714(_0x2429b9._0x52bf93)] = "#22d3ee";
        _0x1e2ba3[_0x42453c(_0x2429b9._0x27e5b3)]();
        _0x1e2ba3[_0x42453c(_0x2429b9._0x2f74cd)](_0x43b05c, _0x2a6753, 5, 0, Math.PI * 2);
        _0x1e2ba3[_0x366714(1728)]();
        const _0x27b35c = Math[_0x42453c(_0x2429b9._0x56ed12)](_0x1a7b68 - _0x2a6753, _0x524e91 - _0x43b05c);
        _0x1e2ba3[_0x366714(814)]();
        _0x1e2ba3[_0x366714(416)](_0x524e91, _0x1a7b68);
        _0x1e2ba3[_0x366714(555)](_0x524e91 - Math[_0x42453c(2745)](_0x27b35c - 0.42) * 11, _0x1a7b68 - Math.sin(_0x27b35c - 0.42) * 11);
        _0x1e2ba3[_0x42453c(555)](_0x524e91 - Math.cos(_0x27b35c + 0.42) * 11, _0x1a7b68 - Math[_0x42453c(1467)](_0x27b35c + 0.42) * 11);
        _0x1e2ba3.closePath();
        _0x1e2ba3[_0x366714(_0x2429b9._0x913bb0)]();
        _0x1e2ba3[_0x366714(_0x2429b9._0x39ccaa)]();
      }
      const _0x4760e5 = _0x1a0a26 && _0x1a0a26[_0x366714(_0x2429b9._0x29f448)];
      if (_0x4760e5 && _0x4760e5[_0x366714(_0x2429b9._0x47f20f)]) {
        const [_0x3f0baa, _0x33216a] = _0x1f0eb0(_0x4760e5.x, _0x4760e5.y);
        const [_0x5e8d81, _0x3e692e] = _0x1f0eb0(_0x4760e5[_0x42453c(_0x2429b9._0x1ae8f2)].x, _0x4760e5[_0x366714(_0x2429b9._0x1b3deb)].y);
        _0x1e2ba3[_0x42453c(_0x2429b9._0x9e2a8e)]();
        _0x1e2ba3[_0x42453c(_0x2429b9._0x513837)] = "#ffd166";
        _0x1e2ba3[_0x366714(680)] = 2.5;
        _0x1e2ba3.setLineDash([6, 5]);
        _0x1e2ba3[_0x42453c(_0x2429b9._0x59cdc0)]();
        _0x1e2ba3[_0x366714(_0x2429b9._0x507f89)](_0x3f0baa, _0x33216a);
        _0x1e2ba3[_0x366714(_0x2429b9._0x438c03)](_0x5e8d81, _0x3e692e);
        _0x1e2ba3[_0x42453c(2230)]();
        _0x1e2ba3.restore();
      }
    }
  }
  requestAnimationFrame(drawLoop);
}
drawLoop();
function evtToCanvas(_0x27571c) {
  const _0x4f2266 = {
    _0x408187: 2192,
    _0xa0c479: 1785,
    _0x1663eb: 1301
  };
  const _0x387517 = _0x54cfa6;
  const _0x6b864e = _0x54cfa6;
  const _0x5036bc = canvas[_0x387517(1237)]();
  return {
    x: (_0x27571c[_0x6b864e(514)] - _0x5036bc[_0x387517(_0x4f2266._0x408187)]) / _0x5036bc[_0x387517(1906)] * canvas.width,
    y: (_0x27571c[_0x6b864e(_0x4f2266._0xa0c479)] - _0x5036bc[_0x387517(_0x4f2266._0x1663eb)]) / _0x5036bc.height * canvas[_0x6b864e(757)]
  };
}
function canvasToCfg(_0x5e2fad, _0x4c20ed = canvas) {
  const _0x215ef9 = {
    _0x2f2783: 2312,
    _0x426949: 1906,
    _0x270c1b: 757,
    _0x3b3c8b: 1749
  };
  const _0x59264a = _0x3ef6c5;
  const _0x46482c = _0x3ef6c5;
  return {
    x: Math[_0x59264a(_0x215ef9._0x2f2783)](_0x5e2fad.x / _0x4c20ed[_0x46482c(_0x215ef9._0x426949)] * state.resW),
    y: Math.round(_0x5e2fad.y / _0x4c20ed[_0x59264a(_0x215ef9._0x270c1b)] * state[_0x46482c(_0x215ef9._0x3b3c8b)])
  };
}
let dragging = null;
let stroking = null;
canvas.addEventListener(_0x54cfa6(941), _0xb2c846 => _0xb2c846[_0x3ef6c5(982)]());
canvas[_0x54cfa6(2875)](_0x54cfa6(3029), async _0x64fff => {
  const _0x38eee0 = {
    _0x25d2ce: 3086,
    _0x3e4897: 792,
    _0x1b1b10: 2635,
    _0xc78c36: 1748,
    _0x276538: 2654,
    _0xedb437: 982,
    _0x4766b9: 1280,
    _0x461320: 2937,
    _0xfab5e9: 1988,
    _0x204d41: 1166,
    _0xf27fd0: 3086,
    _0x5d4307: 1857,
    _0x5c2c3f: 3086,
    _0x2c2b12: 778,
    _0x3dd2b2: 3086,
    _0x141b03: 698,
    _0x1a420f: 565,
    _0x321594: 3089,
    _0x242a7a: 1584,
    _0x4656f1: 379,
    _0x3ab706: 949
  };
  const _0x2f3608 = _0x3ef6c5;
  const _0x1535c4 = _0x3ef6c5;
  const _0x4a8ad3 = evtToCanvas(_0x64fff);
  if (state[_0x2f3608(_0x38eee0._0x25d2ce)].startsWith("start:")) {
    setSwipeStart(state.camMode[_0x1535c4(_0x38eee0._0x3e4897)](6), _0x64fff[_0x2f3608(_0x38eee0._0x1b1b10)], _0x4a8ad3);
    disarmTool();
    return;
  }
  if (_0x64fff[_0x1535c4(2635)] === 2) {
    if (!requireConnected()) {
      return;
    }
    _0x64fff[_0x2f3608(982)]();
    const _0x21aa50 = canvasToCfg(_0x4a8ad3);
    const _0x39b7f2 = await api[_0x2f3608(_0x38eee0._0xc78c36)].call(_0x2f3608(2304), {
      px: _0x21aa50.x,
      py: _0x21aa50.y,
      phase: "down"
    });
    if (!_0x39b7f2.ok) {
      toast("Pen stroke failed: " + _0x39b7f2.error, "err");
      return;
    }
    stroking = {
      lastX: _0x21aa50.x,
      lastY: _0x21aa50.y
    };
    canvas.setPointerCapture(_0x64fff[_0x2f3608(_0x38eee0._0x276538)]);
    stage.classList[_0x1535c4(3005)]("stroking");
    return;
  }
  if (_0x64fff[_0x1535c4(2635)] === 1) {
    _0x64fff[_0x2f3608(_0x38eee0._0xedb437)]();
    if (!requireConnected()) {
      return;
    }
    const _0x112c4d = canvasToCfg(_0x4a8ad3);
    $("#pxLabel")[_0x2f3608(3089)] = _0x2f3608(_0x38eee0._0x4766b9) + _0x112c4d.x + ", " + _0x112c4d.y + ")";
    run(_0x2f3608(_0x38eee0._0x461320), {
      px: _0x112c4d.x,
      py: _0x112c4d.y,
      count: +$("#mulCount")[_0x1535c4(_0x38eee0._0xfab5e9)] || 1,
      intv: 0
    });
    return;
  }
  if (_0x64fff[_0x2f3608(2635)] !== 0) {
    return;
  }
  if (state[_0x2f3608(_0x38eee0._0x25d2ce)][_0x2f3608(879)](_0x1535c4(_0x38eee0._0x204d41)) || state[_0x1535c4(_0x38eee0._0xf27fd0)][_0x1535c4(879)](_0x1535c4(2189))) {
    dragging = {
      start: _0x4a8ad3,
      end: _0x4a8ad3
    };
    canvas[_0x1535c4(_0x38eee0._0x5d4307)](_0x64fff[_0x1535c4(_0x38eee0._0x276538)]);
  } else if (state.camMode[_0x2f3608(879)](_0x1535c4(1834))) {
    if (state[_0x2f3608(_0x38eee0._0x5c2c3f)][_0x1535c4(792)](6) === _0x1535c4(_0x38eee0._0x2c2b12)) {
      captureGlobalImg(canvasToCfg(_0x4a8ad3));
    }
    disarmTool();
  } else if (state[_0x2f3608(_0x38eee0._0x3dd2b2)][_0x1535c4(879)](_0x2f3608(1381))) {
    const _0x4ed7c9 = state[_0x2f3608(3086)][_0x1535c4(792)](5);
    const _0x41de9a = canvasToCfg(_0x4a8ad3);
    if (_0x4ed7c9 === "图像中心") {
      captureImageCentre(_0x41de9a);
    } else if (REGION_FIELDS.includes(_0x4ed7c9)) {
      captureRegionEdge(_0x4ed7c9, _0x41de9a);
    } else {
      applyPick(_0x4ed7c9, _0x41de9a.x, _0x41de9a.y);
    }
    disarmTool();
  } else {
    if (!requireConnected()) {
      return;
    }
    const _0x5a619c = canvasToCfg(_0x4a8ad3);
    $(_0x2f3608(_0x38eee0._0x141b03))[_0x1535c4(3089)] = "PX: (" + _0x5a619c.x + ", " + _0x5a619c.y + ")";
    const _0x4cb443 = px2mmLocal(_0x5a619c.x, _0x5a619c.y);
    $(_0x2f3608(_0x38eee0._0x1a420f))[_0x2f3608(_0x38eee0._0x321594)] = _0x1535c4(_0x38eee0._0x242a7a) + _0x4cb443[0][_0x1535c4(_0x38eee0._0x4656f1)](1) + ", " + _0x4cb443[1][_0x2f3608(379)](1) + ")";
    const _0x1a323c = await run("tap", {
      px: _0x5a619c.x,
      py: _0x5a619c.y
    });
    if (_0x1a323c !== null) {
      await run(_0x2f3608(_0x38eee0._0x3ab706), {});
    }
  }
});
canvas[_0x54cfa6(2875)](_0x54cfa6(2657), _0x412473 => {
  const _0x478994 = {
    _0x1a7dce: 698,
    _0x59a56f: 565,
    _0x2ee0d1: 1584,
    _0x7be2fd: 379,
    _0x3fa950: 2775,
    _0xa1ed4b: 1748,
    _0x1d9dec: 500,
    _0x1c0b0f: 2304,
    _0x7941c1: 334,
    _0x509d71: 1237,
    _0x1bb703: 1787,
    _0x2656c4: 334,
    _0x2fd1e5: 1906,
    _0x139425: 2192,
    _0x55683d: 1787,
    _0x4ab584: 757,
    _0x59faae: 1301,
    _0x580f3b: 2552,
    _0x4f1d51: 1481,
    _0x5835dc: 1481,
    _0x22cc18: 1301,
    _0x3fdc5a: 334,
    _0x5f0468: 1787,
    _0x2aa22a: 3239,
    _0x340aad: 2312,
    _0x52c4d4: 3089,
    _0x1ffd14: 2357
  };
  const _0x5ae359 = _0x3ef6c5;
  const _0x704524 = _0x3ef6c5;
  const _0x4e558f = evtToCanvas(_0x412473);
  const _0x9d910e = canvasToCfg(_0x4e558f);
  $(_0x5ae359(_0x478994._0x1a7dce))[_0x704524(3089)] = "PX: (" + _0x9d910e.x + ", " + _0x9d910e.y + ")";
  if (state[_0x704524(1025)]) {
    const _0x2de5bb = px2mmLocal(_0x9d910e.x, _0x9d910e.y);
    $(_0x5ae359(_0x478994._0x59a56f))[_0x704524(3089)] = _0x5ae359(_0x478994._0x2ee0d1) + _0x2de5bb[0][_0x704524(_0x478994._0x7be2fd)](1) + ", " + _0x2de5bb[1][_0x704524(379)](1) + ")";
  }
  if (stroking) {
    if ((Math[_0x704524(3239)](_0x9d910e.x - stroking[_0x5ae359(2775)]) > 2 || Math[_0x5ae359(3239)](_0x9d910e.y - stroking.lastY) > 2) && _0x9d910e.x > 0 && _0x9d910e.y > 0) {
      stroking[_0x5ae359(_0x478994._0x3fa950)] = _0x9d910e.x;
      stroking[_0x704524(1562)] = _0x9d910e.y;
      api[_0x704524(_0x478994._0xa1ed4b)][_0x5ae359(_0x478994._0x1d9dec)](_0x704524(_0x478994._0x1c0b0f), {
        px: _0x9d910e.x,
        py: _0x9d910e.y,
        phase: "move"
      });
    }
  }
  if (dragging) {
    dragging[_0x5ae359(_0x478994._0x7941c1)] = _0x4e558f;
    const _0x4bafda = canvas[_0x5ae359(1237)]();
    const _0x452f11 = stage[_0x704524(_0x478994._0x509d71)]();
    const _0x5ad1b6 = Math[_0x5ae359(2751)](dragging[_0x704524(_0x478994._0x1bb703)].x, dragging[_0x704524(_0x478994._0x2656c4)].x) * (_0x4bafda[_0x704524(_0x478994._0x2fd1e5)] / canvas[_0x704524(1906)]) + (_0x4bafda[_0x704524(2192)] - _0x452f11[_0x704524(_0x478994._0x139425)]);
    const _0x1f760b = Math[_0x5ae359(2751)](dragging[_0x704524(_0x478994._0x55683d)].y, dragging[_0x5ae359(334)].y) * (_0x4bafda.height / canvas[_0x704524(_0x478994._0x4ab584)]) + (_0x4bafda.top - _0x452f11[_0x704524(_0x478994._0x59faae)]);
    selRect.style[_0x5ae359(_0x478994._0x580f3b)] = "block";
    selRect[_0x5ae359(_0x478994._0x4f1d51)][_0x5ae359(_0x478994._0x139425)] = _0x5ad1b6 + "px";
    selRect[_0x704524(_0x478994._0x5835dc)][_0x5ae359(_0x478994._0x22cc18)] = _0x1f760b + "px";
    selRect.style.width = Math[_0x704524(3239)](dragging[_0x704524(_0x478994._0x3fdc5a)].x - dragging[_0x704524(_0x478994._0x5f0468)].x) * (_0x4bafda[_0x5ae359(1906)] / canvas.width) + "px";
    selRect[_0x5ae359(_0x478994._0x5835dc)][_0x5ae359(_0x478994._0x4ab584)] = Math[_0x704524(3239)](dragging[_0x5ae359(334)].y - dragging.start.y) * (_0x4bafda.height / canvas[_0x5ae359(757)]) + "px";
    const _0x1cf083 = Math[_0x5ae359(2312)](Math[_0x5ae359(_0x478994._0x2aa22a)](dragging.end.x - dragging[_0x704524(1787)].x));
    const _0x21352f = Math[_0x704524(_0x478994._0x340aad)](Math.abs(dragging[_0x704524(_0x478994._0x7941c1)].y - dragging.start.y));
    selRectLabel[_0x5ae359(_0x478994._0x52c4d4)] = _0x1cf083 + _0x5ae359(_0x478994._0x1ffd14) + _0x21352f + _0x5ae359(589);
  }
});
async function endPenStroke() {
  const _0x2f0638 = {
    _0x29b67a: 2314,
    _0x31a48e: 2116,
    _0x30ae66: 395,
    _0x12d264: 1748
  };
  const _0x114b3c = _0x3ef6c5;
  const _0xaec943 = _0x3ef6c5;
  if (!stroking) {
    return false;
  }
  stroking = null;
  stage[_0x114b3c(_0x2f0638._0x29b67a)][_0xaec943(_0x2f0638._0x31a48e)](_0xaec943(_0x2f0638._0x30ae66));
  await api[_0x114b3c(_0x2f0638._0x12d264)].call("penStroke", {
    px: 0,
    py: 0,
    phase: "up"
  });
  return true;
}
canvas[_0x54cfa6(2875)](_0x54cfa6(1265), async _0x3990d5 => {
  const _0x257ebe = {
    _0x58b3d0: 2635,
    _0x240173: 334,
    _0x1a6b33: 2751,
    _0x2ec541: 1481,
    _0x31cfbe: 2552,
    _0x946c7c: 1885,
    _0x127f4f: 2552,
    _0x33fc53: 2189,
    _0x31b9ca: 3086,
    _0x4644b8: 792
  };
  const _0x4c4b69 = _0x3ef6c5;
  const _0x33f446 = _0x3ef6c5;
  if (_0x3990d5[_0x4c4b69(_0x257ebe._0x58b3d0)] === 2 && (await endPenStroke())) {
    return;
  }
  if (!dragging) {
    return;
  }
  const _0x587bcc = canvasToCfg(dragging[_0x33f446(1787)]);
  const _0x2a1ad8 = canvasToCfg(dragging[_0x33f446(_0x257ebe._0x240173)]);
  const _0x1a3d0d = {
    x: Math[_0x33f446(_0x257ebe._0x1a6b33)](_0x587bcc.x, _0x2a1ad8.x),
    y: Math.min(_0x587bcc.y, _0x2a1ad8.y)
  };
  const _0x15ae2e = {
    x: Math[_0x4c4b69(1203)](_0x587bcc.x, _0x2a1ad8.x),
    y: Math.max(_0x587bcc.y, _0x2a1ad8.y)
  };
  const _0x553dc0 = _0x15ae2e.x - _0x1a3d0d.x;
  const _0x4f37aa = _0x15ae2e.y - _0x1a3d0d.y;
  selRect[_0x33f446(_0x257ebe._0x2ec541)][_0x33f446(_0x257ebe._0x31cfbe)] = _0x4c4b69(_0x257ebe._0x946c7c);
  dragging = null;
  if (_0x553dc0 < 8 || _0x4f37aa < 8) {
    selRect[_0x33f446(1481)][_0x4c4b69(_0x257ebe._0x127f4f)] = _0x4c4b69(_0x257ebe._0x946c7c);
    dragging = null;
    return;
  }
  if (state[_0x33f446(3086)][_0x4c4b69(879)](_0x33f446(_0x257ebe._0x33fc53))) {
    applyGlobalRuler({
      w: _0x553dc0,
      h: _0x4f37aa,
      lt: _0x1a3d0d,
      rb: _0x15ae2e
    });
    disarmTool();
    return;
  }
  applyRect(state[_0x4c4b69(_0x257ebe._0x31b9ca)][_0x4c4b69(_0x257ebe._0x4644b8)](5), {
    w: _0x553dc0,
    h: _0x4f37aa,
    lt: _0x1a3d0d,
    rb: _0x15ae2e
  });
});
canvas[_0x3ef6c5(2875)](_0x3ef6c5(795), endPenStroke);
function mmAnchorPx() {
  const _0x593cdb = {
    _0x57427c: 1025,
    _0x1f4ab5: 1146,
    _0x27fbc5: 2220,
    _0x2119f6: 1749
  };
  const _0x1975b5 = _0x54cfa6;
  const _0x1df244 = _0x54cfa6;
  const _0x44d169 = state[_0x1975b5(_0x593cdb._0x57427c)] || {};
  const _0x3d1145 = _0x44d169[_0x1df244(_0x593cdb._0x1f4ab5)];
  if (Array[_0x1df244(752)](_0x3d1145) && _0x3d1145.length === 2 && (_0x3d1145[0] || _0x3d1145[1])) {
    return _0x3d1145;
  }
  return [state[_0x1df244(_0x593cdb._0x27fbc5)] / 2, state[_0x1975b5(_0x593cdb._0x2119f6)] / 2];
}
function px2mmFrameAnchor(_0xbae978, _0xb22274) {
  const _0x2a8522 = {
    _0x4478e5: 2296
  };
  const _0x8bca86 = _0x54cfa6;
  const _0x25a64a = _0x54cfa6;
  const _0x18377e = state[_0x8bca86(1025)] || {};
  const _0x104443 = _0x18377e.标尺卡宽高像素 || [0, 0];
  const _0x146f14 = _0x18377e[_0x8bca86(_0x2a8522._0x4478e5)] || [0, 0];
  const _0x5e2ef5 = _0x104443[0] ? 50 / _0x104443[0] : 1;
  const _0x4fdc8c = _0x104443[1] ? 50 / (_0x104443[1] - 9 || 1) : 1;
  return [_0x146f14[0] + (_0xbae978 - state.resW / 2) * _0x5e2ef5, _0x146f14[1] + (_0xb22274 - state[_0x8bca86(1749)] / 2) * _0x4fdc8c];
}
function px2mmLocal(_0x113901, _0x1d212b) {
  const _0x30e0b6 = _0x3ef6c5;
  const _0x137ff0 = _0x3ef6c5;
  const _0x2cdb40 = state.cfg || {};
  const _0x2e5140 = _0x2cdb40[_0x30e0b6(2784)] || [0, 0];
  const _0x59707a = _0x2cdb40[_0x30e0b6(2296)] || [0, 0];
  const _0x80a55 = mmAnchorPx();
  const _0x4f5666 = _0x2e5140[0] ? 50 / _0x2e5140[0] : 1;
  const _0x3eaa66 = _0x2e5140[1] ? 50 / (_0x2e5140[1] - 9 || 1) : 1;
  return [_0x59707a[0] + (_0x113901 - _0x80a55[0]) * _0x4f5666, _0x59707a[1] + (_0x1d212b - _0x80a55[1]) * _0x3eaa66];
}
function mm2pxLocal(_0x6efc52, _0x34e1ed) {
  const _0x1e4908 = _0x3ef6c5;
  const _0x25add4 = _0x3ef6c5;
  const _0xcd1dbc = state[_0x1e4908(1025)] || {};
  const _0x3acd82 = _0xcd1dbc[_0x25add4(2784)] || [0, 0];
  const _0x50bdd2 = _0xcd1dbc.触控笔中心 || [0, 0];
  const _0x23b0cf = mmAnchorPx();
  const _0x33819b = _0x3acd82[0] ? 50 / _0x3acd82[0] : 1;
  const _0x228fd7 = _0x3acd82[1] ? 50 / (_0x3acd82[1] - 9 || 1) : 1;
  return [_0x23b0cf[0] + (_0x6efc52 - _0x50bdd2[0]) / _0x33819b, _0x23b0cf[1] + (_0x34e1ed - _0x50bdd2[1]) / _0x228fd7];
}
const mCanvas = $(_0x54cfa6(832));
if (mCanvas) {
  const mEvtToCanvas = _0x232041 => {
    const _0x4d88b3 = {
      _0xa4c729: 1237,
      _0x1a650f: 514,
      _0x495315: 1906,
      _0x5b9ff5: 757
    };
    const _0x8207c8 = _0x3ef6c5;
    const _0x1e2d45 = _0x3ef6c5;
    const _0x31fb71 = mCanvas[_0x8207c8(_0x4d88b3._0xa4c729)]();
    return {
      x: (_0x232041[_0x8207c8(_0x4d88b3._0x1a650f)] - _0x31fb71.left) / _0x31fb71[_0x1e2d45(1906)] * mCanvas[_0x8207c8(_0x4d88b3._0x495315)],
      y: (_0x232041[_0x8207c8(1785)] - _0x31fb71[_0x8207c8(1301)]) / _0x31fb71[_0x1e2d45(_0x4d88b3._0x5b9ff5)] * mCanvas[_0x8207c8(757)]
    };
  };
  const mToCfg = _0x35eea2 => state.camLandscape ? {
    x: Math.round(_0x35eea2.y / mCanvas[_0x54cfa6(757)] * state.resW),
    y: Math[_0x3ef6c5(2312)]((1 - _0x35eea2.x / mCanvas[_0x3ef6c5(1906)]) * state[_0x3ef6c5(1749)])
  } : canvasToCfg(_0x35eea2, mCanvas);
  mCanvas.addEventListener("pointermove", _0x57735e => {
    const _0x46bb22 = {
      _0x55bae9: 2935,
      _0xcb348e: 379
    };
    const _0x19fd02 = _0x54cfa6;
    const _0x21f94c = _0x54cfa6;
    const _0x2e8ad1 = mToCfg(mEvtToCanvas(_0x57735e));
    $(_0x19fd02(_0x46bb22._0x55bae9))[_0x21f94c(3089)] = "PX: (" + _0x2e8ad1.x + ", " + _0x2e8ad1.y + ")";
    if (state.cfg) {
      const _0x323208 = px2mmLocal(_0x2e8ad1.x, _0x2e8ad1.y);
      $(_0x21f94c(2356)).textContent = "MM: (" + _0x323208[0][_0x19fd02(379)](1) + ", " + _0x323208[1][_0x19fd02(_0x46bb22._0xcb348e)](1) + ")";
    }
  });
  mCanvas[_0x3ef6c5(2875)](_0x3ef6c5(3029), async _0x542b52 => {
    const _0x366812 = {
      _0x4692f8: 3089,
      _0x4f5dc4: 1584,
      _0x11f4d0: 379,
      _0x423e69: 1920,
      _0x2bd6d9: 1362
    };
    const _0x339ce1 = _0x3ef6c5;
    const _0x1ed11f = _0x3ef6c5;
    if (_0x542b52[_0x339ce1(2635)] !== 0) {
      return;
    }
    if (!requireConnected()) {
      return;
    }
    const _0x14c8b4 = mToCfg(mEvtToCanvas(_0x542b52));
    $(_0x1ed11f(2935))[_0x1ed11f(3089)] = _0x1ed11f(1280) + _0x14c8b4.x + ", " + _0x14c8b4.y + ")";
    const _0x4509e9 = px2mmLocal(_0x14c8b4.x, _0x14c8b4.y);
    $(_0x1ed11f(2356))[_0x339ce1(_0x366812._0x4692f8)] = _0x339ce1(_0x366812._0x4f5dc4) + _0x4509e9[0][_0x1ed11f(_0x366812._0x11f4d0)](1) + ", " + _0x4509e9[1].toFixed(1) + ")";
    logLine(_0x1ed11f(_0x366812._0x423e69), _0x1ed11f(_0x366812._0x2bd6d9) + _0x14c8b4.x + ", " + _0x14c8b4.y + _0x1ed11f(774));
    const _0x406fc4 = await run("tap", {
      px: _0x14c8b4.x,
      py: _0x14c8b4.y
    });
    if (_0x406fc4 !== null) {
      await manualHome();
    }
  });
  $(_0x54cfa6(2535))[_0x3ef6c5(2875)]("click", () => {
    const _0x3a665d = {
      _0x12f35c: 2403,
      _0x46f27a: 2403,
      _0x3bc6f1: 660
    };
    const _0x4debda = _0x54cfa6;
    const _0x40127c = _0x54cfa6;
    state[_0x4debda(_0x3a665d._0x12f35c)] = !state[_0x40127c(_0x3a665d._0x46f27a)];
    localStorage[_0x40127c(_0x3a665d._0x3bc6f1)]("ap_manual_landscape", state[_0x40127c(2403)] ? "1" : "0");
    applyManualOrientation();
  });
}
$$(".btn.tool[data-rect]").forEach(_0x1d104e => {
  const _0x50c487 = _0x54cfa6;
  const _0x21d9e3 = _0x54cfa6;
  _0x1d104e[_0x50c487(2875)]("click", () => armTool(_0x1d104e, _0x50c487(1166) + _0x1d104e[_0x21d9e3(1393)][_0x21d9e3(454)]));
});
$$(_0x3ef6c5(957))[_0x3ef6c5(3141)](_0x5595e5 => {
  const _0x13d875 = {
    _0x386bf4: 519,
    _0x2f3d67: 656,
    _0x4ddc6a: 2845,
    _0x22648b: 2108
  };
  _0x5595e5.addEventListener("click", () => {
    const _0xdc5d4 = _0xf086;
    const _0x1ab056 = _0xf086;
    if (_0x5595e5[_0xdc5d4(1393)][_0xdc5d4(2108)] === _0xdc5d4(2273) && !globalCalReady(state[_0x1ab056(3131)])) {
      toast(t(_0x1ab056(_0x13d875._0x386bf4)), _0x1ab056(_0x13d875._0x2f3d67), 4600);
      $("#gBtnImg").classList.add(_0x1ab056(_0x13d875._0x4ddc6a));
      setTimeout(() => $("#gBtnImg")[_0x1ab056(2314)].remove(_0x1ab056(2845)), 1600);
      return;
    }
    armTool(_0x5595e5, _0xdc5d4(1381) + _0x5595e5[_0x1ab056(1393)][_0x1ab056(_0x13d875._0x22648b)]);
    showCapInfo(_0x5595e5.dataset[_0x1ab056(2108)]);
  });
});
$$(_0x3ef6c5(2026))[_0x3ef6c5(3141)](_0xaa6579 => {
  const _0x5c65d1 = _0x3ef6c5;
  const _0x4537e8 = _0x3ef6c5;
  _0xaa6579.addEventListener(_0x5c65d1(844), () => armTool(_0xaa6579, _0x5c65d1(1381) + _0xaa6579[_0x5c65d1(1393)][_0x4537e8(1130)]));
});
$$(".btn.tool[data-start]")[_0x54cfa6(3141)](_0x4acef8 => {
  const _0x34cbe2 = _0x54cfa6;
  const _0x594718 = _0x54cfa6;
  _0x4acef8[_0x34cbe2(2875)](_0x594718(844), () => armTool(_0x4acef8, _0x34cbe2(972) + _0x4acef8[_0x34cbe2(1393)].start));
});
function armTool(_0x19999d, _0xe585de) {
  const _0x1116c3 = {
    _0x41afe7: 2314,
    _0x48da98: 579,
    _0x2a8643: 3005,
    _0x2d8390: 2371,
    _0x3a08fa: 3006,
    _0x52447f: 792,
    _0x27ccf5: 1882,
    _0x59828c: 3141,
    _0x3a8a8e: 2454,
    _0x30035f: 1876,
    _0x44be54: 879,
    _0x397982: 1166,
    _0xfc440d: 3006,
    _0x5a4a2c: 3089,
    _0x33e828: 2334,
    _0x491b84: 1934
  };
  const _0x2d0612 = _0x3ef6c5;
  const _0x20261d = _0x3ef6c5;
  if (state[_0x2d0612(579)] === _0x19999d) {
    return disarmTool();
  }
  if (state[_0x20261d(579)]) {
    state.armedBtn[_0x20261d(_0x1116c3._0x41afe7)][_0x20261d(2116)](_0x20261d(1514));
  }
  state[_0x2d0612(_0x1116c3._0x48da98)] = _0x19999d;
  state[_0x20261d(3086)] = _0xe585de;
  _0x19999d[_0x2d0612(2314)][_0x2d0612(_0x1116c3._0x2a8643)]("armed");
  if (_0xe585de[_0x20261d(879)](_0x2d0612(1166))) {
    $(_0x20261d(_0x1116c3._0x2d8390))[_0x2d0612(3089)] = t(_0x2d0612(_0x1116c3._0x3a08fa)) + _0x20261d(1633) + t("cam.hint");
    hideCapInfo();
    showRectInfo(_0xe585de[_0x20261d(_0x1116c3._0x52447f)](5));
    $$(_0x20261d(_0x1116c3._0x27ccf5)).forEach(_0x4a9f83 => _0x4a9f83[_0x2d0612(2314)][_0x20261d(2116)](_0x2d0612(1876)));
    $(_0x2d0612(1364)).classList[_0x2d0612(_0x1116c3._0x2a8643)](_0x2d0612(1876));
    $$(_0x2d0612(763))[_0x20261d(_0x1116c3._0x59828c)](_0xd3e4ac => _0xd3e4ac.classList[_0x2d0612(2116)](_0x20261d(1876)));
    $(_0x2d0612(_0x1116c3._0x3a8a8e))[_0x2d0612(2314)][_0x2d0612(3005)](_0x2d0612(_0x1116c3._0x30035f));
  } else {
    hideRectInfo();
    if (_0x19999d[_0x20261d(1393)][_0x20261d(1130)]) {
      hideCapInfo();
    }
  }
  stage[_0x2d0612(2314)].add("picking");
  const _0x39e150 = _0xe585de[_0x20261d(_0x1116c3._0x44be54)](_0x20261d(_0x1116c3._0x397982)) ? t(_0x20261d(_0x1116c3._0xfc440d)) + " → " + t(_0x20261d(1688)) : t(_0x20261d(1702)) + ": " + _0x19999d[_0x20261d(_0x1116c3._0x5a4a2c)][_0x20261d(_0x1116c3._0x33e828)]();
  $(_0x2d0612(_0x1116c3._0x491b84))[_0x20261d(3089)] = _0x39e150;
}
function disarmTool() {
  const _0x14d0da = {
    _0x223ddf: 579,
    _0x173014: 2314,
    _0x587f11: 2116,
    _0x3697ef: 1514,
    _0x31934a: 3086,
    _0x590e98: 1955,
    _0x388832: 1279
  };
  const _0x1eeffe = _0x54cfa6;
  const _0x395c28 = _0x54cfa6;
  if (state[_0x1eeffe(_0x14d0da._0x223ddf)]) {
    state[_0x395c28(_0x14d0da._0x223ddf)][_0x395c28(_0x14d0da._0x173014)][_0x395c28(_0x14d0da._0x587f11)](_0x395c28(_0x14d0da._0x3697ef));
  }
  state.armedBtn = null;
  state[_0x1eeffe(_0x14d0da._0x31934a)] = _0x395c28(_0x14d0da._0x590e98);
  hideRectInfo();
  stage[_0x395c28(2314)][_0x1eeffe(_0x14d0da._0x587f11)](_0x1eeffe(_0x14d0da._0x388832));
  $(_0x1eeffe(1934)).textContent = "";
}
function showRectInfo(_0x1e285b) {
  const _0x1b4098 = {
    _0x4d7512: 2314,
    _0x4abe71: 3047,
    _0x1c753f: 3141
  };
  const _0x1dfb49 = _0x54cfa6;
  const _0x5d16c5 = _0x54cfa6;
  const _0xc6018e = $("#rectInfo");
  _0xc6018e[_0x1dfb49(_0x1b4098._0x4d7512)].add("active");
  _0xc6018e[_0x5d16c5(2753)](_0x5d16c5(_0x1b4098._0x4abe71))[_0x1dfb49(_0x1b4098._0x1c753f)](_0x5aede2 => _0x5aede2[_0x1dfb49(2314)][_0x5d16c5(494)](_0x5d16c5(1225), _0x5aede2[_0x5d16c5(1393)][_0x5d16c5(1920)] === _0x1e285b));
  refreshRectInfo(_0x1e285b);
}
function hideRectInfo() {
  const _0x2abc2d = {
    _0x48e1fe: 2244,
    _0x961fac: 2314,
    _0x49d92f: 2116,
    _0xe7eba4: 3047
  };
  const _0x4771d0 = _0x54cfa6;
  const _0x5909c4 = _0x54cfa6;
  const _0x33d636 = $(_0x4771d0(_0x2abc2d._0x48e1fe));
  if (!_0x33d636) {
    return;
  }
  _0x33d636[_0x4771d0(_0x2abc2d._0x961fac)][_0x4771d0(_0x2abc2d._0x49d92f)]("active");
  _0x33d636[_0x5909c4(2753)](_0x5909c4(_0x2abc2d._0xe7eba4))[_0x5909c4(3141)](_0xc8a174 => _0xc8a174[_0x4771d0(2314)][_0x5909c4(2116)](_0x4771d0(1225)));
}
function refreshRectInfo(_0x56b04d) {
  const _0x1ec43a = {
    _0x1f96e6: 2338,
    _0x3c491f: 2846,
    _0x1904d3: 2550,
    _0x429ea0: 2190,
    _0x5193ce: 349,
    _0x33d612: 978,
    _0x42d786: 1203,
    _0x1ff45e: 605,
    _0x21ed85: 1025,
    _0x187d2f: 967,
    _0x117d0b: 1134,
    _0x4aaa01: 1524,
    _0x3de073: 1690
  };
  const _0x27ad61 = _0x54cfa6;
  const _0x16f0f4 = _0x54cfa6;
  if (!state.cfg) {
    return;
  }
  const _0x1f8e92 = (_0x546af7, _0x2ee0a5) => {
    const _0x32863f = _0xf086;
    const _0x315726 = document[_0x32863f(1506)]("#rectInfo [data-dim=\"" + _0x546af7 + "\"]");
    if (_0x315726) {
      _0x315726.textContent = _0x2ee0a5;
    }
  };
  if (_0x56b04d === _0x27ad61(2784)) {
    const _0x54ecea = state[_0x27ad61(1025)].标尺卡宽高像素 || [0, 0];
    if ($(_0x27ad61(1133))) {
      $("#f_rulerW")[_0x27ad61(1988)] = _0x54ecea[0] || 0;
    }
    if ($(_0x27ad61(2726))) {
      $("#f_rulerH")[_0x16f0f4(1988)] = _0x54ecea[1] || 0;
    }
  } else if (_0x56b04d === _0x16f0f4(_0x1ec43a._0x1f96e6)) {
    const _0x1a6d18 = state[_0x16f0f4(1025)][_0x27ad61(2338)] || [0, 0, [0, 0], [0, 0]];
    _0x1f8e92(_0x16f0f4(_0x1ec43a._0x3c491f), _0x1a6d18[0]);
    _0x1f8e92(_0x27ad61(1767), _0x1a6d18[1]);
    _0x1f8e92("kbLt", _0x1a6d18[2][0] + ", " + _0x1a6d18[2][1]);
    _0x1f8e92(_0x16f0f4(_0x1ec43a._0x1904d3), _0x1a6d18[3][0] + ", " + _0x1a6d18[3][1]);
  } else if (_0x56b04d === _0x16f0f4(_0x1ec43a._0x429ea0)) {
    const _0x30062c = state[_0x27ad61(1025)];
    const _0x14ca29 = _0x30062c.手机屏幕像素区域 || [_0x30062c[_0x27ad61(1134)] || 0, _0x30062c[_0x27ad61(_0x1ec43a._0x5193ce)] || 0, _0x30062c[_0x27ad61(1490)] || 0, _0x30062c[_0x16f0f4(2352)] || 0];
    _0x1f8e92(_0x27ad61(3156), _0x14ca29[0] + ", " + _0x14ca29[1]);
    _0x1f8e92(_0x16f0f4(_0x1ec43a._0x33d612), _0x14ca29[2] + ", " + _0x14ca29[3]);
    _0x1f8e92("scrW", Math[_0x27ad61(_0x1ec43a._0x42d786)](0, _0x14ca29[2] - _0x14ca29[0]));
    _0x1f8e92(_0x16f0f4(_0x1ec43a._0x1ff45e), Math.max(0, _0x14ca29[3] - _0x14ca29[1]));
  } else if (_0x56b04d === _0x27ad61(967)) {
    const _0x338e87 = state[_0x27ad61(_0x1ec43a._0x21ed85)];
    const _0x16c785 = _0x338e87[_0x27ad61(_0x1ec43a._0x187d2f)] || _0x338e87[_0x27ad61(1594)] || [_0x338e87[_0x27ad61(_0x1ec43a._0x117d0b)] || 0, _0x338e87[_0x27ad61(349)] || 0, _0x338e87[_0x27ad61(1490)] || 0, _0x338e87[_0x16f0f4(2352)] || 0];
    _0x1f8e92(_0x27ad61(_0x1ec43a._0x4aaa01), _0x16c785[0] + ", " + _0x16c785[1]);
    _0x1f8e92(_0x16f0f4(_0x1ec43a._0x3de073), _0x16c785[2] + ", " + _0x16c785[3]);
    _0x1f8e92("bgameW", Math[_0x27ad61(_0x1ec43a._0x42d786)](0, _0x16c785[2] - _0x16c785[0]));
    _0x1f8e92("bgameH", Math[_0x16f0f4(_0x1ec43a._0x42d786)](0, _0x16c785[3] - _0x16c785[1]));
  }
}
function applyRect(_0xa29c38, {
  w: _0x362854,
  h: _0x98e663,
  lt: _0x2f0efb,
  rb: _0x542fbc
}) {
  const _0x13b394 = {
    _0x45cd87: 2784,
    _0x460ffc: 1391,
    _0x40da91: 2312,
    _0x5bfb51: 2245,
    _0x276071: 656,
    _0x40c70a: 2312,
    _0x304c6a: 589,
    _0x2f9dfa: 2908,
    _0x2e385e: 373
  };
  const _0x45ca2c = _0x3ef6c5;
  const _0x4ade8c = _0x3ef6c5;
  if (!state[_0x45ca2c(1025)]) {
    return toast(_0x45ca2c(1195), "warn");
  }
  if (_0xa29c38 === _0x45ca2c(_0x13b394._0x45cd87)) {
    const _0x562ba5 = _0x98e663 > 0 ? _0x362854 / _0x98e663 : 0;
    if (_0x562ba5 < 0.4 || _0x562ba5 > 2.5) {
      toast(lang === "zh" ? _0x45ca2c(_0x13b394._0x460ffc) + Math.round(_0x362854) + "×" + Math[_0x4ade8c(_0x13b394._0x40da91)](_0x98e663) + "（宽高应接近正方形）。请只框住 50mm 标尺卡本身，不要框整个画面。" : "Suspicious ruler box: " + Math[_0x45ca2c(_0x13b394._0x40da91)](_0x362854) + "×" + Math[_0x4ade8c(2312)](_0x98e663) + _0x45ca2c(_0x13b394._0x5bfb51), _0x4ade8c(_0x13b394._0x276071), 6000);
    }
    state[_0x4ade8c(1025)][_0xa29c38] = [Math[_0x45ca2c(2312)](_0x362854), Math[_0x45ca2c(_0x13b394._0x40c70a)](_0x98e663)];
    toast("Ruler card: " + Math[_0x45ca2c(_0x13b394._0x40da91)](_0x362854) + "×" + Math.round(_0x98e663) + _0x45ca2c(_0x13b394._0x304c6a), "ok");
  } else if (_0xa29c38 === _0x45ca2c(2338)) {
    state[_0x45ca2c(1025)][_0xa29c38] = [Math.round(_0x362854), Math[_0x45ca2c(_0x13b394._0x40c70a)](_0x98e663), [_0x2f0efb.x, _0x2f0efb.y], [_0x542fbc.x, _0x542fbc.y]];
    toast("Keyboard rect: " + Math[_0x45ca2c(2312)](_0x362854) + "×" + Math[_0x45ca2c(2312)](_0x98e663) + _0x4ade8c(563) + _0x2f0efb.x + "," + _0x2f0efb.y, "ok");
  } else {
    state[_0x45ca2c(1025)][_0xa29c38] = [_0x2f0efb.x, _0x2f0efb.y, _0x542fbc.x, _0x542fbc.y];
    toast(_0xa29c38 + _0x4ade8c(_0x13b394._0x2f9dfa) + _0x2f0efb.x + "," + _0x2f0efb.y + "," + _0x542fbc.x + "," + _0x542fbc.y + "]", "ok");
  }
  refreshRectInfo(_0xa29c38);
  renderCfg();
  logLine("ok", _0x45ca2c(_0x13b394._0x2e385e) + _0xa29c38 + ": " + _0x362854 + "×" + _0x98e663);
}
const REGION_FIELDS = ["触控笔可控区最左侧位置___", "触控笔可控区最顶部位置___", _0x54cfa6(1490), "触控笔可控区最底部位置___"];
const CAP_SYNC = {
  图像中心: [_0x54cfa6(669), _0x54cfa6(1341)],
  触控笔中心: [_0x3ef6c5(904), _0x3ef6c5(2697)],
  触控笔可控区最左侧位置___: ["#f_rL"],
  触控笔可控区最顶部位置___: [_0x3ef6c5(995)],
  触控笔可控区最右侧位置___: ["#f_rR"],
  触控笔可控区最底部位置___: [_0x54cfa6(3126)]
};
function requireMmConvert() {
  const _0x2133f0 = {
    _0x49e366: 2296,
    _0x326bfa: 2812
  };
  const _0x14fcbc = _0x54cfa6;
  const _0x1cb7b2 = _0x54cfa6;
  const _0x3cd840 = state.cfg || {};
  const _0x4e9a89 = _0x3cd840.标尺卡宽高像素 || [];
  const _0xea7f00 = _0x3cd840[_0x14fcbc(_0x2133f0._0x49e366)];
  if (!(_0x4e9a89[0] > 0) || !(_0x4e9a89[1] > 9) || !Array[_0x14fcbc(752)](_0xea7f00) || !_0xea7f00[0] && !_0xea7f00[1]) {
    toast(lang === "zh" ? _0x14fcbc(2479) : _0x1cb7b2(_0x2133f0._0x326bfa), _0x14fcbc(656), 3800);
    return false;
  }
  return true;
}
function syncCapForm(_0xcfa559) {
  const _0x2a5d39 = {
    _0x1ff869: 1025,
    _0x2204e0: 3141,
    _0x21a62a: 1988
  };
  const _0x2c50bb = _0x3ef6c5;
  const _0x5b5222 = _0x3ef6c5;
  const _0x31d04c = CAP_SYNC[_0xcfa559];
  if (!_0x31d04c) {
    return;
  }
  const _0x3b1865 = state[_0x2c50bb(_0x2a5d39._0x1ff869)][_0xcfa559];
  if (Array.isArray(_0x3b1865)) {
    _0x31d04c[_0x2c50bb(_0x2a5d39._0x2204e0)]((_0x462c0b, _0x369581) => {
      if ($(_0x462c0b)) {
        $(_0x462c0b).value = _0x3b1865[_0x369581];
      }
    });
  } else if ($(_0x31d04c[0])) {
    $(_0x31d04c[0])[_0x2c50bb(_0x2a5d39._0x21a62a)] = _0x3b1865;
  }
}
function globalCalReady(_0x41763c) {
  const _0x344e61 = {
    _0x1fc05f: 346
  };
  const _0x1703e1 = _0x54cfa6;
  const _0x5ad161 = _0x54cfa6;
  if (!_0x41763c) {
    return false;
  }
  const _0x42c4d2 = (_0x478a28, _0x2a3586 = 1) => Array[_0x1703e1(752)](_0x478a28) && _0x478a28[_0x1703e1(625)] === 2 && Number[_0x5ad161(800)](_0x478a28[0]) && Number[_0x1703e1(800)](_0x478a28[1]) && _0x478a28[0] >= _0x2a3586 && _0x478a28[1] >= _0x2a3586;
  return _0x42c4d2(_0x41763c.imgPx) && _0x42c4d2(_0x41763c[_0x1703e1(472)]) && Array.isArray(_0x41763c[_0x1703e1(346)]) && _0x41763c[_0x1703e1(346)][0] > 0 && _0x41763c[_0x1703e1(_0x344e61._0x1fc05f)][1] > 9;
}
function derivePenMm(_0x426ad4, _0x2316c2) {
  const _0x54b896 = {
    _0x15a11c: 3131,
    _0x5a1402: 346,
    _0x413889: 2312,
    _0x1b91b3: 472
  };
  const _0x315f2b = _0x3ef6c5;
  const _0x5c36b0 = _0x3ef6c5;
  const _0x4e315b = state[_0x315f2b(_0x54b896._0x15a11c)];
  if (!globalCalReady(_0x4e315b)) {
    return null;
  }
  const _0x133963 = 50 / _0x4e315b.ruler[0];
  const _0x20ee86 = 50 / (_0x4e315b[_0x5c36b0(_0x54b896._0x5a1402)][1] - 9);
  return [Math[_0x315f2b(_0x54b896._0x413889)]((_0x4e315b[_0x5c36b0(472)][0] + (_0x426ad4 - _0x4e315b[_0x315f2b(987)][0]) * _0x133963) * 10) / 10, Math[_0x5c36b0(2312)]((_0x4e315b[_0x315f2b(_0x54b896._0x1b91b3)][1] + (_0x2316c2 - _0x4e315b[_0x5c36b0(987)][1]) * _0x20ee86) * 10) / 10];
}
function captureImageCentre(_0x267777) {
  const _0x3d5274 = {
    _0x2e95f4: 1146,
    _0x2ae8fa: 3131,
    _0x42c587: 752,
    _0x10297d: 3131,
    _0x4b1d85: 3131,
    _0x2e0705: 752,
    _0xa9320e: 3131,
    _0x12e93a: 1025,
    _0x1c6e40: 2784,
    _0x5bedb8: 2296,
    _0x2d8284: 3131,
    _0xc51209: 1545,
    _0x3e5056: 1117,
    _0x1855d0: 2709,
    _0x52b4ef: 932,
    _0xe2b253: 355,
    _0x530478: 519
  };
  const _0x3e9cf4 = _0x3ef6c5;
  const _0x1c4df2 = _0x3ef6c5;
  if (!state[_0x3e9cf4(1025)]) {
    return toast("No profile loaded — connect first", _0x3e9cf4(656));
  }
  state[_0x1c4df2(1025)][_0x1c4df2(_0x3d5274._0x2e95f4)] = [_0x267777.x, _0x267777.y];
  const _0x8a3b62 = derivePenMm(_0x267777.x, _0x267777.y);
  if (_0x8a3b62) {
    const _0x11a204 = state[_0x3e9cf4(_0x3d5274._0x2ae8fa)] && Array[_0x1c4df2(_0x3d5274._0x42c587)](state[_0x3e9cf4(_0x3d5274._0x2ae8fa)][_0x3e9cf4(1545)]) ? state[_0x1c4df2(_0x3d5274._0x10297d)].homeOffset : [0, 0];
    const _0x1521aa = state[_0x3e9cf4(_0x3d5274._0x4b1d85)] && Array[_0x3e9cf4(_0x3d5274._0x2e0705)](state[_0x3e9cf4(_0x3d5274._0x4b1d85)][_0x1c4df2(346)]) ? state[_0x3e9cf4(_0x3d5274._0xa9320e)][_0x3e9cf4(346)] : [0, 0];
    const _0x1bd170 = [Math[_0x3e9cf4(2312)]((_0x8a3b62[0] + _0x11a204[0]) * 10) / 10, Math[_0x1c4df2(2312)]((_0x8a3b62[1] + _0x11a204[1]) * 10) / 10];
    state[_0x1c4df2(_0x3d5274._0x12e93a)][_0x3e9cf4(2296)] = _0x8a3b62;
    state[_0x3e9cf4(1025)][_0x3e9cf4(2273)] = _0x1bd170;
    state[_0x1c4df2(1025)][_0x1c4df2(_0x3d5274._0x1c6e40)] = _0x1521aa;
    syncCapForm(_0x3e9cf4(_0x3d5274._0x5bedb8));
    syncCapForm(_0x3e9cf4(2273));
    $("#f_rulerW")[_0x3e9cf4(1988)] = _0x1521aa[0];
    $(_0x3e9cf4(2726)).value = _0x1521aa[1];
  }
  renderCfg();
  updateCapPane("图像中心");
  if (_0x8a3b62) {
    const _0x65dd75 = state.gcalLast && state[_0x1c4df2(_0x3d5274._0x2d8284)][_0x1c4df2(1545)] ? state.gcalLast[_0x1c4df2(_0x3d5274._0xc51209)] : [0, 0];
    toast(t(_0x3e9cf4(1671)) + " ← (" + _0x267777.x + ", " + _0x267777.y + _0x1c4df2(2677) + _0x8a3b62[0] + ", " + _0x8a3b62[1] + _0x3e9cf4(_0x3d5274._0x3e5056) + (_0x8a3b62[0] + _0x65dd75[0]) + ", " + (_0x8a3b62[1] + _0x65dd75[1]) + _0x3e9cf4(_0x3d5274._0x1855d0), "ok", 3600);
    logLine("ok", _0x3e9cf4(_0x3d5274._0x52b4ef) + _0x267777.x + "," + _0x267777.y + _0x1c4df2(1666) + _0x8a3b62[0] + "," + _0x8a3b62[1] + _0x3e9cf4(_0x3d5274._0xe2b253) + (_0x8a3b62[0] + _0x65dd75[0]) + "," + (_0x8a3b62[1] + _0x65dd75[1]) + "mm");
  } else {
    toast(t(_0x1c4df2(_0x3d5274._0x530478)), _0x1c4df2(656), 4200);
    logLine(_0x3e9cf4(656), _0x1c4df2(2000) + _0x267777.x + "," + _0x267777.y + _0x3e9cf4(1969));
  }
  state.cfgFlash = {
    mode: "pick:图像中心",
    until: Date[_0x3e9cf4(2878)]() + 1600
  };
}
function captureRegionEdge(_0x5e0069, _0x221990) {
  const _0x200070 = {
    _0x51092f: 656,
    _0x36ac02: 2312,
    _0x2662f6: 3205,
    _0x653df0: 379,
    _0x1ed2b9: 340,
    _0x32d9f3: 1301,
    _0x54e49c: 1335,
    _0x41a794: 585,
    _0x179f97: 774,
    _0x169d7: 1381,
    _0x3661ae: 2878
  };
  const _0x4763fb = _0x3ef6c5;
  const _0x1646f0 = _0x3ef6c5;
  if (!state.cfg) {
    return toast(_0x4763fb(1195), _0x1646f0(_0x200070._0x51092f));
  }
  if (!requireMmConvert()) {
    return;
  }
  const _0x1d31d6 = px2mmFrameAnchor(_0x221990.x, _0x221990.y);
  const _0xf47ae = px2mmLocal(_0x221990.x, _0x221990.y);
  const _0x29cf06 = _0x5e0069[_0x1646f0(340)]("左") || _0x5e0069[_0x4763fb(340)]("右");
  const _0x3e5a95 = Math[_0x4763fb(_0x200070._0x36ac02)]((_0x29cf06 ? _0xf47ae[0] : _0xf47ae[1]) * 10) / 10;
  state[_0x4763fb(1025)][_0x5e0069] = _0x3e5a95;
  state[_0x4763fb(_0x200070._0x2662f6)] = {
    field: _0x5e0069,
    est: (_0x29cf06 ? _0x1d31d6[0] : _0x1d31d6[1])[_0x4763fb(379)](1),
    act: _0x3e5a95[_0x1646f0(379)](1),
    off: (_0x29cf06 ? _0xf47ae[0] - _0x1d31d6[0] : _0xf47ae[1] - _0x1d31d6[1])[_0x1646f0(_0x200070._0x653df0)](1)
  };
  syncCapForm(_0x5e0069);
  renderCfg();
  updateCapPane(_0x5e0069);
  toast(t("calib." + (_0x5e0069[_0x1646f0(_0x200070._0x1ed2b9)]("左") ? _0x1646f0(2192) : _0x5e0069[_0x4763fb(340)]("顶") ? _0x4763fb(_0x200070._0x32d9f3) : _0x5e0069[_0x4763fb(340)]("右") ? _0x4763fb(_0x200070._0x54e49c) : _0x1646f0(2835))) + _0x1646f0(1927) + _0x3e5a95 + _0x4763fb(1069), "ok", 2400);
  logLine("ok", _0x1646f0(_0x200070._0x41a794) + _0x5e0069 + _0x1646f0(1927) + _0x3e5a95 + " mm @ (" + _0x221990.x + "," + _0x221990.y + _0x1646f0(_0x200070._0x179f97));
  state[_0x1646f0(2148)] = {
    mode: _0x1646f0(_0x200070._0x169d7) + _0x5e0069,
    until: Date[_0x4763fb(_0x200070._0x3661ae)]() + 1600
  };
}
function showCapInfo(_0x350537) {
  const _0x4c8229 = {
    _0x5a3acb: 2314,
    _0x35c8ce: 3005,
    _0x7844fb: 3141
  };
  const _0x1434d0 = _0x54cfa6;
  const _0x5a7046 = _0x54cfa6;
  const _0xbe0163 = $(_0x1434d0(930));
  if (!_0xbe0163) {
    return;
  }
  _0xbe0163[_0x1434d0(_0x4c8229._0x5a3acb)][_0x5a7046(_0x4c8229._0x35c8ce)](_0x5a7046(1876));
  _0xbe0163.querySelectorAll(_0x1434d0(3047))[_0x5a7046(_0x4c8229._0x7844fb)](_0x39553d => _0x39553d[_0x5a7046(2314)][_0x1434d0(494)]("show", _0x39553d.dataset.cap === _0x350537));
  updateCapPane(_0x350537);
}
function hideCapInfo() {
  const _0x4418c8 = {
    _0x8c86a1: 1876
  };
  const _0x459eb4 = _0x3ef6c5;
  const _0x465e37 = _0x3ef6c5;
  const _0x2e6eb4 = $("#capInfo");
  if (_0x2e6eb4) {
    _0x2e6eb4.classList[_0x459eb4(2116)](_0x459eb4(_0x4418c8._0x8c86a1));
  }
}
function updateCapPane(_0x3b0f9e) {
  const _0x1e2c69 = {
    _0x1eada1: 1506,
    _0x643c71: 3111,
    _0x2753d2: 1146,
    _0x4922d2: 472,
    _0x3e2796: 2296,
    _0xf96f2a: 2296,
    _0x4b0dde: 379,
    _0x33c53f: 1573,
    _0x4d21f9: 3133,
    _0x22e6cc: 828,
    _0x337bbf: 3204
  };
  const _0x36e91b = {
    _0x52d91b: 2305
  };
  const _0x3cb394 = _0x54cfa6;
  const _0x3300b3 = _0x54cfa6;
  const _0x3afa31 = document[_0x3cb394(_0x1e2c69._0x1eada1)](_0x3300b3(_0x1e2c69._0x643c71) + CSS[_0x3cb394(2583)](_0x3b0f9e) + "\"]");
  if (!_0x3afa31 || !state.cfg) {
    return;
  }
  const _0x441135 = (_0x2612e9, _0x4a9993) => {
    const _0x379b44 = _0x3300b3;
    const _0x2e451e = _0x3300b3;
    const _0x3c5f99 = _0x3afa31[_0x379b44(1506)](_0x2e451e(_0x36e91b._0x52d91b) + _0x2612e9 + "\"]");
    if (_0x3c5f99) {
      _0x3c5f99[_0x379b44(3089)] = _0x4a9993;
    }
  };
  const _0x572db0 = state[_0x3cb394(1025)];
  const _0x2d4c8a = _0x45f4c9 => Array[_0x3cb394(752)](_0x45f4c9) ? _0x45f4c9[_0x3300b3(1579)](", ") : _0x45f4c9 != null && _0x45f4c9 !== "" ? String(_0x45f4c9) : "--";
  if (_0x3b0f9e === "图像中心") {
    _0x441135(_0x3cb394(987), _0x2d4c8a(_0x572db0[_0x3cb394(_0x1e2c69._0x2753d2)]));
    _0x441135(_0x3300b3(1546), _0x2d4c8a(_0x572db0[_0x3300b3(2273)]));
  } else if (_0x3b0f9e === "触控笔中心") {
    _0x441135(_0x3cb394(_0x1e2c69._0x4922d2), _0x2d4c8a(_0x572db0[_0x3cb394(2296)]));
    const _0x29be6a = _0x572db0[_0x3cb394(_0x1e2c69._0x2753d2)];
    if (Array[_0x3cb394(752)](_0x29be6a) && Array.isArray(_0x572db0[_0x3cb394(_0x1e2c69._0x3e2796)])) {
      const _0x556a83 = px2mmFrameAnchor(_0x29be6a[0], _0x29be6a[1]);
      _0x441135(_0x3300b3(1573), (_0x572db0[_0x3cb394(_0x1e2c69._0xf96f2a)][0] - _0x556a83[0])[_0x3cb394(379)](1) + ", " + (_0x572db0.触控笔中心[1] - _0x556a83[1])[_0x3300b3(_0x1e2c69._0x4b0dde)](1));
    } else {
      _0x441135(_0x3cb394(_0x1e2c69._0x33c53f), "--");
    }
  } else {
    _0x441135(_0x3300b3(_0x1e2c69._0x4d21f9), _0x2d4c8a(_0x572db0[_0x3b0f9e]));
    const _0x445177 = state.capPick && state[_0x3300b3(3205)].field === _0x3b0f9e ? state.capPick : null;
    _0x441135(_0x3300b3(_0x1e2c69._0x22e6cc), _0x445177 ? _0x445177.est : "--");
    _0x441135(_0x3300b3(_0x1e2c69._0x337bbf), _0x445177 ? _0x445177.act : "--");
    _0x441135(_0x3300b3(688), _0x445177 ? _0x445177.off : "--");
  }
}
function applyPick(_0x1fa008, _0x4ad30d, _0x356bc1) {
  const _0x27fd6d = {
    _0x3b86d2: 1025,
    _0x4a91e4: 656,
    _0x4362b9: 2513,
    _0x5196ef: 2887,
    _0x27ba6f: 1616,
    _0x5b93c4: 2148
  };
  const _0x5400f4 = _0x54cfa6;
  const _0x26ed20 = _0x54cfa6;
  if (!state[_0x5400f4(_0x27fd6d._0x3b86d2)]) {
    return toast(_0x26ed20(1195), _0x26ed20(_0x27fd6d._0x4a91e4));
  }
  state[_0x26ed20(_0x27fd6d._0x3b86d2)][_0x1fa008] = [_0x4ad30d, _0x356bc1];
  const _0x472ff7 = {
    back键坐标___: _0x5400f4(_0x27fd6d._0x4362b9),
    home键坐标___: "#f_home",
    menu键坐标___: _0x26ed20(_0x27fd6d._0x5196ef),
    后台全杀键坐标___: _0x5400f4(1760)
  };
  if (_0x472ff7[_0x1fa008]) {
    $(_0x472ff7[_0x1fa008]).value = _0x4ad30d + ", " + _0x356bc1;
  }
  renderCfg();
  toast(_0x1fa008 + _0x5400f4(_0x27fd6d._0x27ba6f) + _0x4ad30d + ", " + _0x356bc1 + _0x5400f4(774), "ok");
  state[_0x5400f4(_0x27fd6d._0x5b93c4)] = {
    mode: "pick:" + _0x1fa008,
    until: Date[_0x26ed20(2878)]() + 1600
  };
}
const START_SPOTS = [{
  key: "上划起点",
  el: _0x54cfa6(750)
}, {
  key: _0x54cfa6(3001),
  el: "#sp-down"
}, {
  key: _0x54cfa6(1211),
  el: "#sp-left"
}, {
  key: _0x3ef6c5(1355),
  el: _0x54cfa6(2422)
}, {
  key: _0x54cfa6(1141),
  el: _0x54cfa6(1733)
}];
const START_NAMES = {
  上划起点: _0x54cfa6(1220),
  下划起点: _0x54cfa6(784),
  左划起点: _0x3ef6c5(689),
  右划起点: _0x54cfa6(511),
  下拉起点: _0x54cfa6(2242)
};
function updateStartLabels() {
  const _0x2b4adc = {
    _0x75915a: 1261,
    _0x49a1e9: 3141
  };
  const _0x25fae0 = {
    _0x49b6df: 752
  };
  const _0x2c89c6 = _0x54cfa6;
  const _0x673038 = _0x54cfa6;
  const _0x19332a = state[_0x2c89c6(1025)] && state[_0x673038(1025)][_0x673038(_0x2b4adc._0x75915a)] && state.cfg[_0x673038(1261)].竖屏 || {};
  START_SPOTS[_0x2c89c6(_0x2b4adc._0x49a1e9)](({
    key: _0xccf9a,
    el: _0x545e94
  }) => {
    const _0xf75f4f = _0x673038;
    const _0x54281c = _0x19332a[_0xccf9a];
    $(_0x545e94).textContent = Array[_0xf75f4f(_0x25fae0._0x49b6df)](_0x54281c) && _0x54281c.length === 2 ? _0x54281c[0] + ", " + _0x54281c[1] : "--";
  });
}
async function setSwipeStart(_0x422bdb, _0x45cdff, _0x26e183) {
  const _0x34cbb1 = {
    _0x3fd612: 1195,
    _0x37e1a9: 656,
    _0x11790e: 3011,
    _0x3c2ee6: 1248,
    _0x3d0e55: 2290,
    _0x5b8052: 1025,
    _0x7b09b3: 1261,
    _0x2bccb4: 2847,
    _0x5d7d4c: 985,
    _0x5680ea: 2463,
    _0x5c5cfb: 2569,
    _0x5eea1f: 475,
    _0x51c59f: 2569,
    _0x53ed48: 1227
  };
  const _0x406f58 = _0x3ef6c5;
  const _0x19ba2e = _0x3ef6c5;
  if (!state[_0x406f58(1025)]) {
    return toast(_0x19ba2e(_0x34cbb1._0x3fd612), _0x406f58(_0x34cbb1._0x37e1a9));
  }
  const _0x5c400e = state[_0x406f58(_0x34cbb1._0x11790e)][state.armIdx] || state[_0x406f58(3011)][+$(_0x406f58(_0x34cbb1._0x3c2ee6))[_0x19ba2e(1988)]];
  if (!_0x5c400e || !state.slot) {
    return toast(_0x406f58(_0x34cbb1._0x3d0e55), "warn");
  }
  if (!state[_0x19ba2e(_0x34cbb1._0x5b8052)][_0x406f58(_0x34cbb1._0x7b09b3)]) {
    state[_0x19ba2e(_0x34cbb1._0x5b8052)][_0x406f58(1261)] = {
      竖屏: {},
      横屏: {}
    };
  }
  if (!state[_0x406f58(1025)][_0x19ba2e(1261)].竖屏) {
    state[_0x406f58(1025)][_0x19ba2e(1261)].竖屏 = {};
  }
  const _0x11defb = t(START_NAMES[_0x422bdb] || _0x422bdb);
  if (_0x45cdff === 2) {
    state[_0x19ba2e(1025)][_0x19ba2e(1261)].竖屏[_0x422bdb] = [0, 0];
  } else {
    const _0x583045 = canvasToCfg(_0x26e183);
    const _0x3e934f = px2mmLocal(_0x583045.x, _0x583045.y)[_0x19ba2e(1221)](_0x32fbc7 => Math.round(_0x32fbc7 * 10) / 10);
    state.cfg.划动起点.竖屏[_0x422bdb] = _0x3e934f;
  }
  updateStartLabels();
  renderCfg();
  await api[_0x406f58(2380)][_0x19ba2e(1459)](_0x5c400e[_0x406f58(_0x34cbb1._0x2bccb4)], state[_0x406f58(_0x34cbb1._0x5d7d4c)], state.cfg);
  const _0x5a8f75 = state[_0x19ba2e(_0x34cbb1._0x5b8052)][_0x19ba2e(_0x34cbb1._0x7b09b3)].竖屏[_0x422bdb];
  if (_0x45cdff === 2) {
    toast(t(_0x406f58(2416))[_0x19ba2e(2569)](_0x19ba2e(_0x34cbb1._0x5680ea), _0x11defb), "ok");
  } else {
    toast(t("start.set")[_0x406f58(_0x34cbb1._0x5c5cfb)]("{name}", _0x11defb)[_0x19ba2e(_0x34cbb1._0x5c5cfb)](_0x19ba2e(_0x34cbb1._0x5eea1f), _0x5a8f75[0])[_0x406f58(_0x34cbb1._0x51c59f)](_0x19ba2e(_0x34cbb1._0x53ed48), _0x5a8f75[1]), "ok");
  }
}
function fillFormsFromCfg() {
  const _0x2be4e4 = {
    _0x50fac7: 1025,
    _0x2c64c7: 2220,
    _0x87fd95: 1184,
    _0x469612: 870,
    _0x389739: 1988,
    _0x5a5af0: 669,
    _0x38a0e0: 1988,
    _0x4459b6: 2678,
    _0x533227: 1988,
    _0x483c94: 773,
    _0x2dc318: 3126,
    _0x3c4abb: 1988,
    _0x417dd7: 2726,
    _0x7958dd: 2447,
    _0x536f00: 1506,
    _0x2fabad: 3141,
    _0x45272e: 1118,
    _0x56f52c: 2513,
    _0x5d37bd: 3032,
    _0x2d7cf6: 1166,
    _0x270a06: 792
  };
  const _0x5eaf30 = _0x3ef6c5;
  const _0x40d878 = _0x3ef6c5;
  const _0x13c822 = state[_0x5eaf30(_0x2be4e4._0x50fac7)];
  if (!_0x13c822) {
    return;
  }
  state[_0x5eaf30(_0x2be4e4._0x2c64c7)] = _0x13c822[_0x40d878(_0x2be4e4._0x87fd95)] || 540;
  state[_0x5eaf30(1749)] = _0x13c822[_0x40d878(_0x2be4e4._0x469612)] || 960;
  $("#f_hco").value = _0x13c822[_0x5eaf30(766)] ?? "";
  const _0x59f4f8 = _0x13c822[_0x40d878(2296)] || [0, 0];
  $(_0x40d878(904))[_0x40d878(1988)] = _0x59f4f8[0];
  $(_0x5eaf30(2697))[_0x5eaf30(_0x2be4e4._0x389739)] = _0x59f4f8[1];
  const _0x26db35 = _0x13c822.图像中心 || [0, 0];
  $(_0x40d878(_0x2be4e4._0x5a5af0))[_0x5eaf30(_0x2be4e4._0x38a0e0)] = _0x26db35[0];
  $(_0x5eaf30(1341))[_0x40d878(1988)] = _0x26db35[1];
  $(_0x40d878(_0x2be4e4._0x4459b6))[_0x5eaf30(1988)] = _0x13c822.触控笔可控区最左侧位置___ ?? 0;
  $(_0x5eaf30(995))[_0x5eaf30(_0x2be4e4._0x533227)] = _0x13c822[_0x5eaf30(349)] ?? 0;
  $(_0x5eaf30(_0x2be4e4._0x483c94))[_0x40d878(1988)] = _0x13c822.触控笔可控区最右侧位置___ ?? 0;
  $(_0x5eaf30(_0x2be4e4._0x2dc318))[_0x40d878(_0x2be4e4._0x389739)] = _0x13c822[_0x5eaf30(2352)] ?? 0;
  const _0x1e6beb = _0x13c822.标尺卡宽高像素 || [0, 0];
  $(_0x5eaf30(1133))[_0x5eaf30(_0x2be4e4._0x3c4abb)] = _0x1e6beb[0];
  $(_0x5eaf30(_0x2be4e4._0x417dd7))[_0x40d878(1988)] = _0x1e6beb[1];
  const _0xa8b2f5 = _0x13c822.触控笔下降距离_ || [4.5, 5];
  $(_0x40d878(_0x2be4e4._0x7958dd))[_0x40d878(_0x2be4e4._0x533227)] = _0xa8b2f5[0];
  $(_0x40d878(1462))[_0x40d878(1988)] = _0xa8b2f5[1];
  const _0x50903e = $(_0x5eaf30(2070));
  if (_0x50903e) {
    const _0x5424bf = _0x50903e[_0x40d878(_0x2be4e4._0x536f00)](".seg-btn[data-v=\"" + _0xa8b2f5[1] + "\"]");
    _0x50903e[_0x40d878(2753)](".seg-btn")[_0x40d878(_0x2be4e4._0x2fabad)](_0x5b2a24 => _0x5b2a24[_0x5eaf30(2314)][_0x5eaf30(494)]("active", _0x5b2a24 === _0x5424bf));
    // 保存值不在 4.5/5.5/6.5/7.5/8.5 预设内时，回填到手动输入框
    const _0x50e8f0 = $("#depthManual");
    if (_0x50e8f0) _0x50e8f0.value = _0x5424bf ? "" : String(_0xa8b2f5[1]);
  }
  updateFrameSizeLabel();
  const _0x16d49 = {
    android: "安卓",
    ios: "苹果",
    harmonyos: "鸿蒙"
  };
  $(_0x5eaf30(_0x2be4e4._0x45272e))[_0x40d878(_0x2be4e4._0x389739)] = _0x13c822.手机平台 || _0x16d49[_0x13c822.系统类型] || "";
  $(_0x5eaf30(1740))[_0x40d878(1988)] = String(_0x13c822[_0x40d878(1858)] !== false);
  const _0x4355d7 = _0x13fc81 => Array.isArray(_0x13c822[_0x13fc81]) ? _0x13c822[_0x13fc81].join(", ") : _0x13c822[_0x13fc81] ?? "";
  $(_0x5eaf30(_0x2be4e4._0x56f52c))[_0x40d878(1988)] = _0x4355d7(_0x40d878(_0x2be4e4._0x5d37bd));
  $("#f_home")[_0x5eaf30(1988)] = _0x4355d7(_0x40d878(1360));
  $("#f_menu")[_0x5eaf30(1988)] = _0x4355d7(_0x40d878(3194));
  $("#f_kill").value = _0x4355d7(_0x5eaf30(2865));
  $("#mulJitter").value = _0x13c822.连点偏移像素 ?? 10;
  updateStartLabels();
  if (state.camMode && state[_0x40d878(3086)][_0x40d878(879)](_0x40d878(_0x2be4e4._0x2d7cf6))) {
    refreshRectInfo(state.camMode[_0x40d878(_0x2be4e4._0x270a06)](5));
  }
  renderCfg();
}
function collectFormsToCfg() {
  const _0x400d47 = {
    _0x21b4ce: 1025,
    _0x3bfb4d: 2296,
    _0x49f7b6: 1988,
    _0x57550d: 2697,
    _0x315613: 2273,
    _0x11b47c: 1341,
    _0x448e3d: 1988,
    _0x24eda9: 1490,
    _0x44d995: 1133,
    _0xd9eab7: 1988,
    _0x17a198: 2726,
    _0x13037e: 1462,
    _0x56ea10: 1988,
    _0x305849: 2312,
    _0x45d16c: 3071,
    _0x4306ef: 2354,
    _0x253101: 1988,
    _0x264aa6: 2220,
    _0x306649: 2636,
    _0x8c4ab: 1740,
    _0x3ba0b9: 2289,
    _0x276a0e: 3032,
    _0x381ea0: 3194,
    _0x5d33e8: 2887,
    _0x1fbc98: 826
  };
  const _0x5e71e0 = _0x3ef6c5;
  const _0x4b81a3 = _0x3ef6c5;
  const _0x53e61f = state[_0x5e71e0(_0x400d47._0x21b4ce)];
  if (!_0x53e61f) {
    return;
  }
  const _0x140da4 = (_0x255cb7, _0x4aee79 = 0) => {
    const _0x6b1e1c = _0x5e71e0;
    const _0x3d1d83 = parseFloat(_0x255cb7);
    if (Number[_0x6b1e1c(800)](_0x3d1d83)) {
      return _0x3d1d83;
    } else {
      return _0x4aee79;
    }
  };
  _0x53e61f[_0x5e71e0(766)] = _0x140da4($(_0x5e71e0(624)).value, 0);
  _0x53e61f[_0x5e71e0(_0x400d47._0x3bfb4d)] = [_0x140da4($(_0x4b81a3(904))[_0x4b81a3(_0x400d47._0x49f7b6)]), _0x140da4($(_0x5e71e0(_0x400d47._0x57550d)).value)];
  _0x53e61f[_0x5e71e0(_0x400d47._0x315613)] = [_0x140da4($(_0x4b81a3(669))[_0x5e71e0(1988)]), _0x140da4($(_0x5e71e0(_0x400d47._0x11b47c))[_0x4b81a3(1988)])];
  _0x53e61f[_0x4b81a3(1134)] = _0x140da4($("#f_rL")[_0x5e71e0(_0x400d47._0x49f7b6)]);
  _0x53e61f.触控笔可控区最顶部位置___ = _0x140da4($(_0x4b81a3(995))[_0x5e71e0(_0x400d47._0x448e3d)]);
  _0x53e61f[_0x5e71e0(_0x400d47._0x24eda9)] = _0x140da4($(_0x5e71e0(773)).value);
  _0x53e61f.触控笔可控区最底部位置___ = _0x140da4($(_0x4b81a3(3126))[_0x4b81a3(1988)]);
  _0x53e61f.标尺卡宽高像素 = [_0x140da4($(_0x4b81a3(_0x400d47._0x44d995))[_0x4b81a3(_0x400d47._0xd9eab7)]), _0x140da4($(_0x5e71e0(_0x400d47._0x17a198))[_0x4b81a3(1988)])];
  const _0x619a7 = _0x140da4($("#f_dropMin")[_0x4b81a3(_0x400d47._0xd9eab7)], 4.5);
  const _0x161a83 = _0x140da4($(_0x5e71e0(_0x400d47._0x13037e))[_0x4b81a3(_0x400d47._0x56ea10)], Math[_0x5e71e0(_0x400d47._0x305849)]((_0x619a7 + 0.5) * 10) / 10);
  _0x53e61f[_0x4b81a3(_0x400d47._0x45d16c)] = [_0x619a7, _0x161a83];
  _0x53e61f.触控笔宽高极限位置 = [_0x140da4($(_0x4b81a3(_0x400d47._0x4306ef)).value, 499), _0x140da4($(_0x5e71e0(1368))[_0x4b81a3(_0x400d47._0x253101)], 499)];
  _0x53e61f[_0x4b81a3(1184)] = state[_0x4b81a3(_0x400d47._0x264aa6)];
  _0x53e61f.图像分辨率高度像素_ = state[_0x5e71e0(1749)];
  _0x53e61f[_0x4b81a3(_0x400d47._0x306649)] = _0x53e61f.url地址 || "http://127.0.0.1:8082/MyWcfService/getstring";
  _0x53e61f[_0x4b81a3(1720)] = $(_0x4b81a3(1118))[_0x4b81a3(1988)] || undefined;
  _0x53e61f[_0x4b81a3(1858)] = $(_0x4b81a3(_0x400d47._0x8c4ab)).value === _0x4b81a3(_0x400d47._0x3ba0b9);
  const _0x498a64 = _0x1d62de => _0x1d62de[_0x5e71e0(2531)](/[,\s]+/).filter(Boolean)[_0x4b81a3(1221)](Number);
  _0x53e61f[_0x4b81a3(_0x400d47._0x276a0e)] = _0x498a64($("#f_back")[_0x5e71e0(1988)]);
  _0x53e61f[_0x4b81a3(1360)] = _0x498a64($("#f_home")[_0x4b81a3(1988)]);
  _0x53e61f[_0x5e71e0(_0x400d47._0x381ea0)] = _0x498a64($(_0x4b81a3(_0x400d47._0x5d33e8)).value);
  _0x53e61f[_0x5e71e0(2865)] = _0x498a64($(_0x5e71e0(1760))[_0x5e71e0(1988)]);
  _0x53e61f[_0x5e71e0(_0x400d47._0x1fbc98)] = parseInt($("#mulJitter")[_0x5e71e0(1988)], 10) || 10;
}
function renderCfg() {
  const _0xde6d12 = _0x3ef6c5;
  const _0x231972 = _0x3ef6c5;
  $("#cfgView").textContent = state.cfg ? JSON[_0xde6d12(1710)](state[_0x231972(1025)], null, 2) : "--";
}
function saveArm() {
  const _0x8ce184 = {
    _0x127a17: 3011,
    _0x132c7c: 1988
  };
  const _0x469917 = _0x54cfa6;
  const _0x14c5a5 = _0x54cfa6;
  return state[_0x469917(_0x8ce184._0x127a17)][+$(_0x14c5a5(1248))[_0x14c5a5(_0x8ce184._0x132c7c)]] || state[_0x469917(3011)][state[_0x469917(1707)]] || state[_0x469917(3011)][0] || state[_0x469917(2905)] || null;
}
$(_0x3ef6c5(1735)).addEventListener(_0x3ef6c5(844), async () => {
  const _0x59cba3 = {
    _0x3993b5: 1025,
    _0x4c250b: 2380,
    _0x4ddba0: 2542,
    _0x1c3034: 2847,
    _0x4b6101: 985,
    _0x4960a9: 1968
  };
  const _0x33dfdb = _0x3ef6c5;
  const _0x3f9448 = _0x3ef6c5;
  const _0x587a1c = saveArm();
  if (!_0x587a1c || !state.slot) {
    return toast(_0x33dfdb(2290), "warn");
  }
  state[_0x3f9448(_0x59cba3._0x3993b5)] = await api[_0x3f9448(_0x59cba3._0x4c250b)][_0x3f9448(_0x59cba3._0x4ddba0)](_0x587a1c[_0x3f9448(_0x59cba3._0x1c3034)], state[_0x3f9448(_0x59cba3._0x4b6101)]);
  fillFormsFromCfg();
  toast(_0x3f9448(_0x59cba3._0x4960a9), "ok", 1600);
});
const REQUIRED_FIELDS = [[_0x3ef6c5(624), _0x54cfa6(2696), _0x54cfa6(1121)], ["#f_penX", _0x54cfa6(1098), _0x3ef6c5(1804)], [_0x54cfa6(2697), "触控笔中心 Y", _0x3ef6c5(2946)], [_0x3ef6c5(669), _0x3ef6c5(2524), "Image centre X"], [_0x3ef6c5(1341), _0x54cfa6(899), _0x54cfa6(1563)], [_0x54cfa6(2678), _0x54cfa6(1177), "Region left"], [_0x54cfa6(995), _0x3ef6c5(344), _0x54cfa6(2774)], [_0x3ef6c5(773), _0x3ef6c5(278), "Region right"], [_0x54cfa6(3126), _0x3ef6c5(2879), _0x54cfa6(2078)], [_0x54cfa6(1133), _0x54cfa6(1797), _0x3ef6c5(2964)], ["#f_rulerH", "标尺卡高 (px)", _0x54cfa6(907)]];
function _0xf086(_0x107ee9, _0x50e9b0) {
  _0x107ee9 = _0x107ee9 - 225;
  const _0x1e023e = _0x237c();
  let _0x431fdb = _0x1e023e[_0x107ee9];
  if (_0xf086.gQHvAt === undefined) {
    function _0x306d7e(_0x4b1274) {
      const _0x3b7740 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x327c71 = "";
      let _0x511417 = "";
      let _0x3c25d2 = _0x327c71 + _0x306d7e;
      let _0x1bdeb1 = ("" + function () {
        return 0;
      }).indexOf("\n") !== -1;
      for (let _0x422260 = 0, _0x2be5cd, _0x1c87cc, _0x390006 = 0; _0x1c87cc = _0x4b1274.charAt(_0x390006++); ~_0x1c87cc && (_0x2be5cd = _0x422260 % 4 ? _0x2be5cd * 64 + _0x1c87cc : _0x1c87cc, _0x422260++ % 4) ? _0x327c71 += _0x1bdeb1 || _0x3c25d2.charCodeAt(_0x390006 + 10) - 10 !== 0 ? String.fromCharCode(_0x2be5cd >> (_0x422260 * -2 & 6) & 255) : _0x422260 : 0) {
        _0x1c87cc = _0x3b7740.indexOf(_0x1c87cc);
      }
      for (let _0xaa3900 = 0, _0x3b55bc = _0x327c71.length; _0xaa3900 < _0x3b55bc; _0xaa3900++) {
        _0x511417 += "%" + ("00" + _0x327c71.charCodeAt(_0xaa3900).toString(16)).slice(-2);
      }
      return decodeURIComponent(_0x511417);
    }
    _0xf086.CkaSjh = _0x306d7e;
    _0xf086.iHxXhy = {};
    _0xf086.gQHvAt = true;
  }
  const _0x334ef0 = _0x1e023e[0];
  if (_0xf086.rCMJgT !== _0x334ef0) {
    _0xf086.iHxXhy = {};
    _0xf086.rCMJgT = _0x334ef0;
  }
  const _0x3a5eaf = _0xf086.iHxXhy[_0x107ee9];
  if (_0x3a5eaf === undefined) {
    const _0x364ea9 = function (_0x56f815) {
      this.byrcRK = _0x56f815;
      this.DxWxui = [1, 0, 0];
      this.TMeAHt = function () {
        return "newState";
      };
      this.btrBKl = "\\w+ *\\(\\) *{\\w+ *";
      this.WkXrwt = "['|\"].+['|\"];? *}";
    };
    _0x364ea9.prototype.CQinGD = function () {
      const _0x2fc701 = new RegExp(this.btrBKl + this.WkXrwt);
      const _0x1e570d = _0x2fc701.test(this.TMeAHt.toString()) ? --this.DxWxui[1] : --this.DxWxui[0];
      return this.JPBuhv(_0x1e570d);
    };
    _0x364ea9.prototype.JPBuhv = function (_0x22d2c4) {
      if (!Boolean(~_0x22d2c4)) {
        return _0x22d2c4;
      }
      return this.LhOolb(this.byrcRK);
    };
    _0x364ea9.prototype.LhOolb = function (_0x48f194) {
      for (let _0x48dc64 = 0, _0x5d4cc4 = this.DxWxui.length; _0x48dc64 < _0x5d4cc4; _0x48dc64++) {
        this.DxWxui.push(Math.round(Math.random()));
        _0x5d4cc4 = this.DxWxui.length;
      }
      return _0x48f194(this.DxWxui[0]);
    };
    if (("" + function () {
      return 0;
    }).indexOf("\n") === -1) {
      new _0x364ea9(_0xf086).CQinGD();
    }
    _0x431fdb = _0xf086.CkaSjh(_0x431fdb);
    _0xf086.iHxXhy[_0x107ee9] = _0x431fdb;
  } else {
    _0x431fdb = _0x3a5eaf;
  }
  return _0x431fdb;
}
function validateRequiredFields() {
  const _0x12ae24 = {
    _0x33b578: 800,
    _0x58f31d: 2314,
    _0xf6e5ad: 3005
  };
  const _0x39f7bd = _0x54cfa6;
  const _0x3eca00 = _0x54cfa6;
  $$(_0x39f7bd(1649)).forEach(_0x50a9f1 => _0x50a9f1.classList[_0x39f7bd(2116)](_0x39f7bd(1217)));
  const _0x23f5e3 = [];
  REQUIRED_FIELDS.forEach(([_0x304613, _0x4b6ddb, _0x570d79]) => {
    const _0x55a3ad = _0x3eca00;
    const _0x5e73dc = _0x3eca00;
    const _0x6b0f9c = $(_0x304613);
    if (!_0x6b0f9c) {
      return;
    }
    const _0x153da4 = parseFloat(_0x6b0f9c[_0x55a3ad(1988)]);
    if (!Number[_0x55a3ad(_0x12ae24._0x33b578)](_0x153da4) || _0x153da4 === 0) {
      _0x6b0f9c[_0x5e73dc(_0x12ae24._0x58f31d)][_0x55a3ad(_0x12ae24._0xf6e5ad)](_0x5e73dc(1217));
      _0x23f5e3[_0x5e73dc(2456)](lang === "zh" ? _0x4b6ddb : _0x570d79);
    }
  });
  return _0x23f5e3;
}
document[_0x3ef6c5(2875)]("input", _0x534ad9 => {
  const _0x5ef3a9 = {
    _0x23a7c0: 2559,
    _0x10c13d: 2314,
    _0x352a4d: 2116,
    _0x1f8989: 1217
  };
  const _0x29f0b7 = _0x54cfa6;
  const _0x3eaba9 = _0x54cfa6;
  if (_0x534ad9[_0x29f0b7(_0x5ef3a9._0x23a7c0)].classList) {
    _0x534ad9[_0x29f0b7(_0x5ef3a9._0x23a7c0)][_0x29f0b7(_0x5ef3a9._0x10c13d)][_0x3eaba9(_0x5ef3a9._0x352a4d)](_0x29f0b7(_0x5ef3a9._0x1f8989));
  }
});
document[_0x3ef6c5(2875)]("change", _0x4a0008 => {
  const _0x455e75 = {
    _0x35ef2d: 2559,
    _0x4aabd7: 1217
  };
  const _0x539a9b = _0x54cfa6;
  const _0x1a3f29 = _0x54cfa6;
  if (_0x4a0008[_0x539a9b(2559)][_0x1a3f29(2314)]) {
    _0x4a0008[_0x1a3f29(_0x455e75._0x35ef2d)].classList[_0x539a9b(2116)](_0x539a9b(_0x455e75._0x4aabd7));
  }
});
$(_0x54cfa6(1970)).addEventListener(_0x3ef6c5(844), async () => {
  const _0x1e20a1 = {
    _0x292039: 2029,
    _0x9d8c85: 632,
    _0x9f7792: 1025,
    _0x3d68f4: 747,
    _0x18860b: 606,
    _0x3f1b6f: 656,
    _0x17a24d: 2264,
    _0x4204e2: 625,
    _0x1c216f: 1248,
    _0x36886d: 1988,
    _0x52ff92: 2217,
    _0x2a4c04: 2630,
    _0x5f0c3c: 1579,
    _0x1b2b4d: 2578,
    _0x4b6b87: 656,
    _0x4eee04: 1635,
    _0x53dfe9: 1579,
    _0x2d55ea: 2380,
    _0x7bd787: 1459,
    _0x552769: 2847,
    _0x2b62ed: 2542,
    _0x48f2a9: 3128
  };
  const _0x511c1f = _0x54cfa6;
  const _0x16f142 = _0x54cfa6;
  const _0x547b50 = saveArm();
  if (!_0x547b50 || !state[_0x511c1f(985)] || !state.cfg) {
    const _0x519f3b = [!_0x547b50 && (lang === "zh" ? _0x511c1f(_0x1e20a1._0x292039) : _0x511c1f(_0x1e20a1._0x9d8c85)), !state.slot && (lang === "zh" ? _0x16f142(933) : _0x511c1f(483)), !state[_0x511c1f(_0x1e20a1._0x9f7792)] && (lang === "zh" ? _0x16f142(_0x1e20a1._0x3d68f4) : _0x16f142(_0x1e20a1._0x18860b))].filter(Boolean).join(_0x511c1f(2436));
    logLine(_0x16f142(_0x1e20a1._0x3f1b6f), _0x16f142(1974) + _0x519f3b + _0x511c1f(_0x1e20a1._0x17a24d) + state.arms[_0x511c1f(_0x1e20a1._0x4204e2)] + _0x511c1f(3249) + state.armIdx + ", sel=" + $(_0x16f142(_0x1e20a1._0x1c216f))[_0x16f142(_0x1e20a1._0x36886d)] + _0x511c1f(_0x1e20a1._0x52ff92) + state.slot + ", cfg=" + (state[_0x511c1f(1025)] ? "ok" : _0x511c1f(_0x1e20a1._0x2a4c04)) + ")");
    return toast(lang === "zh" ? _0x511c1f(2527) + _0x519f3b + "。请点「刷新」或重新连接设备" : _0x16f142(3179) + _0x519f3b + _0x511c1f(2301), _0x16f142(656), 5000);
  }
  collectFormsToCfg();
  const _0x432a1b = validateRequiredFields();
  if (_0x432a1b[_0x16f142(_0x1e20a1._0x4204e2)]) {
    const _0x290c49 = lang === "zh" ? _0x511c1f(1288) + _0x432a1b[_0x16f142(_0x1e20a1._0x5f0c3c)]("、") + _0x16f142(1915) : _0x16f142(3172) + _0x432a1b.join(", ") + _0x511c1f(_0x1e20a1._0x1b2b4d);
    toast(_0x290c49, _0x511c1f(3048), 6000);
    logLine(_0x16f142(_0x1e20a1._0x4b6b87), "save #" + state[_0x16f142(985)] + _0x16f142(_0x1e20a1._0x4eee04) + _0x432a1b[_0x511c1f(_0x1e20a1._0x53dfe9)](", "));
    return;
  }
  await api[_0x511c1f(_0x1e20a1._0x2d55ea)][_0x511c1f(_0x1e20a1._0x7bd787)](_0x547b50[_0x16f142(_0x1e20a1._0x552769)], state.slot, state.cfg);
  state[_0x511c1f(1025)] = await api.phones[_0x16f142(_0x1e20a1._0x2b62ed)](_0x547b50.uniqueId, state[_0x511c1f(985)]);
  fillFormsFromCfg();
  toast(_0x16f142(2733), "ok");
  logLine("ok", "profile #" + state[_0x16f142(985)] + _0x511c1f(_0x1e20a1._0x48f2a9));
});
$(_0x54cfa6(2698))[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0xd7f731 = {
    _0x113281: 3011,
    _0x563763: 1248,
    _0x9e5dce: 1988,
    _0x3601ca: 2380,
    _0x437ee1: 858,
    _0xe7a686: 861,
    _0xc520fc: 3048,
    _0x3278ca: 1610
  };
  const _0x93c2d0 = _0x3ef6c5;
  const _0x34c4eb = _0x3ef6c5;
  const _0x3676a2 = state[_0x93c2d0(_0xd7f731._0x113281)][+$(_0x34c4eb(_0xd7f731._0x563763))[_0x34c4eb(_0xd7f731._0x9e5dce)]];
  if (!_0x3676a2) {
    return toast("No arm selected", "warn");
  }
  const _0x1f8e7d = await api[_0x93c2d0(_0xd7f731._0x3601ca)][_0x93c2d0(_0xd7f731._0x437ee1)](_0x3676a2[_0x93c2d0(2847)], $(_0x93c2d0(1725)).value);
  if (!_0x1f8e7d.ok) {
    toast(t(_0x93c2d0(_0xd7f731._0xe7a686) + _0x1f8e7d[_0x93c2d0(1601)]) || _0x1f8e7d.error, _0x34c4eb(_0xd7f731._0xc520fc));
    return;
  }
  toast(t(_0x34c4eb(3154)) + ": #" + _0x1f8e7d[_0x93c2d0(1610)].join(", #"), "ok", 4000);
  logLine("ok", _0x93c2d0(2061) + _0x1f8e7d.created[_0x93c2d0(1579)](", "));
  await stampEnv(_0x3676a2, _0x1f8e7d[_0x34c4eb(_0xd7f731._0x3278ca)]);
  await refreshSlots();
});
async function refreshGlobalState() {
  const _0x31dbb8 = {
    _0x4c6c4a: 3011,
    _0x3e320d: 1248,
    _0x5e4d5e: 3089,
    _0x1e10ba: 326,
    _0x4de454: 2233,
    _0x2e91ea: 2298,
    _0x39f681: 1632,
    _0x4086f5: 1025,
    _0x28ec98: 545,
    _0x12098d: 1368,
    _0x42ae02: 1988,
    _0x3e25e3: 3002,
    _0x675b3c: 752,
    _0x4a90a0: 1146,
    _0x4b1f29: 472,
    _0x4bce24: 472,
    _0x4f59a2: 2296,
    _0x500e46: 2296,
    _0x3ad736: 346
  };
  const _0x3a8c99 = _0x54cfa6;
  const _0xfa8cbd = _0x54cfa6;
  const _0x24fe16 = $("#globalState");
  const _0x5201d9 = state[_0x3a8c99(_0x31dbb8._0x4c6c4a)][+$(_0x3a8c99(_0x31dbb8._0x3e320d))[_0x3a8c99(1988)]];
  if (!_0x5201d9) {
    state.gcalLast = null;
    state[_0xfa8cbd(3002)] = null;
    if (_0x24fe16) {
      _0x24fe16[_0xfa8cbd(_0x31dbb8._0x5e4d5e)] = "--";
      _0x24fe16[_0xfa8cbd(577)] = _0xfa8cbd(_0x31dbb8._0x1e10ba);
    }
    return;
  }
  let _0x285cc6 = null;
  try {
    _0x285cc6 = await api[_0x3a8c99(_0x31dbb8._0x4de454)][_0xfa8cbd(3166)](_0x5201d9.uniqueId);
  } catch {
    _0x285cc6 = null;
  }
  state[_0xfa8cbd(3131)] = _0x285cc6;
  if (_0x24fe16) {
    const _0xb86b68 = globalCalReady(_0x285cc6);
    _0x24fe16.textContent = _0xb86b68 ? t(_0x3a8c99(_0x31dbb8._0x2e91ea)) : t(_0x3a8c99(_0x31dbb8._0x39f681));
    _0x24fe16[_0x3a8c99(577)] = _0xfa8cbd(2071) + (_0xb86b68 ? "good" : _0x3a8c99(656));
  }
  const _0x4e1b70 = _0x285cc6 && _0x285cc6[_0x3a8c99(3127)] || state[_0xfa8cbd(1025)] && state[_0xfa8cbd(_0x31dbb8._0x4086f5)][_0x3a8c99(_0x31dbb8._0x28ec98)] || [499, 499];
  $("#gEnvX")[_0x3a8c99(1988)] = _0x4e1b70[0];
  $(_0x3a8c99(_0x31dbb8._0x12098d))[_0xfa8cbd(_0x31dbb8._0x42ae02)] = _0x4e1b70[1];
  const _0x14399c = state[_0xfa8cbd(1025)] || {};
  state[_0xfa8cbd(_0x31dbb8._0x3e25e3)] = {
    env: [_0x4e1b70[0], _0x4e1b70[1]],
    homeOffset: _0x285cc6 && Array[_0xfa8cbd(752)](_0x285cc6[_0x3a8c99(1545)]) ? [..._0x285cc6[_0x3a8c99(1545)]] : [0, 0],
    imgPx: _0x285cc6 && _0x285cc6[_0xfa8cbd(987)] ? [..._0x285cc6.imgPx] : Array[_0x3a8c99(_0x31dbb8._0x675b3c)](_0x14399c[_0x3a8c99(_0x31dbb8._0x4a90a0)]) ? [..._0x14399c[_0x3a8c99(1146)]] : null,
    penMm: _0x285cc6 && _0x285cc6[_0x3a8c99(_0x31dbb8._0x4b1f29)] ? [..._0x285cc6[_0x3a8c99(_0x31dbb8._0x4bce24)]] : Array[_0xfa8cbd(752)](_0x14399c.触控笔中心) && _0x14399c[_0x3a8c99(_0x31dbb8._0x4f59a2)][0] > 0 ? [..._0x14399c[_0xfa8cbd(_0x31dbb8._0x500e46)]] : null,
    ruler: _0x285cc6 && _0x285cc6[_0x3a8c99(_0x31dbb8._0x3ad736)] ? [..._0x285cc6.ruler] : Array[_0x3a8c99(_0x31dbb8._0x675b3c)](_0x14399c.标尺卡宽高像素) && _0x14399c[_0x3a8c99(2784)][0] > 0 ? [..._0x14399c[_0xfa8cbd(2784)]] : null
  };
  updateGDraftVals();
}
function fmtPair(_0x225bc1) {
  if (Array.isArray(_0x225bc1) && (_0x225bc1[0] || _0x225bc1[1])) {
    return _0x225bc1[0] + ", " + _0x225bc1[1];
  } else {
    return "--";
  }
}
function blankGDraft() {
  const _0x383ab9 = {
    _0x5ee7a0: 3131,
    _0x1ed94c: 1545,
    _0x5e7eed: 1988
  };
  const _0x525c6a = _0x3ef6c5;
  const _0x75773e = _0x3ef6c5;
  const _0x46947d = state[_0x525c6a(_0x383ab9._0x5ee7a0)] && Array.isArray(state.gcalLast[_0x75773e(1545)]) ? [...state.gcalLast[_0x75773e(_0x383ab9._0x1ed94c)]] : [0, 0];
  return {
    env: [+$(_0x75773e(2354)).value || 499, +$(_0x525c6a(1368))[_0x75773e(_0x383ab9._0x5e7eed)] || 499],
    homeOffset: _0x46947d
  };
}
function updateGDraftVals() {
  const _0x4bb5c9 = {
    _0x21a933: 3002,
    _0x5be047: 3089,
    _0x4e0a00: 317,
    _0x53e447: 472,
    _0x34f1a2: 752,
    _0x3e2e9b: 1478,
    _0x4dc4ea: 1988,
    _0x53c9c3: 2047
  };
  const _0x3cde8f = _0x3ef6c5;
  const _0x4c7be4 = _0x3ef6c5;
  const _0x403221 = state[_0x3cde8f(_0x4bb5c9._0x21a933)] || {};
  $("#gValImg")[_0x3cde8f(_0x4bb5c9._0x5be047)] = fmtPair(_0x403221.imgPx);
  $(_0x3cde8f(_0x4bb5c9._0x4e0a00))[_0x4c7be4(_0x4bb5c9._0x5be047)] = fmtPair(_0x403221[_0x4c7be4(_0x4bb5c9._0x53e447)]);
  $("#gValRuler").textContent = fmtPair(_0x403221[_0x3cde8f(346)]);
  const _0x1b499b = Array[_0x3cde8f(_0x4bb5c9._0x34f1a2)](_0x403221[_0x3cde8f(1545)]) ? _0x403221[_0x4c7be4(1545)] : [0, 0];
  $(_0x3cde8f(_0x4bb5c9._0x3e2e9b))[_0x4c7be4(_0x4bb5c9._0x4dc4ea)] = _0x1b499b[0];
  $(_0x4c7be4(_0x4bb5c9._0x53c9c3)).value = _0x1b499b[1];
}
function armGlobalMode(_0x2d77e7, _0x1f6b45, _0x44dc53) {
  const _0x346bf7 = {
    _0x1e71a5: 579,
    _0x165514: 579,
    _0x146e00: 2314,
    _0x3a38c3: 3086,
    _0x40dd69: 2314,
    _0x4de3f9: 3005,
    _0x2f0b9c: 2371,
    _0x10dd17: 2314,
    _0x18a137: 1279,
    _0x446d57: 1934,
    _0x33b5fb: 3089
  };
  const _0x1ac6a9 = _0x3ef6c5;
  const _0x441cc5 = _0x3ef6c5;
  if (state[_0x1ac6a9(_0x346bf7._0x1e71a5)] === _0x2d77e7) {
    disarmTool();
    return;
  }
  if (state[_0x1ac6a9(_0x346bf7._0x1e71a5)]) {
    state[_0x1ac6a9(_0x346bf7._0x165514)][_0x441cc5(_0x346bf7._0x146e00)][_0x1ac6a9(2116)]("armed");
  }
  state.armedBtn = _0x2d77e7;
  state[_0x441cc5(_0x346bf7._0x3a38c3)] = _0x1f6b45;
  _0x2d77e7[_0x441cc5(_0x346bf7._0x40dd69)][_0x441cc5(_0x346bf7._0x4de3f9)](_0x441cc5(1514));
  hideRectInfo();
  hideCapInfo();
  $(_0x1ac6a9(_0x346bf7._0x2f0b9c)).textContent = _0x44dc53;
  stage[_0x441cc5(_0x346bf7._0x10dd17)][_0x441cc5(3005)](_0x441cc5(_0x346bf7._0x18a137));
  $(_0x1ac6a9(_0x346bf7._0x446d57))[_0x441cc5(_0x346bf7._0x33b5fb)] = _0x44dc53;
}
function captureGlobalImg(_0xa1c3df) {
  const _0x21b438 = {
    _0x46eb15: 3002,
    _0x2986fd: 987,
    _0x20d722: 475
  };
  const _0x2cf8b4 = _0x3ef6c5;
  const _0x5876b7 = _0x3ef6c5;
  if (!state[_0x2cf8b4(3002)]) {
    state[_0x2cf8b4(_0x21b438._0x46eb15)] = blankGDraft();
  }
  state[_0x5876b7(_0x21b438._0x46eb15)][_0x2cf8b4(_0x21b438._0x2986fd)] = [_0xa1c3df.x, _0xa1c3df.y];
  updateGDraftVals();
  $(_0x5876b7(596))[_0x5876b7(3089)] = "";
  toast(t(_0x2cf8b4(1164))[_0x5876b7(2569)](_0x5876b7(_0x21b438._0x20d722), _0xa1c3df.x)[_0x2cf8b4(2569)](_0x2cf8b4(1227), _0xa1c3df.y), "ok", 2600);
  logLine("ok", _0x5876b7(2994) + _0xa1c3df.x + "," + _0xa1c3df.y);
}
$(_0x54cfa6(1943))[_0x54cfa6(2875)](_0x54cfa6(844), () => {
  const _0x32f756 = {
    _0x3ad32b: 1923,
    _0x591219: 2186
  };
  const _0x119dd3 = _0x54cfa6;
  const _0x4ff809 = _0x54cfa6;
  armGlobalMode($("#gBtnImg"), _0x119dd3(_0x32f756._0x3ad32b), t(_0x119dd3(_0x32f756._0x591219)));
});
$(_0x54cfa6(1031))[_0x54cfa6(2875)]("click", () => {
  const _0x3c034f = {
    _0x4e7713: 656,
    _0x519387: 3002,
    _0x4782ec: 3002,
    _0x1033a7: 596,
    _0x584abf: 1838
  };
  const _0x458662 = _0x54cfa6;
  const _0x463d58 = _0x54cfa6;
  if (!requireConnected()) {
    toast(t("global.needConnect"), _0x458662(_0x3c034f._0x4e7713));
    return;
  }
  const _0x10df29 = state[_0x458662(2451)];
  if (!_0x10df29) {
    toast(t("global.needConnect"), "warn");
    return;
  }
  const _0x1440ca = [Math.round(_0x10df29.x * 10) / 10, Math.round(_0x10df29.y * 10) / 10];
  if (!state.gDraft) {
    state[_0x458662(_0x3c034f._0x519387)] = blankGDraft();
  }
  state[_0x463d58(_0x3c034f._0x4782ec)].penMm = _0x1440ca;
  updateGDraftVals();
  $(_0x458662(_0x3c034f._0x1033a7)).textContent = "";
  toast(t(_0x463d58(2106))[_0x458662(2569)](_0x458662(475), _0x1440ca[0]).replace("{y}", _0x1440ca[1]), "ok", 2600);
  logLine("ok", _0x458662(_0x3c034f._0x584abf) + _0x1440ca[0] + "," + _0x1440ca[1] + "mm");
});
$("#gBtnRuler")[_0x3ef6c5(2875)]("click", () => {
  const _0x4039bf = {
    _0x5932a7: 2809,
    _0x2c9689: 2126
  };
  const _0x344461 = _0x3ef6c5;
  const _0x40300a = _0x3ef6c5;
  armGlobalMode($(_0x344461(_0x4039bf._0x5932a7)), "grect:标尺卡宽高像素", t(_0x344461(_0x4039bf._0x2c9689)));
});
function applyGlobalRuler({
  w: _0x12a205,
  h: _0x3d43c0
}) {
  const _0x16de7f = {
    _0x176b28: 1678,
    _0x3e635a: 1586,
    _0x21cb95: 2312,
    _0x2b5674: 3002,
    _0x2f965b: 346,
    _0x2a903b: 2569,
    _0xac82e8: 2423,
    _0xa38664: 534
  };
  const _0x5ed0fb = _0x54cfa6;
  const _0x3341ab = _0x54cfa6;
  const _0x7926ee = _0x3d43c0 > 0 ? _0x12a205 / _0x3d43c0 : 0;
  if (_0x7926ee < 0.4 || _0x7926ee > 2.5) {
    toast(lang === "zh" ? _0x5ed0fb(1391) + Math[_0x5ed0fb(2312)](_0x12a205) + "×" + Math[_0x5ed0fb(2312)](_0x3d43c0) + _0x5ed0fb(_0x16de7f._0x176b28) : _0x3341ab(_0x16de7f._0x3e635a) + Math[_0x3341ab(2312)](_0x12a205) + "×" + Math[_0x5ed0fb(_0x16de7f._0x21cb95)](_0x3d43c0) + _0x3341ab(2245), _0x3341ab(656), 6000);
  }
  if (!state[_0x3341ab(_0x16de7f._0x2b5674)]) {
    state[_0x3341ab(3002)] = blankGDraft();
  }
  state[_0x3341ab(_0x16de7f._0x2b5674)][_0x3341ab(_0x16de7f._0x2f965b)] = [Math[_0x3341ab(_0x16de7f._0x21cb95)](_0x12a205), Math.round(_0x3d43c0)];
  updateGDraftVals();
  toast(t(_0x3341ab(909))[_0x5ed0fb(_0x16de7f._0x2a903b)](_0x5ed0fb(1035), Math[_0x5ed0fb(2312)](_0x12a205))[_0x5ed0fb(2569)](_0x3341ab(_0x16de7f._0xac82e8), Math[_0x3341ab(2312)](_0x3d43c0)), "ok", 2600);
  logLine("ok", _0x5ed0fb(_0x16de7f._0xa38664) + Math.round(_0x12a205) + "×" + Math[_0x5ed0fb(2312)](_0x3d43c0) + "px");
}
$("#btnGlobalSave")[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0x505793 = {
    _0x55ec4e: 1248,
    _0x7b2308: 656,
    _0x2aa9b4: 2354,
    _0x3eddf7: 1988,
    _0x29b81f: 3002,
    _0x3bb143: 596,
    _0x343ea8: 987,
    _0x37451a: 2690,
    _0x33736c: 472,
    _0x35dc3a: 346,
    _0x4bdabc: 1545,
    _0x5b376f: 987,
    _0x1a6c2e: 2233,
    _0x3f7002: 733,
    _0x43089b: 596,
    _0x10cdb1: 3089,
    _0x1ff292: 241,
    _0x23ddee: 1601,
    _0x256ba5: 582,
    _0x17e039: 2380,
    _0x41b5ef: 2542,
    _0x6fde00: 2847,
    _0x31c517: 2569,
    _0x53d1a2: 845
  };
  const _0x4aa8d5 = _0x54cfa6;
  const _0x36ffa1 = _0x54cfa6;
  const _0x2aab2c = state[_0x4aa8d5(3011)][+$(_0x4aa8d5(_0x505793._0x55ec4e)).value];
  if (!_0x2aab2c) {
    return toast(t(_0x36ffa1(1566)), _0x4aa8d5(_0x505793._0x7b2308));
  }
  const _0x220107 = parseInt($(_0x4aa8d5(_0x505793._0x2aa9b4))[_0x4aa8d5(1988)], 10);
  const _0x1665aa = parseInt($(_0x4aa8d5(1368))[_0x36ffa1(_0x505793._0x3eddf7)], 10);
  const _0x17361f = state[_0x36ffa1(_0x505793._0x29b81f)] || {};
  if (!(_0x220107 >= 1) || !(_0x220107 < 500) || !(_0x1665aa >= 1) || !(_0x1665aa < 500)) {
    $(_0x36ffa1(_0x505793._0x3bb143))[_0x36ffa1(3089)] = t("global.envBad");
    return;
  }
  const _0x2192b8 = (_0x156879, _0x119b30 = 1) => Array.isArray(_0x156879) && _0x156879[_0x36ffa1(625)] === 2 && Number.isFinite(_0x156879[0]) && Number[_0x36ffa1(800)](_0x156879[1]) && _0x156879[0] >= _0x119b30 && _0x156879[1] >= _0x119b30;
  let _0x284df7 = "";
  if (!_0x2192b8(_0x17361f[_0x36ffa1(_0x505793._0x343ea8)])) {
    _0x284df7 = t(_0x36ffa1(_0x505793._0x37451a));
  } else if (!_0x2192b8(_0x17361f[_0x36ffa1(_0x505793._0x33736c)])) {
    _0x284df7 = t(_0x4aa8d5(2730));
  } else if (!Array[_0x36ffa1(752)](_0x17361f[_0x4aa8d5(_0x505793._0x35dc3a)]) || !(_0x17361f[_0x36ffa1(346)][0] > 0) || !(_0x17361f[_0x36ffa1(346)][1] > 9)) {
    _0x284df7 = t(_0x4aa8d5(934));
  }
  if (_0x284df7) {
    $(_0x36ffa1(_0x505793._0x3bb143))[_0x4aa8d5(3089)] = _0x284df7;
    return;
  }
  $("#globalErr")[_0x4aa8d5(3089)] = "";
  _0x17361f[_0x4aa8d5(_0x505793._0x4bdabc)] = [parseFloat($(_0x4aa8d5(1478))[_0x36ffa1(1988)]) || 0, parseFloat($(_0x36ffa1(2047)).value) || 0];
  const _0x241a59 = {
    env: [_0x220107, _0x1665aa],
    imgPx: _0x17361f[_0x36ffa1(_0x505793._0x5b376f)],
    penMm: _0x17361f[_0x4aa8d5(472)],
    ruler: _0x17361f[_0x4aa8d5(_0x505793._0x35dc3a)],
    homeOffset: _0x17361f.homeOffset
  };
  const _0x1c2328 = await api[_0x36ffa1(_0x505793._0x1a6c2e)][_0x4aa8d5(_0x505793._0x3f7002)](_0x2aab2c[_0x4aa8d5(2847)], _0x241a59);
  if (!_0x1c2328.ok) {
    $(_0x36ffa1(_0x505793._0x43089b))[_0x4aa8d5(_0x505793._0x10cdb1)] = t(_0x36ffa1(_0x505793._0x1ff292) + _0x1c2328[_0x4aa8d5(_0x505793._0x23ddee)]) || _0x1c2328.error;
    return;
  }
  state[_0x36ffa1(3131)] = _0x1c2328[_0x4aa8d5(_0x505793._0x256ba5)];
  if (state[_0x36ffa1(985)]) {
    state[_0x36ffa1(1025)] = await api[_0x36ffa1(_0x505793._0x17e039)][_0x36ffa1(_0x505793._0x41b5ef)](_0x2aab2c[_0x4aa8d5(_0x505793._0x6fde00)], state.slot);
    fillFormsFromCfg();
  }
  await refreshGlobalState();
  toast(t("global.applied")[_0x4aa8d5(_0x505793._0x31c517)](_0x36ffa1(338), _0x1c2328.saved), "ok", 3600);
  logLine("ok", _0x4aa8d5(2213) + _0x1c2328[_0x36ffa1(3134)] + _0x36ffa1(_0x505793._0x53d1a2));
});
async function stampEnv(_0x327a4, _0x426426) {
  const _0x85ce17 = {
    _0xca94a0: 3131,
    _0x2eb9e2: 3127,
    _0x363365: 2354,
    _0x4a9803: 800,
    _0x3e73a1: 2380,
    _0x447328: 2847,
    _0x766c40: 2885
  };
  const _0x246451 = _0x54cfa6;
  const _0x3fac6f = _0x54cfa6;
  const _0x3bbda9 = state[_0x246451(_0x85ce17._0xca94a0)] && state[_0x246451(3131)][_0x3fac6f(_0x85ce17._0x2eb9e2)] || [parseFloat($(_0x3fac6f(_0x85ce17._0x363365))[_0x246451(1988)]), parseFloat($("#gEnvY")[_0x246451(1988)])];
  const [_0x588edc, _0x1cc476] = _0x3bbda9;
  if (!_0x327a4 || !Number[_0x3fac6f(_0x85ce17._0x4a9803)](_0x588edc) || !Number[_0x246451(800)](_0x1cc476)) {
    return;
  }
  for (const _0x5a67a2 of _0x426426) {
    const _0xbaca75 = await api[_0x246451(_0x85ce17._0x3e73a1)][_0x246451(3166)](_0x327a4[_0x3fac6f(_0x85ce17._0x447328)], _0x5a67a2);
    _0xbaca75[_0x3fac6f(2885)][_0x246451(545)] = [_0x588edc, _0x1cc476];
    await api[_0x246451(_0x85ce17._0x3e73a1)].write(_0x327a4.uniqueId, _0x5a67a2, _0xbaca75[_0x3fac6f(_0x85ce17._0x766c40)]);
  }
}
function selectedCamName() {
  const _0x13b9ec = {
    _0x54b964: 3089
  };
  const _0x68b43b = _0x54cfa6;
  const _0x356161 = _0x54cfa6;
  const _0x295816 = $(_0x68b43b(1987));
  const _0x3d1db3 = _0x295816[_0x68b43b(2586)][_0x295816.selectedIndex];
  if (_0x3d1db3) {
    return _0x3d1db3[_0x68b43b(_0x13b9ec._0x54b964)];
  } else {
    return "";
  }
}
let camBindMode = "bind";
let camBindOwner = "";
async function refreshCamBindState() {
  const _0x1107dd = {
    _0x3a01d8: 3011,
    _0x4f36b7: 1248,
    _0x165019: 1192,
    _0x474c5e: 1946,
    _0x258596: 2847,
    _0x5b4d76: 3089,
    _0x4b0343: 2569,
    _0x297deb: 889,
    _0x53e967: 2572,
    _0x3875fe: 2569
  };
  const _0x4e0048 = _0x3ef6c5;
  const _0x3b0379 = _0x3ef6c5;
  const _0x5913c4 = $("#btnCamBind");
  const _0x31a8bf = $(_0x4e0048(225));
  if (!_0x5913c4) {
    return;
  }
  const _0x334045 = state[_0x3b0379(_0x1107dd._0x3a01d8)][+$(_0x3b0379(_0x1107dd._0x4f36b7)).value];
  const _0xb27116 = selectedCamName();
  if (!_0x334045 || !_0xb27116) {
    _0x5913c4[_0x4e0048(2308)] = true;
    _0x5913c4[_0x3b0379(3089)] = t(_0x4e0048(_0x1107dd._0x165019));
    _0x31a8bf[_0x3b0379(3089)] = "--";
    return;
  }
  _0x5913c4[_0x4e0048(2308)] = false;
  const _0x4c6f74 = await api[_0x4e0048(_0x1107dd._0x474c5e)].read(_0x334045[_0x4e0048(2847)]);
  let _0x5d5782 = null;
  for (const _0x5f26aa of state.arms) {
    if (_0x5f26aa[_0x4e0048(2847)] === _0x334045[_0x3b0379(_0x1107dd._0x258596)]) {
      continue;
    }
    const _0x1b03bc = await api[_0x3b0379(1946)][_0x4e0048(3166)](_0x5f26aa[_0x3b0379(2847)]);
    if (_0x1b03bc && _0x1b03bc.camera === _0xb27116) {
      _0x5d5782 = _0x1b03bc;
      break;
    }
  }
  if (_0x4c6f74 && _0x4c6f74[_0x4e0048(1347)] === _0xb27116) {
    camBindMode = _0x3b0379(2675);
    _0x5913c4[_0x3b0379(_0x1107dd._0x5b4d76)] = t(_0x3b0379(2746));
    _0x31a8bf[_0x4e0048(3089)] = t("cam.boundHere")[_0x4e0048(_0x1107dd._0x4b0343)](_0x3b0379(_0x1107dd._0x297deb), _0xb27116);
  } else if (_0x5d5782) {
    camBindMode = _0x4e0048(1980);
    camBindOwner = _0x5d5782[_0x4e0048(_0x1107dd._0x53e967)] || "";
    _0x5913c4[_0x3b0379(_0x1107dd._0x5b4d76)] = t(_0x4e0048(1179));
    _0x31a8bf.textContent = t(_0x3b0379(2970))[_0x3b0379(2569)](_0x4e0048(889), _0xb27116)[_0x4e0048(2569)](_0x3b0379(2343), camBindOwner);
  } else {
    camBindMode = "bind";
    _0x5913c4[_0x3b0379(_0x1107dd._0x5b4d76)] = t("cam.bind");
    _0x31a8bf[_0x4e0048(_0x1107dd._0x5b4d76)] = t(_0x4e0048(2618))[_0x3b0379(_0x1107dd._0x3875fe)](_0x4e0048(_0x1107dd._0x297deb), _0xb27116);
  }
}
$("#btnCamBind")[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0x58d4b8 = {
    _0x495522: 1248,
    _0x2118f3: 528,
    _0x5156a3: 2847,
    _0x2b0caf: 3014,
    _0x4f0382: 528,
    _0x1416a1: 2569,
    _0x16b873: 2343,
    _0x2c3ae1: 2572,
    _0xfca7d9: 3238,
    _0x39541b: 381,
    _0x16d963: 1887,
    _0x5025f8: 2569
  };
  const _0x13ef77 = _0x54cfa6;
  const _0x403fe6 = _0x54cfa6;
  const _0x6eb131 = state[_0x13ef77(3011)][+$(_0x13ef77(_0x58d4b8._0x495522))[_0x403fe6(1988)]];
  const _0x273872 = selectedCamName();
  if (!_0x6eb131 || !_0x273872) {
    return;
  }
  if (camBindMode === "unbind") {
    await api[_0x13ef77(_0x58d4b8._0x2118f3)][_0x403fe6(2675)](_0x6eb131[_0x403fe6(_0x58d4b8._0x5156a3)]);
    toast(t(_0x13ef77(_0x58d4b8._0x2b0caf)), "ok");
  } else if (camBindMode === _0x403fe6(1980)) {
    const _0x44c1c5 = await api[_0x403fe6(_0x58d4b8._0x4f0382)][_0x403fe6(1980)](_0x6eb131.uniqueId, _0x273872);
    toast(t("cam.swapDone").replace("{cam}", _0x273872)[_0x403fe6(_0x58d4b8._0x1416a1)](_0x403fe6(_0x58d4b8._0x16b873), _0x6eb131[_0x13ef77(_0x58d4b8._0x2c3ae1)]), "ok");
    logLine("ok", _0x13ef77(_0x58d4b8._0xfca7d9) + _0x273872 + " from " + (_0x44c1c5[_0x403fe6(_0x58d4b8._0x39541b)] || camBindOwner) + _0x13ef77(3132) + _0x6eb131.name);
  } else {
    await api[_0x13ef77(528)][_0x403fe6(_0x58d4b8._0x16d963)](_0x6eb131.uniqueId, _0x273872);
    toast(t("cam.bindDone")[_0x403fe6(2569)]("{arm}", _0x6eb131[_0x13ef77(_0x58d4b8._0x2c3ae1)])[_0x403fe6(_0x58d4b8._0x5025f8)](_0x403fe6(889), _0x273872), "ok");
  }
  refreshCamBindState();
});
$(_0x54cfa6(2480))[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0x105925 = {
    _0x1c0f41: 1066,
    _0x251dff: 656,
    _0x527823: 2014,
    _0x29f4f6: 656,
    _0x4110c8: 1984
  };
  const _0x39937a = _0x54cfa6;
  const _0x288188 = _0x54cfa6;
  if (!state.camOn) {
    return toast(t(_0x39937a(_0x105925._0x1c0f41)), _0x39937a(_0x105925._0x251dff));
  }
  const _0x56802b = state.arms[state[_0x39937a(1707)]] || state.arms[+$("#armSelect")[_0x288188(1988)]];
  if (!_0x56802b || !state[_0x39937a(_0x105925._0x527823)]) {
    return toast("Connect an arm first", _0x39937a(_0x105925._0x29f4f6));
  }
  const _0x590236 = canvas.toDataURL(_0x39937a(_0x105925._0x4110c8));
  const _0x48b271 = await api[_0x288188(1013)].save(_0x56802b[_0x288188(2847)], _0x590236);
  if (!_0x48b271.ok) {
    return toast(_0x39937a(1010) + _0x48b271.error, _0x39937a(3048));
  }
  toast(t(_0x39937a(696)).replace("{file}", _0x48b271[_0x39937a(2467)]), "ok", 4200);
  logLine("ok", _0x288188(239) + _0x48b271[_0x39937a(2467)]);
});
Object[_0x3ef6c5(2012)](state, {
  rec: {
    active: false,
    buffer: [],
    startedAt: 0,
    lastTapAt: 0,
    timer: null,
    pending: null,
    mode: _0x3ef6c5(1955)
  },
  runSlots: new Set(),
  runScripts: new Set(),
  scriptsCache: [],
  recRunning: false,
  runSpeed: 1
});
function recArm() {
  const _0x2193d1 = _0x54cfa6;
  const _0x29eab5 = _0x54cfa6;
  return state[_0x2193d1(3011)][state[_0x29eab5(1707)]] || state.arms[+$(_0x2193d1(1248))[_0x29eab5(1988)]] || state[_0x2193d1(3011)][0] || null;
}
function recLog(_0x38687b, _0x128e51) {
  const _0x47f97f = {
    _0x4b66c7: 1156,
    _0x4c6f89: 1520,
    _0x180de3: 656,
    _0x49d659: 1044,
    _0x5bd323: 792,
    _0x37e099: 3089,
    _0x271384: 1402,
    _0x14474a: 625,
    _0xfe78d2: 628,
    _0x551abc: 1897
  };
  const _0xc83609 = _0x3ef6c5;
  const _0x3d2186 = _0x3ef6c5;
  const _0x54a3f4 = $(_0xc83609(1321));
  if (!_0x54a3f4) {
    return;
  }
  const _0x415bb5 = document[_0x3d2186(_0x47f97f._0x4b66c7)]("div");
  _0x415bb5[_0x3d2186(577)] = _0x3d2186(_0x47f97f._0x4c6f89) + ([_0xc83609(_0x47f97f._0x180de3), _0xc83609(1601), "ok"].includes(_0x38687b) ? _0x38687b : _0xc83609(1920));
  const _0x1b8644 = new Date()[_0x3d2186(_0x47f97f._0x49d659)]()[_0x3d2186(_0x47f97f._0x5bd323)](0, 8);
  _0x415bb5[_0xc83609(1198)] = _0xc83609(2469) + _0x1b8644 + "</span><span class=\"m\"></span>";
  _0x415bb5[_0x3d2186(1506)](".m")[_0x3d2186(_0x47f97f._0x37e099)] = _0x128e51;
  _0x54a3f4.appendChild(_0x415bb5);
  while (_0x54a3f4[_0xc83609(_0x47f97f._0x271384)][_0xc83609(_0x47f97f._0x14474a)] > 300) {
    _0x54a3f4.firstChild.remove();
  }
  _0x54a3f4[_0x3d2186(_0x47f97f._0xfe78d2)] = _0x54a3f4[_0xc83609(_0x47f97f._0x551abc)];
}
function fmtRecTime(_0x388ce7) {
  const _0x144384 = {
    _0x25f365: 1739
  };
  const _0x55c4c7 = _0x54cfa6;
  const _0x362c00 = _0x54cfa6;
  const _0x11a1b3 = Math[_0x55c4c7(1739)](_0x388ce7 / 1000);
  return String(Math[_0x362c00(_0x144384._0x25f365)](_0x11a1b3 / 60))[_0x362c00(1208)](2, "0") + ":" + String(_0x11a1b3 % 60)[_0x362c00(1208)](2, "0");
}
async function refreshRecordPage() {
  renderRecSlots();
  await renderRunSlots();
  await renderScriptList();
  updateRecUi();
}
async function renderRecSlots() {
  const _0x3575e4 = {
    _0x199fb3: 1422,
    _0x3b832a: 1029,
    _0x4f2d4c: 2280
  };
  const _0x3193b7 = {
    _0x52ddca: 699,
    _0x5f0e17: 577,
    _0x542d18: 1774,
    _0x132a06: 1458,
    _0x146a15: 2875,
    _0x142f2e: 844,
    _0x2af1af: 1305
  };
  const _0x48b605 = _0x3ef6c5;
  const _0x4160d1 = _0x3ef6c5;
  const _0x32880d = $(_0x48b605(_0x3575e4._0x199fb3));
  const _0x4bf2c2 = recArm();
  let _0x3121a4 = _0x4bf2c2 ? await api[_0x4160d1(2380)][_0x4160d1(_0x3575e4._0x3b832a)](_0x4bf2c2[_0x4160d1(2847)]) : [];
  _0x3121a4 = [...new Set(_0x3121a4)][_0x48b605(_0x3575e4._0x4f2d4c)]((_0x312721, _0x20cd88) => (parseInt(_0x312721) || 0) - (parseInt(_0x20cd88) || 0) || _0x312721[_0x48b605(678)](_0x20cd88));
  _0x32880d[_0x4160d1(1198)] = "";
  _0x3121a4[_0x4160d1(3141)](_0xfd3ecc => {
    const _0x2f3dc7 = {
      _0x39dff1: 1140,
      _0x21f58c: 1900
    };
    const _0x6a47f5 = _0x48b605;
    const _0x45d936 = _0x48b605;
    const _0x444ec2 = document[_0x6a47f5(1156)](_0x45d936(2635));
    _0x444ec2[_0x45d936(_0x3193b7._0x52ddca)] = "button";
    _0x444ec2[_0x45d936(_0x3193b7._0x5f0e17)] = _0x45d936(1032) + (String(_0xfd3ecc) === String(state.slot) ? _0x45d936(_0x3193b7._0x542d18) : "");
    _0x444ec2[_0x45d936(1481)][_0x6a47f5(757)] = _0x45d936(1297);
    _0x444ec2[_0x45d936(1481)][_0x6a47f5(2082)] = _0x6a47f5(_0x3193b7._0x132a06);
    _0x444ec2[_0x45d936(3089)] = _0xfd3ecc;
    _0x444ec2[_0x6a47f5(_0x3193b7._0x146a15)](_0x45d936(_0x3193b7._0x142f2e), async () => {
      const _0x40140d = _0x45d936;
      const _0x57e416 = _0x45d936;
      if (!requireConnected()) {
        return;
      }
      if (state[_0x40140d(_0x2f3dc7._0x39dff1)][_0x57e416(1876)]) {
        toast(lang === "zh" ? _0x40140d(_0x2f3dc7._0x21f58c) : _0x57e416(2562), _0x57e416(656));
        return;
      }
      await applySlot(String(_0xfd3ecc));
      renderRecSlots();
      renderRunSlots();
    });
    _0x32880d[_0x6a47f5(_0x3193b7._0x2af1af)](_0x444ec2);
  });
}
async function renderRunSlots() {
  const _0x21bdba = {
    _0x3628e9: 2380,
    _0x3e0a04: 1029,
    _0x43e6cc: 2847,
    _0x2c6e9a: 2794
  };
  const _0xad4bad = {
    _0xa7f088: 577,
    _0x3f691d: 260,
    _0x42539c: 893,
    _0x187ed9: 420,
    _0x10da89: 2872,
    _0x140cef: 1059,
    _0x29b11d: 1506,
    _0x4c74ed: 1794,
    _0x3d6f2e: 372
  };
  const _0x351978 = _0x3ef6c5;
  const _0x3d9ab3 = _0x3ef6c5;
  const _0x5c2fe8 = $("#runSlots");
  const _0x5ae283 = recArm();
  let _0x2fd8ea = _0x5ae283 ? await api[_0x351978(_0x21bdba._0x3628e9)][_0x3d9ab3(_0x21bdba._0x3e0a04)](_0x5ae283[_0x351978(_0x21bdba._0x43e6cc)]) : [];
  _0x2fd8ea = [...new Set(_0x2fd8ea)][_0x351978(2280)]((_0x227069, _0x58a01c) => (parseInt(_0x227069) || 0) - (parseInt(_0x58a01c) || 0) || _0x227069[_0x351978(678)](_0x58a01c));
  _0x5c2fe8.innerHTML = "";
  if (!_0x2fd8ea[_0x3d9ab3(625)]) {
    _0x5c2fe8.innerHTML = _0x3d9ab3(_0x21bdba._0x2c6e9a) + (lang === "zh" ? "无机位" : _0x3d9ab3(2375)) + _0x3d9ab3(2705);
  }
  _0x2fd8ea[_0x351978(3141)](_0x18bb20 => {
    const _0x57ce69 = {
      _0x473d1d: 2872,
      _0x2f32d2: 2314,
      _0x140c49: 494
    };
    const _0x7fbb8c = _0x351978;
    const _0x264f39 = _0x351978;
    const _0x54ac76 = document[_0x7fbb8c(1156)]("label");
    _0x54ac76[_0x264f39(_0xad4bad._0xa7f088)] = _0x7fbb8c(_0xad4bad._0x3f691d) + (state[_0x264f39(_0xad4bad._0x42539c)].has(String(_0x18bb20)) ? " on" : "");
    _0x54ac76[_0x7fbb8c(1198)] = _0x7fbb8c(1821) + (state[_0x264f39(893)][_0x264f39(_0xad4bad._0x187ed9)](String(_0x18bb20)) ? _0x7fbb8c(_0xad4bad._0x10da89) : "") + _0x7fbb8c(_0xad4bad._0x140cef);
    _0x54ac76[_0x7fbb8c(_0xad4bad._0x29b11d)](_0x264f39(_0xad4bad._0x4c74ed))[_0x7fbb8c(3089)] = _0x18bb20;
    _0x54ac76[_0x7fbb8c(_0xad4bad._0x29b11d)](_0x264f39(_0xad4bad._0x3d6f2e))[_0x7fbb8c(2875)](_0x264f39(2006), _0x13dddf => {
      const _0x4e7735 = _0x7fbb8c;
      const _0x2d782a = _0x7fbb8c;
      if (_0x13dddf[_0x4e7735(2559)][_0x4e7735(_0x57ce69._0x473d1d)]) {
        state[_0x2d782a(893)].add(String(_0x18bb20));
      } else {
        state.runSlots[_0x4e7735(2313)](String(_0x18bb20));
      }
      _0x54ac76[_0x4e7735(_0x57ce69._0x2f32d2)][_0x2d782a(_0x57ce69._0x140c49)]("on", _0x13dddf[_0x4e7735(2559)][_0x2d782a(_0x57ce69._0x473d1d)]);
    });
    _0x5c2fe8[_0x7fbb8c(1305)](_0x54ac76);
  });
}
async function loadScripts() {
  const _0x5aa1e5 = {
    _0x1ee412: 914,
    _0x1cee4a: 1747,
    _0xfc1be7: 1747
  };
  const _0x38e3c8 = _0x54cfa6;
  const _0x407f1c = _0x54cfa6;
  const _0x3dfa89 = recArm();
  const _0x3d1a32 = _0x3dfa89 ? await api[_0x38e3c8(_0x5aa1e5._0x1ee412)].list(_0x3dfa89[_0x38e3c8(2847)]) : [];
  state[_0x407f1c(_0x5aa1e5._0x1cee4a)] = _0x3d1a32.filter(_0x322aca => !_0x322aca[_0x38e3c8(694)]);
  return state[_0x38e3c8(_0x5aa1e5._0xfc1be7)];
}
async function renderScriptList() {
  const _0x5802af = {
    _0x3d1da7: 1198,
    _0x340c22: 2794,
    _0x1e7576: 3141
  };
  const _0x5ba220 = {
    _0x3fc011: 577,
    _0x2bec6d: 1019,
    _0x5ea8ba: 420,
    _0x27bfd3: 2962,
    _0x438287: 1998,
    _0x5f2da1: 1878,
    _0x4cc193: 442,
    _0x50b995: 2050,
    _0x3419c1: 2022,
    _0x11c139: 1506,
    _0x4f5c8c: 3089,
    _0x4e9bb2: 1079,
    _0x706e48: 1506,
    _0x42c7c1: 2875,
    _0x57b67e: 844,
    _0x39d3b1: 2875,
    _0x1120f9: 844
  };
  const _0x4223c8 = {
    _0x8b87ac: 2847,
    _0x5bf363: 1019,
    _0x3d5332: 656,
    _0x22fe9e: 2572,
    _0x479b56: 3089,
    _0x2d52cf: 1051
  };
  const _0x23029a = _0x3ef6c5;
  const _0xe1a0a0 = _0x3ef6c5;
  const _0x48acb7 = await loadScripts();
  const _0x158efd = $("#scriptList");
  _0x158efd.innerHTML = "";
  if (!_0x48acb7[_0x23029a(625)]) {
    _0x158efd[_0x23029a(_0x5802af._0x3d1da7)] = _0xe1a0a0(_0x5802af._0x340c22) + (lang === "zh" ? "还没有脚本，点上方「新建」录制一个" : _0x23029a(2797)) + "</span>";
  }
  _0x48acb7[_0x23029a(_0x5802af._0x1e7576)](_0x292595 => {
    const _0x17466f = _0xe1a0a0;
    const _0x56b5a9 = _0xe1a0a0;
    const _0x1b4baa = document[_0x17466f(1156)]("div");
    _0x1b4baa[_0x56b5a9(_0x5ba220._0x3fc011)] = "rec-script-row" + (state[_0x17466f(_0x5ba220._0x2bec6d)][_0x17466f(_0x5ba220._0x5ea8ba)](_0x292595.id) ? _0x17466f(_0x5ba220._0x27bfd3) : "");
    const _0x2299a1 = new Date(_0x292595[_0x17466f(_0x5ba220._0x438287)] || _0x292595.createdAt || Date.now());
    const _0x391ca8 = _0x292595[_0x56b5a9(_0x5ba220._0x5f2da1)] + " " + (lang === "zh" ? "步" : _0x56b5a9(3045)) + " · #" + (_0x292595.recordSlot ?? "-") + " · " + String(_0x2299a1[_0x17466f(849)]() + 1)[_0x56b5a9(1208)](2, "0") + "-" + String(_0x2299a1.getDate())[_0x17466f(1208)](2, "0") + " " + String(_0x2299a1[_0x17466f(_0x5ba220._0x4cc193)]()).padStart(2, "0") + ":" + String(_0x2299a1[_0x17466f(_0x5ba220._0x50b995)]())[_0x17466f(1208)](2, "0");
    _0x1b4baa[_0x17466f(1198)] = _0x56b5a9(_0x5ba220._0x3419c1) + _0x391ca8 + "</span>\n      <span class=\"rs-acts\">\n        <button class=\"btn ghost\" data-act=\"edit\"></button>\n        <button class=\"btn ghost\" data-act=\"del\"></button>\n      </span>";
    _0x1b4baa[_0x17466f(_0x5ba220._0x11c139)](".rs-name")[_0x56b5a9(3089)] = _0x292595.name;
    _0x1b4baa[_0x17466f(1506)]("[data-act=\"edit\"]")[_0x17466f(3089)] = lang === "zh" ? "编辑" : _0x56b5a9(880);
    _0x1b4baa.querySelector("[data-act=\"del\"]")[_0x56b5a9(_0x5ba220._0x4f5c8c)] = lang === "zh" ? "删除" : _0x17466f(_0x5ba220._0x4e9bb2);
    _0x1b4baa[_0x17466f(_0x5ba220._0x706e48)]("[data-act=\"edit\"]")[_0x17466f(_0x5ba220._0x42c7c1)](_0x56b5a9(_0x5ba220._0x57b67e), () => openScriptEditor(_0x292595.id));
    const _0x264a6d = _0x1b4baa[_0x17466f(1506)](_0x17466f(460));
    _0x264a6d[_0x17466f(_0x5ba220._0x39d3b1)](_0x56b5a9(_0x5ba220._0x1120f9), async () => {
      const _0x5e5ba4 = _0x17466f;
      const _0x2daa81 = _0x17466f;
      if (_0x264a6d[_0x5e5ba4(1393)].sure === "1") {
        await api[_0x2daa81(914)][_0x5e5ba4(2116)](recArm()[_0x2daa81(_0x4223c8._0x8b87ac)], _0x292595.id);
        state[_0x2daa81(_0x4223c8._0x5bf363)][_0x2daa81(2313)](_0x292595.id);
        recLog(_0x2daa81(_0x4223c8._0x3d5332), (lang === "zh" ? _0x5e5ba4(3217) : _0x5e5ba4(2795)) + ": " + _0x292595[_0x5e5ba4(_0x4223c8._0x22fe9e)]);
        await renderScriptList();
        renderRunScriptChecks();
      } else {
        _0x264a6d[_0x5e5ba4(1393)].sure = "1";
        _0x264a6d[_0x5e5ba4(_0x4223c8._0x479b56)] = lang === "zh" ? _0x2daa81(_0x4223c8._0x2d52cf) : _0x2daa81(744);
        _0x264a6d[_0x5e5ba4(2314)].add(_0x2daa81(1675));
        setTimeout(() => {
          const _0x564408 = _0x5e5ba4;
          const _0x299421 = _0x5e5ba4;
          if (_0x264a6d[_0x564408(1496)]) {
            delete _0x264a6d[_0x564408(1393)][_0x299421(1109)];
            _0x264a6d.textContent = lang === "zh" ? "删除" : _0x299421(1079);
            _0x264a6d[_0x299421(2314)][_0x564408(2116)](_0x299421(1675));
          }
        }, 2600);
      }
    });
    _0x158efd[_0x56b5a9(1305)](_0x1b4baa);
  });
  renderRunScriptChecks();
}
function renderRunScriptChecks() {
  const _0x4e961f = {
    _0x6de4e7: 2973,
    _0x50b281: 1198,
    _0x12aade: 1198,
    _0x15cd55: 2705
  };
  const _0x21d4ff = {
    _0x465a3f: 1156,
    _0x82a9c: 577,
    _0x611b6d: 260,
    _0x334ffc: 1019,
    _0x5b05ca: 2572,
    _0x49a57b: 2782,
    _0xccbdb3: 1198,
    _0x5f4793: 1821,
    _0x4d8fbb: 2262,
    _0x4ba1ff: 372,
    _0x27211e: 2875,
    _0x2c6a4b: 1305
  };
  const _0x5b43a0 = {
    _0x5412ce: 2559,
    _0x1ca5cb: 2872,
    _0x589628: 1019,
    _0x29bef2: 2314,
    _0x45fef2: 494,
    _0x3135f9: 1747,
    _0x2d8c7d: 2872
  };
  const _0x20c543 = _0x3ef6c5;
  const _0x5953f4 = _0x3ef6c5;
  const _0x34fcae = $(_0x20c543(_0x4e961f._0x6de4e7));
  _0x34fcae[_0x5953f4(_0x4e961f._0x50b281)] = "";
  if (!state.scriptsCache[_0x20c543(625)]) {
    _0x34fcae[_0x5953f4(_0x4e961f._0x12aade)] = "<span class=\"rec-check-empty\">" + (lang === "zh" ? _0x5953f4(2778) : "No scripts") + _0x20c543(_0x4e961f._0x15cd55);
    return;
  }
  state[_0x5953f4(1747)][_0x5953f4(3141)](_0x377263 => {
    const _0x5e4234 = _0x20c543;
    const _0x4bb9f5 = _0x20c543;
    const _0x5eaa81 = document[_0x5e4234(_0x21d4ff._0x465a3f)]("label");
    _0x5eaa81[_0x5e4234(_0x21d4ff._0x82a9c)] = _0x5e4234(_0x21d4ff._0x611b6d) + (state[_0x5e4234(_0x21d4ff._0x334ffc)].has(_0x377263.id) ? " on" : "");
    _0x5eaa81.title = _0x377263[_0x5e4234(_0x21d4ff._0x5b05ca)] + _0x5e4234(_0x21d4ff._0x49a57b) + _0x377263.steps + " taps";
    _0x5eaa81[_0x4bb9f5(_0x21d4ff._0xccbdb3)] = _0x4bb9f5(_0x21d4ff._0x5f4793) + (state[_0x5e4234(_0x21d4ff._0x334ffc)][_0x5e4234(420)](_0x377263.id) ? _0x4bb9f5(2872) : "") + _0x4bb9f5(650);
    const _0x133eb4 = _0x5eaa81.querySelector(_0x4bb9f5(_0x21d4ff._0x4d8fbb));
    _0x133eb4[_0x4bb9f5(3089)] = _0x377263[_0x5e4234(_0x21d4ff._0x5b05ca)] + " (" + _0x377263[_0x5e4234(1878)] + ")";
    _0x5eaa81[_0x5e4234(1506)](_0x5e4234(_0x21d4ff._0x4ba1ff))[_0x5e4234(_0x21d4ff._0x27211e)](_0x5e4234(2006), _0x38b3e6 => {
      const _0x177f4e = _0x5e4234;
      const _0x28e4af = _0x5e4234;
      if (_0x38b3e6[_0x177f4e(_0x5b43a0._0x5412ce)][_0x177f4e(_0x5b43a0._0x1ca5cb)]) {
        state.runScripts[_0x28e4af(3005)](_0x377263.id);
      } else {
        state[_0x28e4af(_0x5b43a0._0x589628)].delete(_0x377263.id);
      }
      _0x5eaa81[_0x28e4af(_0x5b43a0._0x29bef2)][_0x177f4e(_0x5b43a0._0x45fef2)]("on", _0x38b3e6[_0x28e4af(2559)].checked);
      const _0x404ae0 = $$("#scriptList .rec-script-row")[state[_0x28e4af(_0x5b43a0._0x3135f9)][_0x28e4af(2270)](_0x377263)];
      if (_0x404ae0) {
        _0x404ae0[_0x28e4af(2314)][_0x28e4af(_0x5b43a0._0x45fef2)](_0x28e4af(2986), _0x38b3e6[_0x177f4e(2559)][_0x28e4af(_0x5b43a0._0x2d8c7d)]);
      }
    });
    _0x34fcae[_0x4bb9f5(_0x21d4ff._0x2c6a4b)](_0x5eaa81);
  });
}
function updateRecUi() {
  const _0x514816 = {
    _0x4ef8bf: 809,
    _0x30f4e4: 2308,
    _0x2972f6: 2646,
    _0x451f7a: 787,
    _0x1fb01b: 1506,
    _0x2197f4: 2314,
    _0x25cffc: 2536,
    _0x37d655: 2314,
    _0x3f348f: 3089,
    _0x1e51aa: 2852,
    _0x1c584f: 2253,
    _0x527d07: 969,
    _0x1d8df9: 787,
    _0x400a86: 625,
    _0x3a91e4: 1257,
    _0x2daddd: 1260,
    _0x35c94f: 3089,
    _0x5e1200: 2074
  };
  const _0x4e026e = _0x3ef6c5;
  const _0x241726 = _0x3ef6c5;
  const _0x381b75 = state.rec;
  const _0x3c082f = _0x381b75.active;
  $(_0x4e026e(_0x514816._0x4ef8bf))[_0x4e026e(2308)] = _0x3c082f;
  $(_0x241726(1228))[_0x4e026e(_0x514816._0x30f4e4)] = !_0x3c082f;
  $(_0x241726(_0x514816._0x2972f6))[_0x4e026e(2308)] = _0x3c082f;
  $("#btnRecSave").disabled = _0x3c082f || !_0x381b75[_0x4e026e(_0x514816._0x451f7a)][_0x4e026e(625)];
  const _0x4d4241 = $("#recBadge");
  const _0x205b42 = _0x4d4241[_0x241726(_0x514816._0x1fb01b)](_0x4e026e(2084));
  $("#rStage")[_0x4e026e(_0x514816._0x2197f4)][_0x241726(494)](_0x241726(_0x514816._0x25cffc), _0x3c082f);
  _0x4d4241[_0x4e026e(_0x514816._0x37d655)][_0x241726(494)](_0x4e026e(1078), _0x3c082f);
  _0x205b42[_0x241726(_0x514816._0x3f348f)] = _0x3c082f ? lang === "zh" ? _0x4e026e(_0x514816._0x1e51aa) + (_0x381b75[_0x4e026e(_0x514816._0x1c584f)] === "dbl" ? _0x241726(_0x514816._0x527d07) : "") + _0x241726(2782) + _0x381b75[_0x4e026e(_0x514816._0x1d8df9)][_0x4e026e(_0x514816._0x400a86)] : _0x4e026e(_0x514816._0x3a91e4) + (_0x381b75[_0x241726(2253)] === _0x241726(_0x514816._0x2daddd) ? _0x4e026e(968) : "") + _0x241726(2782) + _0x381b75[_0x241726(_0x514816._0x451f7a)][_0x241726(_0x514816._0x400a86)] : _0x381b75[_0x241726(787)].length ? lang === "zh" ? _0x241726(895) + _0x381b75.buffer[_0x241726(625)] + " 点" : _0x381b75[_0x241726(787)][_0x4e026e(_0x514816._0x400a86)] + " taps captured" : lang === "zh" ? "空闲" : _0x241726(3144);
  $(_0x4e026e(1777))[_0x241726(_0x514816._0x35c94f)] = (lang === "zh" ? "动作" : _0x4e026e(_0x514816._0x5e1200)) + ": " + _0x381b75.buffer.length;
}
function startRecording() {
  const _0x4c6606 = {
    _0x45f905: 2553,
    _0x3e7019: 1522,
    _0xf9bd15: 787,
    _0x922799: 1782,
    _0x54a62b: 2878,
    _0x5a42fd: 947,
    _0x2e0490: 1949,
    _0x1801c7: 1988,
    _0x42e5ca: 2770,
    _0x2846b4: 792,
    _0x121edb: 2976,
    _0x44fa3d: 1920,
    _0x4b258c: 985,
    _0x2a0e7c: 985,
    _0x5dd41a: 2505
  };
  const _0x5dcf7a = _0x3ef6c5;
  const _0x2de4dc = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  if (!state.slot) {
    toast(lang === "zh" ? _0x5dcf7a(_0x4c6606._0x45f905) : _0x2de4dc(_0x4c6606._0x3e7019), _0x2de4dc(656));
    return;
  }
  const _0x24439c = state.rec;
  _0x24439c.active = true;
  _0x24439c[_0x5dcf7a(_0x4c6606._0xf9bd15)] = [];
  _0x24439c[_0x2de4dc(_0x4c6606._0x922799)] = null;
  _0x24439c[_0x2de4dc(2363)] = Date[_0x5dcf7a(_0x4c6606._0x54a62b)]();
  _0x24439c[_0x2de4dc(_0x4c6606._0x5a42fd)] = 0;
  if (!$(_0x2de4dc(_0x4c6606._0x2e0490))[_0x5dcf7a(1988)].trim()) {
    $(_0x2de4dc(1949))[_0x5dcf7a(_0x4c6606._0x1801c7)] = (lang === "zh" ? "脚本" : _0x2de4dc(_0x4c6606._0x42e5ca)) + "_" + new Date()[_0x5dcf7a(1806)](_0x2de4dc(2631), {
      hour12: false
    }).replace(/[\/:\s]/g, "")[_0x5dcf7a(_0x4c6606._0x2846b4)](4);
  }
  if (_0x24439c[_0x5dcf7a(2976)]) {
    clearInterval(_0x24439c[_0x5dcf7a(_0x4c6606._0x121edb)]);
  }
  _0x24439c[_0x5dcf7a(_0x4c6606._0x121edb)] = setInterval(() => {
    const _0x2f0ec1 = _0x5dcf7a;
    const _0x1fe855 = _0x5dcf7a;
    $(_0x2f0ec1(2954))[_0x1fe855(3089)] = fmtRecTime(Date.now() - _0x24439c[_0x2f0ec1(2363)]);
  }, 250);
  $(_0x2de4dc(1321))[_0x2de4dc(1198)] = "";
  recLog(_0x5dcf7a(_0x4c6606._0x44fa3d), lang === "zh" ? "开始录制（机位 #" + state[_0x5dcf7a(_0x4c6606._0x4b258c)] + "）— 在画面上点击手机屏幕" : "recording started on slot #" + state[_0x5dcf7a(_0x4c6606._0x2a0e7c)] + _0x5dcf7a(_0x4c6606._0x5dd41a));
  updateRecUi();
}
function stopRecording() {
  const _0x4ca684 = {
    _0x4746ae: 1140,
    _0x42b070: 1876,
    _0x54c466: 2976,
    _0x532c28: 1314,
    _0x165c39: 1369
  };
  const _0x117abb = _0x54cfa6;
  const _0x2a9369 = _0x54cfa6;
  const _0x4c683b = state[_0x117abb(_0x4ca684._0x4746ae)];
  if (!_0x4c683b[_0x117abb(1876)]) {
    return;
  }
  _0x4c683b[_0x2a9369(_0x4ca684._0x42b070)] = false;
  if (_0x4c683b[_0x117abb(2976)]) {
    clearInterval(_0x4c683b.timer);
    _0x4c683b[_0x2a9369(_0x4ca684._0x54c466)] = null;
  }
  recLog("ok", lang === "zh" ? _0x2a9369(_0x4ca684._0x532c28) + _0x4c683b[_0x117abb(787)][_0x2a9369(625)] + _0x117abb(1047) : _0x2a9369(_0x4ca684._0x165c39) + _0x4c683b.buffer[_0x117abb(625)] + _0x117abb(2277));
  updateRecUi();
}
async function saveRecording() {
  const _0x2e243b = {
    _0x3a3ad3: 2590,
    _0x3f86b4: 656,
    _0x22dd15: 1459,
    _0x5a92e5: 985,
    _0x26d01a: 2220,
    _0xed61e2: 2572,
    _0x101e54: 1878,
    _0x865d95: 625,
    _0xf4776: 2954
  };
  const _0x620a2d = _0x54cfa6;
  const _0x41cb58 = _0x54cfa6;
  const _0x3868e6 = state[_0x620a2d(1140)];
  if (_0x3868e6[_0x41cb58(1876)]) {
    toast(lang === "zh" ? _0x41cb58(_0x2e243b._0x3a3ad3) : "Stop recording first", _0x620a2d(656));
    return;
  }
  if (!_0x3868e6[_0x620a2d(787)][_0x41cb58(625)]) {
    toast(lang === "zh" ? "没有点击记录" : _0x620a2d(988), _0x620a2d(_0x2e243b._0x3f86b4));
    return;
  }
  const _0x243a1b = recArm();
  if (!_0x243a1b) {
    return;
  }
  const _0x5c33bf = $(_0x620a2d(1949))[_0x41cb58(1988)][_0x620a2d(2334)]() || _0x620a2d(1696) + Date[_0x620a2d(2878)]();
  const _0xed9118 = await api[_0x41cb58(914)][_0x41cb58(_0x2e243b._0x22dd15)](_0x243a1b[_0x41cb58(2847)], {
    name: _0x5c33bf,
    recordSlot: state[_0x41cb58(_0x2e243b._0x5a92e5)] ? parseInt(state.slot) : null,
    resW: state[_0x620a2d(_0x2e243b._0x26d01a)],
    resH: state.resH,
    steps: _0x3868e6.buffer
  });
  recLog("ok", lang === "zh" ? "脚本已保存：" + _0xed9118[_0x41cb58(_0x2e243b._0xed61e2)] + "（" + _0xed9118[_0x620a2d(_0x2e243b._0x101e54)][_0x41cb58(625)] + _0x41cb58(2474) : _0x41cb58(725) + _0xed9118[_0x41cb58(2572)] + " (" + _0xed9118[_0x620a2d(1878)][_0x41cb58(_0x2e243b._0x865d95)] + _0x620a2d(3077));
  toast(lang === "zh" ? _0x41cb58(2799) + _0xed9118[_0x41cb58(2572)] : "Saved: " + _0xed9118[_0x620a2d(2572)], "ok", 3000);
  _0x3868e6[_0x41cb58(787)] = [];
  $(_0x620a2d(_0x2e243b._0xf4776))[_0x41cb58(3089)] = _0x620a2d(1875);
  updateRecUi();
  await renderScriptList();
}
$(_0x54cfa6(2646))[_0x54cfa6(2875)](_0x54cfa6(844), () => {
  const _0x2fb1d1 = {
    _0x21dd5b: 1140,
    _0x39fe42: 1875,
    _0x56b157: 1949,
    _0x3346dd: 526,
    _0x390376: 1466
  };
  const _0x31a4d7 = _0x54cfa6;
  const _0x21dbac = _0x54cfa6;
  if (state[_0x31a4d7(_0x2fb1d1._0x21dd5b)].active) {
    return;
  }
  state[_0x31a4d7(1140)][_0x31a4d7(787)] = [];
  $("#recTime")[_0x21dbac(3089)] = _0x21dbac(_0x2fb1d1._0x39fe42);
  $(_0x21dbac(1949)).value = "";
  $(_0x21dbac(_0x2fb1d1._0x56b157))[_0x21dbac(1527)]();
  updateRecUi();
  recLog(_0x31a4d7(1920), lang === "zh" ? _0x31a4d7(_0x2fb1d1._0x3346dd) : _0x21dbac(_0x2fb1d1._0x390376));
});
$("#btnRecStart")[_0x3ef6c5(2875)](_0x54cfa6(844), startRecording);
$(_0x54cfa6(1228)).addEventListener("click", stopRecording);
$(_0x3ef6c5(2408))[_0x54cfa6(2875)](_0x3ef6c5(844), saveRecording);
$$(_0x54cfa6(1263))[_0x54cfa6(3141)](_0x3afe1b => {
  const _0x592251 = {
    _0x2ce374: 2253,
    _0x25ff78: 1393,
    _0x44dd02: 1955,
    _0x8206bf: 1263,
    _0x5976bd: 3141,
    _0x161256: 1920
  };
  const _0x12aec7 = _0x3ef6c5;
  const _0x38b343 = _0x3ef6c5;
  _0x3afe1b[_0x12aec7(2875)](_0x38b343(844), () => {
    const _0x37f5fd = _0x38b343;
    const _0x596770 = _0x38b343;
    state.rec[_0x37f5fd(_0x592251._0x2ce374)] = _0x3afe1b[_0x37f5fd(_0x592251._0x25ff78)][_0x37f5fd(_0x592251._0x2ce374)] || _0x596770(_0x592251._0x44dd02);
    $$(_0x37f5fd(_0x592251._0x8206bf))[_0x596770(_0x592251._0x5976bd)](_0x588293 => _0x588293[_0x37f5fd(2314)][_0x37f5fd(494)](_0x596770(1876), _0x588293 === _0x3afe1b));
    if (state.rec[_0x37f5fd(1876)]) {
      recLog(_0x37f5fd(_0x592251._0x161256), state[_0x37f5fd(1140)].mode === "dbl" ? lang === "zh" ? _0x37f5fd(1111) : _0x37f5fd(1826) : lang === "zh" ? _0x37f5fd(1847) : _0x37f5fd(2920));
    }
  });
});
const rCanvasEl = $(_0x54cfa6(1919));
if (rCanvasEl) {
  const rEvt = _0x53acef => {
    const _0x3151d8 = {
      _0x2da35b: 1785
    };
    const _0x301a6a = _0x3ef6c5;
    const _0x197d90 = _0x3ef6c5;
    const _0x22ffec = rCanvasEl.getBoundingClientRect();
    return {
      x: (_0x53acef[_0x301a6a(514)] - _0x22ffec[_0x301a6a(2192)]) / _0x22ffec[_0x197d90(1906)] * rCanvasEl[_0x197d90(1906)],
      y: (_0x53acef[_0x301a6a(_0x3151d8._0x2da35b)] - _0x22ffec[_0x197d90(1301)]) / _0x22ffec.height * rCanvasEl[_0x197d90(757)]
    };
  };
  const SWIPE_DIST = 12;
  const dist2 = (_0x4230bc, _0x1368b2) => Math.hypot(_0x4230bc.x - _0x1368b2.x, _0x4230bc.y - _0x1368b2.y);
  const rToCfg = _0x5623a3 => state[_0x54cfa6(350)] ? {
    x: Math[_0x54cfa6(2312)]((1 - _0x5623a3.y / rCanvasEl[_0x54cfa6(757)]) * state[_0x3ef6c5(2220)]),
    y: Math[_0x54cfa6(2312)](_0x5623a3.x / rCanvasEl.width * state[_0x54cfa6(1749)])
  } : canvasToCfg(_0x5623a3, rCanvasEl);
  rCanvasEl[_0x3ef6c5(2875)](_0x3ef6c5(2657), _0x443c5b => {
    const _0x1cac08 = {
      _0x488e6a: 1280,
      _0x813b11: 3133
    };
    const _0x1184db = _0x54cfa6;
    const _0x5056c0 = _0x54cfa6;
    const _0x4ae943 = rToCfg(rEvt(_0x443c5b));
    $("#rPxLabel").textContent = _0x1184db(_0x1cac08._0x488e6a) + _0x4ae943.x + ", " + _0x4ae943.y + ")";
    const _0x506ede = state[_0x5056c0(1140)][_0x1184db(1782)];
    if (_0x506ede) {
      _0x506ede[_0x5056c0(_0x1cac08._0x813b11)] = _0x4ae943;
      if (dist2(_0x4ae943, _0x506ede) > SWIPE_DIST) {
        _0x506ede.moved = true;
      }
    }
  });
  rCanvasEl[_0x54cfa6(2875)](_0x54cfa6(2240), () => {
    const _0xa3f5e9 = {
      _0x9a1797: 2212,
      _0x48fb49: 3089
    };
    const _0x3ecc8f = _0x3ef6c5;
    const _0x23de1b = _0x3ef6c5;
    $(_0x3ecc8f(_0xa3f5e9._0x9a1797))[_0x3ecc8f(_0xa3f5e9._0x48fb49)] = _0x3ecc8f(3234);
  });
  rCanvasEl[_0x54cfa6(2875)](_0x3ef6c5(3029), _0x1769c3 => {
    const _0xf12bc6 = {
      _0x17554c: 1782
    };
    const _0x5c3ee9 = _0x3ef6c5;
    const _0x2b9de0 = _0x3ef6c5;
    if (_0x1769c3[_0x5c3ee9(2635)] !== 0) {
      return;
    }
    if (!requireConnected()) {
      return;
    }
    if (state.rec[_0x5c3ee9(_0xf12bc6._0x17554c)]) {
      return;
    }
    const _0x3dce40 = rToCfg(rEvt(_0x1769c3));
    const _0x32b9f6 = state[_0x2b9de0(1140)];
    _0x32b9f6[_0x5c3ee9(_0xf12bc6._0x17554c)] = {
      x: _0x3dce40.x,
      y: _0x3dce40.y,
      ts: Date[_0x5c3ee9(2878)](),
      cur: _0x3dce40,
      moved: false
    };
    updateRecUi();
  });
  rCanvasEl[_0x3ef6c5(2875)](_0x3ef6c5(1265), async _0x391455 => {
    const _0x1a397b = {
      _0x1f0cfe: 1782,
      _0x3f7422: 1140,
      _0x4d8d9c: 2207,
      _0x514882: 2878,
      _0x491a40: 883,
      _0x5ba433: 2762,
      _0x3cebbd: 774,
      _0x8aa50f: 262,
      _0x5155b5: 774,
      _0x390ae6: 1140,
      _0x484b6f: 1260,
      _0x48507f: 787,
      _0x2e9861: 625,
      _0x3b357b: 2456,
      _0x235bfc: 625,
      _0x47cd99: 890,
      _0x18f1b3: 228,
      _0xa671a9: 2762,
      _0x1e76f9: 949
    };
    const _0x213578 = _0x54cfa6;
    const _0x3eb068 = _0x54cfa6;
    const _0x502202 = state.rec[_0x213578(_0x1a397b._0x1f0cfe)];
    if (!_0x502202 || _0x391455.button !== 0) {
      return;
    }
    state[_0x213578(_0x1a397b._0x3f7422)][_0x213578(1782)] = null;
    const _0x24b698 = rToCfg(rEvt(_0x391455));
    const _0x3fc05f = state.rec;
    const _0x4b9a8b = state[_0x213578(1140)].active;
    const _0x14dcfb = _0x4b9a8b && _0x3fc05f[_0x213578(947)] ? Math[_0x213578(1203)](0, _0x502202.ts - _0x3fc05f[_0x213578(947)]) : 0;
    if (_0x502202[_0x3eb068(2880)] && dist2(_0x24b698, _0x502202) > SWIPE_DIST) {
      const _0x15f2ca = await run(_0x3eb068(_0x1a397b._0x4d8d9c), {
        sx: _0x502202.x,
        sy: _0x502202.y,
        ex: _0x24b698.x,
        ey: _0x24b698.y
      });
      if (_0x15f2ca === null) {
        updateRecUi();
        return;
      }
      if (_0x4b9a8b) {
        _0x3fc05f[_0x3eb068(947)] = _0x502202.ts;
        _0x3fc05f[_0x3eb068(787)].push({
          x: _0x502202.x,
          y: _0x502202.y,
          x2: _0x24b698.x,
          y2: _0x24b698.y,
          swipe: true,
          dur: Math[_0x3eb068(1203)](200, Math[_0x213578(2751)](3000, Date[_0x213578(_0x1a397b._0x514882)]() - _0x502202.ts)),
          delay: _0x14dcfb
        });
        recLog("tap", "#" + _0x3fc05f.buffer[_0x3eb068(625)] + " " + (lang === "zh" ? "滑动" : _0x3eb068(_0x1a397b._0x491a40)) + _0x3eb068(_0x1a397b._0x5ba433) + _0x502202.x + "," + _0x502202.y + ")→(" + _0x24b698.x + "," + _0x24b698.y + _0x213578(_0x1a397b._0x3cebbd) + (_0x3fc05f[_0x3eb068(787)].length > 1 ? _0x3eb068(351) + (_0x14dcfb / 1000)[_0x3eb068(379)](2) + "s" : ""));
      } else {
        recLog(_0x213578(1955), (lang === "zh" ? _0x213578(_0x1a397b._0x8aa50f) : "swipe (not recording)") + "  (" + _0x502202.x + "," + _0x502202.y + ")→(" + _0x24b698.x + "," + _0x24b698.y + _0x213578(_0x1a397b._0x5155b5));
      }
      updateRecUi();
      await run(_0x213578(949), {});
      return;
    }
    const _0x31acb3 = await run("tap", {
      px: _0x502202.x,
      py: _0x502202.y
    });
    if (_0x31acb3 === null) {
      updateRecUi();
      return;
    }
    if (_0x4b9a8b) {
      _0x3fc05f[_0x3eb068(947)] = _0x502202.ts;
      if (state[_0x3eb068(_0x1a397b._0x390ae6)][_0x213578(2253)] === _0x3eb068(_0x1a397b._0x484b6f)) {
        await new Promise(_0x3f8669 => setTimeout(_0x3f8669, 130));
        await run(_0x213578(1955), {
          px: _0x502202.x,
          py: _0x502202.y
        });
        _0x3fc05f[_0x213578(787)].push({
          x: _0x502202.x,
          y: _0x502202.y,
          delay: _0x14dcfb,
          dbl: true
        });
        recLog("tap", "#" + _0x3fc05f[_0x213578(_0x1a397b._0x48507f)][_0x213578(_0x1a397b._0x2e9861)] + " " + (lang === "zh" ? "双击" : "double-tap") + _0x3eb068(2762) + _0x502202.x + ", " + _0x502202.y + _0x3eb068(774));
      } else {
        _0x3fc05f[_0x3eb068(_0x1a397b._0x48507f)][_0x213578(_0x1a397b._0x3b357b)]({
          x: _0x502202.x,
          y: _0x502202.y,
          delay: _0x14dcfb
        });
        recLog("tap", "#" + _0x3fc05f.buffer[_0x3eb068(_0x1a397b._0x235bfc)] + _0x213578(_0x1a397b._0x5ba433) + _0x502202.x + ", " + _0x502202.y + _0x3eb068(774) + (_0x3fc05f[_0x213578(787)][_0x213578(625)] > 1 ? "  +" + (_0x14dcfb / 1000).toFixed(2) + "s" : ""));
      }
    } else {
      recLog("tap", (lang === "zh" ? _0x213578(_0x1a397b._0x47cd99) : _0x213578(_0x1a397b._0x18f1b3)) + _0x213578(_0x1a397b._0xa671a9) + _0x502202.x + ", " + _0x502202.y + ") px");
    }
    updateRecUi();
    await run(_0x3eb068(_0x1a397b._0x1e76f9), {});
  });
  rCanvasEl[_0x3ef6c5(2875)]("pointercancel", () => {
    const _0x3489c7 = {
      _0x57b3a2: 1140
    };
    const _0x5e77ea = _0x3ef6c5;
    state[_0x5e77ea(_0x3489c7._0x57b3a2)].pending = null;
    updateRecUi();
  });
  $(_0x54cfa6(433))[_0x54cfa6(2875)]("click", () => {
    const _0x46669d = {
      _0xf71a3e: 660,
      _0x47d699: 2421
    };
    const _0x2c4b27 = _0x54cfa6;
    const _0x5485a3 = _0x54cfa6;
    state[_0x2c4b27(350)] = !state[_0x5485a3(350)];
    localStorage[_0x2c4b27(_0x46669d._0xf71a3e)](_0x5485a3(_0x46669d._0x47d699), state.recLandscape ? "1" : "0");
    applyRecordOrientation();
    updateRecUi();
  });
}
$(_0x54cfa6(2786))[_0x54cfa6(2875)](_0x3ef6c5(844), async () => {
  const _0x300c1b = {
    _0x47c099: 1221,
    _0x154f7f: 656,
    _0x3369f6: 914,
    _0x2ce4a8: 3166,
    _0x101a28: 2847,
    _0x2e2912: 752,
    _0x46d93d: 2456,
    _0x22ffa1: 625,
    _0x4d9d02: 1326,
    _0x5d73f9: 2786,
    _0x2af356: 2173,
    _0x54c2d6: 985,
    _0x5c1bb: 2637,
    _0x4beee3: 2825,
    _0x1b9f22: 1145,
    _0x157349: 1140,
    _0x498270: 2572,
    _0x492a2e: 1640,
    _0x6552ce: 1878,
    _0x36f0d8: 2066,
    _0x5a8f30: 2981,
    _0x448e83: 1025,
    _0x28ef79: 2380,
    _0x409f7a: 2542,
    _0x2726c4: 2786,
    _0x349a15: 2308,
    _0x2c0173: 2867
  };
  const _0xdd6cc9 = _0x54cfa6;
  const _0x633e87 = _0x54cfa6;
  if (!requireConnected()) {
    return;
  }
  const _0x233384 = recArm();
  const _0x40304c = [...state[_0xdd6cc9(893)]][_0x633e87(2280)]((_0x1f3fd8, _0x5ecbc7) => (parseInt(_0x1f3fd8) || 0) - (parseInt(_0x5ecbc7) || 0) || _0x1f3fd8[_0x633e87(678)](_0x5ecbc7));
  const _0x4bd436 = state.scriptsCache[_0x633e87(_0x300c1b._0x47c099)](_0x2dd3d8 => _0x2dd3d8.id)[_0x633e87(1113)](_0x391b39 => state.runScripts[_0x633e87(420)](_0x391b39));
  if (!_0x40304c[_0xdd6cc9(625)]) {
    toast(lang === "zh" ? _0x633e87(2101) : _0xdd6cc9(2918), _0x633e87(_0x300c1b._0x154f7f));
    return;
  }
  if (!_0x4bd436.length) {
    toast(lang === "zh" ? "请勾选至少一个脚本" : "Select at least one script", _0x633e87(656));
    return;
  }
  const _0x1c3954 = [];
  for (const _0x5e0924 of _0x4bd436) {
    const _0x3f36b6 = await api[_0x633e87(_0x300c1b._0x3369f6)][_0x633e87(_0x300c1b._0x2ce4a8)](_0x233384[_0xdd6cc9(_0x300c1b._0x101a28)], _0x5e0924);
    if (_0x3f36b6 && Array[_0xdd6cc9(_0x300c1b._0x2e2912)](_0x3f36b6[_0xdd6cc9(1878)]) && _0x3f36b6[_0xdd6cc9(1878)].length) {
      _0x1c3954[_0xdd6cc9(_0x300c1b._0x46d93d)](_0x3f36b6);
    }
  }
  if (!_0x1c3954[_0x633e87(_0x300c1b._0x22ffa1)]) {
    toast(lang === "zh" ? "脚本为空" : "Selected scripts are empty", _0xdd6cc9(656));
    return;
  }
  state[_0xdd6cc9(_0x300c1b._0x4d9d02)] = true;
  $(_0x633e87(_0x300c1b._0x5d73f9)).disabled = true;
  $(_0xdd6cc9(_0x300c1b._0x2af356))[_0xdd6cc9(2308)] = false;
  const _0x3c892f = state.slot;
  let _0x1a15a7 = false;
  try {
    for (const _0x38a913 of _0x40304c) {
      if (state.rec[_0x633e87(2981)]) {
        break;
      }
      state[_0x633e87(1025)] = await api[_0xdd6cc9(2380)].reload(_0x233384[_0x633e87(2847)], _0x38a913);
      state[_0x633e87(_0x300c1b._0x54c2d6)] = _0x38a913;
      renderRecSlots();
      const _0x4859fe = state[_0x633e87(1025)][_0x633e87(2273)];
      if (Array[_0x633e87(_0x300c1b._0x2e2912)](_0x4859fe) && (_0x4859fe[0] > 0 || _0x4859fe[1] > 0)) {
        await run(_0x633e87(_0x300c1b._0x5c1bb), {
          x: _0x4859fe[0],
          y: _0x4859fe[1]
        });
      }
      recLog("info", lang === "zh" ? _0xdd6cc9(865) + _0x38a913 + _0x633e87(_0x300c1b._0x4beee3) : _0x633e87(_0x300c1b._0x1b9f22) + _0x38a913 + " start");
      for (const _0x475eaa of _0x1c3954) {
        if (state[_0x633e87(_0x300c1b._0x157349)].abortRun) {
          _0x1a15a7 = true;
          break;
        }
        recLog("info", lang === "zh" ? "  执行脚本：" + _0x475eaa[_0xdd6cc9(_0x300c1b._0x498270)] + "（" + _0x475eaa[_0x633e87(1878)][_0xdd6cc9(625)] + " 步）" : _0xdd6cc9(303) + _0x475eaa[_0x633e87(2572)] + " (" + _0x475eaa[_0xdd6cc9(1878)] + ")");
        const _0x5366d2 = await run(_0xdd6cc9(_0x300c1b._0x492a2e), {
          steps: _0x475eaa[_0x633e87(_0x300c1b._0x6552ce)],
          speed: state.runSpeed
        });
        if (_0x5366d2 === null) {
          _0x1a15a7 = true;
          break;
        }
        recLog("ok", lang === "zh" ? "  ✓ " + _0x475eaa[_0xdd6cc9(_0x300c1b._0x498270)] + _0xdd6cc9(2525) + _0x5366d2.ran + _0x633e87(2474) : _0x633e87(_0x300c1b._0x36f0d8) + _0x475eaa.name + " done (" + _0x5366d2[_0x633e87(1331)] + ")");
        await run(_0xdd6cc9(949), {});
      }
      if (_0x1a15a7 || state.rec.abortRun) {
        break;
      }
    }
  } finally {
    state[_0x633e87(1140)][_0x633e87(_0x300c1b._0x5a8f30)] = false;
    if (_0x3c892f) {
      state[_0xdd6cc9(_0x300c1b._0x448e83)] = await api[_0x633e87(_0x300c1b._0x28ef79)][_0xdd6cc9(_0x300c1b._0x409f7a)](_0x233384[_0xdd6cc9(_0x300c1b._0x101a28)], _0x3c892f);
      state[_0xdd6cc9(985)] = _0x3c892f;
      renderRecSlots();
    }
    state[_0x633e87(_0x300c1b._0x4d9d02)] = false;
    $(_0x633e87(_0x300c1b._0x2726c4)).disabled = false;
    $("#btnRunAbort")[_0xdd6cc9(_0x300c1b._0x349a15)] = true;
    recLog(_0x1a15a7 ? _0x633e87(656) : "ok", _0x1a15a7 ? lang === "zh" ? _0xdd6cc9(_0x300c1b._0x2c0173) : _0xdd6cc9(481) : lang === "zh" ? _0xdd6cc9(2961) : "all done");
  }
});
$(_0x3ef6c5(2173))[_0x54cfa6(2875)](_0x54cfa6(844), async () => {
  const _0x1c2182 = {
    _0x4d150e: 1140,
    _0x36bed3: 2981,
    _0x1e12a7: 500,
    _0x2af7bb: 2645,
    _0x1268d3: 447
  };
  const _0xe664c2 = _0x3ef6c5;
  const _0x44d3dc = _0x3ef6c5;
  state[_0xe664c2(_0x1c2182._0x4d150e)][_0xe664c2(_0x1c2182._0x36bed3)] = true;
  await api.arm[_0x44d3dc(_0x1c2182._0x1e12a7)]("stop", {});
  recLog(_0x44d3dc(656), lang === "zh" ? _0x44d3dc(_0x1c2182._0x2af7bb) : _0x44d3dc(_0x1c2182._0x1268d3));
});
$$(_0x54cfa6(1852))[_0x3ef6c5(3141)](_0x50e92f => {
  const _0xc9cdd3 = {
    _0x654b19: 2329
  };
  const _0x416f70 = _0x54cfa6;
  const _0x273d7e = _0x54cfa6;
  _0x50e92f[_0x416f70(2875)](_0x416f70(844), () => {
    const _0x4967e5 = _0x416f70;
    const _0x17d7fe = _0x416f70;
    state.runSpeed = Number(_0x50e92f.dataset[_0x4967e5(_0xc9cdd3._0x654b19)]) || 1;
    $$("#speedSeg .seg-btn")[_0x17d7fe(3141)](_0x150e7e => _0x150e7e[_0x17d7fe(2314)][_0x4967e5(494)](_0x17d7fe(1876), _0x150e7e === _0x50e92f));
  });
});
$("#btnMgrNew")[_0x3ef6c5(2875)]("click", () => {
  const _0x557bc9 = {
    _0x2cc3f8: 844,
    _0x32d62a: 891
  };
  const _0x4d24c5 = _0x54cfa6;
  const _0x3a9982 = _0x54cfa6;
  $("#btnRecNew")[_0x4d24c5(_0x557bc9._0x2cc3f8)]();
  $(_0x4d24c5(1949))[_0x3a9982(2339)]({
    behavior: _0x4d24c5(1300),
    block: _0x4d24c5(_0x557bc9._0x32d62a)
  });
});
let seEditingId = null;
let seCreatedAt = null;
let seEditingSteps = null;
function seTypeLabel(_0x2db6dd) {
  const _0xc63c1 = {
    _0x5e3efe: 1260,
    _0xd3c8b6: 722,
    _0x45fc16: 1337
  };
  const _0x1442e1 = _0x3ef6c5;
  const _0x594be7 = _0x3ef6c5;
  if (_0x2db6dd === _0x1442e1(_0xc63c1._0x5e3efe)) {
    if (lang === "zh") {
      return "双击";
    } else {
      return _0x594be7(_0xc63c1._0xd3c8b6);
    }
  } else if (_0x2db6dd === _0x1442e1(883)) {
    if (lang === "zh") {
      return "滑动";
    } else {
      return _0x594be7(1612);
    }
  } else if (lang === "zh") {
    return "点击";
  } else {
    return _0x594be7(_0xc63c1._0x45fc16);
  }
}
function seRowHtml(_0x4f3bcc, _0x4663cd) {
  const _0x462b72 = {
    _0x2b3036: 883,
    _0x325d4d: 1260,
    _0x273073: 3137,
    _0x4fa18d: 1955,
    _0x25b9e3: 1955,
    _0x31560f: 2890
  };
  const _0x4f9ce6 = _0x3ef6c5;
  const _0x11d905 = _0x3ef6c5;
  const _0x52473b = _0x4f3bcc.swipe ? _0x4f9ce6(_0x462b72._0x2b3036) : _0x4f3bcc.dbl ? _0x4f9ce6(_0x462b72._0x325d4d) : _0x4f9ce6(1955);
  const _0x497191 = _0x52473b !== _0x4f9ce6(_0x462b72._0x2b3036) ? _0x4f9ce6(2308) : "";
  return _0x4f9ce6(_0x462b72._0x273073) + (_0x4663cd + 1) + _0x4f9ce6(2010) + (_0x52473b === _0x4f9ce6(_0x462b72._0x4fa18d) ? "selected" : "") + ">" + seTypeLabel(_0x4f9ce6(_0x462b72._0x25b9e3)) + _0x11d905(2900) + (_0x52473b === "dbl" ? "selected" : "") + ">" + seTypeLabel("dbl") + _0x11d905(2224) + (_0x52473b === _0x11d905(883) ? _0x11d905(1508) : "") + ">" + seTypeLabel("swipe") + _0x11d905(1985) + _0x4f3bcc.x + "\" /></td>\n    <td><input type=\"number\" data-f=\"y\" value=\"" + _0x4f3bcc.y + _0x11d905(1450) + (_0x4f3bcc.x2 ?? "") + "\" " + _0x497191 + _0x4f9ce6(_0x462b72._0x31560f) + (_0x4f3bcc.y2 ?? "") + "\" " + _0x497191 + _0x4f9ce6(2763) + _0x4f3bcc[_0x11d905(1101)] + _0x4f9ce6(538) + (lang === "zh" ? "删除" : _0x4f9ce6(2313)) + _0x4f9ce6(1328);
}
function seBindRow(_0x3ab217) {
  const _0x3d1125 = {
    _0x41e1df: 564,
    _0x40ea18: 2875,
    _0x4c4e30: 1506,
    _0x458eac: 844
  };
  const _0x15918c = {
    _0x3fe25e: 3089
  };
  const _0x4018a9 = {
    _0x34f2ef: 1506,
    _0x357c79: 1657,
    _0x283682: 2112,
    _0x3dd1ff: 2308
  };
  const _0x49100c = _0x3ef6c5;
  const _0x287eb2 = _0x3ef6c5;
  _0x3ab217.querySelector(_0x49100c(_0x3d1125._0x41e1df))[_0x49100c(_0x3d1125._0x40ea18)](_0x49100c(2006), _0x19b107 => {
    const _0x5200ae = _0x49100c;
    const _0x4e3b1e = _0x49100c;
    const _0x58ba52 = _0x19b107.target[_0x5200ae(1988)] === _0x4e3b1e(883);
    _0x3ab217[_0x5200ae(_0x4018a9._0x34f2ef)](_0x5200ae(_0x4018a9._0x357c79))[_0x4e3b1e(2308)] = !_0x58ba52;
    _0x3ab217[_0x4e3b1e(1506)](_0x5200ae(_0x4018a9._0x283682))[_0x5200ae(_0x4018a9._0x3dd1ff)] = !_0x58ba52;
  });
  _0x3ab217[_0x287eb2(_0x3d1125._0x4c4e30)](".se-del").addEventListener(_0x49100c(_0x3d1125._0x458eac), () => {
    const _0x24ffe0 = _0x287eb2;
    const _0x2039b7 = _0x287eb2;
    _0x3ab217[_0x24ffe0(2116)]();
    $$(_0x24ffe0(1200)).forEach((_0x4a8c39, _0x3fa5c4) => {
      const _0x7cde64 = _0x24ffe0;
      _0x4a8c39[_0x7cde64(_0x15918c._0x3fe25e)] = _0x3fa5c4 + 1;
    });
  });
}
function renderSeRows(_0x5b645c) {
  const _0x184982 = {
    _0x38fd00: 666,
    _0x30c41e: 3141
  };
  const _0x4dbc5b = _0x54cfa6;
  const _0xdbb902 = _0x54cfa6;
  $("#seTbody")[_0x4dbc5b(1198)] = _0x5b645c[_0x4dbc5b(1221)]((_0xdccf94, _0x5f408d) => seRowHtml(_0xdccf94, _0x5f408d))[_0xdbb902(1579)]("");
  $$(_0x4dbc5b(_0x184982._0x38fd00))[_0xdbb902(_0x184982._0x30c41e)](seBindRow);
}
async function openScriptEditor(_0x3d40b4) {
  const _0x1563f4 = {
    _0x58746d: 2764,
    _0xdd845: 1558,
    _0x41db51: 3089,
    _0xe60ddb: 2314,
    _0x250a3c: 1225
  };
  const _0x2594e3 = _0x3ef6c5;
  const _0x286dd8 = _0x3ef6c5;
  const _0x2ac71b = recArm();
  let _0x2ef491 = [];
  if (_0x3d40b4) {
    const _0x4b7197 = await api[_0x2594e3(914)].read(_0x2ac71b.uniqueId, _0x3d40b4);
    if (!_0x4b7197) {
      return;
    }
    seEditingId = _0x3d40b4;
    seCreatedAt = _0x4b7197[_0x286dd8(_0x1563f4._0x58746d)] || null;
    seEditingSteps = _0x4b7197[_0x2594e3(1878)];
    $(_0x286dd8(_0x1563f4._0xdd845))[_0x2594e3(1988)] = _0x4b7197[_0x2594e3(2572)];
    _0x2ef491 = _0x4b7197[_0x2594e3(1878)];
  } else {
    seEditingId = null;
    seCreatedAt = null;
    seEditingSteps = null;
    $(_0x2594e3(_0x1563f4._0xdd845))[_0x286dd8(1988)] = "";
  }
  $("#seErr")[_0x2594e3(_0x1563f4._0x41db51)] = "";
  renderSeRows(_0x2ef491.length ? _0x2ef491 : [{
    x: 0,
    y: 0,
    delay: 0
  }]);
  $(_0x2594e3(853))[_0x2594e3(_0x1563f4._0xe60ddb)][_0x2594e3(3005)](_0x286dd8(_0x1563f4._0x250a3c));
}
$(_0x54cfa6(2940))[_0x54cfa6(2875)]("click", () => {
  const _0x15bdcc = {
    _0xd151f: 666,
    _0x40684a: 1506,
    _0x25563c: 2221,
    _0x4502d1: 1988,
    _0x14516c: 2804,
    _0xd27294: 625
  };
  const _0x2f4ec7 = _0x54cfa6;
  const _0xb8c142 = _0x54cfa6;
  const _0x106ba8 = $$(_0x2f4ec7(_0x15bdcc._0xd151f));
  const _0xe99e24 = _0x106ba8[_0xb8c142(625)] ? +_0x106ba8[_0x106ba8[_0x2f4ec7(625)] - 1][_0x2f4ec7(_0x15bdcc._0x40684a)](_0xb8c142(_0x15bdcc._0x25563c))[_0x2f4ec7(_0x15bdcc._0x4502d1)] || 0 : 0;
  $(_0x2f4ec7(1835))[_0xb8c142(_0x15bdcc._0x14516c)]("beforeend", seRowHtml({
    x: 0,
    y: 0,
    delay: _0xe99e24
  }, _0x106ba8[_0x2f4ec7(_0x15bdcc._0xd27294)]));
  seBindRow($(_0xb8c142(1784)));
});
$("#seCancel")[_0x3ef6c5(2875)](_0x54cfa6(844), () => $(_0x3ef6c5(853)).classList.remove(_0x54cfa6(1225)));
$(_0x3ef6c5(853)).addEventListener("click", _0x235f3f => {
  const _0xae331f = {
    _0x4e1d70: 2314,
    _0x313aa4: 1225
  };
  const _0xf2bf97 = _0x54cfa6;
  const _0xb99917 = _0x54cfa6;
  if (_0x235f3f[_0xf2bf97(2559)].id === _0xf2bf97(1286)) {
    $(_0xb99917(853))[_0xb99917(_0xae331f._0x4e1d70)].remove(_0xf2bf97(_0xae331f._0x313aa4));
  }
});
$(_0x54cfa6(1693)).addEventListener(_0x54cfa6(844), async () => {
  const _0x257061 = {
    _0x3834a1: 1976,
    _0x47736c: 3089,
    _0x4c394e: 1143,
    _0xbb53d: 3089,
    _0x2768be: 1749,
    _0x5bd466: 914,
    _0x11e09c: 853,
    _0x56f20e: 1444,
    _0x29785c: 2572
  };
  const _0xed1b6 = {
    _0x18d90d: 1506,
    _0x548195: 1965,
    _0x130556: 1988,
    _0x4a27c8: 1203,
    _0x113b07: 883,
    _0x569893: 752,
    _0x240c97: 2112,
    _0x3c1363: 1988,
    _0x38c86c: 1260
  };
  const _0x5e5660 = _0x54cfa6;
  const _0x3a8932 = _0x54cfa6;
  const _0x8abd10 = recArm();
  const _0xbcf844 = $(_0x5e5660(1558)).value[_0x3a8932(2334)]();
  if (!_0xbcf844) {
    $(_0x5e5660(_0x257061._0x3834a1))[_0x3a8932(_0x257061._0x47736c)] = lang === "zh" ? _0x3a8932(_0x257061._0x4c394e) : "name required";
    return;
  }
  const _0x521daf = $$(_0x5e5660(666))[_0x5e5660(1221)]((_0x1f2de6, _0x3d271e) => {
    const _0x161081 = _0x3a8932;
    const _0x146411 = _0x3a8932;
    const _0x2fa46b = _0x1f2de6[_0x161081(1506)](_0x146411(564))[_0x146411(1988)];
    const _0x2797b7 = {
      x: parseInt(_0x1f2de6[_0x146411(_0xed1b6._0x18d90d)](_0x146411(_0xed1b6._0x548195))[_0x146411(1988)], 10) || 0,
      y: parseInt(_0x1f2de6[_0x161081(1506)](_0x146411(1793))[_0x161081(_0xed1b6._0x130556)], 10) || 0,
      delay: Math[_0x146411(_0xed1b6._0x4a27c8)](0, parseInt(_0x1f2de6[_0x161081(1506)](_0x146411(2221))[_0x161081(1988)], 10) || 0)
    };
    if (_0x2fa46b === _0x161081(_0xed1b6._0x113b07)) {
      const _0x4fd94e = Array[_0x161081(_0xed1b6._0x569893)](seEditingSteps) && seEditingSteps[_0x3d271e] ? seEditingSteps[_0x3d271e] : {};
      return {
        ..._0x2797b7,
        swipe: true,
        x2: parseInt(_0x1f2de6[_0x146411(1506)](_0x161081(1657))[_0x161081(_0xed1b6._0x130556)], 10) || 0,
        y2: parseInt(_0x1f2de6.querySelector(_0x146411(_0xed1b6._0x240c97))[_0x146411(_0xed1b6._0x3c1363)], 10) || 0,
        dur: _0x4fd94e[_0x161081(2493)] || 500
      };
    }
    if (_0x2fa46b === _0x161081(_0xed1b6._0x38c86c)) {
      return {
        ..._0x2797b7,
        dbl: true
      };
    }
    return _0x2797b7;
  });
  if (!_0x521daf[_0x3a8932(625)]) {
    $("#seErr")[_0x5e5660(_0x257061._0xbb53d)] = lang === "zh" ? "至少需要一个步骤" : _0x5e5660(1274);
    return;
  }
  const _0x47fd09 = {
    name: _0xbcf844,
    steps: _0x521daf,
    recordSlot: state[_0x5e5660(985)] ? parseInt(state[_0x3a8932(985)]) : null,
    resW: state.resW,
    resH: state[_0x3a8932(_0x257061._0x2768be)]
  };
  if (seEditingId) {
    _0x47fd09.id = seEditingId;
    _0x47fd09[_0x3a8932(2764)] = seCreatedAt || undefined;
  }
  const _0x17d5ad = await api[_0x3a8932(_0x257061._0x5bd466)].write(_0x8abd10.uniqueId, _0x47fd09);
  $(_0x5e5660(_0x257061._0x11e09c))[_0x3a8932(2314)][_0x5e5660(2116)](_0x5e5660(1225));
  recLog("ok", lang === "zh" ? _0x5e5660(_0x257061._0x56f20e) + _0x17d5ad[_0x3a8932(_0x257061._0x29785c)] : _0x3a8932(2528) + _0x17d5ad[_0x3a8932(2572)]);
  toast(lang === "zh" ? "保存成功" : _0x3a8932(1388), "ok", 2000);
  await renderScriptList();
});
Object[_0x3ef6c5(2012)](state, {
  mk: {
    making: false,
    steps: [],
    pending: null,
    timer: null,
    startedAt: 0,
    lastTs: 0,
    editingId: null
  },
  mkSlotsSel: null,
  mkRunSlots: new Set(),
  mkRunScripts: new Set(),
  mkScriptsCache: [],
  mkLandscape: localStorage[_0x3ef6c5(2670)]("ap_maker_landscape") === "1",
  mkRegion: _0x3ef6c5(1042),
  mkRunning: false,
  mkCancel: false,
  mkFoundRect: null,
  _mkMulti: false
});
function mkArm() {
  return recArm();
}
function mkLog(_0x31162e, _0x52d19b) {
  const _0x3b4b48 = {
    _0x1fd261: 506,
    _0x35778a: 1611,
    _0x5950c5: 2469,
    _0x4340a6: 1853,
    _0x2f4c40: 3089,
    _0x38780e: 499,
    _0x4ce78a: 628,
    _0x293bac: 1897
  };
  const _0x3086da = _0x3ef6c5;
  const _0xaf4ff7 = _0x3ef6c5;
  const _0x3afd13 = $(_0x3086da(_0x3b4b48._0x1fd261));
  if (!_0x3afd13) {
    return;
  }
  const _0x200c10 = document[_0x3086da(1156)](_0x3086da(_0x3b4b48._0x35778a));
  _0x200c10.className = _0xaf4ff7(1520) + (["warn", _0xaf4ff7(1601), "ok", "tap"].includes(_0x31162e) ? _0x31162e : "info");
  const _0x4baa0b = new Date().toTimeString().slice(0, 8);
  _0x200c10[_0x3086da(1198)] = _0xaf4ff7(_0x3b4b48._0x5950c5) + _0x4baa0b + _0x3086da(_0x3b4b48._0x4340a6);
  _0x200c10.querySelector(".m")[_0x3086da(_0x3b4b48._0x2f4c40)] = _0x52d19b;
  _0x3afd13[_0xaf4ff7(1305)](_0x200c10);
  while (_0x3afd13.children.length > 300) {
    _0x3afd13[_0xaf4ff7(_0x3b4b48._0x38780e)].remove();
  }
  _0x3afd13[_0xaf4ff7(_0x3b4b48._0x4ce78a)] = _0x3afd13[_0xaf4ff7(_0x3b4b48._0x293bac)];
}
let mkSidSeq = 0;
function mkSid() {
  const _0x30a0e7 = {
    _0x57f116: 2878,
    _0x156372: 2405
  };
  const _0x24ae8f = _0x3ef6c5;
  const _0x49bc46 = _0x3ef6c5;
  return "s" + Date[_0x24ae8f(_0x30a0e7._0x57f116)]()[_0x24ae8f(_0x30a0e7._0x156372)](36) + (mkSidSeq++)[_0x24ae8f(_0x30a0e7._0x156372)](36);
}
function ensureStepIds(_0x4cec65) {
  const _0x18e1f9 = {
    _0x4a9429: 752,
    _0x400ef7: 250,
    _0xd7be7d: 971
  };
  (_0x4cec65 || []).forEach(_0x53211c => {
    const _0x56ea77 = _0xf086;
    const _0x54a99a = _0xf086;
    if (!_0x53211c[_0x56ea77(370)]) {
      _0x53211c[_0x56ea77(370)] = mkSid();
    }
    if (Array[_0x56ea77(_0x18e1f9._0x4a9429)](_0x53211c[_0x54a99a(_0x18e1f9._0x400ef7)])) {
      ensureStepIds(_0x53211c[_0x56ea77(250)]);
    }
    if (Array[_0x56ea77(752)](_0x53211c[_0x54a99a(999)])) {
      ensureStepIds(_0x53211c[_0x56ea77(999)]);
    }
    if (Array.isArray(_0x53211c[_0x54a99a(971)])) {
      ensureStepIds(_0x53211c[_0x54a99a(_0x18e1f9._0xd7be7d)]);
    }
  });
  return _0x4cec65;
}
function mkPickStart(_0x4ed588, _0x368cac) {
  const _0xc7668f = {
    _0x514b45: 720,
    _0x102578: 3133,
    _0x1b8c5f: 2552
  };
  return new Promise(_0x138114 => {
    const _0x594fe2 = _0xf086;
    const _0x5b5f1b = _0xf086;
    if (mkPickState.resolve) {
      mkPickState[_0x594fe2(720)](null);
    }
    mkPickState[_0x594fe2(2253)] = _0x4ed588;
    mkPickState[_0x594fe2(_0xc7668f._0x514b45)] = _0x138114;
    mkPickState[_0x5b5f1b(1787)] = null;
    mkPickState[_0x594fe2(_0xc7668f._0x102578)] = null;
    mkPickState.moved = false;
    const _0x2fe2a3 = $(_0x5b5f1b(1053));
    if (_0x2fe2a3) {
      _0x2fe2a3[_0x594fe2(2314)][_0x594fe2(3005)](_0x5b5f1b(1279));
    }
    const _0x129250 = $("#mkBanner");
    if (_0x129250) {
      _0x129250.textContent = _0x368cac || "";
      _0x129250[_0x5b5f1b(1481)][_0x594fe2(_0xc7668f._0x1b8c5f)] = _0x5b5f1b(1394);
    }
  });
}
function mkPickFinish(_0x4ab743) {
  const _0x48f24d = {
    _0x131731: 2253,
    _0x46e061: 720,
    _0x5843e5: 1787,
    _0x117220: 3133,
    _0x19159f: 2314,
    _0x33c75f: 1481
  };
  const _0x378e76 = _0x3ef6c5;
  const _0x2a789e = _0x3ef6c5;
  const _0x5013b1 = mkPickState.resolve;
  mkPickState[_0x378e76(_0x48f24d._0x131731)] = null;
  mkPickState[_0x378e76(_0x48f24d._0x46e061)] = null;
  mkPickState[_0x378e76(_0x48f24d._0x5843e5)] = null;
  mkPickState[_0x378e76(_0x48f24d._0x117220)] = null;
  const _0x18aacb = $(_0x378e76(1053));
  if (_0x18aacb) {
    _0x18aacb[_0x2a789e(_0x48f24d._0x19159f)].remove(_0x2a789e(1279));
  }
  const _0x140655 = $(_0x2a789e(1332));
  if (_0x140655) {
    _0x140655[_0x378e76(_0x48f24d._0x33c75f)][_0x378e76(2552)] = "";
  }
  if (_0x5013b1) {
    _0x5013b1(_0x4ab743 || null);
  }
}
function mkPickPoint(_0x241c78) {
  const _0x533783 = {
    _0x1f224e: 2404
  };
  const _0x51ed73 = _0x3ef6c5;
  return mkPickStart(_0x51ed73(_0x533783._0x1f224e), _0x241c78);
}
function mkPickRect(_0x5bbb0c) {
  const _0x8ead47 = _0x54cfa6;
  return mkPickStart(_0x8ead47(454), _0x5bbb0c);
}
function mkPickSwipe(_0x5389fb) {
  const _0x1b0eae = _0x3ef6c5;
  return mkPickStart(_0x1b0eae(883), _0x5389fb);
}
function mkGetFrameData() {
  const _0x15041b = {
    _0x5101b1: 1952,
    _0x449c3d: 2642,
    _0x11c40d: 757,
    _0x56644a: 1906
  };
  const _0x57cc59 = _0x3ef6c5;
  const _0x4bc7c6 = _0x3ef6c5;
  if (!state[_0x57cc59(_0x15041b._0x5101b1)] || !video[_0x4bc7c6(1479)]) {
    return null;
  }
  const _0x5a7623 = mkGetFrameData._cv || (mkGetFrameData[_0x4bc7c6(3016)] = document[_0x4bc7c6(1156)](_0x57cc59(2359)));
  _0x5a7623.width = state[_0x57cc59(2220)];
  _0x5a7623[_0x4bc7c6(757)] = state[_0x4bc7c6(1749)];
  const _0x3aa2f9 = _0x5a7623[_0x4bc7c6(1509)]("2d", {
    willReadFrequently: true
  });
  _0x3aa2f9[_0x57cc59(3034)](1, 0, 0, 1, 0, 0);
  _0x3aa2f9.fillStyle = _0x4bc7c6(_0x15041b._0x449c3d);
  _0x3aa2f9.fillRect(0, 0, _0x5a7623.width, _0x5a7623[_0x4bc7c6(_0x15041b._0x11c40d)]);
  _0x3aa2f9[_0x57cc59(1405)](_0x5a7623.width, 0);
  _0x3aa2f9.rotate(Math.PI / 2);
  _0x3aa2f9.drawImage(video, 0, 0, _0x5a7623[_0x4bc7c6(757)], _0x5a7623[_0x4bc7c6(1906)]);
  _0x3aa2f9[_0x57cc59(3034)](1, 0, 0, 1, 0, 0);
  return _0x3aa2f9[_0x57cc59(2164)](0, 0, _0x5a7623[_0x4bc7c6(_0x15041b._0x56644a)], _0x5a7623[_0x57cc59(_0x15041b._0x11c40d)]);
}
async function mkCaptureTemplate(_0x33ffcc) {
  const _0x1f9faa = {
    _0x5b8322: 656,
    _0x22fcc2: 1156,
    _0x538f6a: 1906,
    _0x5e3bb7: 757,
    _0x409c93: 1509,
    _0x27ff69: 1156,
    _0x56f9c4: 1313,
    _0x1946fc: 2068
  };
  const _0x56db78 = _0x3ef6c5;
  const _0x5b99dc = _0x3ef6c5;
  const _0x145734 = mkGetFrameData();
  if (!_0x145734) {
    toast(lang === "zh" ? _0x56db78(1045) : _0x56db78(2829), _0x56db78(_0x1f9faa._0x5b8322));
    return null;
  }
  const _0x3393fd = document[_0x5b99dc(_0x1f9faa._0x22fcc2)]("canvas");
  _0x3393fd[_0x56db78(_0x1f9faa._0x538f6a)] = _0x145734[_0x5b99dc(1906)];
  _0x3393fd[_0x5b99dc(_0x1f9faa._0x5e3bb7)] = _0x145734[_0x56db78(757)];
  _0x3393fd[_0x56db78(_0x1f9faa._0x409c93)]("2d").putImageData(_0x145734, 0, 0);
  const _0x4c8672 = document[_0x56db78(_0x1f9faa._0x27ff69)](_0x5b99dc(2359));
  _0x4c8672[_0x5b99dc(_0x1f9faa._0x538f6a)] = _0x33ffcc.w;
  _0x4c8672[_0x5b99dc(_0x1f9faa._0x5e3bb7)] = _0x33ffcc.h;
  _0x4c8672[_0x56db78(1509)]("2d")[_0x56db78(_0x1f9faa._0x56f9c4)](_0x3393fd, _0x33ffcc.x, _0x33ffcc.y, _0x33ffcc.w, _0x33ffcc.h, 0, 0, _0x33ffcc.w, _0x33ffcc.h);
  return _0x4c8672[_0x56db78(_0x1f9faa._0x1946fc)](_0x5b99dc(1984));
}
let mkWorker = null;
let mkWorkerSeq = 0;
const mkPendingMatch = new Map();
function mkMatcherEnsure() {
  const _0x3adc1e = {
    _0x4fca68: 2405,
    _0x471165: 2477,
    _0x30d223: 2434,
    _0x4cabfb: 2063
  };
  const _0x816288 = {
    _0x45cb7f: 1665,
    _0x4ee8c3: 2072
  };
  const _0x38c9c4 = {
    _0x498107: 919
  };
  const _0x41ce40 = _0x54cfa6;
  const _0x2149f4 = _0x54cfa6;
  if (mkWorker) {
    return mkWorker;
  }
  if (!window[_0x41ce40(509)]) {
    throw new Error(_0x2149f4(2087));
  }
  const _0x3453cc = "(" + window.MK_MATCHER_BODY[_0x41ce40(_0x3adc1e._0x4fca68)]() + _0x2149f4(_0x3adc1e._0x471165);
  const _0x261a33 = new Blob([_0x3453cc], {
    type: _0x41ce40(_0x3adc1e._0x30d223)
  });
  mkWorker = new Worker(URL[_0x2149f4(_0x3adc1e._0x4cabfb)](_0x261a33));
  mkWorker.onmessage = _0x46acc4 => {
    const _0xe7d893 = _0x2149f4;
    const _0x2b3e54 = _0x2149f4;
    const _0x193697 = _0x46acc4[_0xe7d893(2885)] || {};
    const _0x42e56c = mkPendingMatch[_0x2b3e54(_0x38c9c4._0x498107)](_0x193697.id);
    if (!_0x42e56c) {
      return;
    }
    mkPendingMatch[_0xe7d893(2313)](_0x193697.id);
    if (_0x193697.ok) {
      _0x42e56c[_0xe7d893(418)](_0x193697[_0x2b3e54(1327)]);
    } else {
      _0x42e56c.rej(new Error(_0x193697[_0x2b3e54(1601)] || _0x2b3e54(259)));
    }
  };
  mkWorker.onerror = _0x1119ce => {
    const _0x255a86 = _0x41ce40;
    const _0x424835 = _0x41ce40;
    const _0x1f49ae = new Error(_0x255a86(2898) + (_0x1119ce[_0x424835(_0x816288._0x45cb7f)] || _0x424835(1601)));
    mkPendingMatch.forEach(_0x55f2f8 => _0x55f2f8[_0x255a86(533)](_0x1f49ae));
    mkPendingMatch[_0x424835(_0x816288._0x4ee8c3)]();
  };
  return mkWorker;
}
function mkMatch(_0x484799, _0x3c2c05, _0x480c3c, _0x56bb06) {
  const _0x395031 = {
    _0x5e973b: 3095,
    _0x5d4baf: 1083,
    _0x198515: 787
  };
  return new Promise((_0x112b77, _0x98dd8e) => {
    const _0x3fe488 = _0xf086;
    const _0x2ac82d = _0xf086;
    try {
      const _0x2fbba2 = mkMatcherEnsure();
      const _0x12e673 = ++mkWorkerSeq;
      mkPendingMatch.set(_0x12e673, {
        res: _0x112b77,
        rej: _0x98dd8e
      });
      _0x2fbba2.postMessage({
        id: _0x12e673,
        cmd: _0x3fe488(_0x395031._0x5e973b),
        buf: _0x484799.data[_0x3fe488(787)],
        w: _0x484799.width,
        h: _0x484799[_0x3fe488(757)],
        tplBuf: _0x3c2c05[_0x2ac82d(_0x395031._0x5d4baf)],
        tw: _0x3c2c05.w,
        th: _0x3c2c05.h,
        threshold: _0x480c3c,
        region: _0x56bb06 || null
      }, [_0x484799.data[_0x3fe488(_0x395031._0x198515)]]);
    } catch (_0x270bf0) {
      _0x98dd8e(_0x270bf0);
    }
  });
}
const mkTplGrayCache = new Map();
async function mkTplGray(_0x408c8e) {
  const _0x3d470c = {
    _0x1046f9: 2359,
    _0x377714: 2688,
    _0x4eec9f: 757,
    _0x180743: 3200,
    _0x423df8: 1509,
    _0x4e6833: 2164,
    _0x1ca307: 1906,
    _0x50d912: 1906,
    _0x5c77b7: 2575,
    _0x427059: 2930,
    _0x392628: 1988
  };
  const _0x18dd2a = {
    _0x988611: 888
  };
  const _0x9a5a3a = _0x3ef6c5;
  const _0x286740 = _0x3ef6c5;
  if (!_0x408c8e) {
    return null;
  }
  const _0x3cd1df = mkTplGrayCache[_0x9a5a3a(919)](_0x408c8e);
  if (_0x3cd1df) {
    return _0x3cd1df;
  }
  const _0xade6ed = new Image();
  await new Promise((_0x2cabd1, _0x4062d2) => {
    const _0x592cb3 = _0x9a5a3a;
    const _0x2ab31f = _0x9a5a3a;
    _0xade6ed[_0x592cb3(2300)] = _0x2cabd1;
    _0xade6ed[_0x592cb3(_0x18dd2a._0x988611)] = () => _0x4062d2(new Error(_0x2ab31f(391)));
    _0xade6ed.src = _0x408c8e;
  });
  const _0x94f9fb = document.createElement(_0x9a5a3a(_0x3d470c._0x1046f9));
  _0x94f9fb[_0x286740(1906)] = _0xade6ed[_0x286740(_0x3d470c._0x377714)];
  _0x94f9fb[_0x9a5a3a(_0x3d470c._0x4eec9f)] = _0xade6ed[_0x286740(_0x3d470c._0x180743)];
  const _0x416ab0 = _0x94f9fb[_0x286740(_0x3d470c._0x423df8)]("2d");
  _0x416ab0.drawImage(_0xade6ed, 0, 0);
  const _0x443862 = _0x416ab0[_0x286740(_0x3d470c._0x4e6833)](0, 0, _0x94f9fb[_0x286740(_0x3d470c._0x1ca307)], _0x94f9fb[_0x286740(757)]);
  const _0x4ad816 = new Float32Array(_0x94f9fb[_0x9a5a3a(_0x3d470c._0x50d912)] * _0x94f9fb[_0x9a5a3a(_0x3d470c._0x4eec9f)]);
  for (let _0x5f0c17 = 0, _0x478fd5 = 0; _0x5f0c17 < _0x4ad816.length; _0x5f0c17++, _0x478fd5 += 4) {
    _0x4ad816[_0x5f0c17] = _0x443862[_0x9a5a3a(2885)][_0x478fd5] * 0.299 + _0x443862.data[_0x478fd5 + 1] * 0.587 + _0x443862[_0x286740(2885)][_0x478fd5 + 2] * 0.114;
  }
  const _0x113b3a = {
    gray: _0x4ad816,
    w: _0x94f9fb[_0x9a5a3a(1906)],
    h: _0x94f9fb[_0x9a5a3a(757)]
  };
  mkTplGrayCache.set(_0x408c8e, _0x113b3a);
  if (mkTplGrayCache[_0x286740(_0x3d470c._0x5c77b7)] > 40) {
    mkTplGrayCache[_0x9a5a3a(2313)](mkTplGrayCache[_0x286740(_0x3d470c._0x427059)]()[_0x286740(2803)]()[_0x286740(_0x3d470c._0x392628)]);
  }
  return _0x113b3a;
}
let mkVisionChain = Promise[_0x3ef6c5(720)]();
function mkVision(_0x154843) {
  const _0x3a32e0 = {
    _0x3a9297: 250
  };
  const _0x3206f9 = _0x54cfa6;
  const _0x27072a = mkVisionChain.then(_0x154843);
  mkVisionChain = _0x27072a[_0x3206f9(_0x3a32e0._0x3a9297)](() => {}, () => {});
  return _0x27072a;
}
async function mkFindOnce(_0x1ab9f8) {
  const _0x3bf6c6 = _0x3ef6c5;
  const _0x5bbf23 = _0x3ef6c5;
  const _0x4f7770 = mkGetFrameData();
  if (!_0x4f7770) {
    throw new Error(lang === "zh" ? _0x3bf6c6(2649) : "camera is off");
  }
  const _0x5c6c59 = await mkTplGray(_0x1ab9f8.tpl);
  if (!_0x5c6c59) {
    return null;
  }
  const _0x5f20b3 = await mkMatch(_0x4f7770, _0x5c6c59, _0x1ab9f8.threshold, _0x1ab9f8[_0x3bf6c6(568)] || null);
  if (_0x5f20b3) {
    return {
      found: true,
      ..._0x5f20b3
    };
  } else {
    return null;
  }
}
async function mkFindLoop(_0x4cc633, _0x18b967) {
  const _0x41d5cd = {
    _0x1b8f9b: 2878,
    _0x41a394: 1203,
    _0x41ea9e: 820,
    _0x1a464e: 455,
    _0x179942: 384
  };
  const _0x4deac7 = _0x3ef6c5;
  const _0xfbb62 = _0x3ef6c5;
  const _0x365a92 = Date[_0x4deac7(_0x41d5cd._0x1b8f9b)]();
  const _0x2ea9fc = Math[_0xfbb62(_0x41d5cd._0x41a394)](0, Number(_0x4cc633[_0x4deac7(_0x41d5cd._0x41ea9e)]) || 0);
  const _0x579ec5 = Math[_0x4deac7(1203)](300, Number(_0x4cc633[_0x4deac7(_0x41d5cd._0x1a464e)]) || 800);
  while (true) {
    _0x18b967[_0xfbb62(_0x41d5cd._0x179942)]();
    let _0x283469 = null;
    let _0x1dd9d6 = null;
    try {
      _0x283469 = await mkVision(() => mkFindOnce(_0x4cc633));
    } catch (_0x1b7c0c) {
      _0x1dd9d6 = _0x1b7c0c;
    }
    if (_0x1dd9d6 && _0x1dd9d6[_0x4deac7(2572)] === _0xfbb62(836)) {
      throw _0x1dd9d6;
    }
    if (_0x283469) {
      return _0x283469;
    }
    if (Date[_0x4deac7(_0x41d5cd._0x1b8f9b)]() - _0x365a92 >= _0x2ea9fc) {
      return null;
    }
    await mkSleep(_0x579ec5, _0x18b967);
  }
}
async function mkOcrRegion(_0x176bf9) {
  const _0x4b55cd = {
    _0x3e5d53: 752,
    _0x14bb19: 625,
    _0x33cc19: 2359,
    _0x427cd6: 2094,
    _0x45ce45: 1313,
    _0x7af98: 1906,
    _0x3a60dc: 2068,
    _0x7e987a: 2722
  };
  const _0xeb625d = _0x3ef6c5;
  const _0x584734 = _0x3ef6c5;
  const _0x592b5c = mkGetFrameData();
  if (!_0x592b5c) {
    throw new Error(lang === "zh" ? "摄像头未开启" : "camera is off");
  }
  let _0x41a11f = 0;
  let _0xda708e = 0;
  let _0x662d56 = _0x592b5c[_0xeb625d(1906)];
  let _0x3b27f1 = _0x592b5c[_0x584734(757)];
  if (Array[_0xeb625d(_0x4b55cd._0x3e5d53)](_0x176bf9) && _0x176bf9[_0x584734(_0x4b55cd._0x14bb19)] === 4 && _0x176bf9[2] > 0 && _0x176bf9[3] > 0) {
    _0x41a11f = Math[_0xeb625d(1203)](0, _0x176bf9[0] | 0);
    _0xda708e = Math.max(0, _0x176bf9[1] | 0);
    _0x662d56 = Math[_0xeb625d(2751)](_0x592b5c[_0xeb625d(1906)] - _0x41a11f, _0x176bf9[2] | 0);
    _0x3b27f1 = Math[_0xeb625d(2751)](_0x592b5c[_0x584734(757)] - _0xda708e, _0x176bf9[3] | 0);
    if (_0x662d56 < 4 || _0x3b27f1 < 4) {
      return {
        text: "",
        words: []
      };
    }
  }
  const _0x2182d1 = document[_0xeb625d(1156)](_0x584734(_0x4b55cd._0x33cc19));
  _0x2182d1[_0x584734(1906)] = _0x592b5c[_0x584734(1906)];
  _0x2182d1[_0xeb625d(757)] = _0x592b5c.height;
  _0x2182d1[_0x584734(1509)]("2d").putImageData(_0x592b5c, 0, 0);
  const _0x57a3e2 = document[_0xeb625d(1156)](_0xeb625d(2359));
  _0x57a3e2[_0xeb625d(1906)] = _0x662d56 * 2;
  _0x57a3e2.height = _0x3b27f1 * 2;
  const _0x48ff8a = _0x57a3e2[_0xeb625d(1509)]("2d");
  _0x48ff8a[_0x584734(1811)] = true;
  _0x48ff8a[_0xeb625d(_0x4b55cd._0x427cd6)] = "high";
  _0x48ff8a[_0x584734(_0x4b55cd._0x45ce45)](_0x2182d1, _0x41a11f, _0xda708e, _0x662d56, _0x3b27f1, 0, 0, _0x57a3e2[_0x584734(_0x4b55cd._0x7af98)], _0x57a3e2.height);
  const _0x175326 = await api[_0x584734(503)][_0x584734(1470)](_0x57a3e2[_0xeb625d(_0x4b55cd._0x3a60dc)]("image/png"));
  if (!_0x175326 || !_0x175326.ok) {
    throw new Error(_0x175326 && _0x175326.error || _0xeb625d(_0x4b55cd._0x7e987a));
  }
  const _0x314524 = (_0x175326.words || [])[_0x584734(1221)](_0x309799 => ({
    text: _0x309799[_0xeb625d(2916)],
    x: _0x41a11f + _0x309799.x / 2,
    y: _0xda708e + _0x309799.y / 2,
    w: _0x309799.w / 2,
    h: _0x309799.h / 2,
    conf: _0x309799[_0x584734(2945)]
  }));
  return {
    text: _0x175326[_0xeb625d(2916)],
    words: _0x314524
  };
}
async function mkTextOnce(_0x52aa51) {
  const _0x467940 = {
    _0x41be93: 2916,
    _0x4ec7fb: 2312
  };
  const _0x32b943 = _0x54cfa6;
  const _0x100cf7 = _0x54cfa6;
  const _0x658814 = String(_0x52aa51[_0x32b943(_0x467940._0x41be93)] || "")[_0x32b943(2334)]();
  if (!_0x658814) {
    return null;
  }
  const _0x499f1e = await mkOcrRegion(_0x52aa51[_0x32b943(568)] || null);
  const _0x3d83a3 = (_0x499f1e.words || []).find(_0x31d360 => {
    const _0x25367b = String(_0x31d360.text || "").trim();
    if (!_0x25367b) {
      return false;
    }
    if (_0x52aa51.exact) {
      return _0x25367b === _0x658814;
    } else {
      return _0x25367b.includes(_0x658814);
    }
  });
  if (!_0x3d83a3) {
    return null;
  }
  return {
    found: true,
    x: Math[_0x32b943(2312)](_0x3d83a3.x + (_0x3d83a3.w || 0) / 2),
    y: Math[_0x32b943(_0x467940._0x4ec7fb)](_0x3d83a3.y + (_0x3d83a3.h || 0) / 2),
    w: _0x3d83a3.w || 0,
    h: _0x3d83a3.h || 0,
    text: _0x3d83a3[_0x100cf7(2916)]
  };
}
async function mkTextLoop(_0x57bd0f, _0x404828) {
  const _0x2989bd = {
    _0x907a4b: 2878,
    _0x2e2e49: 2572
  };
  const _0x599b56 = _0x54cfa6;
  const _0x30ed09 = _0x54cfa6;
  const _0x55c51a = Date[_0x599b56(_0x2989bd._0x907a4b)]();
  const _0x4d8c40 = Math.max(0, Number(_0x57bd0f[_0x30ed09(820)]) || 0);
  const _0x4b037a = Math.max(300, Number(_0x57bd0f[_0x599b56(455)]) || 800);
  while (true) {
    _0x404828.check();
    let _0x18883a = null;
    let _0x1e3040 = null;
    try {
      _0x18883a = await mkVision(() => mkTextOnce(_0x57bd0f));
    } catch (_0x155dcd) {
      _0x1e3040 = _0x155dcd;
    }
    if (_0x1e3040 && _0x1e3040[_0x30ed09(_0x2989bd._0x2e2e49)] === "MKAbort") {
      throw _0x1e3040;
    }
    if (_0x18883a) {
      return _0x18883a;
    }
    if (Date[_0x599b56(2878)]() - _0x55c51a >= _0x4d8c40) {
      return null;
    }
    await mkSleep(_0x4b037a, _0x404828);
  }
}
function mkAbortErr() {
  const _0x4ca635 = _0x3ef6c5;
  const _0x408b47 = _0x3ef6c5;
  const _0x9ad223 = new Error(_0x4ca635(1431));
  _0x9ad223.name = _0x408b47(836);
  return _0x9ad223;
}
function mkCtx(_0x347836, _0x4ac567) {
  const _0x5a4771 = {
    _0x24990e: 2445,
    _0xfec662: 2751
  };
  const _0x5c97c3 = {
    _0x341cf0: 1972
  };
  return {
    vars: _0x347836,
    depth: _0x4ac567 || 0,
    check() {
      const _0x40b7a6 = _0xf086;
      if (state[_0x40b7a6(_0x5c97c3._0x341cf0)]) {
        throw mkAbortErr();
      }
    },
    log(_0x4bfe51, _0x297418) {
      const _0x28f270 = _0xf086;
      const _0x19b0fe = _0xf086;
      mkLog(_0x4bfe51, "  "[_0x28f270(_0x5a4771._0x24990e)](Math[_0x19b0fe(_0x5a4771._0xfec662)](4, this[_0x28f270(2201)])) + _0x297418);
    }
  };
}
function mkChild(_0x39b1e6) {
  const _0x3e482d = _0x54cfa6;
  const _0x238716 = _0x54cfa6;
  return mkCtx(_0x39b1e6[_0x3e482d(1159)], _0x39b1e6[_0x238716(2201)] + 1);
}
async function mkSleep(_0x4383c0, _0x33d0b0) {
  const _0x4869bb = {
    _0x162c0d: 384,
    _0xb0cbbc: 2751
  };
  const _0x3c766b = _0x3ef6c5;
  const _0x2db1b3 = _0x3ef6c5;
  let _0x4cee27 = Math[_0x3c766b(1203)](0, Number(_0x4383c0) || 0);
  while (_0x4cee27 > 0) {
    _0x33d0b0[_0x2db1b3(_0x4869bb._0x162c0d)]();
    const _0x4a8acd = Math[_0x2db1b3(_0x4869bb._0xb0cbbc)](100, _0x4cee27);
    await new Promise(_0xe3245 => setTimeout(_0xe3245, _0x4a8acd));
    _0x4cee27 -= _0x4a8acd;
  }
}
async function mkAct(_0x344462, _0x4f861e, _0x13d451) {
  const _0x307e4f = {
    _0x158716: 500,
    _0x4b94fd: 2885,
    _0x4db308: 1308
  };
  const _0x1c0c3b = _0x54cfa6;
  const _0x548e67 = _0x54cfa6;
  _0x13d451[_0x1c0c3b(384)]();
  const _0x117f97 = await api.arm[_0x548e67(_0x307e4f._0x158716)](_0x344462, _0x4f861e);
  if (!_0x117f97 || !_0x117f97.ok) {
    if (_0x117f97 && _0x117f97.aborted) {
      throw mkAbortErr();
    }
    throw new Error(_0x344462 + ": " + (_0x117f97 && _0x117f97[_0x548e67(1601)] || "no response"));
  }
  if (_0x117f97[_0x1c0c3b(_0x307e4f._0x4b94fd)] === false) {
    throw new Error(lang === "zh" ? _0x1c0c3b(_0x307e4f._0x4db308) : _0x548e67(1075));
  }
  return _0x117f97.data;
}
function mkRegionFor(_0x577fa1) {
  const _0x302335 = {
    _0x1d4bad: 752,
    _0x3bb375: 1476,
    _0x1d35d2: 1803,
    _0x5cfbb0: 2057
  };
  const _0x1666a8 = _0x3ef6c5;
  const _0x163080 = _0x3ef6c5;
  const _0x5ddf74 = Array[_0x1666a8(_0x302335._0x1d4bad)](_0x577fa1) && _0x577fa1[_0x1666a8(625)] === 4 && _0x577fa1[2] > 0 && _0x577fa1[3] > 0 ? _0x577fa1 : null;
  const _0x36c240 = state[_0x163080(_0x302335._0x3bb375)] || _0x163080(1042);
  if (_0x36c240 === _0x1666a8(859)) {
    return null;
  }
  if (_0x36c240 === _0x1666a8(_0x302335._0x1d35d2)) {
    return _0x5ddf74;
  }
  if (state[_0x1666a8(_0x302335._0x5cfbb0)]) {
    return null;
  } else {
    return _0x5ddf74;
  }
}
async function mkEvalCond(_0x762411, _0x8f6c6d) {
  const _0x46ca35 = {
    _0x1cb97a: 2572,
    _0x7f1930: 1340,
    _0x10794e: 3160,
    _0x69e7a5: 800,
    _0x13c37b: 2169,
    _0x224fc5: 778,
    _0x333258: 1525,
    _0x3907bc: 1840,
    _0xc1b898: 2916,
    _0x2352dc: 820,
    _0x5289fd: 836
  };
  const _0x46f338 = _0x3ef6c5;
  const _0x4982f5 = _0x3ef6c5;
  if (!_0x762411) {
    return false;
  }
  if (_0x762411.kind === "var") {
    const _0x1a6210 = _0x8f6c6d[_0x46f338(1159)].get(String(_0x762411[_0x46f338(_0x46ca35._0x1cb97a)] || ""));
    const _0x8fb1ec = _0x1a6210 && typeof _0x1a6210 === _0x4982f5(3160) && _0x46f338(_0x46ca35._0x7f1930) in _0x1a6210 ? _0x1a6210.found : _0x1a6210;
    const _0x10b775 = _0x762411.value;
    const _0x3f9c27 = Number(_0x8fb1ec);
    const _0x1986ab = Number(_0x10b775);
    const _0x2ad26a = _0x8fb1ec !== null && _0x8fb1ec !== undefined && typeof _0x8fb1ec !== _0x46f338(_0x46ca35._0x10794e) && Number[_0x46f338(800)](_0x3f9c27) && String(_0x10b775)[_0x46f338(2334)]() !== "" && Number[_0x46f338(_0x46ca35._0x69e7a5)](_0x1986ab);
    switch (_0x762411.op) {
      case "eq":
        if (_0x2ad26a) {
          return _0x3f9c27 === _0x1986ab;
        } else {
          return String(_0x8fb1ec ?? "") === String(_0x10b775 ?? "");
        }
      case "ne":
        if (_0x2ad26a) {
          return _0x3f9c27 !== _0x1986ab;
        } else {
          return String(_0x8fb1ec ?? "") !== String(_0x10b775 ?? "");
        }
      case "gt":
        return _0x2ad26a && _0x3f9c27 > _0x1986ab;
      case "lt":
        return _0x2ad26a && _0x3f9c27 < _0x1986ab;
      case "ge":
        return _0x2ad26a && _0x3f9c27 >= _0x1986ab;
      case "le":
        return _0x2ad26a && _0x3f9c27 <= _0x1986ab;
      default:
        return false;
    }
  }
  try {
    if (_0x762411[_0x4982f5(_0x46ca35._0x13c37b)] === _0x46f338(_0x46ca35._0x224fc5)) {
      const _0x7d3882 = await mkFindLoop({
        tpl: _0x762411[_0x4982f5(_0x46ca35._0x333258)],
        threshold: Number(_0x762411[_0x4982f5(_0x46ca35._0x3907bc)]) || 0.85,
        region: mkRegionFor(_0x762411[_0x46f338(568)]),
        timeoutMs: Number(_0x762411[_0x46f338(820)]) || 2000,
        pollMs: 400
      }, _0x8f6c6d);
      return !!_0x7d3882;
    }
    if (_0x762411[_0x4982f5(_0x46ca35._0x13c37b)] === _0x46f338(_0x46ca35._0xc1b898)) {
      const _0x2db3d2 = await mkTextLoop({
        text: String(_0x762411[_0x46f338(2916)] || ""),
        exact: !!_0x762411.exact,
        region: mkRegionFor(_0x762411[_0x4982f5(568)]),
        timeoutMs: Number(_0x762411[_0x46f338(_0x46ca35._0x2352dc)]) || 2000,
        pollMs: 400
      }, _0x8f6c6d);
      return !!_0x2db3d2;
    }
  } catch (_0x1d2aeb) {
    if (_0x1d2aeb.name === _0x4982f5(_0x46ca35._0x5289fd)) {
      throw _0x1d2aeb;
    }
    return false;
  }
  return false;
}
async function mkExecStep(_0x2de9e2, _0x2223e1) {
  const _0x3fad5e = {
    _0x28aae4: 2276,
    _0x32abc8: 774,
    _0x287f2c: 1955,
    _0x56f8c5: 701,
    _0x51fcf0: 2959,
    _0x29d054: 883,
    _0x4be3e7: 2276,
    _0x324490: 1920,
    _0xadb30a: 774,
    _0x5e156e: 1920,
    _0x2736f5: 2916,
    _0x5a17d9: 1920,
    _0x62bc66: 2406,
    _0x52fdf0: 455,
    _0x1f6dc3: 1840,
    _0x7d36cf: 1960,
    _0xe50be6: 656,
    _0x41c119: 1411,
    _0x3c2bb6: 752,
    _0x43df93: 2568,
    _0x47e5d9: 839,
    _0x594bf8: 2179,
    _0x24af17: 3044,
    _0x19ffc9: 1769,
    _0x1cb342: 717,
    _0x42653d: 2118,
    _0xbf7280: 1955,
    _0x98f033: 2506,
    _0x3eae28: 1319,
    _0x2992a1: 568,
    _0x42444b: 2312,
    _0x117a95: 3037,
    _0x48be83: 384,
    _0x3f93f7: 619,
    _0x23d9ca: 625,
    _0x309bb8: 2438,
    _0x3f8103: 1287,
    _0x2b29ae: 1159,
    _0x1f7953: 2916,
    _0x2ec602: 656,
    _0xb09273: 2219,
    _0x2b2ed6: 2214,
    _0x3156f8: 2179,
    _0x2eeefd: 1159,
    _0xb65b19: 1218,
    _0x28fcab: 656,
    _0xc78ba: 2382,
    _0x295cf3: 1920,
    _0x16facb: 250,
    _0x4d8cca: 999,
    _0x5b185a: 752,
    _0x416e8f: 999,
    _0x48df77: 961,
    _0x1c3340: 277,
    _0x45feb6: 1203,
    _0x30829f: 3160,
    _0xeb169b: 2276,
    _0x3b312b: 1869,
    _0x5b9d86: 971,
    _0x1f7a02: 1609,
    _0xa62cad: 1159,
    _0x3c6017: 2572,
    _0xec037: 1927,
    _0x3c0be2: 1741,
    _0x2cd651: 1568,
    _0x373f73: 1881,
    _0x1ee3fb: 1717,
    _0xe88433: 1854,
    _0x4bf52e: 2907,
    _0x535761: 430,
    _0x3ce7d2: 1997,
    _0x1b4ef9: 544,
    _0x127107: 1622,
    _0x182058: 2179,
    _0x330e9d: 3044,
    _0x2c68bb: 699
  };
  const _0x10e33e = _0x54cfa6;
  const _0x2e14a7 = _0x54cfa6;
  _0x2223e1[_0x10e33e(384)]();
  await mkSleep(Number(_0x2de9e2.delay) || 0, _0x2223e1);
  _0x2223e1[_0x2e14a7(384)]();
  const _0x441670 = lang === "zh";
  switch (_0x2de9e2.type) {
    case _0x2e14a7(1955):
      {
        _0x2223e1[_0x10e33e(_0x3fad5e._0x28aae4)]("info", _0x10e33e(558) + _0x2de9e2.x + ", " + _0x2de9e2.y + _0x10e33e(_0x3fad5e._0x32abc8));
        await mkAct(_0x2e14a7(_0x3fad5e._0x287f2c), {
          px: Number(_0x2de9e2.x),
          py: Number(_0x2de9e2.y)
        }, _0x2223e1);
        break;
      }
    case "longPress":
      {
        const _0x55c8f4 = Math[_0x10e33e(1203)](50, Math[_0x2e14a7(2751)](10000, Number(_0x2de9e2.pressMs) || 800));
        _0x2223e1[_0x10e33e(2276)](_0x10e33e(1920), _0x2e14a7(_0x3fad5e._0x56f8c5) + _0x2de9e2.x + ", " + _0x2de9e2.y + _0x10e33e(663) + _0x55c8f4 + "ms");
        await mkAct(_0x10e33e(_0x3fad5e._0x51fcf0), {
          px: Number(_0x2de9e2.x),
          py: Number(_0x2de9e2.y),
          ms: _0x55c8f4
        }, _0x2223e1);
        break;
      }
    case _0x10e33e(_0x3fad5e._0x29d054):
      {
        _0x2223e1[_0x2e14a7(_0x3fad5e._0x4be3e7)](_0x10e33e(_0x3fad5e._0x324490), "滑动 swipe (" + _0x2de9e2.x + "," + _0x2de9e2.y + _0x10e33e(937) + _0x2de9e2.x2 + "," + _0x2de9e2.y2 + _0x10e33e(_0x3fad5e._0xadb30a));
        await mkAct(_0x2e14a7(2207), {
          sx: Number(_0x2de9e2.x),
          sy: Number(_0x2de9e2.y),
          ex: Number(_0x2de9e2.x2),
          ey: Number(_0x2de9e2.y2)
        }, _0x2223e1);
        break;
      }
    case _0x2e14a7(1808):
      {
        _0x2223e1[_0x2e14a7(2276)](_0x10e33e(_0x3fad5e._0x5e156e), "输入 input \"" + _0x2de9e2.text + "\"");
        await mkAct(_0x10e33e(1808), {
          text: String(_0x2de9e2[_0x2e14a7(_0x3fad5e._0x2736f5)] || ""),
          switchNum: _0x2de9e2.switchNum !== false
        }, _0x2223e1);
        break;
      }
    case "navKey":
      {
        const _0x117116 = {
          back: "back键坐标___",
          home: _0x10e33e(1360),
          menu: _0x10e33e(3194)
        };
        _0x2223e1.log(_0x10e33e(_0x3fad5e._0x5a17d9), _0x10e33e(571) + _0x2de9e2.field);
        await mkAct(_0x2e14a7(1387), {
          field: _0x117116[_0x2de9e2.field] || _0x2de9e2[_0x2e14a7(2787)]
        }, _0x2223e1);
        break;
      }
    case _0x10e33e(2077):
      {
        _0x2223e1[_0x10e33e(_0x3fad5e._0x4be3e7)]("info", _0x2e14a7(2514) + (Number(_0x2de9e2.ms) || 0) + "ms");
        await mkSleep(Number(_0x2de9e2.ms) || 0, _0x2223e1);
        break;
      }
    case _0x2e14a7(_0x3fad5e._0x62bc66):
      {
        const _0x423045 = mkRegionFor(_0x2de9e2.region);
        const _0x2da4fd = Number(_0x2de9e2[_0x2e14a7(820)]) || 5000;
        const _0x339575 = Number(_0x2de9e2[_0x10e33e(_0x3fad5e._0x52fdf0)]) || 800;
        const _0x5cad73 = Number(_0x2de9e2[_0x10e33e(_0x3fad5e._0x1f6dc3)]) || 0.85;
        const _0x564b73 = _0x2de9e2[_0x2e14a7(2389)] || _0x10e33e(3037);
        const _0x5cbd61 = Math[_0x10e33e(1203)](1, Math.round(Number(_0x2de9e2[_0x2e14a7(3167)]) || 1));
        const _0x2d9627 = _0x2de9e2[_0x10e33e(2328)] || "skip";
        const _0x57dbaf = () => mkFindLoop({
          tpl: _0x2de9e2[_0x10e33e(1525)],
          threshold: _0x5cad73,
          region: _0x423045,
          timeoutMs: _0x2da4fd,
          pollMs: _0x339575
        }, _0x2223e1);
        _0x2223e1[_0x2e14a7(2276)](_0x2e14a7(_0x3fad5e._0x5a17d9), _0x10e33e(_0x3fad5e._0x7d36cf) + _0x5cad73 + (_0x423045 ? ", 区域内" : _0x10e33e(2251)) + ")…");
        let _0x45067b = null;
        if (_0x564b73 === _0x2e14a7(2214)) {
          for (let _0x1b9947 = 0; _0x1b9947 < _0x5cbd61; _0x1b9947++) {
            _0x2223e1[_0x10e33e(384)]();
            _0x45067b = await _0x57dbaf();
            if (_0x45067b) {
              break;
            }
            _0x2223e1[_0x2e14a7(2276)](_0x2e14a7(_0x3fad5e._0xe50be6), _0x441670 ? "第 " + (_0x1b9947 + 1) + "/" + _0x5cbd61 + _0x10e33e(_0x3fad5e._0x41c119) : "attempt " + (_0x1b9947 + 1) + "/" + _0x5cbd61 + _0x10e33e(601));
            if (Array[_0x10e33e(_0x3fad5e._0x3c2bb6)](_0x2de9e2[_0x2e14a7(2568)]) && _0x2de9e2[_0x10e33e(2568)].length) {
              await mkExecSteps(_0x2de9e2[_0x10e33e(_0x3fad5e._0x43df93)], mkChild(_0x2223e1));
            }
            if (_0x1b9947 < _0x5cbd61 - 1) {
              await mkSleep(_0x339575, _0x2223e1);
            }
          }
        } else {
          _0x45067b = await _0x57dbaf();
        }
        if (_0x45067b) {
          const _0x9c1a99 = _0x45067b.x + Math[_0x10e33e(2312)](_0x45067b.w / 2);
          const _0x16b30f = _0x45067b.y + Math.round(_0x45067b.h / 2);
          _0x2223e1.log("ok", _0x2e14a7(3195) + _0x9c1a99 + ", " + _0x16b30f + _0x10e33e(_0x3fad5e._0x47e5d9) + _0x45067b[_0x2e14a7(1769)]);
          if (_0x2de9e2[_0x10e33e(_0x3fad5e._0x594bf8)]) {
            _0x2223e1[_0x10e33e(1159)][_0x2e14a7(_0x3fad5e._0x24af17)](String(_0x2de9e2[_0x10e33e(_0x3fad5e._0x594bf8)]), {
              found: true,
              x: _0x45067b.x,
              y: _0x45067b.y,
              w: _0x45067b.w,
              h: _0x45067b.h,
              score: _0x45067b[_0x2e14a7(_0x3fad5e._0x19ffc9)]
            });
          }
          state[_0x2e14a7(_0x3fad5e._0x1cb342)] = {
            x: _0x45067b.x,
            y: _0x45067b.y,
            w: _0x45067b.w,
            h: _0x45067b.h,
            score: _0x45067b.score,
            until: Date[_0x2e14a7(2878)]() + 1600
          };
          if (_0x2de9e2[_0x10e33e(_0x3fad5e._0x42653d)]) {
            await mkAct(_0x2e14a7(_0x3fad5e._0xbf7280), {
              px: _0x9c1a99,
              py: _0x16b30f
            }, _0x2223e1);
          }
        } else {
          _0x2223e1.log("warn", _0x441670 ? _0x10e33e(898) + _0x2da4fd + "ms" + (_0x564b73 === _0x10e33e(2214) ? "，已重试 " + _0x5cbd61 + " 次" : "") + "）" : _0x10e33e(498) + _0x2da4fd + "ms" + (_0x564b73 === "loop" ? " ×" + _0x5cbd61 : ""));
          if (_0x2de9e2[_0x10e33e(_0x3fad5e._0x594bf8)]) {
            _0x2223e1[_0x2e14a7(1159)][_0x10e33e(3044)](String(_0x2de9e2[_0x10e33e(_0x3fad5e._0x594bf8)]), {
              found: false,
              score: 0
            });
          }
          const _0x4bdd25 = _0x564b73 === _0x2e14a7(1218) || _0x564b73 === _0x2e14a7(2214) && _0x2d9627 === _0x2e14a7(1218);
          if (_0x4bdd25) {
            throw new Error(_0x441670 ? _0x2e14a7(_0x3fad5e._0x98f033) : _0x10e33e(_0x3fad5e._0x3eae28));
          }
          _0x2223e1[_0x10e33e(2276)](_0x10e33e(656), _0x441670 ? "容错=跳过，继续执行" : "onTimeout=skip → continue");
        }
        break;
      }
    case _0x2e14a7(2953):
      {
        const _0x103e7a = mkRegionFor(_0x2de9e2[_0x10e33e(_0x3fad5e._0x2992a1)]);
        const _0xcc3bdf = Number(_0x2de9e2.timeoutMs) || 5000;
        const _0xc88200 = Number(_0x2de9e2[_0x10e33e(455)]) || 800;
        const _0x4dabb3 = _0x2de9e2[_0x2e14a7(2389)] || "skip";
        const _0x240c27 = Math[_0x2e14a7(1203)](1, Math[_0x2e14a7(_0x3fad5e._0x42444b)](Number(_0x2de9e2[_0x2e14a7(3167)]) || 1));
        const _0x1588b8 = _0x2de9e2[_0x10e33e(2328)] || _0x2e14a7(_0x3fad5e._0x117a95);
        const _0x511473 = () => mkTextLoop({
          text: String(_0x2de9e2.text || ""),
          exact: !!_0x2de9e2[_0x10e33e(575)],
          region: _0x103e7a,
          timeoutMs: _0xcc3bdf,
          pollMs: _0xc88200
        }, _0x2223e1);
        _0x2223e1.log("info", _0x10e33e(2121) + _0x2de9e2[_0x10e33e(2916)] + "\"…");
        let _0x5b0521 = null;
        if (_0x4dabb3 === "loop") {
          for (let _0x2c2ee6 = 0; _0x2c2ee6 < _0x240c27; _0x2c2ee6++) {
            _0x2223e1[_0x2e14a7(_0x3fad5e._0x48be83)]();
            _0x5b0521 = await _0x511473();
            if (_0x5b0521) {
              break;
            }
            _0x2223e1[_0x10e33e(2276)](_0x2e14a7(656), _0x441670 ? "第 " + (_0x2c2ee6 + 1) + "/" + _0x240c27 + " 次未找到文字，执行二级处理步骤…" : _0x2e14a7(_0x3fad5e._0x3f93f7) + (_0x2c2ee6 + 1) + "/" + _0x240c27 + _0x10e33e(601));
            if (Array[_0x2e14a7(_0x3fad5e._0x3c2bb6)](_0x2de9e2[_0x10e33e(2568)]) && _0x2de9e2.elseSteps[_0x2e14a7(_0x3fad5e._0x23d9ca)]) {
              await mkExecSteps(_0x2de9e2.elseSteps, mkChild(_0x2223e1));
            }
            if (_0x2c2ee6 < _0x240c27 - 1) {
              await mkSleep(_0xc88200, _0x2223e1);
            }
          }
        } else {
          _0x5b0521 = await _0x511473();
        }
        if (_0x5b0521) {
          _0x2223e1[_0x2e14a7(_0x3fad5e._0x4be3e7)]("ok", _0x2e14a7(_0x3fad5e._0x309bb8) + _0x5b0521.x + ", " + _0x5b0521.y + _0x10e33e(_0x3fad5e._0x3f8103) + _0x5b0521[_0x10e33e(2916)] + "\"");
          if (_0x2de9e2[_0x10e33e(_0x3fad5e._0x594bf8)]) {
            _0x2223e1[_0x2e14a7(_0x3fad5e._0x2b29ae)][_0x10e33e(_0x3fad5e._0x24af17)](String(_0x2de9e2[_0x10e33e(2179)]), {
              found: true,
              x: _0x5b0521.x,
              y: _0x5b0521.y,
              text: _0x5b0521[_0x10e33e(_0x3fad5e._0x1f7953)]
            });
          }
          if (_0x2de9e2[_0x2e14a7(2118)]) {
            await mkAct("tap", {
              px: _0x5b0521.x,
              py: _0x5b0521.y
            }, _0x2223e1);
          }
        } else {
          _0x2223e1[_0x2e14a7(_0x3fad5e._0x28aae4)](_0x2e14a7(_0x3fad5e._0x2ec602), _0x441670 ? _0x2e14a7(2704) + _0xcc3bdf + "ms" + (_0x4dabb3 === _0x2e14a7(2214) ? _0x2e14a7(_0x3fad5e._0xb09273) + _0x240c27 + " 次" : "") + "）" : "text not found after " + _0xcc3bdf + "ms" + (_0x4dabb3 === _0x10e33e(_0x3fad5e._0x2b2ed6) ? " ×" + _0x240c27 : ""));
          if (_0x2de9e2[_0x10e33e(_0x3fad5e._0x3156f8)]) {
            _0x2223e1[_0x10e33e(_0x3fad5e._0x2eeefd)][_0x10e33e(_0x3fad5e._0x24af17)](String(_0x2de9e2[_0x2e14a7(_0x3fad5e._0x594bf8)]), {
              found: false
            });
          }
          const _0x54ab33 = _0x4dabb3 === _0x10e33e(_0x3fad5e._0xb65b19) || _0x4dabb3 === _0x10e33e(2214) && _0x1588b8 === "abort";
          if (_0x54ab33) {
            throw new Error(_0x441670 ? _0x10e33e(976) : _0x2e14a7(3170));
          }
          _0x2223e1.log(_0x2e14a7(_0x3fad5e._0x28fcab), _0x441670 ? _0x2e14a7(1813) : _0x2e14a7(_0x3fad5e._0xc78ba));
        }
        break;
      }
    case "if":
      {
        const _0x1b6a36 = await mkEvalCond(_0x2de9e2.cond, _0x2223e1);
        _0x2223e1[_0x10e33e(2276)](_0x2e14a7(_0x3fad5e._0x295cf3), _0x2e14a7(2427) + (_0x1b6a36 ? _0x2e14a7(_0x3fad5e._0x16facb) : _0x10e33e(_0x3fad5e._0x4d8cca)));
        if (_0x1b6a36) {
          await mkExecSteps(Array[_0x2e14a7(752)](_0x2de9e2[_0x2e14a7(250)]) ? _0x2de9e2.then : [], mkChild(_0x2223e1));
        } else {
          await mkExecSteps(Array[_0x2e14a7(_0x3fad5e._0x5b185a)](_0x2de9e2[_0x10e33e(_0x3fad5e._0x416e8f)]) ? _0x2de9e2[_0x10e33e(_0x3fad5e._0x4d8cca)] : [], mkChild(_0x2223e1));
        }
        break;
      }
    case _0x10e33e(2214):
      {
        let _0x2d695f = Math.max(0, Math[_0x2e14a7(2312)](Number(_0x2de9e2[_0x10e33e(_0x3fad5e._0x48df77)]) || 0));
        if (_0x2de9e2[_0x10e33e(277)]) {
          const _0x2a5da1 = _0x2223e1[_0x10e33e(1159)].get(String(_0x2de9e2[_0x2e14a7(_0x3fad5e._0x1c3340)]));
          _0x2d695f = Math[_0x10e33e(_0x3fad5e._0x45feb6)](0, Math[_0x2e14a7(_0x3fad5e._0x42444b)](Number(_0x2a5da1 && typeof _0x2a5da1 === _0x2e14a7(_0x3fad5e._0x30829f) ? _0x2a5da1[_0x10e33e(1340)] : _0x2a5da1) || 0));
        }
        _0x2223e1[_0x10e33e(_0x3fad5e._0xeb169b)](_0x2e14a7(1920), _0x2e14a7(1713) + _0x2d695f);
        for (let _0x403ba0 = 0; _0x403ba0 < _0x2d695f; _0x403ba0++) {
          _0x2223e1[_0x2e14a7(384)]();
          _0x2223e1.log("info", _0x10e33e(_0x3fad5e._0x3b312b) + (_0x403ba0 + 1) + "/" + _0x2d695f);
          await mkExecSteps(Array[_0x10e33e(_0x3fad5e._0x5b185a)](_0x2de9e2[_0x10e33e(971)]) ? _0x2de9e2[_0x2e14a7(_0x3fad5e._0x5b9d86)] : [], mkChild(_0x2223e1));
          if (_0x403ba0 < _0x2d695f - 1) {
            await mkSleep(Number(_0x2de9e2[_0x10e33e(_0x3fad5e._0x1f7a02)]) || 0, _0x2223e1);
          }
        }
        break;
      }
    case _0x10e33e(273):
      {
        _0x2223e1[_0x10e33e(_0x3fad5e._0xa62cad)][_0x10e33e(_0x3fad5e._0x24af17)](String(_0x2de9e2[_0x2e14a7(_0x3fad5e._0x3c6017)] || ""), _0x2de9e2[_0x2e14a7(1988)]);
        _0x2223e1[_0x2e14a7(_0x3fad5e._0x4be3e7)]("info", _0x10e33e(2458) + _0x2de9e2[_0x2e14a7(_0x3fad5e._0x3c6017)] + _0x10e33e(_0x3fad5e._0xec037) + _0x2de9e2[_0x2e14a7(1988)]);
        break;
      }
    case "aiAction":
      {
        const _0x3a1126 = String(_0x2de9e2[_0x2e14a7(_0x3fad5e._0x3c0be2)] || "")[_0x2e14a7(2334)]();
        if (!_0x3a1126) {
          throw new Error(_0x441670 ? _0x10e33e(_0x3fad5e._0x2cd651) : _0x2e14a7(1472));
        }
        if (!aiCur()[_0x10e33e(_0x3fad5e._0x373f73)]) {
          throw new Error(_0x441670 ? _0x2e14a7(_0x3fad5e._0x1ee3fb) : _0x10e33e(_0x3fad5e._0xe88433));
        }
        const _0x292733 = Number(_0x2de9e2.maxTurns) || 8;
        _0x2223e1[_0x10e33e(2276)](_0x10e33e(1920), _0x2e14a7(2400) + _0x3a1126 + _0x10e33e(_0x3fad5e._0x4bf52e) + _0x292733 + _0x2e14a7(_0x3fad5e._0x535761));
        const _0x59a816 = state[_0x10e33e(_0x3fad5e._0x3ce7d2)];
        state[_0x2e14a7(1997)] = _0x292733;
        const _0x2b603b = state[_0x2e14a7(_0x3fad5e._0x1b4ef9)];
        state[_0x10e33e(544)] = () => !!state[_0x2e14a7(1972)];
        try {
          const _0x45b4e1 = await atRunGoal(_0x3a1126);
          _0x2223e1[_0x2e14a7(2276)]("ok", _0x2e14a7(_0x3fad5e._0x127107) + _0x45b4e1);
          if (_0x2de9e2[_0x2e14a7(_0x3fad5e._0x182058)]) {
            _0x2223e1[_0x10e33e(_0x3fad5e._0x2b29ae)][_0x10e33e(_0x3fad5e._0x330e9d)](String(_0x2de9e2[_0x10e33e(2179)]), {
              result: _0x45b4e1,
              goal: _0x3a1126
            });
          }
        } finally {
          state[_0x10e33e(_0x3fad5e._0x3ce7d2)] = _0x59a816;
          state.atRunningCancel = _0x2b603b;
        }
        break;
      }
    default:
      throw new Error(_0x2e14a7(2594) + _0x2de9e2[_0x10e33e(_0x3fad5e._0x2c68bb)]);
  }
}
const MK_HOME_AFTER = new Set([_0x54cfa6(1955), _0x54cfa6(2793), _0x3ef6c5(883), "inputText", _0x54cfa6(1387), "findImg", _0x54cfa6(2953), "aiAction"]);
async function mkExecSteps(_0x2911cd, _0x26777c) {
  const _0x2c88f4 = {
    _0x2e8e8e: 384
  };
  const _0x1741d1 = _0x54cfa6;
  const _0x2003ec = _0x54cfa6;
  for (const _0x4af29a of _0x2911cd) {
    _0x26777c[_0x1741d1(_0x2c88f4._0x2e8e8e)]();
    mkHighlight(_0x4af29a[_0x2003ec(370)]);
    await mkExecStep(_0x4af29a, _0x26777c);
    mkHighlight(null);
    if (MK_HOME_AFTER.has(_0x4af29a.type)) {
      await mkAct(_0x1741d1(949), {}, _0x26777c);
      await mkSleep(300, _0x26777c);
    }
  }
}
function mkHighlight(_0x155fe9) {
  const _0x12d4ef = {
    _0x2b4fd6: 1361,
    _0xee28da: 2314,
    _0x5e58f4: 3005,
    _0x2412df: 2339
  };
  const _0x59fa99 = _0x54cfa6;
  const _0x23e7b1 = _0x54cfa6;
  $$(_0x59fa99(1375)).forEach(_0x147678 => _0x147678.classList[_0x23e7b1(2116)]("running"));
  if (!_0x155fe9) {
    return;
  }
  const _0x4142b5 = $(_0x59fa99(_0x12d4ef._0x2b4fd6) + _0x155fe9 + "\"]");
  if (_0x4142b5) {
    _0x4142b5[_0x59fa99(_0x12d4ef._0xee28da)][_0x23e7b1(_0x12d4ef._0x5e58f4)]("running");
    _0x4142b5[_0x59fa99(_0x12d4ef._0x2412df)]({
      block: _0x59fa99(311)
    });
  }
}
function mkTypeLabel(_0x53db1d) {
  const _0x5cb230 = {
    _0x2bd462: 1585,
    _0xff650e: 2972,
    _0x1beca6: 1337,
    _0x30b5be: 1252,
    _0x30eadf: 1673,
    _0x42859c: 1891
  };
  const _0x1c15a7 = _0x3ef6c5;
  const _0x473198 = _0x3ef6c5;
  const _0x14dfa5 = {
    tap: "点击",
    longPress: "长按",
    swipe: "滑动",
    inputText: _0x1c15a7(_0x5cb230._0x2bd462),
    navKey: "导航键",
    wait: "等待",
    findImg: "找图",
    findText: "找文字",
    aiAction: _0x473198(_0x5cb230._0xff650e),
    if: "条件",
    loop: "循环",
    setVar: "变量"
  };
  const _0x2fd8d6 = {
    tap: _0x473198(_0x5cb230._0x1beca6),
    longPress: _0x1c15a7(3157),
    swipe: "Swipe",
    inputText: _0x1c15a7(959),
    navKey: _0x1c15a7(2453),
    wait: _0x1c15a7(3062),
    findImg: _0x473198(_0x5cb230._0x30b5be),
    findText: _0x1c15a7(_0x5cb230._0x30eadf),
    aiAction: _0x1c15a7(_0x5cb230._0x42859c),
    if: "If",
    loop: _0x1c15a7(2188),
    setVar: "Var"
  };
  return (lang === "zh" ? _0x14dfa5 : _0x2fd8d6)[_0x53db1d] || _0x53db1d;
}
const MK_TYPE_CLS = {
  tap: "t-act",
  longPress: _0x54cfa6(2988),
  swipe: _0x3ef6c5(2988),
  inputText: "t-act",
  navKey: _0x54cfa6(2988),
  wait: "t-wait",
  findImg: "t-vision",
  findText: _0x3ef6c5(668),
  aiAction: _0x54cfa6(668),
  if: _0x54cfa6(2020),
  loop: _0x3ef6c5(2020),
  setVar: _0x3ef6c5(2020)
};
function mkSummary(_0x1ac2cc) {
  const _0x2767db = {
    _0x3834d7: 1955,
    _0x531ce4: 1588,
    _0x14ac56: 883,
    _0x2d45ad: 3245,
    _0x22413a: 2916,
    _0x155b9f: 1387,
    _0x560be1: 2077,
    _0x2e18a0: 2389,
    _0x37572c: 2214,
    _0x1235dd: 2571,
    _0x5e60b9: 1840,
    _0x1ce230: 2389,
    _0x27758: 2214,
    _0x18b1dd: 792,
    _0x33fdb7: 3206,
    _0x22a62a: 2200,
    _0x2ce211: 1741,
    _0x327a27: 1831,
    _0xb16770: 2582,
    _0x4d3c7a: 1831,
    _0x1c9037: 1742,
    _0x534216: 792,
    _0x2a173e: 2582,
    _0x24f0df: 1831,
    _0x519247: 2547,
    _0x9f927d: 3162,
    _0x11323e: 364,
    _0x363bd3: 2205,
    _0x5dcb0d: 2798,
    _0x3b74ea: 277,
    _0x326901: 961,
    _0xdbeea: 273
  };
  const _0x82154b = _0x54cfa6;
  const _0x4f5965 = _0x54cfa6;
  const _0x522e7a = lang === "zh";
  switch (_0x1ac2cc.type) {
    case _0x82154b(_0x2767db._0x3834d7):
      return "(" + _0x1ac2cc.x + ", " + _0x1ac2cc.y + _0x4f5965(774);
    case "longPress":
      return "(" + _0x1ac2cc.x + ", " + _0x1ac2cc.y + ") px · " + (Number(_0x1ac2cc[_0x82154b(_0x2767db._0x531ce4)]) || 800) + "ms";
    case _0x4f5965(_0x2767db._0x14ac56):
      return "(" + _0x1ac2cc.x + "," + _0x1ac2cc.y + _0x82154b(_0x2767db._0x2d45ad) + _0x1ac2cc.x2 + "," + _0x1ac2cc.y2 + _0x4f5965(774);
    case "inputText":
      return "\"" + String(_0x1ac2cc[_0x4f5965(_0x2767db._0x22413a)] || "")[_0x82154b(792)](0, 18) + "\"";
    case _0x82154b(_0x2767db._0x155b9f):
      return String(_0x1ac2cc.field || "");
    case _0x82154b(_0x2767db._0x560be1):
      return (Number(_0x1ac2cc.ms) || 0) + _0x4f5965(542);
    case _0x82154b(2406):
      {
        const _0x5dd60b = _0x1ac2cc[_0x82154b(_0x2767db._0x2e18a0)] || _0x4f5965(3037);
        const _0x4086f0 = _0x5dd60b === _0x4f5965(_0x2767db._0x37572c) ? _0x522e7a ? " · 重试×" + (Number(_0x1ac2cc.loopCount) || 1) : _0x4f5965(1033) + (Number(_0x1ac2cc[_0x4f5965(3167)]) || 1) : "";
        return (_0x522e7a ? "相似度" : _0x82154b(_0x2767db._0x1235dd)) + " ≥ " + (Number(_0x1ac2cc[_0x82154b(_0x2767db._0x5e60b9)]) || 0.85) + (_0x1ac2cc[_0x82154b(2118)] ? _0x522e7a ? _0x82154b(1338) : " · tap" : "") + _0x4086f0;
      }
    case _0x82154b(2953):
      {
        const _0x4e5cb = _0x1ac2cc[_0x4f5965(_0x2767db._0x1ce230)] || "skip";
        const _0x1e4d2b = _0x4e5cb === _0x4f5965(_0x2767db._0x27758) ? _0x522e7a ? " · 重试×" + (Number(_0x1ac2cc[_0x4f5965(3167)]) || 1) : " · retry×" + (Number(_0x1ac2cc.loopCount) || 1) : "";
        return "\"" + String(_0x1ac2cc.text || "")[_0x82154b(_0x2767db._0x18b1dd)](0, 14) + "\"" + (_0x1ac2cc.tapFound ? _0x522e7a ? _0x82154b(1338) : _0x4f5965(_0x2767db._0x33fdb7) : "") + _0x1e4d2b;
      }
    case _0x4f5965(_0x2767db._0x22a62a):
      if (_0x522e7a) {
        return "目标：" + String(_0x1ac2cc[_0x4f5965(_0x2767db._0x2ce211)] || "")[_0x82154b(792)](0, 24) + (Number(_0x1ac2cc[_0x82154b(_0x2767db._0x327a27)]) ? _0x4f5965(_0x2767db._0xb16770) + _0x1ac2cc[_0x4f5965(_0x2767db._0x4d3c7a)] + "轮" : "");
      } else {
        return _0x82154b(_0x2767db._0x1c9037) + String(_0x1ac2cc[_0x4f5965(1741)] || "")[_0x4f5965(_0x2767db._0x534216)](0, 24) + "\"" + (Number(_0x1ac2cc[_0x4f5965(1831)]) ? _0x82154b(_0x2767db._0x2a173e) + _0x1ac2cc[_0x82154b(_0x2767db._0x24f0df)] + " turns" : "");
      }
    case "if":
      {
        const _0x13689f = _0x1ac2cc[_0x4f5965(_0x2767db._0x519247)] || {};
        if (_0x13689f[_0x4f5965(2169)] === "img") {
          if (_0x522e7a) {
            return _0x4f5965(_0x2767db._0x9f927d) + (Number(_0x13689f.threshold) || 0.85);
          } else {
            return "image visible? sim ≥ " + (Number(_0x13689f.threshold) || 0.85);
          }
        }
        if (_0x13689f.kind === _0x82154b(2916)) {
          if (_0x522e7a) {
            return _0x82154b(_0x2767db._0x11323e) + String(_0x13689f[_0x82154b(_0x2767db._0x22413a)] || "")[_0x82154b(792)](0, 12) + _0x4f5965(_0x2767db._0x363bd3);
          } else {
            return _0x4f5965(_0x2767db._0x5dcb0d) + String(_0x13689f.text || "")[_0x4f5965(792)](0, 12) + "\"?";
          }
        }
        return (_0x13689f.name || "?") + " " + (_0x13689f.op || "eq") + " " + (_0x13689f.value ?? "?");
      }
    case "loop":
      if (_0x1ac2cc[_0x82154b(_0x2767db._0x3b74ea)]) {
        return "×$" + _0x1ac2cc[_0x82154b(_0x2767db._0x3b74ea)];
      } else {
        return "×" + (Number(_0x1ac2cc[_0x4f5965(_0x2767db._0x326901)]) || 0) + (Number(_0x1ac2cc[_0x4f5965(1609)]) ? " · " + Number(_0x1ac2cc.intervalMs) + "ms" : "");
      }
    case _0x82154b(_0x2767db._0xdbeea):
      return (_0x1ac2cc[_0x4f5965(2572)] || "?") + " = " + (_0x1ac2cc[_0x82154b(1988)] ?? "");
    default:
      return "";
  }
}
function mkCountSteps(_0x5a1862) {
  const _0x1ada2b = {
    _0x576428: 2923
  };
  const _0x366577 = _0x3ef6c5;
  const _0x4287a9 = _0x3ef6c5;
  return (_0x5a1862 || [])[_0x366577(_0x1ada2b._0x576428)]((_0x49001a, _0x42457f) => _0x49001a + 1 + mkCountSteps(_0x42457f.then) + mkCountSteps(_0x42457f[_0x4287a9(999)]) + mkCountSteps(_0x42457f[_0x366577(971)]), 0);
}
function mkRenderSteps() {
  const _0x5cb9a3 = {
    _0x4a4273: 752,
    _0x75fead: 250,
    _0x459a7d: 999,
    _0x2ffd15: 971,
    _0x4273fe: 971,
    _0x561576: 2568
  };
  const _0x3617de = _0x3ef6c5;
  const _0x42963d = _0x3ef6c5;
  const _0x43ffdd = $(_0x3617de(436));
  if (!_0x43ffdd) {
    return;
  }
  _0x43ffdd[_0x42963d(1198)] = "";
  $(_0x3617de(1412))[_0x42963d(3089)] = String(mkCountSteps(state.mk[_0x42963d(1878)]));
  const _0x1f4b8e = (_0x4a7cbd, _0x5aa82f) => {
    const _0x15cd88 = _0x3617de;
    _0x4a7cbd[_0x15cd88(3141)]((_0x165c0a, _0x404d1d) => {
      const _0x1fd1a2 = _0x15cd88;
      const _0x286a7a = _0x15cd88;
      _0x43ffdd[_0x1fd1a2(1305)](mkStepRow(_0x165c0a, _0x404d1d, _0x5aa82f, _0x4a7cbd));
      if (Array[_0x1fd1a2(_0x5cb9a3._0x4a4273)](_0x165c0a[_0x1fd1a2(_0x5cb9a3._0x75fead)])) {
        _0x1f4b8e(_0x165c0a[_0x286a7a(250)], _0x5aa82f + 1);
      }
      if (Array.isArray(_0x165c0a[_0x286a7a(_0x5cb9a3._0x459a7d)])) {
        _0x1f4b8e(_0x165c0a.else, _0x5aa82f + 1);
      }
      if (Array[_0x1fd1a2(752)](_0x165c0a[_0x286a7a(_0x5cb9a3._0x2ffd15)])) {
        _0x1f4b8e(_0x165c0a[_0x1fd1a2(_0x5cb9a3._0x4273fe)], _0x5aa82f + 1);
      }
      if (Array[_0x1fd1a2(752)](_0x165c0a[_0x286a7a(2568)])) {
        _0x1f4b8e(_0x165c0a[_0x1fd1a2(_0x5cb9a3._0x561576)], _0x5aa82f + 1);
      }
    });
  };
  _0x1f4b8e(state.mk.steps, 0);
  updateMkUi();
}
function mkEditGuard() {
  const _0x3fff92 = {
    _0x517f43: 2520,
    _0x4debcd: 2035,
    _0x9b6384: 1535
  };
  const _0x51f16f = _0x54cfa6;
  const _0x145a81 = _0x54cfa6;
  if (state[_0x51f16f(_0x3fff92._0x517f43)]) {
    toast(lang === "zh" ? _0x51f16f(_0x3fff92._0x4debcd) : _0x145a81(_0x3fff92._0x9b6384), _0x51f16f(656));
    return false;
  }
  return true;
}
function mkStepRow(_0x1bfc6b, _0x124dd2, _0x5ccb83, _0x27e6b8) {
  const _0x1688d5 = {
    _0x2eb9e8: 1156,
    _0x200a66: 699,
    _0x1f89d6: 1393,
    _0x5df5cc: 1481,
    _0x33d9da: 645,
    _0x14164c: 1305,
    _0x2c0f3e: 1156,
    _0x2ed20f: 577,
    _0x4f2ae3: 598,
    _0x5d8132: 3089,
    _0x36234f: 699,
    _0x72e5ab: 1525,
    _0x28ad8a: 394,
    _0x7602e3: 1836,
    _0x337daa: 699,
    _0x52f6a7: 1829,
    _0x3f6bb9: 1389,
    _0x5cd05b: 2501,
    _0x74b8a: 1389,
    _0x212d82: 699,
    _0x640942: 2406,
    _0x4f1366: 2953,
    _0x53562c: 2442,
    _0x4ecdcd: 2520,
    _0x1fb1b7: 2249,
    _0x5e9dc4: 2308,
    _0x61e904: 2132,
    _0x3b10e0: 1249,
    _0x217e92: 2111,
    _0x1a184f: 2313
  };
  const _0x4c3162 = {
    _0x131829: 1393,
    _0x33a385: 1051
  };
  const _0x106b86 = {
    _0x3bc30d: 1109
  };
  const _0x1e3ad6 = {
    _0x2d6cad: 2520,
    _0x7b44d: 625
  };
  const _0x153374 = {
    _0x54b49e: 1955
  };
  const _0x248b95 = {
    _0x95258e: 1156,
    _0x3a94ca: 577,
    _0xaae955: 2875
  };
  const _0x4accf3 = _0x3ef6c5;
  const _0x26c2fd = _0x3ef6c5;
  const _0x1a5b91 = lang === "zh";
  const _0x535f3f = document[_0x4accf3(_0x1688d5._0x2eb9e8)](_0x4accf3(1611));
  _0x535f3f[_0x4accf3(577)] = _0x4accf3(1290) + (_0x1bfc6b[_0x26c2fd(_0x1688d5._0x200a66)] === "if" ? _0x4accf3(517) : _0x1bfc6b.type === _0x26c2fd(2214) ? _0x4accf3(1420) : "");
  if (!_0x1bfc6b[_0x26c2fd(370)]) {
    _0x1bfc6b.sid = mkSid();
  }
  _0x535f3f[_0x4accf3(_0x1688d5._0x1f89d6)][_0x26c2fd(370)] = _0x1bfc6b[_0x4accf3(370)];
  _0x535f3f[_0x26c2fd(_0x1688d5._0x5df5cc)][_0x4accf3(_0x1688d5._0x33d9da)] = _0x5ccb83 * 16 + "px";
  const _0x171926 = document[_0x4accf3(1156)](_0x4accf3(1794));
  _0x171926[_0x26c2fd(577)] = _0x26c2fd(2755);
  _0x171926[_0x4accf3(3089)] = String(_0x124dd2 + 1);
  _0x535f3f[_0x26c2fd(_0x1688d5._0x14164c)](_0x171926);
  const _0x5a7bc4 = document[_0x4accf3(_0x1688d5._0x2c0f3e)]("span");
  _0x5a7bc4[_0x4accf3(_0x1688d5._0x2ed20f)] = _0x26c2fd(_0x1688d5._0x4f2ae3) + (MK_TYPE_CLS[_0x1bfc6b[_0x4accf3(699)]] || _0x26c2fd(2988));
  _0x5a7bc4[_0x4accf3(_0x1688d5._0x5d8132)] = mkTypeLabel(_0x1bfc6b[_0x26c2fd(699)]);
  _0x535f3f[_0x4accf3(1305)](_0x5a7bc4);
  if (_0x1bfc6b[_0x4accf3(_0x1688d5._0x36234f)] === _0x4accf3(2406) && _0x1bfc6b[_0x26c2fd(_0x1688d5._0x72e5ab)]) {
    const _0xd5dbdd = document[_0x26c2fd(1156)](_0x26c2fd(778));
    _0xd5dbdd[_0x26c2fd(_0x1688d5._0x2ed20f)] = _0x26c2fd(921);
    _0xd5dbdd[_0x26c2fd(_0x1688d5._0x28ad8a)] = _0x1bfc6b[_0x26c2fd(1525)];
    _0x535f3f.appendChild(_0xd5dbdd);
  }
  const _0x208411 = document[_0x4accf3(1156)](_0x4accf3(1794));
  _0x208411[_0x26c2fd(_0x1688d5._0x2ed20f)] = _0x26c2fd(1932);
  _0x208411[_0x4accf3(_0x1688d5._0x5d8132)] = mkSummary(_0x1bfc6b);
  _0x535f3f[_0x4accf3(1305)](_0x208411);
  const _0xf311a1 = document[_0x4accf3(1156)]("span");
  _0xf311a1[_0x26c2fd(_0x1688d5._0x2ed20f)] = _0x4accf3(_0x1688d5._0x7602e3);
  const _0x15e5f8 = (_0x4d8180, _0x2739b7, _0x541e89, _0x51eaef) => {
    const _0x2ff3f6 = _0x26c2fd;
    const _0xee3449 = _0x26c2fd;
    const _0x5c86c7 = document[_0x2ff3f6(_0x248b95._0x95258e)]("button");
    _0x5c86c7.type = _0xee3449(2635);
    _0x5c86c7[_0x2ff3f6(_0x248b95._0x3a94ca)] = "btn ghost " + (_0x51eaef || "");
    _0x5c86c7[_0xee3449(3089)] = _0x4d8180;
    if (_0x2739b7) {
      _0x5c86c7[_0xee3449(524)] = _0x2739b7;
    }
    _0x5c86c7[_0xee3449(_0x248b95._0xaae955)](_0x2ff3f6(844), _0x541e89);
    _0xf311a1[_0x2ff3f6(1305)](_0x5c86c7);
    return _0x5c86c7;
  };
  const _0x2bc712 = _0x285aa5 => {
    const _0x7127f2 = _0x26c2fd;
    if (!mkEditGuard()) {
      return;
    }
    const _0x59b26d = mkNewStep(_0x7127f2(_0x153374._0x54b49e));
    (_0x1bfc6b[_0x285aa5] = _0x1bfc6b[_0x285aa5] || []).push(_0x59b26d);
    mkRenderSteps();
    mkOpenStepModal(_0x59b26d, true, _0x1bfc6b[_0x285aa5]);
  };
  if (_0x1bfc6b[_0x26c2fd(_0x1688d5._0x337daa)] === "if") {
    _0x15e5f8("+A", _0x1a5b91 ? _0x4accf3(_0x1688d5._0x52f6a7) : _0x4accf3(868), () => _0x2bc712(_0x26c2fd(250)), _0x26c2fd(_0x1688d5._0x3f6bb9));
    _0x15e5f8("+B", _0x1a5b91 ? _0x26c2fd(_0x1688d5._0x5cd05b) : _0x26c2fd(2038), () => _0x2bc712(_0x26c2fd(999)), _0x4accf3(1389));
  } else if (_0x1bfc6b.type === _0x26c2fd(2214)) {
    _0x15e5f8("+", _0x1a5b91 ? _0x26c2fd(2866) : _0x26c2fd(2919), () => _0x2bc712(_0x26c2fd(971)), _0x26c2fd(_0x1688d5._0x74b8a));
  } else if (_0x1bfc6b[_0x4accf3(_0x1688d5._0x212d82)] === _0x4accf3(_0x1688d5._0x640942) || _0x1bfc6b[_0x26c2fd(699)] === _0x26c2fd(_0x1688d5._0x4f1366)) {
    _0x15e5f8("+", _0x1a5b91 ? _0x26c2fd(_0x1688d5._0x53562c) : _0x4accf3(729), () => _0x2bc712(_0x4accf3(2568)), "ms-add-child");
  }
  const _0x487b9f = _0x15e5f8("▶", _0x1a5b91 ? "运行此步" : _0x4accf3(2003), () => {
    const _0x1f3c8d = _0x26c2fd;
    const _0x10c95a = _0x26c2fd;
    if (!state[_0x1f3c8d(2520)] && !state.mk[_0x1f3c8d(2249)]) {
      mkRunSingleStep(_0x1bfc6b);
    }
  });
  if (state[_0x4accf3(_0x1688d5._0x4ecdcd)] || state.mk[_0x26c2fd(_0x1688d5._0x1fb1b7)]) {
    _0x487b9f[_0x26c2fd(_0x1688d5._0x5e9dc4)] = true;
    _0x487b9f.style[_0x4accf3(_0x1688d5._0x61e904)] = _0x4accf3(1482);
    _0x487b9f[_0x4accf3(_0x1688d5._0x5df5cc)][_0x26c2fd(_0x1688d5._0x3b10e0)] = "not-allowed";
  }
  _0x15e5f8("✎", _0x1a5b91 ? "编辑" : _0x4accf3(335), () => {
    if (!mkEditGuard()) {
      return;
    }
    mkOpenStepModal(_0x1bfc6b, false, _0x27e6b8);
  });
  _0x15e5f8("↑", _0x1a5b91 ? "上移" : "up", () => {
    if (state.mkRunning || _0x124dd2 <= 0) {
      return;
    }
    _0x27e6b8.splice(_0x124dd2, 1);
    _0x27e6b8.splice(_0x124dd2 - 1, 0, _0x1bfc6b);
    mkRenderSteps();
  });
  _0x15e5f8("↓", _0x1a5b91 ? "下移" : _0x26c2fd(_0x1688d5._0x217e92), () => {
    const _0x3689f8 = _0x4accf3;
    const _0x5e2c19 = _0x4accf3;
    if (state[_0x3689f8(_0x1e3ad6._0x2d6cad)] || _0x124dd2 >= _0x27e6b8[_0x3689f8(_0x1e3ad6._0x7b44d)] - 1) {
      return;
    }
    _0x27e6b8[_0x3689f8(2741)](_0x124dd2, 1);
    _0x27e6b8[_0x5e2c19(2741)](_0x124dd2 + 1, 0, _0x1bfc6b);
    mkRenderSteps();
  });
  const _0x440f95 = _0x15e5f8("✕", _0x1a5b91 ? "删除" : _0x26c2fd(_0x1688d5._0x1a184f), async () => {
    const _0x16779e = _0x26c2fd;
    const _0x120247 = _0x26c2fd;
    if (!mkEditGuard()) {
      return;
    }
    if (_0x440f95[_0x16779e(_0x4c3162._0x131829)][_0x16779e(1109)] === "1") {
      _0x27e6b8.splice(_0x124dd2, 1);
      mkRenderSteps();
    } else {
      _0x440f95[_0x120247(1393)][_0x120247(1109)] = "1";
      _0x440f95[_0x16779e(3089)] = _0x1a5b91 ? _0x16779e(_0x4c3162._0x33a385) : "Sure?";
      _0x440f95[_0x16779e(2314)][_0x120247(3005)]("danger");
      setTimeout(() => {
        const _0x5805d5 = _0x120247;
        const _0x31ed20 = _0x120247;
        if (_0x440f95.isConnected) {
          delete _0x440f95.dataset[_0x5805d5(_0x106b86._0x3bc30d)];
          _0x440f95[_0x31ed20(3089)] = "✕";
          _0x440f95.classList.remove("danger");
        }
      }, 2400);
    }
  });
  _0x535f3f.appendChild(_0xf311a1);
  return _0x535f3f;
}
function mkNewStep(_0x2402b6) {
  const _0x2f88aa = {
    _0x5925a8: 2312,
    _0x452041: 883,
    _0x512bf6: 1808,
    _0x3ab96b: 2939,
    _0x41b13e: 2077,
    _0x473008: 2406
  };
  const _0x4e845f = _0x54cfa6;
  const _0x21c8b2 = _0x54cfa6;
  const _0x156481 = Math[_0x4e845f(_0x2f88aa._0x5925a8)](state[_0x21c8b2(2220)] / 2);
  const _0x2f7dd6 = Math.round(state.resH / 2);
  const _0x8a564f = {
    sid: mkSid(),
    type: _0x2402b6
  };
  switch (_0x2402b6) {
    case _0x21c8b2(1955):
      return {
        ..._0x8a564f,
        x: _0x156481,
        y: _0x2f7dd6,
        delay: 300
      };
    case "longPress":
      return {
        ..._0x8a564f,
        x: _0x156481,
        y: _0x2f7dd6,
        pressMs: 800,
        delay: 300
      };
    case _0x4e845f(_0x2f88aa._0x452041):
      return {
        ..._0x8a564f,
        x: _0x156481,
        y: Math[_0x21c8b2(2312)](state.resH * 0.6),
        x2: _0x156481,
        y2: Math.round(state.resH * 0.3),
        dur: 500,
        delay: 300
      };
    case _0x4e845f(_0x2f88aa._0x512bf6):
      return {
        ..._0x8a564f,
        text: "",
        switchNum: true,
        delay: 300
      };
    case _0x4e845f(1387):
      return {
        ..._0x8a564f,
        field: _0x21c8b2(_0x2f88aa._0x3ab96b),
        delay: 300
      };
    case _0x4e845f(_0x2f88aa._0x41b13e):
      return {
        ..._0x8a564f,
        ms: 1000
      };
    case _0x4e845f(_0x2f88aa._0x473008):
      return {
        ..._0x8a564f,
        tpl: "",
        threshold: 0.85,
        region: null,
        timeoutMs: 5000,
        pollMs: 800,
        onTimeout: _0x4e845f(3037),
        loopCount: 1,
        loopEnd: _0x4e845f(3037),
        elseSteps: [],
        tapFound: true,
        saveVar: "",
        delay: 300
      };
    case "findText":
      return {
        ..._0x8a564f,
        text: "",
        exact: false,
        region: null,
        timeoutMs: 5000,
        pollMs: 800,
        onTimeout: _0x4e845f(3037),
        loopCount: 1,
        loopEnd: _0x4e845f(3037),
        elseSteps: [],
        tapFound: true,
        saveVar: "",
        delay: 300
      };
    case "if":
      return {
        ..._0x8a564f,
        cond: {
          kind: _0x21c8b2(778),
          tpl: "",
          threshold: 0.85,
          region: null,
          timeoutMs: 2000,
          text: "",
          exact: false,
          name: "",
          op: "eq",
          value: ""
        },
        then: [],
        else: []
      };
    case _0x21c8b2(2214):
      return {
        ..._0x8a564f,
        count: 3,
        countVar: "",
        intervalMs: 500,
        body: []
      };
    case _0x4e845f(273):
      return {
        ..._0x8a564f,
        name: "",
        value: ""
      };
    case "aiAction":
      return {
        ..._0x8a564f,
        goal: "",
        maxTurns: 8,
        delay: 300
      };
    default:
      return _0x8a564f;
  }
}
let mkModalStep = null;
let mkModalIsNew = false;
let mkModalParentArr = null;
let mkFormReaders = [];
function mfField(_0x2bdb59, _0x70aacb, _0x4ee087) {
  const _0x5e373b = {
    _0x9d0ad1: 3005,
    _0x1b10e4: 1305
  };
  const _0x575fb7 = _0x54cfa6;
  const _0x5ec139 = _0x54cfa6;
  const _0x4003b5 = document[_0x575fb7(1156)](_0x5ec139(3197));
  if (_0x4ee087) {
    _0x4003b5.classList[_0x5ec139(_0x5e373b._0x9d0ad1)](_0x5ec139(859));
  }
  const _0xe34f23 = document[_0x575fb7(1156)](_0x575fb7(1794));
  _0xe34f23[_0x5ec139(3089)] = _0x2bdb59;
  _0x4003b5[_0x575fb7(_0x5e373b._0x1b10e4)](_0xe34f23);
  _0x4003b5[_0x575fb7(1305)](_0x70aacb);
  return _0x4003b5;
}
function mfNum(_0x10a091, _0x1e7995, _0x274a4b = {}) {
  const _0x579836 = {
    _0x55a23a: 1156,
    _0xc92194: 699,
    _0x453f4d: 1988,
    _0x5ea93c: 1128,
    _0x4fa9d1: 2735,
    _0x1cd76c: 2751,
    _0x25e1b3: 2751,
    _0x55fd16: 1203,
    _0x5b0f64: 2456
  };
  const _0x384ae9 = {
    _0x5d9299: 800,
    _0x3dbe86: 1128
  };
  const _0x3925ab = _0x54cfa6;
  const _0x342250 = _0x54cfa6;
  const _0x5e2cb6 = document[_0x3925ab(_0x579836._0x55a23a)](_0x342250(372));
  _0x5e2cb6[_0x342250(_0x579836._0xc92194)] = _0x342250(3125);
  _0x5e2cb6[_0x342250(_0x579836._0x453f4d)] = _0x10a091[_0x1e7995] ?? _0x274a4b[_0x3925ab(_0x579836._0x5ea93c)] ?? "";
  if (_0x274a4b[_0x3925ab(_0x579836._0x4fa9d1)] !== undefined) {
    _0x5e2cb6.step = _0x274a4b[_0x3925ab(2735)];
  }
  if (_0x274a4b[_0x3925ab(_0x579836._0x1cd76c)] !== undefined) {
    _0x5e2cb6[_0x342250(_0x579836._0x25e1b3)] = _0x274a4b.min;
  }
  if (_0x274a4b.max !== undefined) {
    _0x5e2cb6[_0x342250(1203)] = _0x274a4b[_0x3925ab(_0x579836._0x55fd16)];
  }
  mkFormReaders[_0x3925ab(_0x579836._0x5b0f64)]({
    read: () => {
      const _0x59bcc7 = _0x3925ab;
      const _0x3e027c = _0x3925ab;
      const _0x12b2dc = parseFloat(_0x5e2cb6.value);
      _0x10a091[_0x1e7995] = Number[_0x59bcc7(_0x384ae9._0x5d9299)](_0x12b2dc) ? _0x12b2dc : _0x274a4b[_0x3e027c(_0x384ae9._0x3dbe86)] ?? 0;
    }
  });
  return _0x5e2cb6;
}
function mfText(_0x4ac89f, _0x5f0e4e, _0x442d61 = {}) {
  const _0x545a53 = {
    _0x155f21: 1156,
    _0x513c4f: 2916,
    _0x432172: 1988,
    _0x1febc1: 2470
  };
  const _0x32d0d6 = _0x3ef6c5;
  const _0x3c8f36 = _0x3ef6c5;
  const _0x17547f = document[_0x32d0d6(_0x545a53._0x155f21)](_0x3c8f36(372));
  _0x17547f[_0x32d0d6(699)] = _0x32d0d6(_0x545a53._0x513c4f);
  _0x17547f[_0x32d0d6(_0x545a53._0x432172)] = _0x4ac89f[_0x5f0e4e] ?? "";
  if (_0x442d61.ph) {
    _0x17547f[_0x32d0d6(_0x545a53._0x1febc1)] = _0x442d61.ph;
  }
  mkFormReaders[_0x3c8f36(2456)]({
    read: () => {
      const _0x157bee = _0x32d0d6;
      _0x4ac89f[_0x5f0e4e] = _0x17547f[_0x157bee(1988)];
    }
  });
  return _0x17547f;
}
function mfTextarea(_0x3f4f52, _0x2abb4b) {
  const _0xe38bb3 = _0x54cfa6;
  const _0x1fb4ef = _0x54cfa6;
  const _0x1b2fab = document.createElement(_0xe38bb3(2226));
  _0x1b2fab[_0x1fb4ef(1569)] = 2;
  _0x1b2fab.value = _0x3f4f52[_0x2abb4b] ?? "";
  mkFormReaders[_0x1fb4ef(2456)]({
    read: () => {
      const _0x4a9193 = _0xe38bb3;
      _0x3f4f52[_0x2abb4b] = _0x1b2fab[_0x4a9193(1988)];
    }
  });
  return _0x1b2fab;
}
function mfSel(_0x390cc1, _0x2695ee, _0x2db8c2) {
  const _0xf88f32 = {
    _0x4d8852: 1156,
    _0x5582cd: 2739,
    _0x3732bb: 1988,
    _0x51b361: 3089
  };
  const _0x2af509 = _0x3ef6c5;
  const _0x14f8b0 = _0x3ef6c5;
  const _0x3a09ae = document.createElement(_0x2af509(810));
  _0x2db8c2[_0x14f8b0(3141)](([_0x3b8e81, _0x523bdd]) => {
    const _0x2ea54d = _0x14f8b0;
    const _0x16149b = _0x14f8b0;
    const _0x4e03ec = document[_0x2ea54d(_0xf88f32._0x4d8852)](_0x16149b(_0xf88f32._0x5582cd));
    _0x4e03ec[_0x2ea54d(_0xf88f32._0x3732bb)] = _0x3b8e81;
    _0x4e03ec[_0x16149b(_0xf88f32._0x51b361)] = _0x523bdd;
    _0x3a09ae[_0x2ea54d(1305)](_0x4e03ec);
  });
  _0x3a09ae[_0x2af509(1988)] = _0x390cc1[_0x2695ee] ?? _0x2db8c2[0][0];
  mkFormReaders[_0x2af509(2456)]({
    read: () => {
      const _0x593e8a = _0x2af509;
      _0x390cc1[_0x2695ee] = _0x3a09ae[_0x593e8a(1988)];
    }
  });
  return _0x3a09ae;
}
function mfChk(_0x5548c2, _0x4ab5c5, _0x4bc64a) {
  const _0x194018 = {
    _0x5905f4: 3197,
    _0x48112e: 2872,
    _0x37bcff: 1156,
    _0x447ad4: 3089,
    _0x3f07fb: 1305,
    _0x27e282: 2456
  };
  const _0x27ef61 = _0x3ef6c5;
  const _0x2c43ad = _0x3ef6c5;
  const _0x1923e0 = document.createElement(_0x27ef61(_0x194018._0x5905f4));
  _0x1923e0.className = "mk-chk";
  const _0x345d36 = document[_0x27ef61(1156)](_0x2c43ad(372));
  _0x345d36.type = "checkbox";
  _0x345d36[_0x27ef61(_0x194018._0x48112e)] = _0x5548c2[_0x4ab5c5] !== false && _0x5548c2[_0x4ab5c5] !== undefined ? !!_0x5548c2[_0x4ab5c5] : false;
  const _0x59aaa1 = document[_0x27ef61(_0x194018._0x37bcff)]("span");
  _0x59aaa1[_0x27ef61(_0x194018._0x447ad4)] = _0x4bc64a;
  _0x1923e0[_0x27ef61(1305)](_0x345d36);
  _0x1923e0[_0x2c43ad(_0x194018._0x3f07fb)](_0x59aaa1);
  mkFormReaders[_0x27ef61(_0x194018._0x27e282)]({
    read: () => {
      const _0x5ed3aa = _0x2c43ad;
      _0x5548c2[_0x4ab5c5] = _0x345d36[_0x5ed3aa(2872)];
    }
  });
  return _0x1923e0;
}
function mfOnTimeoutGroup(_0x7e098c) {
  const _0x2961d4 = {
    _0x35e1f6: 1156,
    _0x2f45e2: 1794,
    _0x51224f: 305,
    _0x39d74d: 1481,
    _0x343eb6: 2082,
    _0x286c0d: 1156,
    _0x324cbe: 923,
    _0x55e311: 3037,
    _0x1bb7e2: 1218,
    _0x3be5c7: 2011,
    _0xaf8c4c: 3141,
    _0x191f14: 577,
    _0x35538a: 3125,
    _0x2f3791: 2751,
    _0x567e89: 1203,
    _0x525d07: 1988,
    _0x34473c: 3167,
    _0x56a223: 2456,
    _0x186669: 1156,
    _0x35e4ce: 810,
    _0x5c924b: 1071,
    _0xe33d78: 1904,
    _0x3b67f4: 342,
    _0x3b9469: 3141,
    _0x5701f6: 2328,
    _0x50a403: 2456,
    _0x57175d: 453,
    _0x1776b1: 3089,
    _0x35a924: 1305,
    _0x1f99b4: 1305,
    _0x509f67: 1481,
    _0x1c8e47: 713,
    _0x54e71a: 3059,
    _0x1c8f15: 1305,
    _0x9cc2b7: 577,
    _0x31f2f4: 859,
    _0x34f3e9: 713,
    _0x540397: 1611,
    _0x4c7b73: 1481,
    _0x227f4c: 713,
    _0x5bed70: 1344,
    _0x5e64d9: 713,
    _0xc39092: 736,
    _0x3103eb: 1156,
    _0x27474a: 699,
    _0x5c4280: 577,
    _0x207f10: 3089,
    _0x328adb: 2584,
    _0x4e43ac: 1481,
    _0x35f28a: 713,
    _0x323410: 955,
    _0x32bab5: 1611,
    _0x89523f: 1481,
    _0x46a773: 901,
    _0x598165: 1305
  };
  const _0x32debf = {
    _0xeef556: 1481,
    _0x377d91: 2214,
    _0xb9f2bf: 1988,
    _0x7c08e3: 2214
  };
  const _0x5d6ae5 = {
    _0x37de72: 3166
  };
  const _0x4f3e44 = {
    _0x488bfa: 2568,
    _0x58a2f3: 3089,
    _0x405301: 936,
    _0x481011: 625,
    _0x38cd5d: 926,
    _0x38e34c: 1611,
    _0x56c257: 3089,
    _0x335ff7: 368,
    _0x1a50cb: 1305
  };
  const _0x2505b3 = {
    _0x3e1bbf: 2328,
    _0x4443d2: 1988
  };
  const _0x3412c8 = {
    _0x3d2990: 1988
  };
  const _0x305f2d = {
    _0xe61cd5: 3167
  };
  const _0x1183d4 = _0x3ef6c5;
  const _0x252227 = _0x3ef6c5;
  const _0x1312ba = lang === "zh";
  const _0x3960ac = document[_0x1183d4(_0x2961d4._0x35e1f6)](_0x1183d4(1611));
  _0x3960ac[_0x1183d4(577)] = _0x252227(859);
  const _0x3c6d1b = document[_0x1183d4(_0x2961d4._0x35e1f6)]("label");
  _0x3c6d1b.className = "";
  const _0x4838b8 = document[_0x252227(_0x2961d4._0x35e1f6)](_0x1183d4(_0x2961d4._0x2f45e2));
  _0x4838b8.textContent = _0x1312ba ? _0x252227(_0x2961d4._0x51224f) : _0x252227(2771);
  _0x4838b8[_0x1183d4(_0x2961d4._0x39d74d)][_0x1183d4(_0x2961d4._0x343eb6)] = "11.5px";
  _0x4838b8.style[_0x252227(2086)] = "var(--muted)";
  const _0x4c268c = document[_0x1183d4(_0x2961d4._0x286c0d)](_0x1183d4(810));
  [["skip", _0x1312ba ? _0x252227(_0x2961d4._0x324cbe) : _0x252227(_0x2961d4._0x55e311)], [_0x1183d4(_0x2961d4._0x1bb7e2), _0x1312ba ? _0x252227(2162) : _0x1183d4(1218)], [_0x252227(2214), _0x1312ba ? "循环重试（执行二级步骤后再找）" : _0x252227(_0x2961d4._0x3be5c7)]][_0x1183d4(_0x2961d4._0xaf8c4c)](([_0x31b56f, _0x5bd23a]) => {
    const _0x4f7671 = _0x1183d4;
    const _0x3fa278 = _0x1183d4;
    const _0x569e2f = document.createElement(_0x4f7671(2739));
    _0x569e2f.value = _0x31b56f;
    _0x569e2f.textContent = _0x5bd23a;
    _0x4c268c[_0x3fa278(1305)](_0x569e2f);
  });
  _0x4c268c[_0x252227(1988)] = _0x7e098c[_0x1183d4(2389)] || "skip";
  mkFormReaders[_0x1183d4(2456)]({
    read: () => {
      const _0x6f08be = _0x1183d4;
      _0x7e098c.onTimeout = _0x4c268c[_0x6f08be(1988)];
    }
  });
  const _0x5b8138 = document[_0x252227(1156)](_0x252227(1611));
  _0x5b8138[_0x252227(_0x2961d4._0x191f14)] = "mk-cond-sub";
  const _0x2d2345 = document[_0x252227(1156)]("input");
  _0x2d2345[_0x1183d4(699)] = _0x1183d4(_0x2961d4._0x35538a);
  _0x2d2345.step = "1";
  _0x2d2345[_0x1183d4(_0x2961d4._0x2f3791)] = "1";
  _0x2d2345[_0x252227(_0x2961d4._0x567e89)] = _0x1183d4(2023);
  _0x2d2345[_0x1183d4(_0x2961d4._0x525d07)] = _0x7e098c[_0x252227(_0x2961d4._0x34473c)] ?? 1;
  mkFormReaders[_0x252227(_0x2961d4._0x56a223)]({
    read: () => {
      const _0x19951d = _0x252227;
      const _0x1e5eda = _0x252227;
      _0x7e098c[_0x19951d(_0x305f2d._0xe61cd5)] = Math[_0x1e5eda(1203)](1, Math.round(Number(_0x2d2345.value) || 1));
    }
  });
  const _0x1b9766 = document[_0x1183d4(_0x2961d4._0x186669)](_0x1183d4(_0x2961d4._0x35e4ce));
  [[_0x252227(_0x2961d4._0x55e311), _0x1312ba ? _0x1183d4(_0x2961d4._0x5c924b) : _0x1183d4(1224)], ["abort", _0x1312ba ? _0x1183d4(_0x2961d4._0xe33d78) : _0x1183d4(_0x2961d4._0x3b67f4)]][_0x1183d4(_0x2961d4._0x3b9469)](([_0x354377, _0x406d92]) => {
    const _0x18f879 = _0x252227;
    const _0x5986a9 = _0x252227;
    const _0x304969 = document.createElement(_0x18f879(2739));
    _0x304969[_0x18f879(_0x3412c8._0x3d2990)] = _0x354377;
    _0x304969[_0x5986a9(3089)] = _0x406d92;
    _0x1b9766[_0x5986a9(1305)](_0x304969);
  });
  _0x1b9766.value = _0x7e098c[_0x1183d4(_0x2961d4._0x5701f6)] || _0x1183d4(3037);
  mkFormReaders[_0x252227(_0x2961d4._0x50a403)]({
    read: () => {
      const _0x12d57b = _0x1183d4;
      const _0x1a74ac = _0x1183d4;
      _0x7e098c[_0x12d57b(_0x2505b3._0x3e1bbf)] = _0x1b9766[_0x1a74ac(_0x2505b3._0x4443d2)];
    }
  });
  const _0xf332a6 = document[_0x252227(1156)](_0x252227(3197));
  _0xf332a6.textContent = _0x1312ba ? _0x252227(_0x2961d4._0x57175d) : _0x252227(635);
  _0xf332a6.appendChild(_0x2d2345);
  const _0x428485 = document[_0x1183d4(1156)](_0x1183d4(3197));
  _0x428485[_0x252227(_0x2961d4._0x1776b1)] = _0x1312ba ? _0x252227(341) : _0x252227(2566);
  _0x428485[_0x1183d4(_0x2961d4._0x35a924)](_0x1b9766);
  _0x5b8138[_0x1183d4(_0x2961d4._0x1f99b4)](_0xf332a6);
  _0x5b8138[_0x252227(_0x2961d4._0x1f99b4)](_0x428485);
  const _0x3e74f0 = document[_0x252227(_0x2961d4._0x35e1f6)](_0x252227(1611));
  _0x3e74f0.className = "full";
  _0x3e74f0[_0x252227(_0x2961d4._0x509f67)][_0x1183d4(_0x2961d4._0x1c8e47)] = _0x1183d4(1966);
  _0x3e74f0[_0x252227(1198)] = _0x1312ba ? "🔁 循环范围：仅重复<b>本找图步骤</b> → 找不到 → 执行下方二级步骤 → 重新找图。找到即跳出，继续主流程后续步骤。" : _0x1183d4(_0x2961d4._0x54e71a);
  _0x5b8138[_0x252227(_0x2961d4._0x1c8f15)](_0x3e74f0);
  const _0x24c5d7 = document[_0x252227(1156)](_0x252227(1611));
  _0x24c5d7[_0x252227(_0x2961d4._0x9cc2b7)] = _0x252227(_0x2961d4._0x31f2f4);
  _0x24c5d7[_0x252227(_0x2961d4._0x39d74d)][_0x1183d4(_0x2961d4._0x34f3e9)] = _0x1183d4(840);
  const _0x511d9f = document.createElement(_0x252227(_0x2961d4._0x540397));
  _0x511d9f[_0x252227(_0x2961d4._0x4c7b73)][_0x1183d4(_0x2961d4._0x227f4c)] = _0x252227(_0x2961d4._0x5bed70);
  const _0x5c886f = document[_0x252227(1156)](_0x1183d4(_0x2961d4._0x2f45e2));
  _0x5c886f[_0x1183d4(_0x2961d4._0x509f67)][_0x1183d4(_0x2961d4._0x5e64d9)] = _0x252227(_0x2961d4._0xc39092);
  const _0x196102 = document[_0x252227(_0x2961d4._0x3103eb)]("button");
  _0x196102[_0x252227(_0x2961d4._0x27474a)] = _0x252227(2635);
  _0x196102[_0x252227(_0x2961d4._0x5c4280)] = _0x252227(1621);
  _0x196102[_0x1183d4(_0x2961d4._0x207f10)] = _0x1312ba ? _0x1183d4(1357) : _0x1183d4(_0x2961d4._0x328adb);
  _0x196102[_0x252227(_0x2961d4._0x4e43ac)][_0x252227(_0x2961d4._0x35f28a)] = _0x1183d4(_0x2961d4._0x323410);
  _0x511d9f[_0x1183d4(_0x2961d4._0x1c8f15)](_0x5c886f);
  _0x511d9f[_0x1183d4(1305)](_0x196102);
  const _0x4652e6 = document[_0x252227(1156)](_0x1183d4(_0x2961d4._0x32bab5));
  _0x4652e6[_0x252227(_0x2961d4._0x89523f)].cssText = _0x252227(_0x2961d4._0x46a773);
  _0x24c5d7.appendChild(_0x511d9f);
  _0x24c5d7[_0x252227(1305)](_0x4652e6);
  _0x5b8138.appendChild(_0x24c5d7);
  const _0x52afa5 = () => {
    const _0x594ed7 = {
      _0x2664ba: 1611,
      _0x43a0ff: 721,
      _0x13b546: 2988,
      _0x258d64: 1156,
      _0x21fe9d: 1481,
      _0x3d37ab: 1152,
      _0x1311f9: 3089,
      _0x27d036: 2635,
      _0x118e1e: 577,
      _0x31c1ac: 524,
      _0x20bd81: 2146,
      _0x1eccdd: 2875,
      _0x3e6a44: 1305
    };
    const _0x4fe3d2 = {
      _0x53a6a2: 3141
    };
    const _0x138e63 = _0x1183d4;
    const _0x32139e = _0x1183d4;
    const _0x484f97 = Array.isArray(_0x7e098c[_0x138e63(2568)]) ? _0x7e098c[_0x138e63(_0x4f3e44._0x488bfa)] : [];
    _0x5c886f[_0x138e63(_0x4f3e44._0x58a2f3)] = _0x1312ba ? _0x32139e(_0x4f3e44._0x405301) + _0x484f97[_0x138e63(_0x4f3e44._0x481011)] + "）" : _0x138e63(_0x4f3e44._0x38cd5d) + _0x484f97[_0x32139e(625)] + ")";
    _0x4652e6[_0x32139e(1198)] = "";
    if (!_0x484f97[_0x138e63(_0x4f3e44._0x481011)]) {
      const _0x53a3ea = document.createElement(_0x138e63(_0x4f3e44._0x38e34c));
      _0x53a3ea.style[_0x138e63(713)] = _0x138e63(1243);
      _0x53a3ea[_0x138e63(_0x4f3e44._0x56c257)] = _0x1312ba ? "（暂无二级步骤，点右侧按钮添加）" : _0x138e63(_0x4f3e44._0x335ff7);
      _0x4652e6[_0x32139e(_0x4f3e44._0x1a50cb)](_0x53a3ea);
    } else {
      _0x484f97.forEach((_0x496c82, _0x38f66f) => {
        const _0x1db49c = _0x138e63;
        const _0x59d15c = _0x138e63;
        const _0x47e6a5 = document[_0x1db49c(1156)](_0x1db49c(_0x594ed7._0x2664ba));
        _0x47e6a5[_0x59d15c(1481)].cssText = _0x1db49c(_0x594ed7._0x43a0ff);
        const _0x52cfb9 = document[_0x1db49c(1156)]("span");
        _0x52cfb9[_0x59d15c(577)] = "ms-type " + (MK_TYPE_CLS[_0x496c82[_0x1db49c(699)]] || _0x59d15c(_0x594ed7._0x13b546));
        _0x52cfb9[_0x59d15c(3089)] = mkTypeLabel(_0x496c82[_0x1db49c(699)]);
        const _0x51f014 = document[_0x59d15c(_0x594ed7._0x258d64)](_0x1db49c(1794));
        _0x51f014[_0x59d15c(577)] = _0x1db49c(1932);
        _0x51f014[_0x1db49c(_0x594ed7._0x21fe9d)][_0x59d15c(_0x594ed7._0x3d37ab)] = "1";
        _0x51f014[_0x1db49c(_0x594ed7._0x1311f9)] = mkSummary(_0x496c82);
        const _0x432a2f = document.createElement(_0x1db49c(_0x594ed7._0x27d036));
        _0x432a2f[_0x59d15c(699)] = "button";
        _0x432a2f[_0x1db49c(_0x594ed7._0x118e1e)] = "btn ghost";
        _0x432a2f.style.cssText = _0x59d15c(2054);
        _0x432a2f[_0x59d15c(3089)] = "✎";
        _0x432a2f[_0x1db49c(_0x594ed7._0x31c1ac)] = _0x1312ba ? "编辑" : "edit";
        _0x432a2f[_0x1db49c(2875)](_0x59d15c(844), () => {
          const _0x3517fa = {
            _0x3bcfd6: 3166
          };
          const _0x4700a6 = _0x1db49c;
          mkFormReaders[_0x4700a6(_0x4fe3d2._0x53a6a2)](_0x5bebbf => {
            const _0x56adee = _0x4700a6;
            try {
              _0x5bebbf[_0x56adee(_0x3517fa._0x3bcfd6)]();
            } catch (_0x147067) {}
          });
          mkRenderSteps();
          mkOpenStepModal(_0x496c82, false, _0x484f97);
        });
        const _0x8c1fd9 = document.createElement(_0x1db49c(_0x594ed7._0x27d036));
        _0x8c1fd9[_0x1db49c(699)] = _0x1db49c(2635);
        _0x8c1fd9[_0x59d15c(577)] = _0x1db49c(_0x594ed7._0x20bd81);
        _0x8c1fd9[_0x1db49c(_0x594ed7._0x21fe9d)][_0x59d15c(713)] = _0x59d15c(1068);
        _0x8c1fd9[_0x59d15c(3089)] = "✕";
        _0x8c1fd9[_0x1db49c(_0x594ed7._0x31c1ac)] = _0x1312ba ? "删除" : _0x1db49c(2313);
        _0x8c1fd9[_0x1db49c(_0x594ed7._0x1eccdd)]("click", () => {
          _0x484f97.splice(_0x38f66f, 1);
          _0x52afa5();
          mkRenderSteps();
        });
        _0x47e6a5[_0x59d15c(1305)](_0x52cfb9);
        _0x47e6a5[_0x1db49c(_0x594ed7._0x3e6a44)](_0x51f014);
        _0x47e6a5.appendChild(_0x432a2f);
        _0x47e6a5[_0x59d15c(1305)](_0x8c1fd9);
        _0x4652e6.appendChild(_0x47e6a5);
      });
    }
  };
  _0x196102[_0x1183d4(2875)](_0x1183d4(844), () => {
    const _0x19da89 = _0x1183d4;
    const _0x4637d8 = _0x1183d4;
    if (!mkEditGuard()) {
      return;
    }
    mkFormReaders[_0x19da89(3141)](_0x48f717 => {
      const _0x341bbb = _0x19da89;
      try {
        _0x48f717[_0x341bbb(_0x5d6ae5._0x37de72)]();
      } catch (_0x1e838c) {}
    });
    if (!Array[_0x19da89(752)](_0x7e098c.elseSteps)) {
      _0x7e098c[_0x19da89(2568)] = [];
    }
    const _0x1c827d = mkNewStep(_0x19da89(1955));
    _0x7e098c.elseSteps.push(_0x1c827d);
    _0x52afa5();
    mkRenderSteps();
    mkOpenStepModal(_0x1c827d, true, _0x7e098c[_0x4637d8(2568)]);
  });
  const _0x7179ec = () => {
    const _0x5c10ed = _0x1183d4;
    const _0x5a72a0 = _0x1183d4;
    _0x5b8138[_0x5c10ed(_0x32debf._0xeef556)].display = _0x4c268c.value === _0x5a72a0(_0x32debf._0x377d91) ? "" : "none";
    if (_0x4c268c[_0x5c10ed(_0x32debf._0xb9f2bf)] === _0x5c10ed(_0x32debf._0x7c08e3)) {
      _0x52afa5();
    }
  };
  _0x4c268c[_0x1183d4(2875)]("change", _0x7179ec);
  _0x3c6d1b[_0x1183d4(1305)](_0x4838b8);
  _0x3c6d1b[_0x1183d4(1305)](_0x4c268c);
  _0x3960ac[_0x252227(1305)](_0x3c6d1b);
  _0x3960ac[_0x1183d4(_0x2961d4._0x598165)](_0x5b8138);
  _0x7179ec();
  return _0x3960ac;
}
function mfPairPick(_0x58b1df, _0x42cc07) {
  const _0x6ce09d = {
    _0x56865c: 577,
    _0x1e50ef: 1156,
    _0x10444f: 2635,
    _0x1aaa3f: 3089,
    _0x32a038: 2875
  };
  const _0x51746a = {
    _0x488bc4: 3223
  };
  const _0x2f55a0 = {
    _0x2bc6f9: 261,
    _0x4d6bc5: 1988
  };
  const _0x5f1627 = _0x3ef6c5;
  const _0x329097 = _0x3ef6c5;
  const _0x1c8df5 = lang === "zh";
  const _0x2b2849 = document[_0x5f1627(1156)]("div");
  _0x2b2849[_0x329097(_0x6ce09d._0x56865c)] = _0x329097(438);
  const _0x49eee5 = document[_0x329097(_0x6ce09d._0x1e50ef)]("button");
  _0x49eee5.type = _0x5f1627(_0x6ce09d._0x10444f);
  _0x49eee5[_0x5f1627(577)] = _0x5f1627(2146);
  _0x49eee5[_0x329097(_0x6ce09d._0x1aaa3f)] = _0x58b1df;
  _0x49eee5[_0x329097(_0x6ce09d._0x32a038)](_0x329097(844), async () => {
    const _0x2ebb75 = _0x329097;
    const _0x3920c6 = _0x329097;
    const _0xb88c2e = await mkPickPoint(_0x1c8df5 ? _0x2ebb75(2048) : _0x2ebb75(_0x51746a._0x488bc4));
    if (!_0xb88c2e) {
      return;
    }
    _0x42cc07[_0x3920c6(3141)](_0x4e4191 => {
      const _0xcde22a = _0x3920c6;
      const _0x38b799 = _0x3920c6;
      _0x4e4191[_0xcde22a(1822)][_0x4e4191[_0x38b799(_0x2f55a0._0x2bc6f9)]] = _0x4e4191[_0xcde22a(658)] ? _0xb88c2e.y : _0xb88c2e.x;
      _0x4e4191.el[_0x38b799(_0x2f55a0._0x4d6bc5)] = _0x4e4191[_0xcde22a(1822)][_0x4e4191[_0xcde22a(_0x2f55a0._0x2bc6f9)]];
    });
  });
  _0x2b2849.appendChild(_0x49eee5);
  return _0x2b2849;
}
function mfSwipePick(_0x44d918, _0x3649e7) {
  const _0x1375e8 = {
    _0x45466e: 1611,
    _0x3d0abb: 577,
    _0xea0335: 2635,
    _0x23bdc2: 962,
    _0x3224ba: 1156,
    _0x5ebe72: 1794,
    _0x44ebef: 844,
    _0x844beb: 1305
  };
  const _0x8ab4fb = {
    _0x1d633e: 2067,
    _0xe7b3fa: 1938,
    _0x5da335: 3141,
    _0x5eacc8: 937
  };
  const _0x561f04 = {
    _0x77808c: 3089,
    _0x1e6082: 2312,
    _0x3d2bf1: 774
  };
  const _0x5a7dde = _0x54cfa6;
  const _0x3b6aac = _0x54cfa6;
  const _0x5ca2b7 = lang === "zh";
  const _0xdae504 = document[_0x5a7dde(1156)](_0x5a7dde(_0x1375e8._0x45466e));
  _0xdae504[_0x3b6aac(_0x1375e8._0x3d0abb)] = _0x5a7dde(438);
  const _0x25bd2f = document[_0x5a7dde(1156)](_0x3b6aac(2635));
  _0x25bd2f.type = _0x3b6aac(_0x1375e8._0xea0335);
  _0x25bd2f[_0x3b6aac(_0x1375e8._0x3d0abb)] = _0x5a7dde(515);
  _0x25bd2f[_0x5a7dde(3089)] = _0x5ca2b7 ? _0x5a7dde(896) : _0x3b6aac(_0x1375e8._0x23bdc2);
  const _0x3f0ef2 = document[_0x3b6aac(_0x1375e8._0x3224ba)](_0x5a7dde(_0x1375e8._0x5ebe72));
  _0x3f0ef2[_0x5a7dde(577)] = _0x5a7dde(1932);
  const _0x59a888 = () => {
    const _0x59e3aa = _0x3b6aac;
    const _0x520496 = _0x3b6aac;
    _0x3f0ef2[_0x59e3aa(_0x561f04._0x77808c)] = "(" + (Math[_0x520496(2312)](_0x44d918.x) || 0) + "," + (Math[_0x59e3aa(2312)](_0x44d918.y) || 0) + _0x59e3aa(3245) + (Math[_0x59e3aa(2312)](_0x44d918.x2) || 0) + "," + (Math[_0x520496(_0x561f04._0x1e6082)](_0x44d918.y2) || 0) + _0x59e3aa(_0x561f04._0x3d2bf1);
  };
  _0x59a888();
  _0x25bd2f[_0x5a7dde(2875)](_0x5a7dde(_0x1375e8._0x44ebef), async () => {
    const _0x5e122e = _0x5a7dde;
    const _0x5ad238 = _0x5a7dde;
    const _0x5b2ac4 = await mkPickSwipe(_0x5ca2b7 ? _0x5e122e(_0x8ab4fb._0x1d633e) : _0x5e122e(_0x8ab4fb._0xe7b3fa));
    if (!_0x5b2ac4) {
      return;
    }
    _0x44d918.x = _0x5b2ac4.x;
    _0x44d918.y = _0x5b2ac4.y;
    _0x44d918.x2 = _0x5b2ac4.x2;
    _0x44d918.y2 = _0x5b2ac4.y2;
    [_0x5b2ac4.x, _0x5b2ac4.y, _0x5b2ac4.x2, _0x5b2ac4.y2][_0x5e122e(_0x8ab4fb._0x5da335)]((_0xcb723c, _0x21d2e9) => {
      if (_0x3649e7[_0x21d2e9]) {
        _0x3649e7[_0x21d2e9].value = _0xcb723c;
      }
    });
    _0x59a888();
    toast(_0x5ca2b7 ? "滑动路径已设定 (" + _0x5b2ac4.x + "," + _0x5b2ac4.y + _0x5e122e(_0x8ab4fb._0x5eacc8) + _0x5b2ac4.x2 + "," + _0x5b2ac4.y2 + ")" : "swipe set (" + _0x5b2ac4.x + "," + _0x5b2ac4.y + ")→(" + _0x5b2ac4.x2 + "," + _0x5b2ac4.y2 + ")", "ok", 2200);
  });
  _0xdae504[_0x5a7dde(_0x1375e8._0x844beb)](_0x25bd2f);
  _0xdae504[_0x5a7dde(1305)](_0x3f0ef2);
  return _0xdae504;
}
function mfRectPick(_0x101b28) {
  const _0x43bb0c = {
    _0x5344cb: 1611,
    _0xac4ae2: 1156,
    _0xe56cd8: 699,
    _0x401e65: 577,
    _0x2059cf: 546,
    _0x24ee43: 1794,
    _0x420249: 577,
    _0x30f20f: 2875,
    _0x1db7ed: 2635
  };
  const _0x73a5a2 = {
    _0x3a1749: 568
  };
  const _0x2427ba = {
    _0xd526: 3135,
    _0x49ddbe: 656
  };
  const _0x4f421a = {
    _0x4e6d4e: 3089,
    _0x4ce837: 752,
    _0x1cb6d0: 568
  };
  const _0x402ac9 = _0x54cfa6;
  const _0x282c41 = _0x54cfa6;
  const _0x106d86 = lang === "zh";
  const _0xcba2b2 = document.createElement(_0x402ac9(_0x43bb0c._0x5344cb));
  _0xcba2b2[_0x402ac9(577)] = "mk-inline full";
  const _0xbb6a5 = document[_0x282c41(_0x43bb0c._0xac4ae2)](_0x282c41(2635));
  _0xbb6a5[_0x402ac9(_0x43bb0c._0xe56cd8)] = _0x402ac9(2635);
  _0xbb6a5[_0x282c41(_0x43bb0c._0x401e65)] = "btn ghost";
  _0xbb6a5.textContent = _0x106d86 ? _0x282c41(_0x43bb0c._0x2059cf) : _0x282c41(611);
  const _0x592c61 = document[_0x282c41(_0x43bb0c._0xac4ae2)](_0x402ac9(_0x43bb0c._0x24ee43));
  _0x592c61[_0x402ac9(_0x43bb0c._0x420249)] = _0x402ac9(1932);
  const _0x22d0e4 = () => {
    const _0x34efd8 = _0x282c41;
    const _0x311b53 = _0x282c41;
    _0x592c61[_0x34efd8(_0x4f421a._0x4e6d4e)] = Array[_0x34efd8(_0x4f421a._0x4ce837)](_0x101b28[_0x34efd8(_0x4f421a._0x1cb6d0)]) && _0x101b28.region[2] > 0 ? "[" + _0x101b28[_0x34efd8(568)].join(", ") + "] px" : _0x106d86 ? "全帧搜索" : _0x34efd8(1333);
  };
  _0x22d0e4();
  _0xbb6a5[_0x282c41(_0x43bb0c._0x30f20f)](_0x402ac9(844), async () => {
    const _0x4a9e59 = _0x282c41;
    const _0xd1a035 = _0x282c41;
    const _0x7a85ad = await mkPickRect(_0x106d86 ? _0x4a9e59(2465) : "Drag a search region (Esc to cancel)");
    if (_0x7a85ad && _0x7a85ad.w >= 8 && _0x7a85ad.h >= 8) {
      _0x101b28[_0xd1a035(568)] = [_0x7a85ad.x, _0x7a85ad.y, _0x7a85ad.w, _0x7a85ad.h];
    } else if (_0x7a85ad) {
      toast(_0x106d86 ? _0x4a9e59(439) : _0x4a9e59(_0x2427ba._0xd526), _0xd1a035(_0x2427ba._0x49ddbe));
    }
    _0x22d0e4();
  });
  const _0x2e80d3 = document[_0x402ac9(_0x43bb0c._0xac4ae2)](_0x282c41(2635));
  _0x2e80d3.type = _0x282c41(_0x43bb0c._0x1db7ed);
  _0x2e80d3.className = _0x282c41(2146);
  _0x2e80d3[_0x282c41(3089)] = _0x106d86 ? "清除" : "Clear";
  _0x2e80d3[_0x282c41(2875)](_0x282c41(844), () => {
    const _0x186bf5 = _0x282c41;
    _0x101b28[_0x186bf5(_0x73a5a2._0x3a1749)] = null;
    _0x22d0e4();
  });
  _0xcba2b2[_0x282c41(1305)](_0xbb6a5);
  _0xcba2b2[_0x402ac9(1305)](_0x2e80d3);
  _0xcba2b2[_0x402ac9(1305)](_0x592c61);
  return _0xcba2b2;
}
function mfTplCapture(_0x27338d) {
  const _0x2ef5d5 = {
    _0x3e79d9: 1156,
    _0xabf409: 577,
    _0x56b4f5: 438,
    _0xa61671: 2635,
    _0x5e78c4: 699,
    _0x58233d: 921,
    _0x2eee5f: 757,
    _0x4f8ca8: 550,
    _0x558015: 1481,
    _0x37c7eb: 1906,
    _0x8fd818: 394,
    _0x8dc617: 1525
  };
  const _0x37c14c = {
    _0xe2bc71: 3135
  };
  const _0x3b3353 = {
    _0x32849a: 3089,
    _0xbe8dee: 2444,
    _0xc0ef0b: 2504,
    _0x5a94b6: 1285
  };
  const _0xfc9aa9 = _0x3ef6c5;
  const _0x8d214e = _0x3ef6c5;
  const _0x2f3160 = lang === "zh";
  const _0x3c6f3d = document[_0xfc9aa9(_0x2ef5d5._0x3e79d9)]("div");
  _0x3c6f3d[_0xfc9aa9(_0x2ef5d5._0xabf409)] = _0x8d214e(_0x2ef5d5._0x56b4f5);
  const _0x4c2688 = document.createElement(_0x8d214e(_0x2ef5d5._0xa61671));
  _0x4c2688[_0x8d214e(_0x2ef5d5._0x5e78c4)] = _0x8d214e(2635);
  _0x4c2688[_0x8d214e(_0x2ef5d5._0xabf409)] = "btn primary";
  _0x4c2688[_0x8d214e(3089)] = _0x2f3160 ? _0xfc9aa9(1792) : "⬚ Capture template";
  const _0x555d2a = document[_0xfc9aa9(1156)]("img");
  _0x555d2a[_0xfc9aa9(577)] = _0xfc9aa9(_0x2ef5d5._0x58233d);
  _0x555d2a.style[_0x8d214e(_0x2ef5d5._0x2eee5f)] = _0x8d214e(_0x2ef5d5._0x4f8ca8);
  _0x555d2a[_0xfc9aa9(_0x2ef5d5._0x558015)][_0xfc9aa9(_0x2ef5d5._0x37c7eb)] = _0xfc9aa9(550);
  if (_0x27338d[_0xfc9aa9(1525)]) {
    _0x555d2a[_0x8d214e(_0x2ef5d5._0x8fd818)] = _0x27338d[_0xfc9aa9(_0x2ef5d5._0x8dc617)];
  } else {
    _0x555d2a[_0x8d214e(1481)][_0xfc9aa9(2552)] = "none";
  }
  const _0x3b6b43 = document.createElement(_0xfc9aa9(1794));
  _0x3b6b43[_0xfc9aa9(577)] = _0x8d214e(1932);
  const _0x5efcd0 = () => {
    const _0x373ea3 = _0xfc9aa9;
    const _0x55755a = _0xfc9aa9;
    _0x3b6b43[_0x373ea3(_0x3b3353._0x32849a)] = _0x27338d[_0x373ea3(1525)] ? _0x2f3160 ? "已截取模板" : _0x55755a(_0x3b3353._0xbe8dee) : _0x2f3160 ? _0x373ea3(_0x3b3353._0xc0ef0b) : _0x55755a(_0x3b3353._0x5a94b6);
  };
  _0x5efcd0();
  _0x4c2688[_0x8d214e(2875)](_0x8d214e(844), async () => {
    const _0x2d87ca = _0xfc9aa9;
    const _0x4260f8 = _0xfc9aa9;
    const _0x414e28 = await mkPickRect(_0x2f3160 ? "拖框截取模板小图（60-140px，Esc 取消）" : "Drag a box to capture the template (60-140px)");
    if (_0x414e28 && _0x414e28.w >= 8 && _0x414e28.h >= 8) {
      const _0x169bad = await mkCaptureTemplate(_0x414e28);
      if (_0x169bad) {
        _0x27338d[_0x2d87ca(1525)] = _0x169bad;
        _0x555d2a.src = _0x169bad;
        _0x555d2a.style[_0x4260f8(2552)] = "";
        _0x5efcd0();
        toast(_0x2f3160 ? "模板已截取 " + _0x414e28.w + "×" + _0x414e28.h + " px" : "template captured " + _0x414e28.w + "×" + _0x414e28.h + _0x2d87ca(589), "ok", 2200);
      }
    } else if (_0x414e28) {
      toast(_0x2f3160 ? "框太小（≥8px）" : _0x2d87ca(_0x37c14c._0xe2bc71), _0x4260f8(656));
    }
  });
  _0x3c6f3d.appendChild(_0x4c2688);
  _0x3c6f3d.appendChild(_0x555d2a);
  _0x3c6f3d[_0x8d214e(1305)](_0x3b6b43);
  return _0x3c6f3d;
}
function mfCondBuilder(_0x9a8846) {
  const _0x48fda4 = {
    _0x15e49f: 1156,
    _0x7a91bc: 859,
    _0x31a418: 2547,
    _0x2c7fe0: 778,
    _0x501019: 960,
    _0x427e7b: 1156,
    _0x1a19fd: 1611,
    _0xec8451: 1419,
    _0x3433b1: 2006,
    _0x15deca: 1305
  };
  const _0x35cff5 = {
    _0x2ddd26: 2096,
    _0x308a5a: 687,
    _0x3e2b56: 2916,
    _0x24084c: 2855,
    _0x3391ae: 1305,
    _0x18c7cc: 3023,
    _0x6ebfb2: 2455,
    _0x240fc8: 2572,
    _0x48fb0b: 1305,
    _0x140b2a: 3142
  };
  const _0x29995d = _0x3ef6c5;
  const _0x53d07e = _0x3ef6c5;
  const _0x1c9c9b = lang === "zh";
  const _0x1d04b1 = document[_0x29995d(_0x48fda4._0x15e49f)]("div");
  _0x1d04b1[_0x29995d(577)] = _0x29995d(_0x48fda4._0x7a91bc);
  const _0x2231fa = _0x9a8846[_0x53d07e(_0x48fda4._0x31a418)];
  const _0x38afda = mfSel(_0x2231fa, _0x29995d(2169), [[_0x53d07e(_0x48fda4._0x2c7fe0), _0x1c9c9b ? "找图片（A 图出现?）" : _0x53d07e(2155)], [_0x53d07e(2916), _0x1c9c9b ? _0x53d07e(323) : _0x53d07e(_0x48fda4._0x501019)], ["var", _0x1c9c9b ? _0x53d07e(1930) : _0x29995d(2450)]]);
  const _0x23bfa3 = document[_0x29995d(_0x48fda4._0x427e7b)](_0x29995d(_0x48fda4._0x1a19fd));
  _0x23bfa3.className = _0x29995d(_0x48fda4._0xec8451);
  const _0x3c0eae = () => {
    const _0x52d8cb = _0x29995d;
    const _0x540cd7 = _0x29995d;
    _0x23bfa3[_0x52d8cb(1198)] = "";
    const _0x55b772 = _0x2231fa[_0x540cd7(2169)];
    if (_0x55b772 === "img") {
      _0x23bfa3[_0x540cd7(1305)](mfTplCapture(_0x2231fa));
      _0x23bfa3[_0x540cd7(1305)](mfField(_0x1c9c9b ? _0x52d8cb(_0x35cff5._0x2ddd26) : _0x540cd7(837), mfNum(_0x2231fa, _0x52d8cb(1840), {
        def: 0.85,
        step: 0.01,
        min: 0.1,
        max: 0.99
      })));
      _0x23bfa3[_0x52d8cb(1305)](mfRectPick(_0x2231fa));
      _0x23bfa3[_0x52d8cb(1305)](mfField(_0x1c9c9b ? _0x52d8cb(_0x35cff5._0x308a5a) : _0x52d8cb(2340), mfNum(_0x2231fa, "timeoutMs", {
        def: 2000,
        step: 200,
        min: 200
      })));
    } else if (_0x55b772 === _0x52d8cb(_0x35cff5._0x3e2b56)) {
      _0x23bfa3.appendChild(mfField(_0x1c9c9b ? "查找文字" : _0x52d8cb(_0x35cff5._0x24084c), mfText(_0x2231fa, _0x52d8cb(_0x35cff5._0x3e2b56)), true));
      _0x23bfa3[_0x52d8cb(_0x35cff5._0x3391ae)](mfChk(_0x2231fa, "exact", _0x1c9c9b ? _0x52d8cb(_0x35cff5._0x18c7cc) : _0x52d8cb(248)));
      _0x23bfa3[_0x52d8cb(_0x35cff5._0x3391ae)](mfRectPick(_0x2231fa));
      _0x23bfa3.appendChild(mfField(_0x1c9c9b ? _0x52d8cb(687) : "Timeout (ms)", mfNum(_0x2231fa, "timeoutMs", {
        def: 2000,
        step: 200,
        min: 200
      })));
    } else {
      _0x23bfa3.appendChild(mfField(_0x1c9c9b ? _0x540cd7(_0x35cff5._0x6ebfb2) : _0x540cd7(2055), mfText(_0x2231fa, _0x540cd7(_0x35cff5._0x240fc8), {
        ph: _0x52d8cb(1663)
      })));
      _0x23bfa3[_0x52d8cb(1305)](mfField(_0x1c9c9b ? "比较" : _0x540cd7(359), mfSel(_0x2231fa, "op", [["eq", "=="], ["ne", "!="], ["gt", ">"], ["lt", "<"], ["ge", "≥"], ["le", "≤"]])));
      _0x23bfa3[_0x52d8cb(_0x35cff5._0x48fb0b)](mfField(_0x1c9c9b ? _0x540cd7(2323) : _0x540cd7(_0x35cff5._0x140b2a), mfText(_0x2231fa, _0x52d8cb(1988))));
    }
  };
  _0x38afda.addEventListener(_0x29995d(_0x48fda4._0x3433b1), _0x3c0eae);
  _0x1d04b1[_0x29995d(_0x48fda4._0x15deca)](mfField(_0x1c9c9b ? _0x29995d(2372) : "Condition", _0x38afda, false));
  _0x1d04b1[_0x53d07e(1305)](_0x23bfa3);
  _0x3c0eae();
  return _0x1d04b1;
}
function mkBuildForm(_0x575954) {
  const _0x24e117 = {
    _0x435def: 1198,
    _0x424c92: 699,
    _0x4e44e9: 1955,
    _0x1284f9: 374,
    _0x164037: 1994,
    _0x2d3d12: 2793,
    _0xf031e8: 716,
    _0x55f012: 1588,
    _0x415d19: 883,
    _0x296af8: 1305,
    _0x5e497a: 2537,
    _0x44dbcc: 2647,
    _0x2be3fc: 2640,
    _0x3a92fb: 2097,
    _0x459d76: 1103,
    _0x42df3b: 2493,
    _0x1a5a1e: 2855,
    _0x3d17c7: 294,
    _0x3f14fa: 572,
    _0x62d8c0: 2787,
    _0x237f4a: 2036,
    _0x2b1905: 2612,
    _0x4dff40: 1800,
    _0x5bdfc1: 1544,
    _0x47611a: 820,
    _0x4fca36: 912,
    _0x126423: 505,
    _0x5b43cf: 1305,
    _0xf76b05: 2118,
    _0x2f21cd: 2978,
    _0x776ae0: 331,
    _0x144551: 2179,
    _0x59e3db: 271,
    _0x43dc20: 2916,
    _0x29a751: 3023,
    _0x3ada13: 2340,
    _0x536930: 455,
    _0x8759fb: 1305,
    _0x115db3: 1656,
    _0x3542fa: 331,
    _0x1314fa: 388,
    _0x64635f: 1989,
    _0x176f9e: 2572,
    _0x461fd2: 1988,
    _0x382ac0: 1741,
    _0x5a3313: 989,
    _0x38d341: 1831,
    _0x4e0e2a: 331
  };
  const _0x41d329 = _0x3ef6c5;
  const _0x1b3095 = _0x3ef6c5;
  mkFormReaders = [];
  const _0x11b370 = $(_0x41d329(2127));
  _0x11b370[_0x41d329(_0x24e117._0x435def)] = "";
  const _0x44e6f9 = lang === "zh";
  const _0x24ae77 = (_0x806739, _0x5c6806, _0x586d69) => _0x11b370.appendChild(mfField(_0x806739, _0x5c6806, _0x586d69));
  const _0xbbd6a5 = () => _0x24ae77(_0x44e6f9 ? "步骤前延时 (ms)" : _0x41d329(2159), mfNum(_0x575954, _0x1b3095(1101), {
    def: 0,
    step: 50,
    min: 0
  }));
  if (_0x575954[_0x41d329(_0x24e117._0x424c92)] === _0x1b3095(_0x24e117._0x4e44e9) || _0x575954[_0x1b3095(699)] === _0x1b3095(2793)) {
    const _0x4498f2 = mfNum(_0x575954, "x", {
      step: 1
    });
    const _0x3d62e2 = mfNum(_0x575954, "y", {
      step: 1
    });
    _0x11b370[_0x41d329(1305)](mfPairPick(_0x44e6f9 ? _0x41d329(2498) : _0x1b3095(_0x24e117._0x1284f9), [{
      obj: _0x575954,
      key: "x",
      el: _0x4498f2
    }, {
      obj: _0x575954,
      key: "y",
      el: _0x3d62e2,
      isY: true
    }]));
    _0x24ae77(_0x41d329(2585), _0x4498f2);
    _0x24ae77(_0x1b3095(_0x24e117._0x164037), _0x3d62e2);
    if (_0x575954.type === _0x1b3095(_0x24e117._0x2d3d12)) {
      _0x24ae77(_0x44e6f9 ? _0x1b3095(_0x24e117._0xf031e8) : "Press duration (ms)", mfNum(_0x575954, _0x41d329(_0x24e117._0x55f012), {
        def: 800,
        step: 50,
        min: 100,
        max: 10000
      }));
    }
    _0xbbd6a5();
  } else if (_0x575954.type === _0x41d329(_0x24e117._0x415d19)) {
    const _0x1b2054 = mfNum(_0x575954, "x", {
      step: 1
    });
    const _0x645319 = mfNum(_0x575954, "y", {
      step: 1
    });
    const _0x1c51a1 = mfNum(_0x575954, "x2", {
      step: 1
    });
    const _0x312259 = mfNum(_0x575954, "y2", {
      step: 1
    });
    _0x11b370[_0x41d329(_0x24e117._0x296af8)](mfSwipePick(_0x575954, [_0x1b2054, _0x645319, _0x1c51a1, _0x312259]));
    _0x24ae77(_0x44e6f9 ? _0x41d329(_0x24e117._0x5e497a) : "Start X (px)", _0x1b2054);
    _0x24ae77(_0x44e6f9 ? _0x41d329(_0x24e117._0x44dbcc) : "Start Y (px)", _0x645319);
    _0x24ae77(_0x44e6f9 ? _0x1b3095(233) : _0x41d329(_0x24e117._0x2be3fc), _0x1c51a1);
    _0x24ae77(_0x44e6f9 ? _0x41d329(3010) : _0x1b3095(_0x24e117._0x3a92fb), _0x312259);
    _0x24ae77(_0x44e6f9 ? _0x1b3095(486) : _0x41d329(_0x24e117._0x459d76), mfNum(_0x575954, _0x41d329(_0x24e117._0x42df3b), {
      def: 500,
      step: 50,
      min: 100,
      max: 3000
    }));
    _0xbbd6a5();
  } else if (_0x575954.type === _0x41d329(1808)) {
    _0x24ae77(_0x44e6f9 ? "文字内容" : _0x1b3095(_0x24e117._0x1a5a1e), mfTextarea(_0x575954, _0x41d329(2916)), true);
    _0x11b370.appendChild(mfChk(_0x575954, _0x1b3095(_0x24e117._0x3d17c7), _0x44e6f9 ? "含数字时自动切数字键盘" : _0x1b3095(742)));
    _0xbbd6a5();
  } else if (_0x575954.type === _0x41d329(1387)) {
    _0x24ae77(_0x44e6f9 ? "导航键" : _0x41d329(_0x24e117._0x3f14fa), mfSel(_0x575954, _0x41d329(_0x24e117._0x62d8c0), [[_0x1b3095(2939), _0x44e6f9 ? _0x41d329(_0x24e117._0x237f4a) : _0x41d329(_0x24e117._0x2b1905)], [_0x41d329(2768), _0x44e6f9 ? _0x1b3095(_0x24e117._0x4dff40) : _0x41d329(929)], [_0x1b3095(_0x24e117._0x5bdfc1), _0x44e6f9 ? "Menu 菜单" : _0x41d329(2655)]]));
    _0xbbd6a5();
  } else if (_0x575954[_0x1b3095(_0x24e117._0x424c92)] === _0x41d329(2077)) {
    _0x24ae77(_0x44e6f9 ? "等待时间 (ms)" : _0x1b3095(1752), mfNum(_0x575954, "ms", {
      def: 1000,
      step: 100,
      min: 0
    }));
  } else if (_0x575954.type === "findImg") {
    _0x11b370[_0x1b3095(1305)](mfTplCapture(_0x575954));
    _0x24ae77(_0x44e6f9 ? _0x41d329(2096) : "Similarity", mfNum(_0x575954, _0x41d329(1840), {
      def: 0.85,
      step: 0.01,
      min: 0.1,
      max: 0.99
    }));
    _0x24ae77(_0x44e6f9 ? "搜索超时 (ms)" : _0x1b3095(2340), mfNum(_0x575954, _0x41d329(_0x24e117._0x47611a), {
      def: 5000,
      step: 500,
      min: 0
    }));
    _0x24ae77(_0x44e6f9 ? _0x41d329(_0x24e117._0x4fca36) : _0x41d329(_0x24e117._0x126423), mfNum(_0x575954, "pollMs", {
      def: 800,
      step: 100,
      min: 300
    }));
    _0x11b370[_0x1b3095(1305)](mfRectPick(_0x575954));
    _0x11b370[_0x1b3095(1305)](mfOnTimeoutGroup(_0x575954));
    _0x11b370[_0x41d329(_0x24e117._0x5b43cf)](mfChk(_0x575954, _0x1b3095(_0x24e117._0xf76b05), _0x44e6f9 ? _0x41d329(_0x24e117._0x2f21cd) : _0x1b3095(1656)));
    _0x24ae77(_0x44e6f9 ? _0x1b3095(_0x24e117._0x776ae0) : _0x1b3095(2921), mfText(_0x575954, _0x41d329(_0x24e117._0x144551), {
      ph: "var"
    }));
    _0xbbd6a5();
  } else if (_0x575954[_0x1b3095(699)] === _0x41d329(2953)) {
    _0x24ae77(_0x44e6f9 ? _0x1b3095(_0x24e117._0x59e3db) : "Text", mfText(_0x575954, _0x1b3095(_0x24e117._0x43dc20)), true);
    _0x11b370[_0x1b3095(_0x24e117._0x296af8)](mfChk(_0x575954, _0x41d329(575), _0x44e6f9 ? _0x41d329(_0x24e117._0x29a751) : "exact match (default: contains)"));
    _0x24ae77(_0x44e6f9 ? "搜索超时 (ms)" : _0x41d329(_0x24e117._0x3ada13), mfNum(_0x575954, _0x41d329(820), {
      def: 5000,
      step: 500,
      min: 0
    }));
    _0x24ae77(_0x44e6f9 ? "轮询间隔 (ms)" : _0x41d329(_0x24e117._0x126423), mfNum(_0x575954, _0x1b3095(_0x24e117._0x536930), {
      def: 800,
      step: 100,
      min: 300
    }));
    _0x11b370[_0x1b3095(1305)](mfRectPick(_0x575954));
    _0x11b370.appendChild(mfOnTimeoutGroup(_0x575954));
    _0x11b370[_0x1b3095(_0x24e117._0x8759fb)](mfChk(_0x575954, _0x41d329(_0x24e117._0xf76b05), _0x44e6f9 ? "找到后点击文字中心" : _0x1b3095(_0x24e117._0x115db3)));
    _0x24ae77(_0x44e6f9 ? _0x41d329(_0x24e117._0x3542fa) : _0x41d329(2921), mfText(_0x575954, "saveVar", {
      ph: _0x41d329(1663)
    }));
    _0xbbd6a5();
  } else if (_0x575954[_0x1b3095(_0x24e117._0x424c92)] === "if") {
    _0x11b370[_0x41d329(_0x24e117._0x5b43cf)](mfCondBuilder(_0x575954));
  } else if (_0x575954[_0x41d329(699)] === _0x41d329(2214)) {
    _0x24ae77(_0x44e6f9 ? "循环次数" : _0x1b3095(_0x24e117._0x1314fa), mfNum(_0x575954, "count", {
      def: 3,
      step: 1,
      min: 0
    }));
    _0x24ae77(_0x44e6f9 ? "次数取自变量（可选）" : _0x1b3095(2131), mfText(_0x575954, _0x41d329(277), {
      ph: _0x41d329(1663)
    }));
    _0x24ae77(_0x44e6f9 ? _0x1b3095(508) : _0x41d329(_0x24e117._0x64635f), mfNum(_0x575954, _0x1b3095(1609), {
      def: 500,
      step: 100,
      min: 0
    }));
  } else if (_0x575954.type === _0x41d329(273)) {
    _0x24ae77(_0x44e6f9 ? _0x41d329(2455) : "Name", mfText(_0x575954, _0x1b3095(_0x24e117._0x176f9e)));
    _0x24ae77(_0x44e6f9 ? "值（文字或数字）" : _0x41d329(3142), mfText(_0x575954, _0x1b3095(_0x24e117._0x461fd2)));
  } else if (_0x575954[_0x1b3095(699)] === "aiAction") {
    _0x24ae77(_0x44e6f9 ? _0x1b3095(2319) : _0x41d329(2615), mfTextarea(_0x575954, _0x1b3095(_0x24e117._0x382ac0)), true);
    _0x24ae77(_0x44e6f9 ? _0x1b3095(_0x24e117._0x5a3313) : "Max turns", mfNum(_0x575954, _0x1b3095(_0x24e117._0x38d341), {
      def: 8,
      step: 1,
      min: 1,
      max: 30
    }));
    _0x24ae77(_0x44e6f9 ? _0x41d329(_0x24e117._0x4e0e2a) : "Save result to variable (optional)", mfText(_0x575954, _0x41d329(2179), {
      ph: "var"
    }));
    _0xbbd6a5();
  }
}
function mkOpenStepModal(_0x2c0388, _0x320a8c, _0x3b6db6) {
  const _0x432b38 = {
    _0x461fa5: 2080,
    _0x5ced3d: 3089
  };
  const _0x392475 = _0x54cfa6;
  const _0x591a2c = _0x54cfa6;
  mkModalStep = _0x2c0388;
  mkModalIsNew = !!_0x320a8c;
  mkModalParentArr = _0x3b6db6 || null;
  const _0xd54946 = lang === "zh";
  $(_0x392475(_0x432b38._0x461fa5)).textContent = (_0x320a8c ? _0xd54946 ? _0x591a2c(2757) : _0x591a2c(493) : _0xd54946 ? _0x392475(823) : "Edit step: ") + mkTypeLabel(_0x2c0388.type);
  $("#mkStepErr")[_0x392475(_0x432b38._0x5ced3d)] = "";
  mkBuildForm(_0x2c0388);
  $("#mkStepModal")[_0x591a2c(2314)][_0x392475(3005)](_0x392475(1225));
}
function mkStepCancel() {
  const _0x1b53ef = {
    _0x386fe5: 2270,
    _0x260160: 2741,
    _0x2f0760: 2314,
    _0x5226a8: 2116,
    _0x502689: 1225
  };
  const _0x1a22d3 = _0x54cfa6;
  const _0x4fda89 = _0x54cfa6;
  if (mkModalStep && mkModalIsNew && mkModalParentArr) {
    const _0x112525 = mkModalParentArr[_0x1a22d3(_0x1b53ef._0x386fe5)](mkModalStep);
    if (_0x112525 >= 0) {
      mkModalParentArr[_0x1a22d3(_0x1b53ef._0x260160)](_0x112525, 1);
    }
    mkRenderSteps();
  }
  mkModalStep = null;
  $(_0x1a22d3(1090))[_0x4fda89(_0x1b53ef._0x2f0760)][_0x1a22d3(_0x1b53ef._0x5226a8)](_0x4fda89(_0x1b53ef._0x502689));
}
$(_0x3ef6c5(835))[_0x3ef6c5(2875)]("click", mkStepCancel);
$(_0x3ef6c5(1090))[_0x54cfa6(2875)](_0x54cfa6(844), _0x562f50 => {
  const _0x2c1ce3 = _0x3ef6c5;
  if (_0x562f50.target.id === _0x2c1ce3(3247)) {
    mkStepCancel();
  }
});
$(_0x54cfa6(732))[_0x3ef6c5(2875)](_0x3ef6c5(844), () => {
  const _0x5a4a90 = {
    _0x3d35e0: 699,
    _0x2d4c3c: 2547,
    _0x388282: 2169,
    _0x274b1a: 1525,
    _0x54e15e: 3089,
    _0x3a5e35: 2953,
    _0x2b3d79: 3089,
    _0x1c4658: 699,
    _0x5daca3: 2916,
    _0x1a7562: 2334,
    _0x165243: 699,
    _0x46c16d: 273,
    _0x5260d1: 2572,
    _0x566ca0: 2593,
    _0x40ea48: 2547,
    _0x3f56d3: 2547,
    _0x2f6314: 2169,
    _0x10338d: 2916,
    _0x444280: 3066,
    _0x21c965: 2116
  };
  const _0x5c629f = {
    _0x5205a9: 3166
  };
  const _0x2cd846 = _0x3ef6c5;
  const _0x200bf6 = _0x3ef6c5;
  const _0x42c459 = mkModalStep;
  if (!_0x42c459) {
    return;
  }
  mkFormReaders.forEach(_0x260bbb => {
    const _0x281583 = _0xf086;
    try {
      _0x260bbb[_0x281583(_0x5c629f._0x5205a9)]();
    } catch (_0x3bbc38) {}
  });
  const _0x441948 = lang === "zh";
  const _0x329d88 = _0x42c459[_0x2cd846(_0x5a4a90._0x3d35e0)] === "if" && _0x42c459[_0x200bf6(_0x5a4a90._0x2d4c3c)] && _0x42c459.cond[_0x2cd846(_0x5a4a90._0x388282)] === _0x200bf6(778);
  if ((_0x42c459[_0x200bf6(699)] === _0x2cd846(2406) || _0x329d88) && !(_0x42c459[_0x2cd846(699)] === _0x2cd846(2406) ? _0x42c459.tpl : _0x42c459[_0x2cd846(_0x5a4a90._0x2d4c3c)][_0x2cd846(_0x5a4a90._0x274b1a)])) {
    $(_0x200bf6(2832))[_0x2cd846(_0x5a4a90._0x54e15e)] = _0x441948 ? "请先「截模板」选取模板小图" : _0x200bf6(1149);
    return;
  }
  if (_0x42c459[_0x2cd846(699)] === _0x200bf6(_0x5a4a90._0x3a5e35) && !String(_0x42c459.text || "").trim()) {
    $(_0x2cd846(2832))[_0x200bf6(_0x5a4a90._0x2b3d79)] = _0x441948 ? _0x200bf6(3082) : "Enter the text to find";
    return;
  }
  if (_0x42c459[_0x200bf6(_0x5a4a90._0x1c4658)] === "inputText" && !String(_0x42c459[_0x2cd846(_0x5a4a90._0x5daca3)] || "")[_0x200bf6(_0x5a4a90._0x1a7562)]()) {
    $(_0x2cd846(2832))[_0x200bf6(3089)] = _0x441948 ? "请输入要输入的文字" : "Enter the text to type";
    return;
  }
  if (_0x42c459[_0x2cd846(_0x5a4a90._0x165243)] === _0x200bf6(_0x5a4a90._0x46c16d) && !String(_0x42c459[_0x200bf6(_0x5a4a90._0x5260d1)] || "")[_0x2cd846(_0x5a4a90._0x1a7562)]()) {
    $(_0x200bf6(2832))[_0x2cd846(3089)] = _0x441948 ? _0x2cd846(_0x5a4a90._0x566ca0) : "Variable name required";
    return;
  }
  if (_0x42c459[_0x2cd846(699)] === "if" && _0x42c459[_0x2cd846(_0x5a4a90._0x40ea48)] && _0x42c459[_0x2cd846(_0x5a4a90._0x3f56d3)][_0x2cd846(_0x5a4a90._0x2f6314)] === _0x2cd846(_0x5a4a90._0x10338d) && !String(_0x42c459.cond[_0x200bf6(_0x5a4a90._0x5daca3)] || "").trim()) {
    $(_0x200bf6(2832))[_0x2cd846(3089)] = _0x441948 ? _0x2cd846(_0x5a4a90._0x444280) : _0x200bf6(1205);
    return;
  }
  if (_0x42c459.type === _0x200bf6(2200) && !String(_0x42c459.goal || "")[_0x2cd846(_0x5a4a90._0x1a7562)]()) {
    $(_0x200bf6(2832)).textContent = _0x441948 ? _0x200bf6(2149) : _0x200bf6(1761);
    return;
  }
  $(_0x2cd846(2832))[_0x200bf6(3089)] = "";
  mkModalStep = null;
  $(_0x200bf6(1090))[_0x2cd846(2314)][_0x200bf6(_0x5a4a90._0x21c965)]("show");
  mkRenderSteps();
});
$$(_0x3ef6c5(1816))[_0x3ef6c5(3141)](_0x329cea => {
  const _0x295f89 = {
    _0x33148b: 844
  };
  const _0x5e74ea = {
    _0x107572: 1393,
    _0x27d419: 285,
    _0x10912a: 2456
  };
  const _0x42343a = _0x3ef6c5;
  const _0x9a50f8 = _0x3ef6c5;
  _0x329cea[_0x42343a(2875)](_0x9a50f8(_0x295f89._0x33148b), () => {
    const _0x128af3 = _0x9a50f8;
    const _0x1d6a87 = _0x9a50f8;
    if (!mkEditGuard()) {
      return;
    }
    const _0x1cc2bd = mkNewStep(_0x329cea[_0x128af3(_0x5e74ea._0x107572)][_0x1d6a87(_0x5e74ea._0x27d419)]);
    state.mk[_0x1d6a87(1878)][_0x128af3(_0x5e74ea._0x10912a)](_0x1cc2bd);
    mkRenderSteps();
    mkOpenStepModal(_0x1cc2bd, true, state.mk[_0x128af3(1878)]);
  });
});
async function mkRenderSlots() {
  const _0x450009 = {
    _0x36d9e8: 2847,
    _0x22c3db: 2280,
    _0x2dd36c: 1198
  };
  const _0x1f149b = {
    _0x156046: 2635,
    _0x4c06a9: 577,
    _0x5b7ff8: 1032,
    _0x3830d4: 1774,
    _0x3b47f7: 1481,
    _0x2a8bfb: 2082,
    _0x5f37f7: 3089,
    _0x47f209: 2875
  };
  const _0x59a69f = _0x3ef6c5;
  const _0x3e4e87 = _0x3ef6c5;
  const _0x2e0b24 = $(_0x59a69f(724));
  const _0x33a05b = mkArm();
  let _0x56b367 = _0x33a05b ? await api[_0x3e4e87(2380)].list(_0x33a05b[_0x3e4e87(_0x450009._0x36d9e8)]) : [];
  _0x56b367 = [...new Set(_0x56b367)][_0x59a69f(_0x450009._0x22c3db)]((_0x483370, _0x14a0fb) => (parseInt(_0x483370) || 0) - (parseInt(_0x14a0fb) || 0) || _0x483370.localeCompare(_0x14a0fb));
  _0x2e0b24[_0x59a69f(_0x450009._0x2dd36c)] = "";
  const _0xa1244c = state.mkSlotsSel ?? state[_0x59a69f(985)];
  _0x56b367[_0x59a69f(3141)](_0x5b6c04 => {
    const _0x6ccf29 = {
      _0x1f3f11: 2009,
      _0xe35eee: 656,
      _0x2e916f: 336
    };
    const _0x172f99 = _0x3e4e87;
    const _0x215bfb = _0x3e4e87;
    const _0x21dcc6 = document[_0x172f99(1156)](_0x172f99(_0x1f149b._0x156046));
    _0x21dcc6[_0x172f99(699)] = _0x215bfb(_0x1f149b._0x156046);
    _0x21dcc6[_0x215bfb(_0x1f149b._0x4c06a9)] = _0x172f99(_0x1f149b._0x5b7ff8) + (String(_0x5b6c04) === String(_0xa1244c) ? _0x172f99(_0x1f149b._0x3830d4) : "");
    _0x21dcc6[_0x215bfb(_0x1f149b._0x3b47f7)][_0x215bfb(757)] = _0x172f99(1297);
    _0x21dcc6.style[_0x172f99(_0x1f149b._0x2a8bfb)] = _0x172f99(1458);
    _0x21dcc6[_0x172f99(_0x1f149b._0x5f37f7)] = _0x5b6c04;
    _0x21dcc6[_0x172f99(_0x1f149b._0x47f209)]("click", async () => {
      const _0x27f627 = _0x215bfb;
      const _0x57f11e = _0x215bfb;
      if (!requireConnected()) {
        return;
      }
      if (state.mk[_0x27f627(2249)]) {
        toast(lang === "zh" ? _0x57f11e(2621) : _0x27f627(_0x6ccf29._0x1f3f11), _0x27f627(_0x6ccf29._0xe35eee));
        return;
      }
      if (state[_0x57f11e(2520)]) {
        toast(lang === "zh" ? _0x27f627(_0x6ccf29._0x2e916f) : _0x27f627(2632), _0x27f627(656));
        return;
      }
      state[_0x27f627(2686)] = String(_0x5b6c04);
      await applySlot(String(_0x5b6c04));
      mkRenderSlots();
      mkRenderRunSlots();
    });
    _0x2e0b24.appendChild(_0x21dcc6);
  });
}
async function mkRenderRunSlots() {
  const _0x553403 = {
    _0x13f6c7: 2380,
    _0x2ef706: 1029,
    _0x1dbccc: 2280,
    _0x39adf5: 625,
    _0x3bf08d: 3141
  };
  const _0x11d825 = {
    _0x1ebfb3: 577,
    _0x7b260b: 2387,
    _0x43c40c: 420,
    _0x395c42: 1059,
    _0x24fae1: 1506,
    _0x48e17a: 1794,
    _0x427010: 372,
    _0x57ca76: 2006,
    _0x41d1db: 1305
  };
  const _0x2bad40 = {
    _0x3f6626: 2559,
    _0x5bb3e8: 2387,
    _0x1a841c: 3005,
    _0x45ca0c: 2313,
    _0xed23f5: 2872
  };
  const _0x227b30 = _0x54cfa6;
  const _0x4dbf53 = _0x54cfa6;
  const _0x57d903 = $("#mkRunSlots");
  const _0x47c15e = mkArm();
  let _0x2999c7 = _0x47c15e ? await api[_0x227b30(_0x553403._0x13f6c7)][_0x4dbf53(_0x553403._0x2ef706)](_0x47c15e[_0x227b30(2847)]) : [];
  _0x2999c7 = [...new Set(_0x2999c7)][_0x227b30(_0x553403._0x1dbccc)]((_0x107745, _0x399372) => (parseInt(_0x107745) || 0) - (parseInt(_0x399372) || 0) || _0x107745[_0x4dbf53(678)](_0x399372));
  _0x57d903[_0x4dbf53(1198)] = "";
  if (!_0x2999c7[_0x227b30(_0x553403._0x39adf5)]) {
    _0x57d903[_0x227b30(1198)] = "<span class=\"rec-check-empty\">" + (lang === "zh" ? "无机位" : "No slots") + "</span>";
  }
  _0x2999c7[_0x227b30(_0x553403._0x3bf08d)](_0x5ca71c => {
    const _0x317cee = _0x227b30;
    const _0x2930c9 = _0x227b30;
    const _0x329b53 = document[_0x317cee(1156)](_0x317cee(3197));
    _0x329b53[_0x317cee(_0x11d825._0x1ebfb3)] = "rec-check-item" + (state[_0x2930c9(2387)][_0x2930c9(420)](String(_0x5ca71c)) ? _0x2930c9(324) : "");
    _0x329b53.innerHTML = _0x317cee(1821) + (state[_0x2930c9(_0x11d825._0x7b260b)][_0x317cee(_0x11d825._0x43c40c)](String(_0x5ca71c)) ? _0x317cee(2872) : "") + _0x2930c9(_0x11d825._0x395c42);
    _0x329b53[_0x2930c9(_0x11d825._0x24fae1)](_0x2930c9(_0x11d825._0x48e17a)).textContent = _0x5ca71c;
    _0x329b53[_0x2930c9(1506)](_0x317cee(_0x11d825._0x427010))[_0x2930c9(2875)](_0x2930c9(_0x11d825._0x57ca76), _0x3c6001 => {
      const _0x4f584b = _0x2930c9;
      const _0x47482d = _0x2930c9;
      if (_0x3c6001[_0x4f584b(_0x2bad40._0x3f6626)].checked) {
        state[_0x4f584b(_0x2bad40._0x5bb3e8)][_0x47482d(_0x2bad40._0x1a841c)](String(_0x5ca71c));
      } else {
        state.mkRunSlots[_0x4f584b(_0x2bad40._0x45ca0c)](String(_0x5ca71c));
      }
      _0x329b53.classList[_0x47482d(494)]("on", _0x3c6001[_0x4f584b(2559)][_0x47482d(_0x2bad40._0xed23f5)]);
    });
    _0x57d903[_0x317cee(_0x11d825._0x41d1db)](_0x329b53);
  });
}
async function mkLoadScripts() {
  const _0xbfa433 = {
    _0x334997: 325
  };
  const _0x9f1496 = _0x3ef6c5;
  const _0x2bc758 = _0x3ef6c5;
  const _0x45e6c9 = mkArm();
  const _0x4faaf4 = _0x45e6c9 ? await api.scripts[_0x9f1496(1029)](_0x45e6c9[_0x9f1496(2847)]) : [];
  state[_0x9f1496(325)] = _0x4faaf4.filter(_0x145525 => _0x145525[_0x9f1496(694)]);
  return state[_0x2bc758(_0xbfa433._0x334997)];
}
async function mkRenderScriptList() {
  const _0x365d2 = {
    _0x3c2f1c: 1198,
    _0x2cd867: 625,
    _0x447bdc: 2794,
    _0x118bf4: 2705,
    _0x2c6d25: 3141
  };
  const _0x4aa275 = {
    _0x14feec: 1156,
    _0x577d9f: 1611,
    _0x486ea6: 2764,
    _0x10c2f0: 1878,
    _0x9de010: 467,
    _0x462516: 1208,
    _0x5e11e7: 442,
    _0x3345ab: 1208,
    _0x535031: 2050,
    _0x37ffb0: 1208,
    _0x535183: 1144,
    _0x545386: 1506,
    _0x185a02: 253,
    _0x3bc4cb: 844,
    _0xe911e9: 2875
  };
  const _0xdc6dd0 = {
    _0x269266: 1393,
    _0x507443: 2116,
    _0x5c782b: 2313,
    _0x33edf3: 2795,
    _0x3e2ef5: 2572,
    _0x4ec0c6: 1393,
    _0x3d8ea0: 1109,
    _0x5adb56: 2314,
    _0x4f660f: 1675
  };
  const _0x2a1aac = _0x54cfa6;
  const _0x5a90ca = _0x54cfa6;
  const _0x5bd2e5 = await mkLoadScripts();
  const _0x324e9b = $("#mkScriptList");
  _0x324e9b[_0x2a1aac(_0x365d2._0x3c2f1c)] = "";
  if (!_0x5bd2e5[_0x5a90ca(_0x365d2._0x2cd867)]) {
    _0x324e9b[_0x2a1aac(_0x365d2._0x3c2f1c)] = _0x2a1aac(_0x365d2._0x447bdc) + (lang === "zh" ? "还没有制作脚本——新建或导入录制脚本" : _0x2a1aac(1232)) + _0x5a90ca(_0x365d2._0x118bf4);
  }
  _0x5bd2e5[_0x2a1aac(_0x365d2._0x2c6d25)](_0xb5cc38 => {
    const _0x15d2a4 = _0x2a1aac;
    const _0x110ef6 = _0x2a1aac;
    const _0x43024b = document[_0x15d2a4(_0x4aa275._0x14feec)](_0x15d2a4(_0x4aa275._0x577d9f));
    _0x43024b[_0x110ef6(577)] = "rec-script-row" + (state[_0x15d2a4(444)].has(_0xb5cc38.id) ? " picked" : "");
    const _0x108808 = new Date(_0xb5cc38[_0x110ef6(1998)] || _0xb5cc38[_0x110ef6(_0x4aa275._0x486ea6)] || Date[_0x110ef6(2878)]());
    const _0x25339e = _0xb5cc38[_0x110ef6(_0x4aa275._0x10c2f0)] + " " + (lang === "zh" ? "步" : _0x110ef6(1878)) + _0x110ef6(_0x4aa275._0x9de010) + (_0xb5cc38[_0x110ef6(2589)] ?? "-") + " · " + String(_0x108808[_0x110ef6(849)]() + 1)[_0x110ef6(_0x4aa275._0x462516)](2, "0") + "-" + String(_0x108808.getDate())[_0x110ef6(_0x4aa275._0x462516)](2, "0") + " " + String(_0x108808[_0x15d2a4(_0x4aa275._0x5e11e7)]())[_0x15d2a4(_0x4aa275._0x3345ab)](2, "0") + ":" + String(_0x108808[_0x110ef6(_0x4aa275._0x535031)]())[_0x110ef6(_0x4aa275._0x37ffb0)](2, "0");
    _0x43024b[_0x15d2a4(1198)] = "<span class=\"rs-name\"></span><span class=\"rs-meta\">" + _0x25339e + _0x15d2a4(1572);
    _0x43024b[_0x110ef6(1506)](_0x15d2a4(_0x4aa275._0x535183)).textContent = _0xb5cc38[_0x15d2a4(2572)];
    _0x43024b[_0x110ef6(1506)](_0x110ef6(253))[_0x15d2a4(3089)] = lang === "zh" ? "编辑" : "Edit";
    _0x43024b[_0x110ef6(_0x4aa275._0x545386)](_0x15d2a4(460))[_0x15d2a4(3089)] = lang === "zh" ? "删除" : _0x110ef6(1079);
    _0x43024b.querySelector(_0x110ef6(_0x4aa275._0x185a02)).addEventListener(_0x110ef6(_0x4aa275._0x3bc4cb), () => mkEditScript(_0xb5cc38.id));
    const _0x35f02e = _0x43024b[_0x15d2a4(_0x4aa275._0x545386)](_0x110ef6(460));
    _0x35f02e[_0x110ef6(_0x4aa275._0xe911e9)](_0x110ef6(844), async () => {
      const _0x3b5034 = {
        _0x1ce63c: 1496,
        _0x4923de: 1109,
        _0xd3afcb: 3089
      };
      const _0x534bd3 = _0x110ef6;
      const _0x165b5f = _0x110ef6;
      if (_0x35f02e[_0x534bd3(_0xdc6dd0._0x269266)].sure === "1") {
        await api.scripts[_0x165b5f(_0xdc6dd0._0x507443)](mkArm()[_0x165b5f(2847)], _0xb5cc38.id);
        state.mkRunScripts[_0x534bd3(_0xdc6dd0._0x5c782b)](_0xb5cc38.id);
        mkLog(_0x534bd3(656), (lang === "zh" ? _0x534bd3(403) : _0x534bd3(_0xdc6dd0._0x33edf3)) + ": " + _0xb5cc38[_0x165b5f(_0xdc6dd0._0x3e2ef5)]);
        await mkRenderScriptList();
      } else {
        _0x35f02e[_0x165b5f(_0xdc6dd0._0x4ec0c6)][_0x534bd3(_0xdc6dd0._0x3d8ea0)] = "1";
        _0x35f02e.textContent = lang === "zh" ? "确认?" : _0x165b5f(744);
        _0x35f02e[_0x165b5f(_0xdc6dd0._0x5adb56)][_0x165b5f(3005)](_0x165b5f(_0xdc6dd0._0x4f660f));
        setTimeout(() => {
          const _0x4f23d5 = _0x534bd3;
          const _0x4720a4 = _0x534bd3;
          if (_0x35f02e[_0x4f23d5(_0x3b5034._0x1ce63c)]) {
            delete _0x35f02e[_0x4720a4(1393)][_0x4720a4(_0x3b5034._0x4923de)];
            _0x35f02e[_0x4720a4(_0x3b5034._0xd3afcb)] = lang === "zh" ? "删除" : "Del";
            _0x35f02e.classList.remove("danger");
          }
        }, 2600);
      }
    });
    _0x324e9b.appendChild(_0x43024b);
  });
  mkRenderRunChecks();
}
function mkRenderRunChecks() {
  const _0x25a5e4 = {
    _0x45054b: 2095,
    _0x313807: 325,
    _0x2620a1: 625,
    _0x1eb081: 2705,
    _0x48bc71: 325,
    _0xd2c1cb: 3141
  };
  const _0x1768ab = {
    _0x26ff43: 577,
    _0x492614: 324,
    _0x594d11: 420,
    _0x4db328: 650,
    _0xd2edf2: 1506,
    _0x32cea9: 2262,
    _0x5a54d5: 2572,
    _0x199db2: 1506,
    _0x3a1c9b: 372,
    _0x34070d: 2875,
    _0x5ad8fb: 2006
  };
  const _0x2f50df = _0x3ef6c5;
  const _0x34d1fb = _0x3ef6c5;
  const _0x4a62aa = $(_0x2f50df(_0x25a5e4._0x45054b));
  _0x4a62aa[_0x2f50df(1198)] = "";
  if (!state[_0x2f50df(_0x25a5e4._0x313807)][_0x2f50df(_0x25a5e4._0x2620a1)]) {
    _0x4a62aa.innerHTML = _0x34d1fb(2794) + (lang === "zh" ? "无脚本" : _0x34d1fb(866)) + _0x34d1fb(_0x25a5e4._0x1eb081);
    return;
  }
  state[_0x34d1fb(_0x25a5e4._0x48bc71)][_0x34d1fb(_0x25a5e4._0xd2c1cb)](_0x3e53b6 => {
    const _0x19c804 = {
      _0x58de6e: 2559,
      _0x205ba7: 356,
      _0x40fd14: 325,
      _0x388b5b: 2270,
      _0x11ddb7: 494,
      _0x9ea89e: 2986
    };
    const _0x2de2c7 = _0x34d1fb;
    const _0x59e2dc = _0x34d1fb;
    const _0x499b45 = document[_0x2de2c7(1156)](_0x2de2c7(3197));
    _0x499b45[_0x59e2dc(_0x1768ab._0x26ff43)] = _0x2de2c7(260) + (state[_0x2de2c7(444)].has(_0x3e53b6.id) ? _0x59e2dc(_0x1768ab._0x492614) : "");
    _0x499b45.title = _0x3e53b6.name + _0x59e2dc(2782) + _0x3e53b6[_0x59e2dc(1878)] + _0x2de2c7(1102);
    _0x499b45[_0x2de2c7(1198)] = "<input type=\"checkbox\" " + (state[_0x2de2c7(444)][_0x2de2c7(_0x1768ab._0x594d11)](_0x3e53b6.id) ? _0x2de2c7(2872) : "") + _0x2de2c7(_0x1768ab._0x4db328);
    _0x499b45[_0x2de2c7(_0x1768ab._0xd2edf2)](_0x2de2c7(_0x1768ab._0x32cea9))[_0x2de2c7(3089)] = _0x3e53b6[_0x2de2c7(_0x1768ab._0x5a54d5)] + " (" + _0x3e53b6[_0x2de2c7(1878)] + ")";
    _0x499b45[_0x59e2dc(_0x1768ab._0x199db2)](_0x2de2c7(_0x1768ab._0x3a1c9b))[_0x59e2dc(_0x1768ab._0x34070d)](_0x2de2c7(_0x1768ab._0x5ad8fb), _0x1ffc5e => {
      const _0x4aefa8 = _0x2de2c7;
      const _0x22e2d1 = _0x2de2c7;
      if (_0x1ffc5e.target[_0x4aefa8(2872)]) {
        state.mkRunScripts[_0x22e2d1(3005)](_0x3e53b6.id);
      } else {
        state[_0x22e2d1(444)].delete(_0x3e53b6.id);
      }
      _0x499b45.classList[_0x22e2d1(494)]("on", _0x1ffc5e[_0x4aefa8(_0x19c804._0x58de6e)].checked);
      const _0x12544f = $$(_0x22e2d1(_0x19c804._0x205ba7))[state[_0x4aefa8(_0x19c804._0x40fd14)][_0x4aefa8(_0x19c804._0x388b5b)](_0x3e53b6)];
      if (_0x12544f) {
        _0x12544f.classList[_0x4aefa8(_0x19c804._0x11ddb7)](_0x4aefa8(_0x19c804._0x9ea89e), _0x1ffc5e.target.checked);
      }
    });
    _0x4a62aa.appendChild(_0x499b45);
  });
}
async function mkEditScript(_0x20910a) {
  const _0x2f7023 = {
    _0x415db0: 656,
    _0x13e90f: 2249,
    _0x4abdfd: 1926,
    _0x5954e8: 2330,
    _0x38f0f2: 1878,
    _0x32b1ca: 1710,
    _0x2d9c87: 1540,
    _0x488ac3: 2860,
    _0x452de4: 1354
  };
  const _0x288849 = _0x3ef6c5;
  const _0x19fa5c = _0x3ef6c5;
  if (state[_0x288849(2520)]) {
    toast(lang === "zh" ? "执行中不能编辑" : "Cannot edit while running", _0x19fa5c(_0x2f7023._0x415db0));
    return;
  }
  if (state.mk[_0x288849(_0x2f7023._0x13e90f)]) {
    toast(lang === "zh" ? _0x19fa5c(_0x2f7023._0x4abdfd) : _0x19fa5c(_0x2f7023._0x5954e8), _0x288849(656));
    return;
  }
  const _0x325229 = mkArm();
  const _0x188602 = await api[_0x288849(914)][_0x19fa5c(3166)](_0x325229.uniqueId, _0x20910a);
  if (!_0x188602) {
    return;
  }
  state.mk[_0x19fa5c(_0x2f7023._0x38f0f2)] = ensureStepIds(JSON.parse(JSON[_0x288849(_0x2f7023._0x32b1ca)](_0x188602[_0x288849(_0x2f7023._0x38f0f2)] || [])));
  state.mk[_0x19fa5c(_0x2f7023._0x2d9c87)] = _0x20910a;
  $(_0x19fa5c(_0x2f7023._0x488ac3))[_0x288849(1988)] = _0x188602.name;
  mkRenderSteps();
  mkLog(_0x288849(1920), (lang === "zh" ? _0x19fa5c(3087) : _0x288849(_0x2f7023._0x452de4)) + ": " + _0x188602.name);
}
function updateMkUi() {
  const _0x526b73 = {
    _0x72eeec: 2024,
    _0xaaaeb7: 2308,
    _0x33e812: 2308,
    _0x4b459e: 282,
    _0x19da6d: 2084,
    _0x5a3ed7: 2314,
    _0x34f647: 494,
    _0x46323f: 1078,
    _0x323e2a: 3089,
    _0x4777f1: 2027,
    _0x26d71a: 1878,
    _0x505eff: 1878,
    _0x1b9045: 1878,
    _0x3cf113: 625,
    _0x174070: 1102,
    _0x2e94e3: 3144,
    _0x516470: 358,
    _0x332063: 1798,
    _0x47fab8: 2520,
    _0x34938b: 2249
  };
  const _0x3996fb = _0x3ef6c5;
  const _0x54f040 = _0x3ef6c5;
  const _0x5e7230 = state.mk;
  const _0x355d2b = _0x5e7230.making;
  $("#btnMkStart")[_0x3996fb(2308)] = _0x355d2b;
  $(_0x3996fb(_0x526b73._0x72eeec))[_0x3996fb(_0x526b73._0xaaaeb7)] = !_0x355d2b;
  $(_0x3996fb(1240))[_0x54f040(_0x526b73._0x33e812)] = _0x355d2b;
  $(_0x54f040(_0x526b73._0x4b459e))[_0x54f040(_0x526b73._0xaaaeb7)] = _0x355d2b || !_0x5e7230[_0x3996fb(1878)].length;
  const _0x2474e8 = $("#mkBadge");
  const _0x8657ec = _0x2474e8[_0x3996fb(1506)](_0x3996fb(_0x526b73._0x19da6d));
  $("#mkStage")[_0x54f040(_0x526b73._0x5a3ed7)][_0x54f040(_0x526b73._0x34f647)](_0x3996fb(2536), _0x355d2b);
  _0x2474e8.classList[_0x3996fb(494)](_0x3996fb(_0x526b73._0x46323f), _0x355d2b);
  _0x8657ec[_0x3996fb(_0x526b73._0x323e2a)] = _0x355d2b ? lang === "zh" ? _0x3996fb(_0x526b73._0x4777f1) + _0x5e7230.steps[_0x54f040(625)] : _0x3996fb(3145) + _0x5e7230[_0x3996fb(_0x526b73._0x26d71a)][_0x3996fb(625)] : _0x5e7230[_0x3996fb(_0x526b73._0x505eff)][_0x3996fb(625)] ? lang === "zh" ? _0x3996fb(895) + _0x5e7230[_0x54f040(1878)][_0x3996fb(625)] + " 步" : _0x5e7230[_0x54f040(_0x526b73._0x1b9045)][_0x54f040(_0x526b73._0x3cf113)] + _0x3996fb(_0x526b73._0x174070) : lang === "zh" ? "空闲" : _0x54f040(_0x526b73._0x2e94e3);
  $(_0x54f040(2703))[_0x3996fb(_0x526b73._0x323e2a)] = (lang === "zh" ? "步骤" : _0x54f040(_0x526b73._0x516470)) + ": " + _0x5e7230[_0x54f040(1878)].length;
  const _0x5a513d = $(_0x3996fb(_0x526b73._0x332063));
  if (_0x5a513d) {
    _0x5a513d[_0x54f040(_0x526b73._0x33e812)] = state[_0x3996fb(_0x526b73._0x47fab8)] || state.mk[_0x54f040(_0x526b73._0x34938b)] || !_0x5e7230[_0x3996fb(1878)].length;
  }
}
function startMaking() {
  const _0x305e59 = {
    _0x4fe88d: 985,
    _0xb49a28: 597,
    _0x224453: 2878,
    _0x119046: 2860,
    _0x5ac439: 1988,
    _0x7b4ad3: 1988,
    _0x51f1b0: 1806,
    _0x46b8cb: 2569,
    _0x96068d: 2976,
    _0x5b2b62: 2747,
    _0x28b01d: 2840
  };
  const _0x413ac8 = {
    _0x13ab5d: 1704,
    _0x17a3e5: 2878
  };
  const _0x9a0373 = _0x3ef6c5;
  const _0x4d2ae1 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  if (!state[_0x9a0373(_0x305e59._0x4fe88d)]) {
    toast(lang === "zh" ? "请先选择制作机位" : "Pick a make slot first", _0x4d2ae1(656));
    return;
  }
  const _0x4870f0 = state.mk;
  _0x4870f0[_0x4d2ae1(2249)] = true;
  _0x4870f0[_0x9a0373(_0x305e59._0xb49a28)] = 0;
  _0x4870f0[_0x9a0373(2363)] = Date[_0x4d2ae1(_0x305e59._0x224453)]();
  if (!$(_0x4d2ae1(_0x305e59._0x119046))[_0x4d2ae1(_0x305e59._0x5ac439)].trim()) {
    $(_0x9a0373(_0x305e59._0x119046))[_0x9a0373(_0x305e59._0x7b4ad3)] = (lang === "zh" ? "制作" : _0x9a0373(694)) + "_" + new Date()[_0x4d2ae1(_0x305e59._0x51f1b0)](_0x9a0373(2631), {
      hour12: false
    })[_0x9a0373(_0x305e59._0x46b8cb)](/[\/:\s]/g, "")[_0x4d2ae1(792)](4);
  }
  if (_0x4870f0[_0x4d2ae1(_0x305e59._0x96068d)]) {
    clearInterval(_0x4870f0.timer);
  }
  _0x4870f0.timer = setInterval(() => {
    const _0x557e28 = _0x9a0373;
    const _0x8a795d = _0x9a0373;
    $(_0x557e28(_0x413ac8._0x13ab5d)).textContent = fmtRecTime(Date[_0x8a795d(_0x413ac8._0x17a3e5)]() - _0x4870f0.startedAt);
  }, 250);
  $(_0x9a0373(506))[_0x4d2ae1(1198)] = "";
  mkLog(_0x9a0373(1920), lang === "zh" ? "开始制作（机位 #" + state[_0x9a0373(985)] + "）— 点击=点击步骤，按住≥0.6s=长按，拖动=滑动" : _0x4d2ae1(_0x305e59._0x5b2b62) + state[_0x9a0373(_0x305e59._0x4fe88d)] + _0x9a0373(_0x305e59._0x28b01d));
  updateMkUi();
}
function stopMaking() {
  const _0x4b30fc = {
    _0x50e45d: 2249,
    _0x868310: 3067,
    _0x2ad997: 1878,
    _0x443b77: 1028
  };
  const _0x4e517d = _0x54cfa6;
  const _0x4ffc5d = _0x54cfa6;
  const _0x27aebc = state.mk;
  if (!_0x27aebc.making) {
    return;
  }
  _0x27aebc[_0x4e517d(_0x4b30fc._0x50e45d)] = false;
  if (_0x27aebc.timer) {
    clearInterval(_0x27aebc[_0x4ffc5d(2976)]);
    _0x27aebc[_0x4e517d(2976)] = null;
  }
  mkLog("ok", lang === "zh" ? _0x4e517d(_0x4b30fc._0x868310) + _0x27aebc[_0x4ffc5d(_0x4b30fc._0x2ad997)][_0x4e517d(625)] + _0x4e517d(_0x4b30fc._0x443b77) : _0x4ffc5d(1369) + _0x27aebc[_0x4e517d(1878)][_0x4ffc5d(625)] + " steps. Press Save.");
  updateMkUi();
}
async function mkSaveScript() {
  const _0x13e2a0 = {
    _0x345a0a: 2249,
    _0x55eb6d: 2330,
    _0x53e29b: 1878,
    _0x5ad511: 2860,
    _0x29ecfb: 2334,
    _0x1ebbef: 2610,
    _0xcb4605: 2878,
    _0x3e3e2d: 985,
    _0x40ab7d: 1724,
    _0x28b190: 2572,
    _0x43623c: 625,
    _0x1cdecd: 3077
  };
  const _0x4245b8 = _0x54cfa6;
  const _0xe5527e = _0x54cfa6;
  const _0x857b26 = state.mk;
  if (_0x857b26[_0x4245b8(_0x13e2a0._0x345a0a)]) {
    toast(lang === "zh" ? _0xe5527e(1926) : _0xe5527e(_0x13e2a0._0x55eb6d), "warn");
    return;
  }
  if (state.mkRunning) {
    return;
  }
  if (!_0x857b26[_0xe5527e(_0x13e2a0._0x53e29b)][_0xe5527e(625)]) {
    toast(lang === "zh" ? "没有步骤可保存" : _0xe5527e(2210), _0xe5527e(656));
    return;
  }
  const _0x2401e5 = mkArm();
  if (!_0x2401e5) {
    return;
  }
  const _0x2c3ee2 = $(_0x4245b8(_0x13e2a0._0x5ad511)).value[_0x4245b8(_0x13e2a0._0x29ecfb)]() || _0xe5527e(_0x13e2a0._0x1ebbef) + Date[_0x4245b8(_0x13e2a0._0xcb4605)]();
  const _0x155576 = await api.scripts[_0xe5527e(1459)](_0x2401e5[_0x4245b8(2847)], {
    name: _0x2c3ee2,
    made: true,
    recordSlot: state[_0x4245b8(_0x13e2a0._0x3e3e2d)] ? parseInt(state[_0x4245b8(985)]) : null,
    resW: state.resW,
    resH: state[_0xe5527e(1749)],
    steps: _0x857b26[_0x4245b8(1878)]
  });
  _0x857b26.editingId = _0x155576.id;
  _0x857b26.steps = ensureStepIds(JSON[_0x4245b8(_0x13e2a0._0x40ab7d)](JSON.stringify(_0x155576[_0xe5527e(_0x13e2a0._0x53e29b)] || [])));
  mkLog("ok", lang === "zh" ? "脚本已保存：" + _0x155576.name + "（" + _0x155576[_0xe5527e(1878)].length + _0xe5527e(2474) : _0x4245b8(725) + _0x155576[_0x4245b8(_0x13e2a0._0x28b190)] + " (" + _0x155576.steps[_0xe5527e(_0x13e2a0._0x43623c)] + _0x4245b8(_0x13e2a0._0x1cdecd));
  toast(lang === "zh" ? "保存成功：" + _0x155576[_0xe5527e(_0x13e2a0._0x28b190)] : "Saved: " + _0x155576.name, "ok", 3000);
  updateMkUi();
  await mkRenderScriptList();
}
$(_0x3ef6c5(1240)).addEventListener(_0x3ef6c5(844), () => {
  const _0x5902fa = {
    _0x3032b6: 1704,
    _0x1b9913: 2860,
    _0x2a97f6: 1988,
    _0x34d654: 1920,
    _0x15a2cd: 1839
  };
  const _0x3b819f = _0x54cfa6;
  const _0x4f10c4 = _0x54cfa6;
  if (state.mk[_0x3b819f(2249)] || state.mkRunning) {
    return;
  }
  state.mk[_0x3b819f(1878)] = [];
  state.mk[_0x4f10c4(1540)] = null;
  $(_0x4f10c4(_0x5902fa._0x3032b6))[_0x4f10c4(3089)] = "00:00";
  $(_0x3b819f(_0x5902fa._0x1b9913))[_0x3b819f(_0x5902fa._0x2a97f6)] = "";
  updateMkUi();
  mkRenderSteps();
  mkLog(_0x4f10c4(_0x5902fa._0x34d654), lang === "zh" ? _0x4f10c4(_0x5902fa._0x15a2cd) : _0x4f10c4(3161));
});
$("#btnMkStart")[_0x54cfa6(2875)](_0x3ef6c5(844), startMaking);
$("#btnMkStop")[_0x3ef6c5(2875)](_0x3ef6c5(844), stopMaking);
$(_0x54cfa6(282))[_0x3ef6c5(2875)](_0x54cfa6(844), mkSaveScript);
$$("#mkRegionSeg .seg-btn")[_0x54cfa6(3141)](_0x3d2038 => {
  const _0xe4be62 = {
    _0x712126: 1476,
    _0x535f66: 568
  };
  const _0x5caf50 = _0x3ef6c5;
  _0x3d2038.addEventListener(_0x5caf50(844), () => {
    const _0x5c413a = _0x5caf50;
    const _0x5c3b07 = _0x5caf50;
    state[_0x5c413a(_0xe4be62._0x712126)] = _0x3d2038.dataset[_0x5c413a(_0xe4be62._0x535f66)] || _0x5c3b07(1042);
    $$(_0x5c3b07(906)).forEach(_0x20b7f0 => _0x20b7f0[_0x5c3b07(2314)][_0x5c413a(494)]("active", _0x20b7f0 === _0x3d2038));
  });
});
const mkCanvasEl = $(_0x3ef6c5(2432));
if (mkCanvasEl) {
  const kEvt = _0x4421e8 => {
    const _0x227948 = {
      _0x5f0aa5: 1237,
      _0x5bef30: 514,
      _0x4e9556: 2192,
      _0x914ae5: 1906,
      _0x102abc: 1906,
      _0x50a608: 1785,
      _0x157fa8: 757
    };
    const _0x42918e = _0x54cfa6;
    const _0x4e0f83 = _0x54cfa6;
    const _0xf4e86f = mkCanvasEl[_0x42918e(_0x227948._0x5f0aa5)]();
    return {
      x: (_0x4421e8[_0x42918e(_0x227948._0x5bef30)] - _0xf4e86f[_0x4e0f83(_0x227948._0x4e9556)]) / _0xf4e86f[_0x42918e(_0x227948._0x914ae5)] * mkCanvasEl[_0x42918e(_0x227948._0x102abc)],
      y: (_0x4421e8[_0x4e0f83(_0x227948._0x50a608)] - _0xf4e86f[_0x4e0f83(1301)]) / _0xf4e86f.height * mkCanvasEl[_0x4e0f83(_0x227948._0x157fa8)]
    };
  };
  const kToCfg = _0x420262 => state[_0x3ef6c5(1654)] ? {
    x: Math.round((1 - _0x420262.y / mkCanvasEl[_0x3ef6c5(757)]) * state.resW),
    y: Math[_0x54cfa6(2312)](_0x420262.x / mkCanvasEl[_0x54cfa6(1906)] * state[_0x3ef6c5(1749)])
  } : canvasToCfg(_0x420262, mkCanvasEl);
  mkCanvasEl[_0x3ef6c5(2875)]("pointermove", _0x37a5a9 => {
    const _0x5534d1 = {
      _0x363bcc: 3107,
      _0xf33454: 883,
      _0x350ce9: 1782
    };
    const _0x242261 = _0x3ef6c5;
    const _0x11fa9b = _0x3ef6c5;
    const _0x554e18 = kToCfg(kEvt(_0x37a5a9));
    $(_0x242261(_0x5534d1._0x363bcc)).textContent = _0x242261(1280) + _0x554e18.x + ", " + _0x554e18.y + ")";
    if ((mkPickState[_0x242261(2253)] === _0x242261(454) || mkPickState.mode === _0x242261(_0x5534d1._0xf33454)) && mkPickState[_0x11fa9b(1787)]) {
      mkPickState.cur = _0x554e18;
      mkPickState.moved = true;
    }
    const _0x3d9ac8 = state.mk && state.mk[_0x242261(_0x5534d1._0x350ce9)];
    if (_0x3d9ac8) {
      _0x3d9ac8[_0x11fa9b(3133)] = _0x554e18;
      if (Math.hypot(_0x554e18.x - _0x3d9ac8.x, _0x554e18.y - _0x3d9ac8.y) > 12) {
        _0x3d9ac8[_0x242261(2880)] = true;
      }
    }
  });
  mkCanvasEl[_0x54cfa6(2875)]("pointerleave", () => {
    const _0x895c9e = {
      _0x147dba: 3107,
      _0x16f30d: 3234
    };
    const _0x4a4ca3 = _0x54cfa6;
    const _0x3a3986 = _0x54cfa6;
    $(_0x4a4ca3(_0x895c9e._0x147dba)).textContent = _0x4a4ca3(_0x895c9e._0x16f30d);
  });
  mkCanvasEl[_0x54cfa6(2875)]("pointerdown", _0x1ddebe => {
    const _0x432eaf = {
      _0x21005b: 2253,
      _0x1937a6: 454,
      _0x287259: 2520,
      _0x1cb10e: 2878
    };
    const _0x953483 = _0x3ef6c5;
    const _0x1f25b0 = _0x3ef6c5;
    if (_0x1ddebe[_0x953483(2635)] !== 0) {
      return;
    }
    const _0x31f131 = kToCfg(kEvt(_0x1ddebe));
    if (mkPickState[_0x1f25b0(2253)] === "point") {
      mkPickFinish(_0x31f131);
      return;
    }
    if (mkPickState[_0x1f25b0(_0x432eaf._0x21005b)] === _0x1f25b0(_0x432eaf._0x1937a6)) {
      mkPickState[_0x953483(1787)] = _0x31f131;
      return;
    }
    if (mkPickState[_0x953483(_0x432eaf._0x21005b)] === _0x953483(883)) {
      mkPickState[_0x1f25b0(1787)] = _0x31f131;
      mkPickState[_0x953483(3133)] = _0x31f131;
      return;
    }
    if (state[_0x953483(_0x432eaf._0x287259)]) {
      return;
    }
    if (!requireConnected()) {
      return;
    }
    if (state.mk.pending) {
      return;
    }
    state.mk.pending = {
      x: _0x31f131.x,
      y: _0x31f131.y,
      ts: Date[_0x953483(_0x432eaf._0x1cb10e)](),
      cur: _0x31f131,
      moved: false
    };
  });
  mkCanvasEl.addEventListener(_0x3ef6c5(1265), async _0x1884ed => {
    const _0x499a43 = {
      _0x2b7b18: 2253,
      _0x2ac250: 454,
      _0x1343d7: 1787,
      _0x38fd9f: 2751,
      _0x12e479: 3239,
      _0x1f5f60: 1787,
      _0x40a8b5: 1782,
      _0x53bd9b: 2880,
      _0x4ed12d: 834,
      _0x3c9094: 883,
      _0x2a1075: 1878,
      _0x218aba: 937,
      _0x2f385c: 1955,
      _0x547492: 2040,
      _0x37d03a: 597,
      _0x2c309d: 2793,
      _0x242967: 663,
      _0x1514b7: 1203,
      _0x2e9de4: 2456,
      _0x46411e: 774,
      _0x54809e: 949
    };
    const _0x237912 = _0x3ef6c5;
    const _0x53fdb1 = _0x3ef6c5;
    if (_0x1884ed.button !== 0) {
      return;
    }
    if (mkPickState[_0x237912(_0x499a43._0x2b7b18)] === _0x53fdb1(_0x499a43._0x2ac250)) {
      if (!mkPickState[_0x53fdb1(1787)]) {
        return;
      }
      const _0x1c3ac4 = kToCfg(kEvt(_0x1884ed));
      const _0x32bae0 = mkPickState[_0x237912(_0x499a43._0x1343d7)];
      const _0x1254a6 = Math.min(_0x32bae0.x, _0x1c3ac4.x);
      const _0x4bff7f = Math[_0x53fdb1(_0x499a43._0x38fd9f)](_0x32bae0.y, _0x1c3ac4.y);
      const _0x35d93e = Math.abs(_0x1c3ac4.x - _0x32bae0.x);
      const _0x34200c = Math[_0x237912(_0x499a43._0x12e479)](_0x1c3ac4.y - _0x32bae0.y);
      if (_0x35d93e < 6 || _0x34200c < 6) {
        return;
      }
      mkPickFinish({
        x: _0x1254a6,
        y: _0x4bff7f,
        w: _0x35d93e,
        h: _0x34200c
      });
      return;
    }
    if (mkPickState[_0x237912(_0x499a43._0x2b7b18)] === _0x53fdb1(883)) {
      if (!mkPickState[_0x53fdb1(1787)]) {
        return;
      }
      const _0x5b3539 = mkPickState[_0x53fdb1(_0x499a43._0x1f5f60)];
      if (Math.hypot(_0x375709.x - _0x5b3539.x, _0x375709.y - _0x5b3539.y) < 8) {
        return;
      }
      mkPickFinish({
        x: _0x5b3539.x,
        y: _0x5b3539.y,
        x2: _0x375709.x,
        y2: _0x375709.y
      });
      return;
    }
    const _0x233942 = state.mk[_0x53fdb1(_0x499a43._0x40a8b5)];
    if (!_0x233942) {
      return;
    }
    state.mk.pending = null;
    if (state[_0x237912(2520)]) {
      return;
    }
    const _0x375709 = kToCfg(kEvt(_0x1884ed));
    const _0xd815a4 = state.mk;
    const _0x37d04f = _0xd815a4[_0x53fdb1(2249)];
    const _0x25071d = Date[_0x237912(2878)]() - _0x233942.ts;
    if (_0x233942[_0x53fdb1(_0x499a43._0x53bd9b)] && Math[_0x53fdb1(_0x499a43._0x4ed12d)](_0x375709.x - _0x233942.x, _0x375709.y - _0x233942.y) > 12) {
      const _0x209dd1 = Math.max(200, Math[_0x237912(_0x499a43._0x38fd9f)](3000, _0x25071d));
      const _0x4932b8 = await run(_0x237912(2207), {
        sx: _0x233942.x,
        sy: _0x233942.y,
        ex: _0x375709.x,
        ey: _0x375709.y
      });
      if (_0x4932b8 === null) {
        updateMkUi();
        return;
      }
      if (_0x37d04f) {
        const _0x384cdf = _0xd815a4[_0x237912(597)] ? Math[_0x53fdb1(1203)](0, _0x233942.ts - _0xd815a4[_0x237912(597)]) : 0;
        _0xd815a4[_0x237912(597)] = _0x233942.ts;
        _0xd815a4[_0x237912(1878)].push({
          sid: mkSid(),
          type: _0x237912(_0x499a43._0x3c9094),
          x: _0x233942.x,
          y: _0x233942.y,
          x2: _0x375709.x,
          y2: _0x375709.y,
          dur: _0x209dd1,
          delay: _0x384cdf
        });
        mkLog(_0x237912(1955), "#" + _0xd815a4[_0x237912(_0x499a43._0x2a1075)].length + " " + (lang === "zh" ? "滑动" : _0x237912(883)) + " (" + _0x233942.x + "," + _0x233942.y + _0x53fdb1(_0x499a43._0x218aba) + _0x375709.x + "," + _0x375709.y + ") px");
      } else {
        mkLog(_0x53fdb1(_0x499a43._0x2f385c), (lang === "zh" ? _0x53fdb1(1351) : _0x53fdb1(_0x499a43._0x547492)) + " (" + _0x233942.x + "," + _0x233942.y + _0x53fdb1(_0x499a43._0x218aba) + _0x375709.x + "," + _0x375709.y + _0x237912(774));
      }
      updateMkUi();
      mkRenderSteps();
      await run(_0x237912(949), {});
      return;
    }
    if (_0x25071d >= 600) {
      const _0x1c4139 = Math[_0x53fdb1(1203)](200, Math[_0x237912(2751)](10000, _0x25071d));
      const _0x51560b = await run(_0x53fdb1(2959), {
        px: _0x233942.x,
        py: _0x233942.y,
        ms: _0x1c4139
      });
      if (_0x51560b === null) {
        updateMkUi();
        return;
      }
      if (_0x37d04f) {
        const _0x3cbefb = _0xd815a4[_0x53fdb1(_0x499a43._0x37d03a)] ? Math[_0x53fdb1(1203)](0, _0x233942.ts - _0xd815a4.lastTs) : 0;
        _0xd815a4[_0x237912(597)] = _0x233942.ts;
        _0xd815a4[_0x237912(1878)][_0x53fdb1(2456)]({
          sid: mkSid(),
          type: _0x53fdb1(_0x499a43._0x2c309d),
          x: _0x233942.x,
          y: _0x233942.y,
          pressMs: _0x1c4139,
          delay: _0x3cbefb
        });
        mkLog(_0x237912(_0x499a43._0x2f385c), "#" + _0xd815a4.steps[_0x53fdb1(625)] + " " + (lang === "zh" ? "长按" : _0x53fdb1(1751)) + " (" + _0x233942.x + "," + _0x233942.y + _0x237912(663) + _0x1c4139 + "ms");
      } else {
        mkLog(_0x53fdb1(_0x499a43._0x2f385c), (lang === "zh" ? _0x53fdb1(1395) : _0x237912(1312)) + " (" + _0x233942.x + "," + _0x233942.y + _0x237912(_0x499a43._0x242967) + _0x1c4139 + "ms");
      }
    } else {
      const _0x515304 = await run(_0x53fdb1(1955), {
        px: _0x233942.x,
        py: _0x233942.y
      });
      if (_0x515304 === null) {
        updateMkUi();
        return;
      }
      if (_0x37d04f) {
        const _0x457eeb = _0xd815a4[_0x53fdb1(_0x499a43._0x37d03a)] ? Math[_0x53fdb1(_0x499a43._0x1514b7)](0, _0x233942.ts - _0xd815a4[_0x53fdb1(597)]) : 0;
        _0xd815a4[_0x53fdb1(597)] = _0x233942.ts;
        _0xd815a4.steps[_0x53fdb1(_0x499a43._0x2e9de4)]({
          sid: mkSid(),
          type: "tap",
          x: _0x233942.x,
          y: _0x233942.y,
          delay: _0x457eeb
        });
        mkLog(_0x53fdb1(1955), "#" + _0xd815a4[_0x53fdb1(1878)].length + " " + (lang === "zh" ? "点击" : "tap") + " (" + _0x233942.x + "," + _0x233942.y + ") px");
      } else {
        mkLog(_0x237912(1955), (lang === "zh" ? "测试点击" : _0x237912(897)) + " (" + _0x233942.x + "," + _0x233942.y + _0x53fdb1(_0x499a43._0x46411e));
      }
    }
    updateMkUi();
    mkRenderSteps();
    await run(_0x53fdb1(_0x499a43._0x54809e), {});
  });
  mkCanvasEl[_0x54cfa6(2875)](_0x3ef6c5(795), () => {
    const _0x5ab057 = {
      _0x203dd3: 2253
    };
    const _0x4b4258 = _0x3ef6c5;
    state.mk.pending = null;
    if (mkPickState[_0x4b4258(_0x5ab057._0x203dd3)]) {
      mkPickFinish(null);
    }
    updateMkUi();
  });
  $(_0x54cfa6(2685)).addEventListener(_0x3ef6c5(844), () => {
    const _0x1e88d1 = {
      _0x2c9587: 1654,
      _0x2e48e1: 1322
    };
    const _0x4ce3a5 = _0x3ef6c5;
    const _0xce9ac9 = _0x3ef6c5;
    state[_0x4ce3a5(1654)] = !state[_0x4ce3a5(_0x1e88d1._0x2c9587)];
    localStorage[_0x4ce3a5(660)](_0x4ce3a5(_0x1e88d1._0x2e48e1), state[_0x4ce3a5(_0x1e88d1._0x2c9587)] ? "1" : "0");
    applyMakerOrientation();
  });
}
$(_0x3ef6c5(1000))[_0x3ef6c5(2875)]("click", async () => {
  const _0x598052 = {
    _0xf8f5d6: 914,
    _0x25e398: 1721,
    _0x3d4ade: 1198,
    _0x29f9af: 3089,
    _0x446c43: 625,
    _0x2c0365: 2902,
    _0x59124f: 2693,
    _0x5d347c: 3141,
    _0x11d5d8: 3005
  };
  const _0x1802e5 = {
    _0x145808: 1988,
    _0x3c6a3e: 2572,
    _0x55447c: 1878
  };
  const _0x2810ed = _0x54cfa6;
  const _0x5b8589 = _0x54cfa6;
  const _0x50239e = mkArm();
  const _0x58cb37 = _0x50239e ? (await api[_0x2810ed(_0x598052._0xf8f5d6)][_0x5b8589(1029)](_0x50239e[_0x5b8589(2847)]))[_0x2810ed(1113)](_0x369e37 => !_0x369e37.made) : [];
  const _0x21a335 = $(_0x2810ed(_0x598052._0x25e398));
  _0x21a335[_0x2810ed(_0x598052._0x3d4ade)] = "";
  $(_0x2810ed(2902))[_0x2810ed(_0x598052._0x29f9af)] = "";
  if (!_0x58cb37[_0x5b8589(_0x598052._0x446c43)]) {
    $(_0x2810ed(_0x598052._0x2c0365)).textContent = lang === "zh" ? _0x5b8589(_0x598052._0x59124f) : _0x5b8589(2842);
  }
  _0x58cb37[_0x5b8589(_0x598052._0x5d347c)](_0xebc890 => {
    const _0x3ab6b0 = _0x5b8589;
    const _0x16dd85 = _0x5b8589;
    const _0x411cbd = document[_0x3ab6b0(1156)](_0x3ab6b0(2739));
    _0x411cbd[_0x16dd85(_0x1802e5._0x145808)] = _0xebc890.id;
    _0x411cbd[_0x3ab6b0(3089)] = _0xebc890[_0x3ab6b0(_0x1802e5._0x3c6a3e)] + " (" + _0xebc890[_0x3ab6b0(_0x1802e5._0x55447c)] + ")";
    _0x21a335.appendChild(_0x411cbd);
  });
  $("#mkImportModal")[_0x2810ed(2314)][_0x5b8589(_0x598052._0x11d5d8)](_0x5b8589(1225));
});
$(_0x54cfa6(1629))[_0x54cfa6(2875)](_0x54cfa6(844), () => $(_0x3ef6c5(2906)).classList[_0x3ef6c5(2116)]("show"));
$(_0x3ef6c5(2906))[_0x54cfa6(2875)](_0x3ef6c5(844), _0x570464 => {
  const _0xcaad85 = {
    _0x4c0247: 2314,
    _0x8e7ef: 1225
  };
  const _0x860a90 = _0x54cfa6;
  const _0x40679d = _0x54cfa6;
  if (_0x570464[_0x860a90(2559)].id === _0x860a90(2183)) {
    $(_0x40679d(2906))[_0x40679d(_0xcaad85._0x4c0247)].remove(_0x860a90(_0xcaad85._0x8e7ef));
  }
});
$(_0x3ef6c5(2075))[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0x1f592a = {
    _0x412824: 1988,
    _0x53d27b: 2572,
    _0x47ab4f: 2110,
    _0x5aa6d7: 400,
    _0x22f483: 1624,
    _0x57ea9f: 625,
    _0x48c4cf: 3028,
    _0x238a55: 1102
  };
  const _0x3e8573 = {
    _0xfd69ef: 2456,
    _0x5ed307: 1101,
    _0xb4f77c: 1955,
    _0x174a6c: 1955
  };
  const _0x473ca2 = _0x54cfa6;
  const _0x2c9b1a = _0x54cfa6;
  const _0x34d0dd = $(_0x473ca2(1721)).value;
  if (!_0x34d0dd) {
    return;
  }
  const _0x522613 = mkArm();
  const _0x166e05 = await api.scripts[_0x2c9b1a(3166)](_0x522613[_0x2c9b1a(2847)], _0x34d0dd);
  if (!_0x166e05 || !Array[_0x2c9b1a(752)](_0x166e05[_0x2c9b1a(1878)])) {
    return;
  }
  if (state.mk.making) {
    stopMaking();
  }
  const _0x1b8eea = [];
  _0x166e05.steps.forEach(_0x5e3d6e => {
    const _0xc10c00 = _0x2c9b1a;
    const _0x2c7e69 = _0x2c9b1a;
    if (_0x5e3d6e.swipe) {
      _0x1b8eea[_0xc10c00(_0x3e8573._0xfd69ef)]({
        sid: mkSid(),
        type: _0x2c7e69(883),
        x: _0x5e3d6e.x,
        y: _0x5e3d6e.y,
        x2: _0x5e3d6e.x2,
        y2: _0x5e3d6e.y2,
        dur: _0x5e3d6e[_0xc10c00(2493)] || 500,
        delay: _0x5e3d6e[_0xc10c00(1101)] || 0
      });
    } else if (_0x5e3d6e.dbl) {
      _0x1b8eea[_0xc10c00(2456)]({
        sid: mkSid(),
        type: "tap",
        x: _0x5e3d6e.x,
        y: _0x5e3d6e.y,
        delay: _0x5e3d6e[_0xc10c00(_0x3e8573._0x5ed307)] || 0
      });
      _0x1b8eea[_0xc10c00(2456)]({
        sid: mkSid(),
        type: _0x2c7e69(_0x3e8573._0xb4f77c),
        x: _0x5e3d6e.x,
        y: _0x5e3d6e.y,
        delay: 120
      });
    } else {
      _0x1b8eea.push({
        sid: mkSid(),
        type: _0xc10c00(_0x3e8573._0x174a6c),
        x: _0x5e3d6e.x,
        y: _0x5e3d6e.y,
        delay: _0x5e3d6e[_0x2c7e69(1101)] || 0
      });
    }
  });
  state.mk[_0x2c9b1a(1878)] = _0x1b8eea;
  state.mk.editingId = null;
  $(_0x473ca2(2860))[_0x2c9b1a(_0x1f592a._0x412824)] = _0x166e05[_0x2c9b1a(_0x1f592a._0x53d27b)] + _0x2c9b1a(1738);
  $(_0x473ca2(2906))[_0x473ca2(2314)][_0x2c9b1a(2116)](_0x2c9b1a(1225));
  mkRenderSteps();
  updateMkUi();
  mkLog("ok", (lang === "zh" ? _0x2c9b1a(_0x1f592a._0x47ab4f) : _0x473ca2(_0x1f592a._0x5aa6d7)) + " " + _0x1b8eea.length + " " + (lang === "zh" ? "步" : "steps") + _0x2c9b1a(2707) + _0x166e05[_0x2c9b1a(2572)]);
  toast(lang === "zh" ? _0x2c9b1a(_0x1f592a._0x22f483) + _0x1b8eea[_0x2c9b1a(_0x1f592a._0x57ea9f)] + " 步" : _0x473ca2(_0x1f592a._0x48c4cf) + _0x1b8eea[_0x2c9b1a(625)] + _0x473ca2(_0x1f592a._0x238a55), "ok", 2600);
});
$(_0x3ef6c5(2577))[_0x54cfa6(2875)](_0x3ef6c5(844), async () => {
  const _0x7a8f40 = {
    _0xb19668: 2280,
    _0x3694bd: 325,
    _0x576be4: 1221,
    _0x335c1e: 625,
    _0x5f140e: 1679,
    _0x5c133d: 2847,
    _0x47544c: 752,
    _0x4c0d35: 1878,
    _0x28cd19: 1878,
    _0x10c2ee: 1749,
    _0x4e2dde: 2572,
    _0x4f97d3: 1233,
    _0xd418b3: 554,
    _0x5e9fa5: 2220,
    _0x326f49: 1749,
    _0x5b7a74: 2456,
    _0x540ed2: 656,
    _0x6b6185: 2057,
    _0x25662c: 2520,
    _0x28c871: 1972,
    _0x336549: 1748,
    _0x2942ba: 1025,
    _0x5845ef: 2686,
    _0x15924d: 752,
    _0x589105: 1920,
    _0x261ecb: 2782,
    _0x571e25: 1110,
    _0x5a27b7: 594,
    _0x4c10b9: 836,
    _0x349078: 2867,
    _0x559a5a: 1665,
    _0x191b26: 500,
    _0x4e1c14: 949,
    _0x1f32e5: 2542,
    _0x2cf1b8: 2847,
    _0x5a43c8: 2491,
    _0x3f6a59: 656,
    _0x4a15ff: 2518,
    _0x16115: 3209,
    _0x399609: 3063
  };
  const _0x71ed51 = _0x3ef6c5;
  const _0x3f0809 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  if (state[_0x71ed51(2520)] || state.mk[_0x71ed51(2249)]) {
    return;
  }
  const _0x1d35b5 = mkArm();
  const _0x37375d = [...state.mkRunSlots][_0x3f0809(_0x7a8f40._0xb19668)]((_0x356ae0, _0x5f1416) => (parseInt(_0x356ae0) || 0) - (parseInt(_0x5f1416) || 0) || _0x356ae0[_0x71ed51(678)](_0x5f1416));
  const _0x1b0b1c = state[_0x71ed51(_0x7a8f40._0x3694bd)][_0x3f0809(_0x7a8f40._0x576be4)](_0x47f801 => _0x47f801.id).filter(_0x59d08b => state[_0x3f0809(444)][_0x71ed51(420)](_0x59d08b));
  if (!_0x37375d[_0x71ed51(_0x7a8f40._0x335c1e)]) {
    toast(lang === "zh" ? _0x71ed51(2101) : _0x3f0809(2918), "warn");
    return;
  }
  if (!_0x1b0b1c.length) {
    toast(lang === "zh" ? "请勾选至少一个脚本" : _0x71ed51(_0x7a8f40._0x5f140e), "warn");
    return;
  }
  const _0x3f8ebc = [];
  for (const _0xc9a3aa of _0x1b0b1c) {
    const _0x1d6f17 = await api.scripts[_0x71ed51(3166)](_0x1d35b5[_0x3f0809(_0x7a8f40._0x5c133d)], _0xc9a3aa);
    if (_0x1d6f17 && Array[_0x3f0809(_0x7a8f40._0x47544c)](_0x1d6f17[_0x3f0809(_0x7a8f40._0x4c0d35)]) && _0x1d6f17[_0x71ed51(_0x7a8f40._0x28cd19)].length) {
      if (_0x1d6f17[_0x3f0809(2220)] && (_0x1d6f17[_0x71ed51(2220)] !== state.resW || _0x1d6f17[_0x3f0809(_0x7a8f40._0x10c2ee)] !== state[_0x71ed51(1749)])) {
        mkLog(_0x3f0809(656), lang === "zh" ? "⚠ " + _0x1d6f17[_0x3f0809(_0x7a8f40._0x4e2dde)] + _0x71ed51(_0x7a8f40._0x4f97d3) + _0x1d6f17.resW + "×" + _0x1d6f17.resH + _0x3f0809(_0x7a8f40._0xd418b3) + state[_0x3f0809(2220)] + "×" + state[_0x3f0809(_0x7a8f40._0x10c2ee)] + _0x71ed51(492) : "⚠ " + _0x1d6f17.name + " saved " + _0x1d6f17[_0x3f0809(_0x7a8f40._0x5e9fa5)] + "×" + _0x1d6f17[_0x3f0809(_0x7a8f40._0x326f49)] + _0x71ed51(1434) + state.resW + "×" + state[_0x3f0809(1749)] + " — templates may drift");
      }
      _0x3f8ebc[_0x71ed51(_0x7a8f40._0x5b7a74)](_0x1d6f17);
    }
  }
  if (!_0x3f8ebc[_0x71ed51(625)]) {
    toast(lang === "zh" ? "脚本为空" : _0x71ed51(295), _0x71ed51(_0x7a8f40._0x540ed2));
    return;
  }
  state[_0x71ed51(_0x7a8f40._0x6b6185)] = _0x37375d[_0x3f0809(625)] > 1;
  state[_0x3f0809(_0x7a8f40._0x25662c)] = true;
  state[_0x3f0809(_0x7a8f40._0x28c871)] = false;
  $(_0x71ed51(2577))[_0x71ed51(2308)] = true;
  $(_0x3f0809(2491)).disabled = false;
  const _0x457702 = state[_0x71ed51(985)];
  let _0x2be9c2 = false;
  let _0x289d71 = false;
  try {
    await api[_0x3f0809(_0x7a8f40._0x336549)].call("resume", {});
    for (const _0x5f2199 of _0x37375d) {
      if (state[_0x3f0809(1972)]) {
        _0x2be9c2 = true;
        break;
      }
      state[_0x3f0809(_0x7a8f40._0x2942ba)] = await api[_0x3f0809(2380)][_0x71ed51(2542)](_0x1d35b5[_0x3f0809(_0x7a8f40._0x5c133d)], _0x5f2199);
      state.slot = _0x5f2199;
      state[_0x3f0809(_0x7a8f40._0x5845ef)] = String(_0x5f2199);
      renderRecSlots();
      mkRenderSlots();
      const _0x49e947 = state[_0x71ed51(1025)] && state[_0x3f0809(1025)].图像中心;
      if (Array[_0x71ed51(_0x7a8f40._0x15924d)](_0x49e947) && (_0x49e947[0] > 0 || _0x49e947[1] > 0)) {
        await api[_0x71ed51(_0x7a8f40._0x336549)][_0x3f0809(500)]("move", {
          x: _0x49e947[0],
          y: _0x49e947[1]
        });
      }
      for (const _0x33f42e of _0x3f8ebc) {
        if (state[_0x71ed51(1972)]) {
          _0x2be9c2 = true;
          break;
        }
        mkLog(_0x3f0809(_0x7a8f40._0x589105), lang === "zh" ? _0x3f0809(865) + _0x5f2199 + _0x3f0809(2782) + _0x33f42e.name : _0x71ed51(1145) + _0x5f2199 + _0x71ed51(_0x7a8f40._0x261ecb) + _0x33f42e.name);
        ensureStepIds(_0x33f42e[_0x71ed51(1878)]);
        try {
          await mkExecSteps(_0x33f42e.steps, mkCtx(new Map(), 0));
          mkLog("ok", lang === "zh" ? "✓ " + _0x33f42e[_0x3f0809(2572)] + _0x71ed51(_0x7a8f40._0x571e25) : "✓ " + _0x33f42e.name + _0x71ed51(_0x7a8f40._0x5a27b7));
        } catch (_0x25cd37) {
          if (_0x25cd37 && _0x25cd37[_0x3f0809(2572)] === _0x3f0809(_0x7a8f40._0x4c10b9)) {
            _0x2be9c2 = true;
            mkLog(_0x3f0809(656), lang === "zh" ? _0x3f0809(_0x7a8f40._0x349078) : _0x3f0809(481));
            break;
          }
          _0x289d71 = true;
          mkLog("error", "✗ " + _0x33f42e.name + ": " + _0x25cd37[_0x71ed51(_0x7a8f40._0x559a5a)]);
          break;
        }
        await api[_0x3f0809(1748)][_0x71ed51(_0x7a8f40._0x191b26)](_0x71ed51(_0x7a8f40._0x4e1c14), {});
      }
      if (_0x2be9c2 || _0x289d71) {
        break;
      }
    }
  } catch (_0x1fa870) {
    _0x289d71 = true;
    mkLog("error", _0x1fa870.message);
  } finally {
    state[_0x3f0809(_0x7a8f40._0x28c871)] = false;
    state[_0x71ed51(_0x7a8f40._0x25662c)] = false;
    state._mkMulti = false;
    mkHighlight(null);
    if (_0x457702) {
      try {
        state.cfg = await api.phones[_0x71ed51(_0x7a8f40._0x1f32e5)](_0x1d35b5[_0x71ed51(_0x7a8f40._0x2cf1b8)], _0x457702);
        state[_0x71ed51(985)] = _0x457702;
        state[_0x71ed51(2686)] = String(_0x457702);
        renderRecSlots();
        mkRenderSlots();
      } catch (_0x118f3f) {}
    }
    $(_0x71ed51(2577))[_0x3f0809(2308)] = false;
    $(_0x71ed51(_0x7a8f40._0x5a43c8)).disabled = true;
    mkLog(_0x2be9c2 ? _0x3f0809(_0x7a8f40._0x3f6a59) : _0x289d71 ? _0x71ed51(1601) : "ok", _0x2be9c2 ? lang === "zh" ? _0x71ed51(2867) : _0x71ed51(1884) : _0x289d71 ? lang === "zh" ? _0x3f0809(_0x7a8f40._0x4a15ff) : _0x71ed51(_0x7a8f40._0x16115) : lang === "zh" ? "全部执行完成" : _0x71ed51(_0x7a8f40._0x399609));
  }
});
$(_0x3ef6c5(2491))[_0x3ef6c5(2875)]("click", async () => {
  const _0x4bdcc3 = {
    _0x35e0d3: 1748,
    _0x10e7bc: 500,
    _0x43c1f8: 656,
    _0x178561: 2645
  };
  const _0x2cc43d = _0x54cfa6;
  const _0x2af022 = _0x54cfa6;
  state[_0x2cc43d(1972)] = true;
  await api[_0x2cc43d(_0x4bdcc3._0x35e0d3)][_0x2af022(_0x4bdcc3._0x10e7bc)]("stop", {});
  mkLog(_0x2af022(_0x4bdcc3._0x43c1f8), lang === "zh" ? _0x2cc43d(_0x4bdcc3._0x178561) : _0x2af022(447));
});
function mkSetRunUi(_0x4d89c3) {
  const _0x134713 = {
    _0x28e7ad: 2520,
    _0x2ca583: 1972,
    _0x3a81e2: 1481,
    _0x268646: 2552,
    _0x155e9c: 1885
  };
  const _0x22f530 = _0x54cfa6;
  const _0xd64320 = _0x54cfa6;
  state[_0x22f530(_0x134713._0x28e7ad)] = _0x4d89c3;
  state[_0x22f530(_0x134713._0x2ca583)] = !_0x4d89c3 ? false : state[_0x22f530(1972)];
  const _0x3bcc71 = $(_0x22f530(1798));
  const _0x23f8e4 = $("#btnMkStopRun");
  if (_0x3bcc71) {
    _0x3bcc71[_0x22f530(_0x134713._0x3a81e2)][_0x22f530(_0x134713._0x268646)] = _0x4d89c3 ? _0xd64320(_0x134713._0x155e9c) : "";
  }
  if (_0x23f8e4) {
    _0x23f8e4.style.display = _0x4d89c3 ? "" : "none";
  }
  if (_0x3bcc71) {
    _0x3bcc71.disabled = _0x4d89c3 || !state.mk[_0x22f530(1878)].length;
  }
  if (_0x4d89c3) {
    mkRenderSteps();
  }
}
async function mkRunAllSteps() {
  const _0x4e00d2 = {
    _0x2d9a1a: 1878,
    _0x557e66: 2348,
    _0x44b995: 2227,
    _0x1c4266: 1878,
    _0x1cbe9c: 625,
    _0x582dd3: 1102,
    _0x550831: 1878,
    _0xd3d31c: 2572,
    _0x3b2767: 836,
    _0x6527ef: 656,
    _0x4fd8e8: 1884,
    _0x355460: 500,
    _0x3d043b: 949,
    _0x5d4095: 1601,
    _0x422be6: 2518
  };
  const _0x4d8718 = _0x3ef6c5;
  const _0x252279 = _0x3ef6c5;
  if (!requireConnected()) {
    return;
  }
  if (state[_0x4d8718(2520)] || state.mk[_0x4d8718(2249)]) {
    return;
  }
  if (!state.mk[_0x4d8718(_0x4e00d2._0x2d9a1a)].length) {
    toast(lang === "zh" ? _0x4d8718(3039) : _0x4d8718(_0x4e00d2._0x557e66), _0x252279(656));
    return;
  }
  mkSetRunUi(true);
  let _0x191a1c = false;
  let _0x1b279a = false;
  try {
    await api[_0x4d8718(1748)][_0x4d8718(500)]("resume", {});
    mkLog(_0x252279(1920), lang === "zh" ? _0x252279(_0x4e00d2._0x44b995) + state.mk[_0x4d8718(_0x4e00d2._0x1c4266)][_0x4d8718(_0x4e00d2._0x1cbe9c)] + " 步" : _0x252279(2856) + state.mk[_0x4d8718(1878)][_0x4d8718(_0x4e00d2._0x1cbe9c)] + _0x252279(_0x4e00d2._0x582dd3));
    try {
      await mkExecSteps(state.mk[_0x4d8718(_0x4e00d2._0x550831)], mkCtx(new Map(), 0));
    } catch (_0x562f16) {
      if (_0x562f16 && _0x562f16[_0x252279(_0x4e00d2._0xd3d31c)] === _0x4d8718(_0x4e00d2._0x3b2767)) {
        _0x191a1c = true;
        mkLog(_0x4d8718(_0x4e00d2._0x6527ef), lang === "zh" ? "已中止" : _0x252279(_0x4e00d2._0x4fd8e8));
      } else {
        _0x1b279a = true;
        mkLog(_0x4d8718(1601), "✗ " + _0x562f16.message);
      }
    }
  } catch (_0x165f07) {
    _0x1b279a = true;
    mkLog(_0x4d8718(1601), _0x165f07.message);
  } finally {
    try {
      await api.arm[_0x4d8718(_0x4e00d2._0x355460)](_0x252279(_0x4e00d2._0x3d043b), {});
    } catch (_0x90407d) {}
    mkSetRunUi(false);
    mkHighlight(null);
    mkLog(_0x191a1c ? _0x4d8718(656) : _0x1b279a ? _0x4d8718(_0x4e00d2._0x5d4095) : "ok", _0x191a1c ? lang === "zh" ? _0x252279(1753) : "aborted" : _0x1b279a ? lang === "zh" ? _0x4d8718(_0x4e00d2._0x422be6) : _0x252279(3209) : lang === "zh" ? _0x4d8718(3214) : "all done");
  }
}
async function mkRunSingleStep(_0x32204c) {
  const _0x5ba2bf = {
    _0x52a485: 2249,
    _0x21ff4d: 500,
    _0x19845b: 1920,
    _0x1e7ab9: 613,
    _0x555b72: 699,
    _0x112c0f: 1665,
    _0x19cc40: 1601,
    _0xb365dc: 2518,
    _0x1b138c: 3209,
    _0x5d57a5: 3158
  };
  const _0xadcdc0 = _0x54cfa6;
  const _0x2ca283 = _0x54cfa6;
  if (!requireConnected()) {
    return;
  }
  if (state[_0xadcdc0(2520)] || state.mk[_0xadcdc0(_0x5ba2bf._0x52a485)]) {
    return;
  }
  mkSetRunUi(true);
  let _0x266036 = false;
  let _0x27c9b1 = false;
  try {
    await api[_0x2ca283(1748)][_0xadcdc0(_0x5ba2bf._0x21ff4d)](_0x2ca283(993), {});
    mkLog(_0xadcdc0(_0x5ba2bf._0x19845b), (lang === "zh" ? _0x2ca283(_0x5ba2bf._0x1e7ab9) : _0x2ca283(1251)) + ": " + mkTypeLabel(_0x32204c[_0x2ca283(_0x5ba2bf._0x555b72)]) + " " + mkSummary(_0x32204c));
    mkHighlight(_0x32204c.sid);
    try {
      await mkExecStep(_0x32204c, mkCtx(new Map(), 0));
    } catch (_0x53463f) {
      if (_0x53463f && _0x53463f.name === "MKAbort") {
        _0x266036 = true;
        mkLog(_0xadcdc0(656), lang === "zh" ? _0xadcdc0(1753) : "aborted");
      } else {
        _0x27c9b1 = true;
        mkLog(_0xadcdc0(1601), "✗ " + _0x53463f[_0xadcdc0(1665)]);
      }
    }
  } catch (_0x2bc3b7) {
    _0x27c9b1 = true;
    mkLog(_0xadcdc0(1601), _0x2bc3b7[_0xadcdc0(_0x5ba2bf._0x112c0f)]);
  } finally {
    try {
      await api[_0x2ca283(1748)].call(_0x2ca283(949), {});
    } catch (_0x540e7f) {}
    mkSetRunUi(false);
    mkHighlight(null);
    mkLog(_0x266036 ? _0xadcdc0(656) : _0x27c9b1 ? _0x2ca283(_0x5ba2bf._0x19cc40) : "ok", _0x266036 ? lang === "zh" ? _0xadcdc0(1753) : "aborted" : _0x27c9b1 ? lang === "zh" ? _0xadcdc0(_0x5ba2bf._0xb365dc) : _0xadcdc0(_0x5ba2bf._0x1b138c) : lang === "zh" ? _0x2ca283(760) : _0xadcdc0(_0x5ba2bf._0x5d57a5));
  }
}
$(_0x3ef6c5(1798))[_0x54cfa6(2875)](_0x3ef6c5(844), mkRunAllSteps);
$(_0x3ef6c5(1888))[_0x54cfa6(2875)](_0x3ef6c5(844), async () => {
  const _0x1eb237 = {
    _0xbc4725: 1748,
    _0x1127f5: 500,
    _0x1c22ca: 272
  };
  const _0xc4817a = _0x54cfa6;
  const _0x3a773c = _0x54cfa6;
  state[_0xc4817a(1972)] = true;
  await api[_0x3a773c(_0x1eb237._0xbc4725)][_0xc4817a(_0x1eb237._0x1127f5)]("stop", {});
  mkLog(_0xc4817a(656), lang === "zh" ? _0xc4817a(407) : _0xc4817a(_0x1eb237._0x1c22ca));
});
async function refreshMakerPage() {
  mkRenderSlots();
  await mkRenderRunSlots();
  await mkRenderScriptList();
  updateMkUi();
  mkRenderSteps();
}
const AI_PROVIDERS = {
  google: {
    label: _0x3ef6c5(2199),
    kind: _0x3ef6c5(2565),
    baseURL: _0x54cfa6(2117),
    keyUrl: _0x54cfa6(918),
    placeholder: _0x3ef6c5(1818),
    models: [_0x54cfa6(1818), _0x3ef6c5(2056), "gemini-3-pro-preview", _0x3ef6c5(2440), _0x3ef6c5(1234), _0x54cfa6(1511)],
    noteZh: _0x54cfa6(621),
    noteEn: _0x3ef6c5(2468)
  },
  qwen: {
    label: _0x3ef6c5(2161),
    kind: _0x54cfa6(2064),
    baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    keyUrl: _0x3ef6c5(1893),
    placeholder: _0x54cfa6(1001),
    models: ["qwen3-vl-flash", _0x54cfa6(2441), _0x3ef6c5(2725), _0x3ef6c5(1603), _0x54cfa6(1727)],
    noteZh: _0x3ef6c5(2534),
    noteEn: _0x3ef6c5(2680)
  }
};
function defaultProviderCfg(_0x2dce49) {
  const _0x44ed83 = {
    _0x278cb1: 681
  };
  const _0x1067bd = _0x3ef6c5;
  const _0x3660a5 = _0x3ef6c5;
  return {
    apiKey: "",
    model: AI_PROVIDERS[_0x2dce49][_0x1067bd(1846)][0] || "",
    baseURL: AI_PROVIDERS[_0x2dce49][_0x3660a5(_0x44ed83._0x278cb1)]
  };
}
const aiConfig = {
  provider: _0x54cfa6(293),
  temperature: 0.2,
  google: defaultProviderCfg(_0x54cfa6(293)),
  qwen: defaultProviderCfg("qwen")
};
function aiCur() {
  return aiConfig[aiConfig.provider] || aiConfig.google;
}
function aiLoadConfig() {
  const _0x4210e5 = {
    _0x18ce12: 2670,
    _0x5a2be8: 618,
    _0x12ca8f: 1881,
    _0xf99143: 293,
    _0x3e9bc9: 1534,
    _0x547367: 1534,
    _0x416054: 1003,
    _0x280b34: 1374
  };
  const _0x336329 = _0x3ef6c5;
  const _0x460e95 = _0x3ef6c5;
  try {
    const _0x962f64 = localStorage[_0x336329(_0x4210e5._0x18ce12)](_0x460e95(_0x4210e5._0x5a2be8));
    if (_0x962f64) {
      const _0x58e0a0 = JSON.parse(_0x962f64);
      if (_0x58e0a0 && !_0x58e0a0.provider && (_0x58e0a0[_0x460e95(1881)] || _0x58e0a0[_0x460e95(1534)])) {
        aiConfig[_0x336329(293)][_0x336329(1881)] = _0x58e0a0[_0x336329(_0x4210e5._0x12ca8f)] || "";
        aiConfig[_0x460e95(_0x4210e5._0xf99143)].model = _0x58e0a0[_0x460e95(_0x4210e5._0x3e9bc9)] || aiConfig[_0x336329(293)][_0x336329(_0x4210e5._0x547367)];
        aiConfig.temperature = Number(_0x58e0a0[_0x336329(_0x4210e5._0x416054)]) || 0.2;
      } else if (_0x58e0a0) {
        Object.assign(aiConfig, _0x58e0a0);
        [_0x460e95(293), _0x460e95(_0x4210e5._0x280b34)][_0x336329(3141)](_0x4f5d68 => {
          const _0x35ced0 = _0x460e95;
          aiConfig[_0x4f5d68] = Object[_0x35ced0(2012)](defaultProviderCfg(_0x4f5d68), _0x58e0a0[_0x4f5d68] || {});
        });
        if (!AI_PROVIDERS[aiConfig.provider]) {
          aiConfig.provider = "google";
        }
      }
    }
  } catch (_0x41965e) {}
  if (!(Number(aiConfig[_0x460e95(_0x4210e5._0x416054)]) >= 0)) {
    aiConfig[_0x460e95(_0x4210e5._0x416054)] = 0.2;
  }
  aiFillProviderUI();
}
function aiFillProviderUI() {
  const _0x8f13c0 = {
    _0xf7c51e: 2439,
    _0x123861: 1881,
    _0x52d743: 1988,
    _0x4ec56b: 681,
    _0x3a106a: 1221,
    _0x15e86c: 1579,
    _0x406965: 561,
    _0x393c65: 1506,
    _0x2b7256: 561,
    _0x21eff1: 328,
    _0xad2763: 3089
  };
  const _0x428a46 = _0x54cfa6;
  const _0x26db01 = _0x54cfa6;
  const _0xa65a24 = AI_PROVIDERS[aiConfig.provider] || AI_PROVIDERS[_0x428a46(293)];
  const _0x4349f1 = aiCur();
  const _0x2fd13d = $("#aiProvider");
  if (_0x2fd13d) {
    _0x2fd13d.querySelectorAll(_0x26db01(1827))[_0x428a46(3141)](_0x15ec5b => _0x15ec5b.classList.toggle(_0x26db01(1876), _0x15ec5b.dataset[_0x26db01(2247)] === aiConfig[_0x26db01(2247)]));
  }
  $(_0x26db01(_0x8f13c0._0xf7c51e)).value = _0x4349f1[_0x428a46(_0x8f13c0._0x123861)] || "";
  $("#aiBaseURL")[_0x26db01(_0x8f13c0._0x52d743)] = _0x4349f1[_0x26db01(_0x8f13c0._0x4ec56b)] || _0xa65a24[_0x428a46(681)];
  const _0x279439 = $(_0x26db01(3138));
  _0x279439[_0x26db01(_0x8f13c0._0x52d743)] = _0x4349f1.model || "";
  _0x279439[_0x428a46(2470)] = _0xa65a24.placeholder || "";
  const _0x39ca83 = $("#aiModelList");
  if (_0x39ca83) {
    _0x39ca83[_0x26db01(1198)] = _0xa65a24[_0x26db01(1846)][_0x26db01(_0x8f13c0._0x3a106a)](_0x2e41ed => _0x26db01(1819) + _0x2e41ed + _0x428a46(404))[_0x428a46(_0x8f13c0._0x15e86c)]("");
  }
  $("#aiTemp")[_0x26db01(1988)] = aiConfig[_0x26db01(1003)] ?? 0.2;
  const _0x1c1b7c = $(_0x428a46(_0x8f13c0._0x406965));
  if (_0x1c1b7c) {
    _0x1c1b7c.href = _0xa65a24[_0x428a46(328)];
    _0x1c1b7c[_0x26db01(3089)] = _0xa65a24[_0x26db01(328)];
  }
  const _0x107def = $("#aiProviderNote");
  if (_0x107def) {
    _0x107def[_0x428a46(3089)] = (lang === "zh" ? _0xa65a24.noteZh : _0xa65a24[_0x428a46(1246)]) || "";
  }
  const _0x47a5d1 = $("#aiHelpBlock");
  if (_0x47a5d1) {
    _0x47a5d1[_0x428a46(1198)] = t(_0x428a46(798));
    const _0x594061 = _0x47a5d1[_0x26db01(_0x8f13c0._0x393c65)](_0x26db01(_0x8f13c0._0x2b7256));
    if (_0x594061) {
      _0x594061[_0x26db01(386)] = _0xa65a24[_0x428a46(_0x8f13c0._0x21eff1)];
      _0x594061[_0x428a46(_0x8f13c0._0xad2763)] = _0xa65a24[_0x428a46(_0x8f13c0._0x21eff1)];
    }
  }
}
function aiCollectProviderUI() {
  const _0x50c643 = {
    _0x690fd: 1534,
    _0x4d44f5: 3138,
    _0x4612a5: 2334,
    _0x2cfdb3: 1988
  };
  const _0x513d13 = _0x3ef6c5;
  const _0x2ae3ac = _0x3ef6c5;
  const _0x5a71c3 = aiCur();
  _0x5a71c3.apiKey = $("#aiApiKey").value.trim();
  _0x5a71c3[_0x513d13(_0x50c643._0x690fd)] = $(_0x2ae3ac(_0x50c643._0x4d44f5))[_0x513d13(1988)][_0x2ae3ac(_0x50c643._0x4612a5)]() || AI_PROVIDERS[aiConfig.provider][_0x513d13(1846)][0] || "";
  _0x5a71c3[_0x513d13(681)] = $("#aiBaseURL")[_0x513d13(1988)][_0x513d13(_0x50c643._0x4612a5)]() || AI_PROVIDERS[aiConfig[_0x2ae3ac(2247)]].baseURL;
  aiConfig[_0x513d13(1003)] = Number($(_0x513d13(423))[_0x513d13(_0x50c643._0x2cfdb3)]) || 0.2;
}
function aiSaveConfig() {
  const _0x204828 = _0x3ef6c5;
  const _0x1907d9 = _0x3ef6c5;
  aiCollectProviderUI();
  localStorage.setItem(_0x204828(618), JSON[_0x204828(1710)](aiConfig));
}
function aiImageSize(_0x1f7ff9) {
  const _0x1a06c0 = {
    _0x29bd0d: 888,
    _0xe12827: 394
  };
  return new Promise(_0x146dc1 => {
    const _0x592a3f = _0xf086;
    const _0xff7cab = _0xf086;
    if (!_0x1f7ff9) {
      return _0x146dc1(null);
    }
    const _0x1dfd45 = new Image();
    _0x1dfd45[_0x592a3f(2300)] = () => _0x146dc1({
      w: _0x1dfd45[_0xff7cab(2688)] || _0x1dfd45[_0x592a3f(1906)],
      h: _0x1dfd45[_0xff7cab(3200)] || _0x1dfd45[_0xff7cab(757)]
    });
    _0x1dfd45[_0x592a3f(_0x1a06c0._0x29bd0d)] = () => _0x146dc1(null);
    _0x1dfd45[_0x592a3f(_0x1a06c0._0xe12827)] = _0x1f7ff9;
  });
}
async function aiCallGemini(_0x5acb27, _0x4ae472) {
  const _0x3d94b2 = {
    _0x1d3ff2: 3075,
    _0x5ac807: 1534,
    _0x4c0bb3: 1003,
    _0x3013d8: 2818,
    _0x1a4e25: 2169,
    _0x4621d1: 681,
    _0x247fc7: 1601
  };
  const _0x4e4e2e = _0x54cfa6;
  const _0x463d22 = _0x54cfa6;
  const _0x4f36b6 = aiCur();
  const _0x212d7c = AI_PROVIDERS[aiConfig[_0x4e4e2e(2247)]] || AI_PROVIDERS.google;
  if (!_0x4f36b6.apiKey) {
    throw new Error(lang === "zh" ? _0x463d22(2623) + _0x212d7c.label + _0x4e4e2e(1445) : _0x463d22(_0x3d94b2._0x1d3ff2) + _0x212d7c[_0x4e4e2e(3197)] + _0x4e4e2e(791));
  }
  if (!_0x4f36b6[_0x4e4e2e(_0x3d94b2._0x5ac807)]) {
    throw new Error(lang === "zh" ? _0x4e4e2e(3182) : _0x4e4e2e(3151));
  }
  const _0x28425e = Number(aiConfig[_0x463d22(_0x3d94b2._0x4c0bb3)]) || 0.2;
  const _0x14ca66 = await window[_0x463d22(_0x3d94b2._0x3013d8)].ai[_0x463d22(3221)]({
    kind: _0x212d7c[_0x463d22(_0x3d94b2._0x1a4e25)],
    baseURL: _0x4f36b6[_0x463d22(_0x3d94b2._0x4621d1)] || _0x212d7c[_0x463d22(681)],
    apiKey: _0x4f36b6.apiKey,
    model: _0x4f36b6[_0x463d22(_0x3d94b2._0x5ac807)],
    temperature: _0x28425e,
    jsonMode: aiNormCoords(),
    prompt: _0x5acb27,
    imageDataUrl: _0x4ae472 || null
  });
  if (!_0x14ca66 || !_0x14ca66.ok) {
    const _0x4effa6 = _0x14ca66 && _0x14ca66[_0x4e4e2e(_0x3d94b2._0x247fc7)] ? _0x14ca66.error : _0x463d22(3208);
    throw new Error(aiFriendlyError(_0x4effa6));
  }
  return _0x14ca66[_0x4e4e2e(2916)];
}
function aiFriendlyError(_0xb0f1e1) {
  const _0x5103ad = {
    _0x334151: 2549,
    _0x1f1e1a: 3110,
    _0x4e1de3: 2711
  };
  const _0x2aeb0f = _0x3ef6c5;
  const _0x2ec6a4 = _0x3ef6c5;
  const _0x529b28 = String(_0xb0f1e1);
  const _0x2016bf = lang === "zh";
  if (/does not exist or you do not have access|ModelNotOpen|not activated|no available models currently|无权访问|未开通|No endpoints|InvalidEndpoint/i[_0x2aeb0f(547)](_0x529b28)) {
    if (_0x2016bf) {
      return _0x529b28 + _0x2aeb0f(_0x5103ad._0x334151);
    } else {
      return _0x529b28 + _0x2ec6a4(726);
    }
  }
  if (/invalid_api_key|Incorrect API key|401|AuthenticationError/i[_0x2ec6a4(547)](_0x529b28)) {
    if (_0x2016bf) {
      return _0x529b28 + _0x2ec6a4(_0x5103ad._0x1f1e1a);
    } else {
      return _0x529b28 + _0x2aeb0f(_0x5103ad._0x4e1de3);
    }
  }
  return _0x529b28;
}
async function parseUiTarsAction(_0x2428cf, _0xcf06bd) {
  const _0x332a78 = {
    _0x185277: 792,
    _0x45d6fb: 3095,
    _0x2d50ca: 3095,
    _0x43ad32: 3095,
    _0x52d639: 3095
  };
  const _0x5eb68d = _0x3ef6c5;
  const _0x3dd892 = _0x3ef6c5;
  const _0x4b0dc5 = await aiImageSize(_0xcf06bd);
  const _0x5ca7f1 = _0x4b0dc5?.w || Math[_0x5eb68d(2312)]((typeof AT_UPSCALE === _0x5eb68d(3125) ? AT_UPSCALE : 1.5) * 540);
  const _0x3e9f4c = _0x4b0dc5?.h || Math[_0x5eb68d(2312)]((typeof AT_UPSCALE === _0x5eb68d(3125) ? AT_UPSCALE : 1.5) * 960);
  const _0x3c8f1b = (_0x48c0c8, _0x24ace) => [Math[_0x5eb68d(2312)](Number(_0x48c0c8) / 1000 * _0x5ca7f1), Math[_0x3dd892(2312)](Number(_0x24ace) / 1000 * _0x3e9f4c)];
  const _0x310e29 = (_0x2428cf[_0x5eb68d(3095)](/Thought\s*:\s*([\s\S]*?)(?:\n\s*Action\s*:|$)/i) || [, ""])[1][_0x3dd892(2334)]()[_0x3dd892(_0x332a78._0x185277)](0, 300);
  const _0x75d237 = {
    thought: _0x310e29,
    targetLabel: "",
    candidates: [],
    __camPx: true
  };
  let _0x413c51;
  if (_0x413c51 = _0x2428cf[_0x3dd892(_0x332a78._0x45d6fb)](/finished\s*\(\s*content\s*=\s*['"]([\s\S]*?)['"]\s*\)/i)) {
    return {
      ..._0x75d237,
      action: "done",
      message: _0x413c51[1]
    };
  }
  if (/wait\s*\(/[_0x5eb68d(547)](_0x2428cf)) {
    return {
      ..._0x75d237,
      action: _0x3dd892(2077),
      ms: 1500
    };
  }
  if (_0x413c51 = _0x2428cf.match(/press_home\s*\(/i)) {
    return {
      ..._0x75d237,
      action: "navKey",
      key: "home"
    };
  }
  if (_0x413c51 = _0x2428cf.match(/press_back\s*\(/i)) {
    return {
      ..._0x75d237,
      action: "navKey",
      key: "back"
    };
  }
  if (_0x413c51 = _0x2428cf[_0x5eb68d(_0x332a78._0x2d50ca)](/type\s*\(\s*content\s*=\s*['"]([\s\S]*?)['"]\s*\)/i)) {
    return {
      ..._0x75d237,
      action: "input",
      text: _0x413c51[1]
    };
  }
  if (_0x413c51 = _0x2428cf[_0x5eb68d(3095)](/drag\s*\(\s*start_point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'\s*,\s*end_point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'/i)) {
    const _0x436bb2 = _0x3c8f1b(_0x413c51[1], _0x413c51[2]);
    const _0x568846 = _0x3c8f1b(_0x413c51[3], _0x413c51[4]);
    return {
      ..._0x75d237,
      action: _0x5eb68d(883),
      x: _0x436bb2[0],
      y: _0x436bb2[1],
      x2: _0x568846[0],
      y2: _0x568846[1]
    };
  }
  if (_0x413c51 = _0x2428cf[_0x5eb68d(_0x332a78._0x43ad32)](/long_press\s*\(\s*point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'/i)) {
    const _0x169677 = _0x3c8f1b(_0x413c51[1], _0x413c51[2]);
    return {
      ..._0x75d237,
      action: _0x5eb68d(2793),
      x: _0x169677[0],
      y: _0x169677[1],
      ms: 900
    };
  }
  if (_0x413c51 = _0x2428cf[_0x3dd892(_0x332a78._0x52d639)](/(?:click|left_double)\s*\(\s*point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'/i)) {
    const _0x5dc7f9 = _0x3c8f1b(_0x413c51[1], _0x413c51[2]);
    return {
      ..._0x75d237,
      action: _0x3dd892(1955),
      x: _0x5dc7f9[0],
      y: _0x5dc7f9[1]
    };
  }
  return null;
}
function aiRepairCoarseScreenNums(_0x205850) {
  const _0x159f5b = {
    _0x28106b: 2781,
    _0x45d7f6: 2569,
    _0x340969: 1113,
    _0x4cd33d: 2202,
    _0x370a96: 1221,
    _0x1f4a8e: 1579
  };
  const _0x3f4d46 = _0x3ef6c5;
  return _0x205850[_0x3f4d46(2569)](/"screen"\s*:\s*\{([^{}]*)\}/g, (_0x38e164, _0x41bf80) => {
    const _0x33d20a = _0x3f4d46;
    const _0x3c6fdf = _0x3f4d46;
    const _0x41e545 = {};
    let _0x5ac2f2;
    const _0x58eb9e = /"(x|y|w|h)"\s*:\s*(-?\d+(?:\.\d+)?)/g;
    while (_0x5ac2f2 = _0x58eb9e[_0x33d20a(_0x159f5b._0x28106b)](_0x41bf80)) {
      _0x41e545[_0x5ac2f2[1]] = Number(_0x5ac2f2[2]);
    }
    if (Object.keys(_0x41e545).length < 1) {
      return _0x38e164;
    }
    const _0x3590a4 = _0x41bf80[_0x3c6fdf(_0x159f5b._0x45d7f6)](/"(?:x|y|w|h)"\s*:\s*-?\d+(?:\.\d+)?/g, "");
    const _0x4ec6ba = [];
    const _0x20e64d = /-?\d+(?:\.\d+)?/g;
    while (_0x5ac2f2 = _0x20e64d.exec(_0x3590a4)) {
      _0x4ec6ba[_0x33d20a(2456)](Number(_0x5ac2f2[0]));
    }
    const _0x3d66d4 = Object[_0x33d20a(1129)](_0x41e545);
    const _0x4bd39b = _0x4ec6ba[_0x3c6fdf(_0x159f5b._0x340969)](_0x19ff9b => !_0x3d66d4[_0x33d20a(340)](_0x19ff9b));
    const _0x47fac3 = ["x", "y", "w", "h"];
    let _0x54e0a2 = 0;
    let _0x2a589d = 0;
    for (const _0x4c2580 of _0x47fac3) {
      if (_0x4c2580 in _0x41e545) {
        continue;
      }
      if (_0x54e0a2 < _0x4bd39b[_0x33d20a(625)]) {
        _0x41e545[_0x4c2580] = _0x4bd39b[_0x54e0a2++];
      } else if (_0x2a589d < _0x4ec6ba[_0x3c6fdf(625)]) {
        _0x41e545[_0x4c2580] = _0x4ec6ba[_0x2a589d++];
      }
    }
    if (!_0x47fac3[_0x3c6fdf(_0x159f5b._0x4cd33d)](_0x2402b7 => typeof _0x41e545[_0x2402b7] === _0x3c6fdf(3125))) {
      return _0x38e164;
    }
    return _0x33d20a(3232) + _0x47fac3[_0x3c6fdf(_0x159f5b._0x370a96)](_0x23f7f6 => "\"" + _0x23f7f6 + _0x33d20a(2587) + _0x41e545[_0x23f7f6])[_0x33d20a(_0x159f5b._0x1f4a8e)](", ") + "}";
  });
}
function aiParseLooseJson(_0x30e6fa) {
  const _0xfccf8d = {
    _0x54e355: 2270,
    _0x15b202: 1724,
    _0x3a66a2: 2569,
    _0xb115a9: 2569,
    _0xe26357: 2569,
    _0x59b9fb: 625,
    _0x1f3409: 625,
    _0x5aac83: 3095
  };
  const _0x34e4e0 = {
    _0xc2dda2: 1221,
    _0x2ba325: 3160,
    _0xeec2f4: 547,
    _0x2d6de7: 2569
  };
  const _0xebb394 = _0x3ef6c5;
  const _0x3faf22 = _0x3ef6c5;
  let _0x3bc818 = String(_0x30e6fa || "");
  const _0x427248 = _0x3bc818[_0xebb394(3095)](/```(?:json)?\s*([\s\S]*?)```/i);
  if (_0x427248) {
    _0x3bc818 = _0x427248[1];
  }
  const _0x30f416 = _0x3bc818[_0xebb394(_0xfccf8d._0x54e355)]("{");
  if (_0x30f416 < 0) {
    throw new SyntaxError(_0x3faf22(2790));
  }
  let _0xb9cb00 = _0x3bc818.slice(_0x30f416);
  const _0x251f72 = _0xb9cb00.lastIndexOf("}");
  if (_0x251f72 >= 0) {
    _0xb9cb00 = _0xb9cb00[_0xebb394(792)](0, _0x251f72 + 1);
  }
  const _0x359a3f = _0x16926b => {
    const _0x44b913 = _0x3faf22;
    const _0x465c98 = _0x3faf22;
    if (Array[_0x44b913(752)](_0x16926b)) {
      return _0x16926b[_0x44b913(_0x34e4e0._0xc2dda2)](_0x359a3f);
    }
    if (_0x16926b && typeof _0x16926b === _0x465c98(_0x34e4e0._0x2ba325)) {
      const _0x1ec9fa = {};
      for (const [_0x3e8268, _0x621a22] of Object[_0x44b913(2004)](_0x16926b)) {
        const _0x43667e = /^[xy]2?=?$/[_0x44b913(_0x34e4e0._0xeec2f4)](_0x3e8268) ? _0x3e8268[_0x465c98(_0x34e4e0._0x2d6de7)](/=+$/, "") : _0x3e8268;
        _0x1ec9fa[_0x43667e] = _0x359a3f(_0x621a22);
      }
      return _0x1ec9fa;
    }
    return _0x16926b;
  };
  try {
    return _0x359a3f(JSON[_0x3faf22(_0xfccf8d._0x15b202)](_0xb9cb00));
  } catch (_0x55e858) {}
  let _0x19df79 = _0xb9cb00[_0xebb394(_0xfccf8d._0x3a66a2)](/[“”„]/g, "\"")[_0x3faf22(_0xfccf8d._0x3a66a2)](/[‘’]/g, "'")[_0xebb394(_0xfccf8d._0xb115a9)](/，/g, ",")[_0xebb394(2569)](/：/g, ":");
  _0x19df79 = _0x19df79[_0xebb394(2569)](/,\s*([}\]])/g, "$1");
  try {
    return JSON[_0x3faf22(1724)](_0x19df79);
  } catch (_0x4fde85) {}
  const _0x3f82ba = aiRepairCoarseScreenNums(_0x19df79);
  if (_0x3f82ba !== _0x19df79) {
    try {
      return JSON[_0xebb394(1724)](_0x3f82ba);
    } catch (_0x169d6b) {}
  }
  const _0x2a6a13 = _0x19df79[_0x3faf22(2569)](/("(?:[^"\\]|\\.)*")\s+(?=")/g, "$1, ")[_0xebb394(_0xfccf8d._0x3a66a2)](/(\d(?:\.\d+)?|true|false|null)\s+(?=")/g, _0xebb394(495))[_0xebb394(_0xfccf8d._0xe26357)](/\}\s+\{/g, "},{").replace(/\]\s+\{/g, "],{");
  try {
    return JSON.parse(_0x2a6a13);
  } catch (_0x879ad2) {}
  let _0x1ccca8 = false;
  let _0x1e42cf = false;
  const _0x211426 = [];
  for (let _0x3ad6c1 = 0; _0x3ad6c1 < _0x19df79[_0x3faf22(_0xfccf8d._0x59b9fb)]; _0x3ad6c1++) {
    const _0x52fbba = _0x19df79[_0x3ad6c1];
    if (_0x1ccca8) {
      if (_0x1e42cf) {
        _0x1e42cf = false;
      } else if (_0x52fbba === "\\") {
        _0x1e42cf = true;
      } else if (_0x52fbba === "\"") {
        _0x1ccca8 = false;
      }
      continue;
    }
    if (_0x52fbba === "\"") {
      _0x1ccca8 = true;
    } else if (_0x52fbba === "{" || _0x52fbba === "[") {
      _0x211426[_0xebb394(2456)](_0x52fbba);
    } else if (_0x52fbba === "}" || _0x52fbba === "]") {
      _0x211426[_0xebb394(659)]();
    }
  }
  let _0x56f13a = _0x19df79;
  if (_0x1ccca8) {
    _0x56f13a += "\"";
  }
  _0x56f13a = _0x56f13a.replace(/,\s*$/, "")[_0x3faf22(2569)](/,\s*"$/, "");
  for (let _0x3a4855 = _0x211426[_0x3faf22(_0xfccf8d._0x1f3409)] - 1; _0x3a4855 >= 0; _0x3a4855--) {
    _0x56f13a += _0x211426[_0x3a4855] === "{" ? "}" : "]";
  }
  try {
    return JSON[_0x3faf22(1724)](_0x56f13a);
  } catch (_0x1ada25) {}
  const _0x382f45 = _0xb9cb00.match(/"found"\s*:\s*(true|false)/i);
  const _0x23fe3a = _0xb9cb00[_0x3faf22(_0xfccf8d._0x5aac83)](/"x=?"\s*:\s*(-?\d+(?:\.\d+)?)/);
  const _0x2318ef = _0xb9cb00[_0xebb394(_0xfccf8d._0x5aac83)](/"y=?"\s*:\s*(-?\d+(?:\.\d+)?)/);
  if (_0x382f45 && _0x23fe3a && _0x2318ef) {
    return {
      found: _0x382f45[1] === "true",
      x: +_0x23fe3a[1],
      y: +_0x2318ef[1]
    };
  }
  throw new SyntaxError("all JSON repair attempts failed");
}
function aiExtractElementsLoose(_0x527120) {
  const _0x3f2e60 = {
    _0x2c9ece: 2420
  };
  const _0x153b9a = {
    _0x458c00: 3095,
    _0x1f5339: 2478
  };
  const _0x36e83f = _0x3ef6c5;
  const _0x574ca7 = _0x3ef6c5;
  const _0x307ed8 = String(_0x527120 || "");
  const _0x159d95 = [];
  const _0x4dd3e6 = /\{[^{}]*?"label"\s*:\s*"((?:[^"\\]|\\.)*)"[^{}]*?\}/g;
  let _0x430c34;
  while ((_0x430c34 = _0x4dd3e6[_0x36e83f(2781)](_0x307ed8)) !== null) {
    const _0x57fafa = _0x430c34[0];
    const _0x27b42e = _0x430c34[1];
    const _0x5ecf30 = _0x56338a => {
      const _0x45e9c5 = _0x36e83f;
      const _0x15601e = _0x36e83f;
      const _0x8b128e = _0x57fafa[_0x45e9c5(3095)](new RegExp("\"" + _0x56338a + _0x45e9c5(2325)));
      if (_0x8b128e) {
        return +_0x8b128e[1];
      } else {
        return 0;
      }
    };
    const _0x2cb107 = _0x4730d3 => {
      const _0x558c42 = _0x36e83f;
      const _0x434537 = _0x36e83f;
      const _0x1c26e9 = _0x57fafa[_0x558c42(_0x153b9a._0x458c00)](new RegExp("\"" + _0x4730d3 + _0x434537(_0x153b9a._0x1f5339)));
      if (_0x1c26e9) {
        return _0x1c26e9[1];
      } else {
        return "";
      }
    };
    const _0x17717e = _0x5ecf30("x");
    const _0x33b578 = _0x5ecf30("y");
    if (!_0x17717e && !_0x33b578) {
      continue;
    }
    _0x159d95[_0x36e83f(2456)]({
      label: _0x27b42e,
      type: _0x2cb107(_0x574ca7(699)) || _0x36e83f(_0x3f2e60._0x2c9ece),
      x: _0x17717e,
      y: _0x33b578,
      conf: _0x5ecf30(_0x574ca7(2945)) || 1
    });
  }
  return _0x159d95;
}
async function aiCallGeminiJson(_0x19d89a, _0x4697a6) {
  const _0x19322e = {
    _0xdb6a6b: 1258,
    _0x37d533: 752,
    _0xc8c59d: 1258,
    _0x20f861: 314,
    _0x1a56c6: 2280,
    _0x1bae71: 752,
    _0x3349f2: 625,
    _0x198419: 656,
    _0x1dde42: 625,
    _0x3dc61c: 314,
    _0x45b3b5: 314,
    _0x2a4030: 2216,
    _0x4f9658: 1850,
    _0x4cba8e: 2684,
    _0x105006: 2930,
    _0x174592: 1665,
    _0x30c98b: 916,
    _0x10189c: 547,
    _0x21efb8: 1920,
    _0x123675: 1665,
    _0x5c5f10: 578
  };
  const _0x50c4b0 = _0x3ef6c5;
  const _0x510dca = _0x3ef6c5;
  const _0x13676e = await aiCallGemini(_0x19d89a, _0x4697a6);
  try {
    const _0x405152 = aiParseLooseJson(_0x13676e);
    if (_0x405152 && _0x405152[_0x50c4b0(_0x19322e._0xdb6a6b)] && !Array[_0x50c4b0(_0x19322e._0x37d533)](_0x405152[_0x50c4b0(_0x19322e._0xc8c59d)]) && typeof _0x405152[_0x510dca(1258)] === "object") {
      _0x405152[_0x510dca(1258)] = Object.keys(_0x405152[_0x50c4b0(1258)])[_0x510dca(2280)]((_0x5bf90d, _0x224232) => (+_0x5bf90d || 0) - (+_0x224232 || 0)).map(_0x23bf8c => _0x405152[_0x510dca(1258)][_0x23bf8c]).filter(Boolean);
      logLine("warn", _0x510dca(429) + _0x405152[_0x50c4b0(1258)][_0x510dca(625)] + " 个)");
    }
    if (_0x405152 && _0x405152[_0x510dca(_0x19322e._0x20f861)] && typeof _0x405152[_0x510dca(_0x19322e._0x20f861)] === "object") {
      const _0x21907a = _0xb9e8e => _0xb9e8e && typeof _0xb9e8e === _0x50c4b0(3160) && !Array.isArray(_0xb9e8e) && (Array.isArray(_0xb9e8e[_0x50c4b0(2684)]) && _0xb9e8e[_0x510dca(2684)][_0x510dca(625)] === 4 || ["x", "y", "w", "h"][_0x510dca(2202)](_0x4bb1f6 => typeof _0xb9e8e[_0x4bb1f6] === "number") || typeof _0xb9e8e[_0x50c4b0(2500)] === "number" && typeof _0xb9e8e[_0x50c4b0(2191)] === _0x510dca(3125));
      const _0x45ca83 = Array.isArray(_0x405152.screen) ? _0x405152[_0x510dca(314)] : Object.keys(_0x405152[_0x50c4b0(_0x19322e._0x20f861)])[_0x510dca(_0x19322e._0x1a56c6)]((_0x2988af, _0x3857f6) => (+_0x2988af || 0) - (+_0x3857f6 || 0))[_0x510dca(1221)](_0x3f3169 => _0x405152[_0x510dca(314)][_0x3f3169]);
      const _0x4cfb62 = _0x45ca83.filter(_0x16831c => _0x16831c && typeof _0x16831c === _0x50c4b0(3160) && !Array[_0x50c4b0(752)](_0x16831c) && (_0x16831c[_0x510dca(3197)] != null || _0x16831c.text != null || _0x16831c.x != null || _0x16831c[_0x50c4b0(2500)] != null));
      const _0x212f12 = Array[_0x510dca(_0x19322e._0x1bae71)](_0x405152[_0x50c4b0(_0x19322e._0xc8c59d)]) && _0x405152[_0x510dca(_0x19322e._0xdb6a6b)].some(_0x2baa8a => _0x2baa8a && typeof _0x2baa8a === "object" && (_0x2baa8a.label != null || _0x2baa8a[_0x510dca(2916)] != null || _0x2baa8a.x != null));
      if (_0x4cfb62[_0x50c4b0(_0x19322e._0x3349f2)] >= 2 && !_0x212f12) {
        _0x405152.elements = _0x4cfb62;
        _0x405152.screen = "";
        logLine(_0x50c4b0(_0x19322e._0x198419), "[AI] 元素列表被放进了 screen 字段，已迁移到 elements (" + _0x4cfb62[_0x50c4b0(_0x19322e._0x1dde42)] + _0x50c4b0(1049));
      } else if (!Array.isArray(_0x405152[_0x50c4b0(314)]) && !_0x21907a(_0x405152[_0x50c4b0(_0x19322e._0x3dc61c)])) {
        _0x405152.screen = "";
      }
    }
    logLine(_0x510dca(1920), _0x50c4b0(443) + Object[_0x50c4b0(2930)](_0x405152).join("/") + (_0x405152.screen && _0x405152[_0x510dca(_0x19322e._0x45b3b5)][_0x50c4b0(2684)] ? _0x50c4b0(1358) + _0x405152[_0x50c4b0(_0x19322e._0x45b3b5)][_0x50c4b0(2684)][_0x50c4b0(1579)](",") + "]" : _0x405152.screen ? _0x50c4b0(_0x19322e._0x2a4030) + Object.keys(_0x405152[_0x510dca(_0x19322e._0x3dc61c)])[_0x50c4b0(1579)](",") : "") + (_0x405152[_0x510dca(_0x19322e._0x4f9658)] && _0x405152[_0x50c4b0(1850)].bbox ? " screenBbox.bbox=[" + _0x405152.screenBbox[_0x510dca(_0x19322e._0x4cba8e)].join(",") + _0x50c4b0(2367) + JSON[_0x510dca(1710)](_0x405152[_0x50c4b0(_0x19322e._0x4f9658)].center || {}) : "") + (_0x405152[_0x50c4b0(2548)] ? " navKeys keys=" + Object[_0x50c4b0(_0x19322e._0x105006)](_0x405152.navKeys)[_0x50c4b0(1579)](",") : "") + (_0x405152[_0x50c4b0(2913)] ? _0x510dca(1277) + Object[_0x510dca(_0x19322e._0x105006)](_0x405152.keyboard)[_0x510dca(1579)](",") : ""));
    return _0x405152;
  } catch (_0x4c35bd) {
    const _0x1fc531 = aiExtractElementsLoose(_0x13676e);
    if (_0x1fc531 && _0x1fc531[_0x510dca(625)] >= 2) {
      logLine("warn", _0x510dca(851) + _0x4c35bd[_0x510dca(_0x19322e._0x174592)] + _0x50c4b0(235) + _0x1fc531.length + _0x510dca(_0x19322e._0x30c98b));
      const _0x3452b7 = String(_0x13676e)[_0x510dca(3095)](/"screen"\s*:\s*"([^"]*)"/);
      return {
        screen: _0x3452b7 ? _0x3452b7[1] : "",
        elements: _0x1fc531
      };
    }
    if (/Action\s*:|<point>\d+\s+\d+</[_0x510dca(_0x19322e._0x10189c)](_0x13676e)) {
      const _0x59f403 = await parseUiTarsAction(_0x13676e, _0x4697a6);
      if (_0x59f403) {
        logLine(_0x510dca(_0x19322e._0x21efb8), _0x510dca(1178) + _0x59f403[_0x50c4b0(2123)] + " (" + (_0x59f403.x ?? "") + "," + (_0x59f403.y ?? "") + ")");
        return _0x59f403;
      }
    }
    throw new Error(_0x510dca(1895) + _0x4c35bd[_0x510dca(_0x19322e._0x123675)] + _0x510dca(_0x19322e._0x5c5f10) + _0x13676e[_0x50c4b0(792)](0, 600));
  }
}
$(_0x3ef6c5(1902))[_0x3ef6c5(2875)]("click", () => {
  const _0x3cde6b = {
    _0x3a3d2d: 425,
    _0x154da3: 2086
  };
  const _0x6095e7 = _0x54cfa6;
  const _0x4e1793 = _0x54cfa6;
  aiSaveConfig();
  $(_0x6095e7(3007)).textContent = lang === "zh" ? _0x6095e7(_0x3cde6b._0x3a3d2d) : _0x6095e7(2297);
  $("#aiStatus")[_0x6095e7(1481)][_0x6095e7(_0x3cde6b._0x154da3)] = "var(--good)";
  setTimeout(() => {
    const _0x29e1c5 = _0x6095e7;
    $("#aiStatus")[_0x29e1c5(3089)] = "";
  }, 2500);
});
document[_0x54cfa6(2875)](_0x3ef6c5(844), _0x4568e4 => {
  const _0x1ed303 = {
    _0x4114e0: 397
  };
  const _0x880886 = _0x54cfa6;
  const _0x290b33 = _0x54cfa6;
  const _0x4a4e99 = _0x4568e4.target.closest(_0x880886(_0x1ed303._0x4114e0));
  if (!_0x4a4e99) {
    return;
  }
  aiCollectProviderUI();
  aiConfig[_0x880886(2247)] = _0x4a4e99.dataset.provider;
  aiFillProviderUI();
});
$(_0x54cfa6(1135))[_0x3ef6c5(2875)](_0x3ef6c5(844), async () => {
  const _0x3f4ea4 = {
    _0x5a99b5: 792,
    _0x5c83b9: 2844,
    _0x344924: 1427,
    _0x4e3929: 1665,
    _0x390635: 2086,
    _0x114520: 490,
    _0x19d8de: 2818,
    _0x4020c5: 1846,
    _0x1e4a70: 681,
    _0x3fc763: 961,
    _0x2b8fc2: 2519,
    _0x269043: 3248,
    _0x1d5f61: 1293,
    _0xb0ab2a: 1579,
    _0x45c7a3: 1172,
    _0x2a0270: 1601,
    _0x130457: 1415,
    _0x3a82a0: 3089
  };
  const _0x3b4bd0 = _0x3ef6c5;
  const _0x2a419e = _0x3ef6c5;
  aiSaveConfig();
  const _0x18742d = $(_0x3b4bd0(3007));
  _0x18742d[_0x3b4bd0(1481)][_0x2a419e(2086)] = "var(--muted)";
  _0x18742d[_0x2a419e(3089)] = lang === "zh" ? "测试中…" : _0x3b4bd0(281);
  try {
    const _0x2b2cb2 = await aiCallGemini(_0x2a419e(2336));
    if (_0x2b2cb2.trim().includes("OK")) {
      _0x18742d.textContent = lang === "zh" ? "✓ 连接成功" : "✓ connected";
      _0x18742d.style.color = _0x3b4bd0(864);
    } else {
      _0x18742d[_0x3b4bd0(3089)] = lang === "zh" ? _0x2a419e(2857) + _0x2b2cb2[_0x3b4bd0(_0x3f4ea4._0x5a99b5)](0, 60) : _0x3b4bd0(552) + _0x2b2cb2[_0x2a419e(792)](0, 60);
      _0x18742d.style.color = _0x3b4bd0(_0x3f4ea4._0x5c83b9);
    }
  } catch (_0x58ab9d) {
    let _0x3144df = lang === "zh" ? _0x2a419e(_0x3f4ea4._0x344924) + _0x58ab9d[_0x2a419e(_0x3f4ea4._0x4e3929)] : "✗ " + _0x58ab9d.message;
    _0x18742d[_0x3b4bd0(1481)][_0x3b4bd0(_0x3f4ea4._0x390635)] = _0x3b4bd0(_0x3f4ea4._0x114520);
    try {
      const _0x157406 = AI_PROVIDERS[aiConfig[_0x2a419e(2247)]];
      const _0x24d885 = aiCur();
      const _0x193b27 = await window[_0x3b4bd0(_0x3f4ea4._0x19d8de)].ai[_0x2a419e(_0x3f4ea4._0x4020c5)]({
        kind: _0x157406[_0x2a419e(2169)],
        baseURL: _0x24d885[_0x3b4bd0(_0x3f4ea4._0x1e4a70)] || _0x157406[_0x2a419e(681)],
        apiKey: _0x24d885.apiKey
      });
      if (_0x193b27.ok) {
        if (_0x193b27[_0x2a419e(_0x3f4ea4._0x3fc763)] > 0) {
          _0x3144df += lang === "zh" ? _0x2a419e(2136) + _0x193b27.count + _0x3b4bd0(_0x3f4ea4._0x2b8fc2) + _0x193b27.ids[_0x2a419e(792)](0, 20).join(", ") + "\n→ 你填的模型名不在可用范围或未就绪，请从上方列表中选用一个视觉/vision 模型。" : _0x3b4bd0(_0x3f4ea4._0x269043) + _0x193b27[_0x3b4bd0(961)] + _0x2a419e(2596) + _0x193b27[_0x3b4bd0(_0x3f4ea4._0x1d5f61)][_0x3b4bd0(792)](0, 20)[_0x2a419e(_0x3f4ea4._0xb0ab2a)](", ") + "\n→ Your model name is not in the available list; pick a vision model from the list above.";
        } else {
          _0x3144df += lang === "zh" ? "\n\n【诊断】Key 通过鉴权，但账号下没有任何已开通/可用模型。请先到供应商控制台「模型广场/在线推理」开通一个视觉模型。" : _0x2a419e(2032);
        }
      } else {
        _0x3144df += lang === "zh" ? _0x2a419e(944) + (_0x193b27[_0x3b4bd0(1601)] || _0x193b27[_0x2a419e(1415)]) + "），通常是 Key 无效、欠费或未实名。" : _0x3b4bd0(_0x3f4ea4._0x45c7a3) + (_0x193b27[_0x3b4bd0(_0x3f4ea4._0x2a0270)] || _0x193b27[_0x3b4bd0(_0x3f4ea4._0x130457)]) + "); usually an invalid/unpaid/unverified key.";
      }
    } catch (_0x47619e) {}
    _0x18742d[_0x3b4bd0(_0x3f4ea4._0x3a82a0)] = _0x3144df;
  }
});
let aiRunning = false;
let aiCancel = false;
function aiProgress(_0x437012) {
  const _0x27e404 = {
    _0x354484: 1920,
    _0x352ab2: 887
  };
  const _0x1da27d = _0x3ef6c5;
  const _0x37dcfd = _0x3ef6c5;
  const _0x35676e = $(_0x1da27d(507));
  if (_0x35676e) {
    _0x35676e[_0x1da27d(3089)] = _0x437012;
  }
  logLine(_0x1da27d(_0x27e404._0x354484), _0x37dcfd(_0x27e404._0x352ab2) + _0x437012);
}
function aiGetFrameDataUrl(_0x2b9ab8 = false) {
  const _0x494c66 = {
    _0x1cb614: 1156,
    _0x565266: 1509,
    _0xd242da: 2359,
    _0x23047f: 1906,
    _0x11c84b: 1509,
    _0x42d741: 1113,
    _0x3b7931: 1714
  };
  const _0x451c27 = _0x54cfa6;
  const _0x2fdda8 = _0x54cfa6;
  const _0x12e193 = mkGetFrameData();
  if (!_0x12e193) {
    return null;
  }
  const _0x12a8dc = document[_0x451c27(_0x494c66._0x1cb614)](_0x451c27(2359));
  _0x12a8dc[_0x2fdda8(1906)] = _0x12e193.width;
  _0x12a8dc.height = _0x12e193[_0x2fdda8(757)];
  _0x12a8dc[_0x2fdda8(_0x494c66._0x565266)]("2d")[_0x2fdda8(676)](_0x12e193, 0, 0);
  const _0x4544e7 = document.createElement(_0x451c27(_0x494c66._0xd242da));
  _0x4544e7[_0x451c27(_0x494c66._0x23047f)] = _0x12e193[_0x2fdda8(_0x494c66._0x23047f)];
  _0x4544e7.height = _0x12e193[_0x2fdda8(757)];
  const _0x56d31c = _0x4544e7[_0x2fdda8(_0x494c66._0x11c84b)]("2d");
  if (_0x2b9ab8) {
    _0x56d31c[_0x2fdda8(_0x494c66._0x42d741)] = _0x2fdda8(_0x494c66._0x3b7931);
  }
  _0x56d31c.drawImage(_0x12a8dc, 0, 0);
  _0x56d31c.filter = "none";
  return _0x4544e7[_0x451c27(2068)]("image/jpeg", 0.85);
}
async function aiLitScreenRect(_0x2c5250) {
  const _0x2b9daa = {
    _0xacd5ea: 2688,
    _0x57089c: 757,
    _0x4f62e2: 1313,
    _0x436ad8: 2164,
    _0x516866: 2885,
    _0x1b951d: 2751,
    _0x5c5777: 1203,
    _0x137f89: 2592,
    _0x69fd9f: 792,
    _0x363710: 2592,
    _0x29586b: 792,
    _0x435eaf: 1203,
    _0x10b2d4: 379
  };
  const _0x2da127 = {
    _0x484fde: 625
  };
  const _0x886885 = {
    _0x5e741d: 2280
  };
  const _0x11e5b1 = _0x54cfa6;
  const _0x4007e6 = _0x54cfa6;
  try {
    const _0x48d0c6 = new Image();
    await new Promise((_0x4b8e85, _0x59b4f9) => {
      const _0x38825a = _0xf086;
      const _0x4179d9 = _0xf086;
      _0x48d0c6[_0x38825a(2300)] = _0x4b8e85;
      _0x48d0c6[_0x4179d9(888)] = _0x59b4f9;
      _0x48d0c6[_0x4179d9(394)] = _0x2c5250;
    });
    const _0x15c328 = _0x48d0c6[_0x11e5b1(_0x2b9daa._0xacd5ea)] || state.resW || 540;
    const _0x527204 = _0x48d0c6.naturalHeight || state[_0x4007e6(1749)] || 960;
    const _0x5583e0 = document.createElement(_0x11e5b1(2359));
    _0x5583e0[_0x11e5b1(1906)] = _0x15c328;
    _0x5583e0[_0x11e5b1(_0x2b9daa._0x57089c)] = _0x527204;
    const _0x52e521 = _0x5583e0.getContext("2d", {
      willReadFrequently: true
    });
    _0x52e521[_0x4007e6(_0x2b9daa._0x4f62e2)](_0x48d0c6, 0, 0);
    const _0x3eca92 = _0x52e521[_0x11e5b1(_0x2b9daa._0x436ad8)](0, 0, _0x15c328, _0x527204)[_0x11e5b1(_0x2b9daa._0x516866)];
    const _0x48e050 = _0x49337d => _0x3eca92[_0x49337d] * 0.299 + _0x3eca92[_0x49337d + 1] * 0.587 + _0x3eca92[_0x49337d + 2] * 0.114;
    const _0x15c4ee = new Float64Array(_0x527204);
    const _0x1ff4dc = new Float64Array(_0x15c328);
    for (let _0xaa4474 = 0; _0xaa4474 < _0x527204; _0xaa4474++) {
      let _0x54af89 = 0;
      let _0x364e6e = 0;
      for (let _0x28d8bd = 0; _0x28d8bd < _0x15c328; _0x28d8bd += 3) {
        _0x54af89 += _0x48e050((_0xaa4474 * _0x15c328 + _0x28d8bd) * 4);
        _0x364e6e++;
      }
      _0x15c4ee[_0xaa4474] = _0x54af89 / _0x364e6e;
    }
    for (let _0x2f9c0f = 0; _0x2f9c0f < _0x15c328; _0x2f9c0f++) {
      let _0x45f9cd = 0;
      let _0x54b43d = 0;
      for (let _0x36498a = 0; _0x36498a < _0x527204; _0x36498a += 3) {
        _0x45f9cd += _0x48e050((_0x36498a * _0x15c328 + _0x2f9c0f) * 4);
        _0x54b43d++;
      }
      _0x1ff4dc[_0x2f9c0f] = _0x45f9cd / _0x54b43d;
    }
    const _0x587822 = _0x11bfe6 => {
      const _0x45c12e = _0x4007e6;
      const _0x265b1e = _0x4007e6;
      const _0x2e4ff1 = _0x11bfe6[_0x45c12e(792)]()[_0x265b1e(_0x886885._0x5e741d)]((_0x4821f4, _0x745a42) => _0x4821f4 - _0x745a42);
      return _0x2e4ff1[_0x2e4ff1.length >> 1];
    };
    const _0x16d4d5 = (_0x4c235f, _0x53d43) => _0x4c235f.slice(_0x4c235f.length - Math.max(2, _0x4c235f.length * _0x53d43 | 0));
    const _0x4774fc = Math[_0x11e5b1(_0x2b9daa._0x1b951d)](_0x587822(Array[_0x11e5b1(2592)](_0x15c4ee.slice(0, Math[_0x4007e6(_0x2b9daa._0x5c5777)](3, _0x527204 * 0.05 | 0)))), _0x587822(Array[_0x11e5b1(_0x2b9daa._0x137f89)](_0x16d4d5(_0x15c4ee, 0.05))), _0x587822(Array[_0x4007e6(2592)](_0x1ff4dc[_0x4007e6(_0x2b9daa._0x69fd9f)](0, Math[_0x11e5b1(1203)](3, _0x15c328 * 0.04 | 0)))), _0x587822(Array[_0x11e5b1(_0x2b9daa._0x137f89)](_0x16d4d5(_0x1ff4dc, 0.04))));
    const _0x408d33 = Array[_0x11e5b1(_0x2b9daa._0x363710)](_0x15c4ee).sort((_0x30100c, _0x32da66) => _0x30100c - _0x32da66);
    const _0x5cdd30 = _0x587822(_0x408d33[_0x4007e6(_0x2b9daa._0x29586b)](-Math[_0x11e5b1(_0x2b9daa._0x435eaf)](10, _0x527204 * 0.1 | 0)));
    if (_0x4774fc > 80) {
      return null;
    }
    if (_0x5cdd30 - _0x4774fc < 8) {
      return null;
    }
    const _0xc21cfc = _0x4774fc + Math[_0x4007e6(1203)](4, (_0x5cdd30 - _0x4774fc) * 0.18);
    const _0x34b29c = (_0x490b21, _0x52a6e3) => {
      const _0x2bab5d = _0x4007e6;
      let _0x47f522 = null;
      let _0xb436c6 = null;
      for (let _0x16465e = 0; _0x16465e < _0x490b21[_0x2bab5d(625)]; _0x16465e++) {
        if (_0x490b21[_0x16465e] > _0xc21cfc) {
          if (!_0xb436c6) {
            _0xb436c6 = {
              a: _0x16465e,
              b: _0x16465e
            };
          } else if (_0x16465e - _0xb436c6.b <= _0x52a6e3) {
            _0xb436c6.b = _0x16465e;
          } else {
            if (!_0x47f522 || _0xb436c6.b - _0xb436c6.a > _0x47f522.b - _0x47f522.a) {
              _0x47f522 = _0xb436c6;
            }
            _0xb436c6 = {
              a: _0x16465e,
              b: _0x16465e
            };
          }
        }
      }
      if (_0xb436c6 && (!_0x47f522 || _0xb436c6.b - _0xb436c6.a > _0x47f522.b - _0x47f522.a)) {
        _0x47f522 = _0xb436c6;
      }
      return _0x47f522;
    };
    const _0x2741af = _0x34b29c(_0x15c4ee, 45);
    const _0x1d9d43 = _0x34b29c(_0x1ff4dc, 30);
    if (!_0x2741af || !_0x1d9d43) {
      return null;
    }
    const _0x5257ed = _0x4774fc + Math[_0x11e5b1(1203)](2.5, (_0x5cdd30 - _0x4774fc) * 0.06);
    const _0x44ad10 = (_0x113922, _0x6ad3ea, _0x558d74) => {
      const _0x2e0753 = _0x11e5b1;
      let _0x546634 = 0;
      let _0x30f338 = _0x6ad3ea + _0x558d74;
      while (_0x30f338 >= 0 && _0x30f338 < _0x113922[_0x2e0753(_0x2da127._0x484fde)] && _0x546634 <= 8) {
        if (_0x113922[_0x30f338] > _0x5257ed) {
          _0x546634 = 0;
        } else {
          _0x546634++;
        }
        _0x30f338 += _0x558d74;
      }
      return _0x30f338 - _0x558d74 * (_0x546634 + 1);
    };
    const _0x13d188 = Math.min(_0x2741af.a, _0x44ad10(_0x15c4ee, _0x2741af.a, -1));
    const _0x2cab97 = Math[_0x4007e6(_0x2b9daa._0x435eaf)](_0x2741af.b, _0x44ad10(_0x15c4ee, _0x2741af.b, 1));
    const _0x47211c = Math[_0x4007e6(2751)](_0x1d9d43.a, _0x44ad10(_0x1ff4dc, _0x1d9d43.a, -1));
    const _0x295e54 = Math.max(_0x1d9d43.b, _0x44ad10(_0x1ff4dc, _0x1d9d43.b, 1));
    const _0x42fff2 = Math[_0x11e5b1(_0x2b9daa._0x435eaf)](0, _0x47211c);
    const _0x48b000 = Math[_0x11e5b1(_0x2b9daa._0x5c5777)](0, _0x13d188);
    const _0x7768a8 = Math[_0x11e5b1(2751)](_0x15c328 - 1, _0x295e54) - _0x42fff2 + 1;
    const _0x51e4cf = Math.min(_0x527204 - 1, _0x2cab97) - _0x48b000 + 1;
    if (_0x7768a8 < _0x15c328 * 0.25 || _0x51e4cf < _0x527204 * 0.35) {
      return null;
    }
    const _0x1ffac3 = _0x7768a8 / _0x51e4cf;
    if (_0x1ffac3 > 0.85 && _0x1ffac3 < 1.3) {
      return null;
    }
    let _0x525aca = 0;
    let _0x3654ba = 0;
    for (let _0x4ff709 = _0x48b000; _0x4ff709 < _0x48b000 + _0x51e4cf; _0x4ff709 += 4) {
      for (let _0x1fbb5b = _0x42fff2; _0x1fbb5b < _0x42fff2 + _0x7768a8; _0x1fbb5b += 4) {
        if (_0x48e050((_0x4ff709 * _0x15c328 + _0x1fbb5b) * 4) > _0xc21cfc) {
          _0x525aca++;
        }
        _0x3654ba++;
      }
    }
    if (_0x3654ba && _0x525aca / _0x3654ba < 0.35) {
      return null;
    }
    return {
      x: _0x42fff2,
      y: _0x48b000,
      w: _0x7768a8,
      h: _0x51e4cf,
      desk: +_0x4774fc[_0x4007e6(379)](1),
      peak: +_0x5cdd30[_0x11e5b1(_0x2b9daa._0x10b2d4)](1),
      fill: +(_0x525aca / _0x3654ba)[_0x4007e6(_0x2b9daa._0x10b2d4)](2)
    };
  } catch (_0x59dc41) {
    return null;
  }
}
async function aiRefineScreenEdges(_0x47af31, _0x424f34) {
  const _0x55cbf7 = {
    _0x2160aa: 2220,
    _0x46b332: 2359,
    _0x177131: 1509
  };
  const _0x9ae6bb = {
    _0x2b0d79: 2751,
    _0x48d108: 625
  };
  const _0x295533 = _0x54cfa6;
  const _0x4951de = _0x54cfa6;
  try {
    const _0x5ceb83 = new Image();
    await new Promise((_0xcf646e, _0x15b516) => {
      const _0x17f671 = _0xf086;
      _0x5ceb83[_0x17f671(2300)] = _0xcf646e;
      _0x5ceb83.onerror = _0x15b516;
      _0x5ceb83.src = _0x47af31;
    });
    const _0x21f6d8 = _0x5ceb83[_0x295533(2688)] || state[_0x4951de(_0x55cbf7._0x2160aa)] || 540;
    const _0x5299d3 = _0x5ceb83[_0x4951de(3200)] || state[_0x4951de(1749)] || 960;
    const _0x138a94 = document.createElement(_0x295533(_0x55cbf7._0x46b332));
    _0x138a94.width = _0x21f6d8;
    _0x138a94[_0x295533(757)] = _0x5299d3;
    const _0x13ed1f = _0x138a94[_0x4951de(_0x55cbf7._0x177131)]("2d", {
      willReadFrequently: true
    });
    _0x13ed1f[_0x295533(1313)](_0x5ceb83, 0, 0);
    const _0x422478 = _0x13ed1f[_0x295533(2164)](0, 0, _0x21f6d8, _0x5299d3)[_0x4951de(2885)];
    const _0x1e6daf = _0x3b3ea1 => _0x422478[_0x3b3ea1] * 0.299 + _0x422478[_0x3b3ea1 + 1] * 0.587 + _0x422478[_0x3b3ea1 + 2] * 0.114;
    const _0x214192 = new Float64Array(_0x5299d3);
    const _0x570129 = new Float64Array(_0x21f6d8);
    for (let _0x4e49fb = 0; _0x4e49fb < _0x5299d3; _0x4e49fb++) {
      let _0xf24cb = 0;
      let _0x572529 = 0;
      for (let _0x177ec6 = 0; _0x177ec6 < _0x21f6d8; _0x177ec6 += 2) {
        _0xf24cb += _0x1e6daf((_0x4e49fb * _0x21f6d8 + _0x177ec6) * 4);
        _0x572529++;
      }
      _0x214192[_0x4e49fb] = _0xf24cb / _0x572529;
    }
    for (let _0x1d9005 = 0; _0x1d9005 < _0x21f6d8; _0x1d9005++) {
      let _0x4bba0d = 0;
      let _0x555698 = 0;
      for (let _0x444f2b = 0; _0x444f2b < _0x5299d3; _0x444f2b += 2) {
        _0x4bba0d += _0x1e6daf((_0x444f2b * _0x21f6d8 + _0x1d9005) * 4);
        _0x555698++;
      }
      _0x570129[_0x1d9005] = _0x4bba0d / _0x555698;
    }
    const _0x1b997b = 5;
    const _0x358dfa = 9;
    const _0x2e0fec = (_0x369ef2, _0x5e1f58, _0xda12a7, _0x31f55b) => {
      const _0x4cdf48 = _0x295533;
      const _0x369341 = _0x295533;
      const _0x2d5246 = [];
      let _0x5ed620 = -1;
      const _0x52246b = Math[_0x4cdf48(_0x9ae6bb._0x2b0d79)](_0x369ef2[_0x4cdf48(_0x9ae6bb._0x48d108)] - 1, _0xda12a7);
      for (let _0x5d39ea = Math[_0x369341(1203)](0, _0x5e1f58); _0x5d39ea <= _0x52246b; _0x5d39ea++) {
        if (_0x369ef2[_0x5d39ea] < _0x1b997b) {
          if (_0x5ed620 < 0) {
            _0x5ed620 = _0x5d39ea;
          }
        } else {
          if (_0x5ed620 >= 0 && _0x5d39ea - _0x5ed620 >= _0x31f55b) {
            _0x2d5246[_0x4cdf48(2456)]({
              start: _0x5ed620,
              end: _0x5d39ea - 1
            });
          }
          _0x5ed620 = -1;
        }
      }
      if (_0x5ed620 >= 0 && _0x52246b - _0x5ed620 + 1 >= _0x31f55b) {
        _0x2d5246.push({
          start: _0x5ed620,
          end: _0x52246b
        });
      }
      return _0x2d5246;
    };
    const _0x3dd9fe = (_0x247eda, _0x23d7ae, _0x1c28ec) => {
      const _0x5324d8 = _0x4951de;
      const _0x5bb578 = _0x4951de;
      if (!_0x247eda.length) {
        return null;
      }
      let _0x195e8a = _0x247eda[0];
      let _0x300976 = Infinity;
      for (const _0x54fbfd of _0x247eda) {
        const _0x8b3dae = _0x1c28ec ? _0x54fbfd[_0x5324d8(334)] + 1 : _0x54fbfd[_0x5bb578(1787)];
        const _0x142310 = Math[_0x5bb578(3239)](_0x8b3dae - _0x23d7ae);
        if (_0x142310 < _0x300976) {
          _0x300976 = _0x142310;
          _0x195e8a = _0x54fbfd;
        }
      }
      return {
        p: _0x1c28ec ? _0x195e8a[_0x5bb578(334)] + 1 : _0x195e8a[_0x5324d8(1787)],
        dist: _0x300976
      };
    };
    const _0x6cc08d = Math[_0x295533(2312)](_0x424f34.y);
    const _0x5babeb = Math[_0x4951de(2312)](_0x424f34.x);
    const _0x1cfae5 = Math.round(_0x424f34.y + _0x424f34.h - 1);
    const _0x4d5331 = Math.round(_0x424f34.x + _0x424f34.w - 1);
    const _0x3ce897 = 100;
    const _0x2811ee = 80;
    const _0x3246dc = _0x3dd9fe(_0x2e0fec(_0x214192, _0x6cc08d - _0x3ce897, _0x6cc08d + _0x3ce897, 8), _0x6cc08d, true);
    const _0x1992b4 = _0x3dd9fe(_0x2e0fec(_0x214192, _0x1cfae5 - _0x3ce897, _0x1cfae5 + _0x3ce897, 12), _0x1cfae5, false);
    const _0x47d77a = _0x3dd9fe(_0x2e0fec(_0x570129, _0x5babeb - _0x3ce897, _0x5babeb + _0x3ce897, 8), _0x5babeb, true);
    const _0x4ddb8d = _0x3dd9fe(_0x2e0fec(_0x570129, _0x4d5331 - _0x3ce897, _0x4d5331 + _0x3ce897, 12), _0x4d5331, false);
    const _0x5a09b8 = _0xed264c => _0xed264c && _0xed264c[_0x4951de(1722)] <= _0x2811ee ? _0xed264c : null;
    const _0x4bbbe7 = _0x5a09b8(_0x3246dc);
    const _0x2b47ce = _0x5a09b8(_0x1992b4);
    const _0x6d0485 = _0x5a09b8(_0x47d77a);
    const _0x2a29d3 = _0x5a09b8(_0x4ddb8d);
    const _0x499e8f = _0x4bbbe7 ? _0x4bbbe7.p : _0x6cc08d;
    const _0x8b5673 = _0x2b47ce ? _0x2b47ce.p : _0x1cfae5;
    const _0xf31124 = _0x6d0485 ? _0x6d0485.p : _0x5babeb;
    const _0x859b1e = _0x2a29d3 ? _0x2a29d3.p : _0x4d5331;
    const _0x54bfe6 = _0x859b1e - _0xf31124 + 1;
    const _0x302df9 = _0x8b5673 - _0x499e8f + 1;
    if (_0x54bfe6 < _0x21f6d8 * 0.3 || _0x302df9 < _0x5299d3 * 0.3) {
      return null;
    }
    const _0x3adf6b = _0x54bfe6 / _0x302df9;
    if (_0x3adf6b > 0.8 && _0x3adf6b < 1.25) {
      return null;
    }
    return {
      x: _0xf31124,
      y: _0x499e8f,
      w: _0x54bfe6,
      h: _0x302df9,
      confirmed: [_0x4bbbe7, _0x2b47ce, _0x6d0485, _0x2a29d3].filter(Boolean)[_0x295533(625)],
      moved: {
        top: _0x4bbbe7 ? _0x499e8f - _0x6cc08d : null,
        bottom: _0x2b47ce ? _0x8b5673 - _0x1cfae5 : null,
        left: _0x6d0485 ? _0xf31124 - _0x5babeb : null,
        right: _0x2a29d3 ? _0x859b1e - _0x4d5331 : null
      }
    };
  } catch (_0x3786ce) {
    return null;
  }
}
function aiPx2Mm(_0x481cb4, _0x2f8f48) {
  return derivePenMm(_0x481cb4, _0x2f8f48);
}
const AI_COARSE_PROMPT = "You are helping calibrate a robotic arm phone-tapper.\nAnalyze the camera image carefully. It may contain 0, 1, or a FEW smartphones lying flat (screen facing up).\nCRITICAL RULES:\n1. Only detect phones whose screen is TURNED ON (bright/lit display with visible content). Phones with black/off/dark screens must be IGNORED.\n2. Be CONSERVATIVE — only report a phone if you are HIGHLY confident it is a real smartphone screen. If unsure, do NOT include it.\n3. Do NOT hallucinate phones that are not there. Count the actual phones you can clearly see.\n4. Each phone's \"screen\" must be the exact display area, not the phone body/bezel.\n5. DO NOT mistake these for phones: LED dot-matrix boards, pegboards/perforated mesh with regular rows of colored dots, indicator light arrays, reflections, screens of monitors/laptops. A real phone shows a CONTINUOUS rectangular glass surface with app UI (text/keyboard/icons), not a grid of separated colored dots.\nReturn STRICT JSON only (no markdown, no extra text):\n{\n  \"phones\": [\n    {\n      \"screen\": {\"x\": 0, \"y\": 0, \"w\": 0, \"h\": 0},\n      \"screenOn\": true,\n      \"confidence\": 0.0\n    }\n  ]\n}\n- \"screen\": bounding box of the phone's display area in IMAGE PIXELS (x,y = top-left, w,h = width,height).\n- COORDINATE SCALE: the photo is __FRAMEW__x__FRAMEH__ PIXELS (portrait). Every value MUST be a PIXEL INTEGER in these ranges: 0<=x<=__FRAMEW__, 0<=y<=__FRAMEH__, w<=__FRAMEW__, h<=__FRAMEH__. Do NOT output 0-1000 normalized numbers, do NOT let x+w or y+h exceed the image size.\n- \"screenOn\": true only when screen is visibly lit/bright.\n- \"confidence\": 0.0 to 1.0, how sure you are this is a real lit phone screen. Only include phones with confidence >= 0.5.\n- If no clearly-visible lit-screen phone exists, return {\"phones\": []}.";
function aiCoarsePrompt() {
  const _0x1b7f09 = {
    _0x51ccc4: 2160,
    _0x4c320a: 2220,
    _0x30f7fa: 1749
  };
  const _0x52b1f8 = _0x54cfa6;
  const _0x2bd14b = _0x54cfa6;
  const _0x420e8a = AI_COARSE_PROMPT[_0x52b1f8(_0x1b7f09._0x51ccc4)](_0x2bd14b(2977), String(state[_0x52b1f8(_0x1b7f09._0x4c320a)] || 540))[_0x2bd14b(2160)](_0x52b1f8(2715), String(state[_0x2bd14b(_0x1b7f09._0x30f7fa)] || 960));
  if (aiNormCoords()) {
    return _0x420e8a[_0x52b1f8(2569)](/- COORDINATE SCALE:[\s\S]*?Do NOT output 0-1000 normalized numbers, do NOT let x\+w or y\+h exceed the image size\./, _0x2bd14b(2316));
  }
  return _0x420e8a;
}
const AI_FINE_PROMPT = _0x3ef6c5(2100);
const AI_SCREEN_ONLY_PROMPT = _0x54cfa6(2418);
async function aiAutoCalib() {
  const _0x346ef8 = {
    _0x35a2ff: 2295,
    _0x5b2d16: 656,
    _0x4fdb66: 3131,
    _0x1b6edc: 2667,
    _0x7e8db3: 1114,
    _0x2ea283: 1383,
    _0x3dc12c: 2649,
    _0xee103f: 1936,
    _0x18aee8: 2993,
    _0x3fec4c: 1512,
    _0x372b40: 2516,
    _0x2adcca: 1578,
    _0x4808bb: 1706,
    _0x1191e1: 2933,
    _0x5d9275: 1474
  };
  const _0x57a8cd = _0x3ef6c5;
  const _0x310a16 = _0x3ef6c5;
  if (aiRunning) {
    return;
  }
  const _0x5d025b = mkArm();
  if (!_0x5d025b) {
    toast(lang === "zh" ? _0x57a8cd(_0x346ef8._0x35a2ff) : _0x57a8cd(1061), _0x310a16(_0x346ef8._0x5b2d16));
    return;
  }
  if (!state[_0x310a16(_0x346ef8._0x4fdb66)] || !globalCalReady(state[_0x57a8cd(3131)])) {
    toast(lang === "zh" ? _0x310a16(_0x346ef8._0x1b6edc) : _0x57a8cd(_0x346ef8._0x7e8db3), "warn");
    return;
  }
  if (!aiCur().apiKey) {
    toast(lang === "zh" ? _0x57a8cd(_0x346ef8._0x2ea283) : "Pick a provider and set its API key in AI Config", "warn");
    return;
  }
  if (!state[_0x310a16(1952)]) {
    toast(lang === "zh" ? _0x57a8cd(_0x346ef8._0x3dc12c) : "Camera off", _0x57a8cd(656));
    return;
  }
  const _0x2213d0 = lang === "zh";
  showConfirm({
    title: _0x2213d0 ? _0x310a16(_0x346ef8._0xee103f) : _0x57a8cd(_0x346ef8._0x18aee8),
    message: _0x2213d0 ? "1. 全局标定已完成 ✓\n" + _0x57a8cd(_0x346ef8._0x3fec4c) + "3. 每部手机已安装「卡饭输入法」并设为默认键盘\n" + _0x57a8cd(1589) + _0x57a8cd(_0x346ef8._0x372b40) : _0x57a8cd(2424) + _0x310a16(_0x346ef8._0x2adcca) + "3. Each phone has Kafan IME installed & set as default\n" + _0x310a16(_0x346ef8._0x4808bb) + _0x57a8cd(_0x346ef8._0x1191e1),
    okText: _0x2213d0 ? "确定" : "OK",
    cancelText: _0x2213d0 ? "取消" : _0x310a16(_0x346ef8._0x5d9275),
    onOk: () => aiRunCalibFlow()
  });
}
async function aiRunCalibFlow() {
  const _0xef81ea = {
    _0x589452: 2308,
    _0x33a1e2: 662,
    _0x4790a9: 985,
    _0x55a844: 1025,
    _0x5d567c: 1488,
    _0x1da743: 1920,
    _0x673ae: 2102,
    _0x528fd4: 1377,
    _0x1da71c: 1710,
    _0x13889c: 226,
    _0x11d330: 1404,
    _0x295e2e: 346,
    _0x19d8a9: 1748,
    _0x2010d3: 500,
    _0x5f25dd: 993,
    _0x3f05dc: 656,
    _0x12f906: 1637,
    _0x23cbcd: 2351,
    _0x38e5f5: 625,
    _0x10697b: 2482,
    _0x31fcdb: 1899,
    _0x99d9c3: 2979,
    _0x36e833: 2695,
    _0x3ff59a: 1409,
    _0x383055: 3173,
    _0x43dd7f: 2701,
    _0x2f2e8e: 2380,
    _0x2186d2: 2542,
    _0x5a6a5e: 643,
    _0x27244c: 714,
    _0x800315: 1986,
    _0x4c44fd: 1665,
    _0x3b4265: 1601,
    _0x2c9999: 1040,
    _0x3ebf6b: 1481,
    _0x5532d2: 2552
  };
  const _0x2a06c4 = {
    _0x37f550: 615,
    _0x36bd9f: 2314
  };
  const _0x222afd = _0x54cfa6;
  const _0x16385a = _0x54cfa6;
  aiRunning = true;
  aiCancel = false;
  $("#btnAiAutoCalib")[_0x222afd(_0xef81ea._0x589452)] = true;
  $(_0x16385a(_0xef81ea._0x33a1e2)).style[_0x222afd(2552)] = "";
  try {
    const _0x333e54 = mkArm();
    if (_0x333e54 && state[_0x222afd(_0xef81ea._0x4790a9)]) {
      state[_0x222afd(_0xef81ea._0x55a844)] = await api[_0x222afd(2380)][_0x16385a(2542)](_0x333e54[_0x16385a(2847)], state[_0x16385a(985)]);
    }
    const _0x2b42bc = state[_0x16385a(_0xef81ea._0x5d567c)] || state[_0x16385a(1025)]?.资源号 || 0;
    const _0xff63e0 = state[_0x222afd(_0xef81ea._0x55a844)]?.触控笔宽高极限位置;
    const _0x483c69 = state[_0x16385a(3131)];
    logLine(_0x16385a(_0xef81ea._0x1da743), _0x222afd(_0xef81ea._0x673ae) + _0x2b42bc + ", slot=" + (state[_0x222afd(_0xef81ea._0x4790a9)] || _0x16385a(1607)) + _0x222afd(_0xef81ea._0x528fd4) + JSON[_0x222afd(_0xef81ea._0x1da71c)](_0xff63e0) + _0x16385a(_0xef81ea._0x13889c) + JSON.stringify(_0x483c69?.[_0x16385a(3127)]) + _0x222afd(_0xef81ea._0x11d330) + JSON[_0x16385a(1710)](_0x483c69?.[_0x16385a(_0xef81ea._0x295e2e)]));
    if (!_0x2b42bc || _0x2b42bc <= 0) {
      throw new Error(lang === "zh" ? "未获取到资源号(hco)，请先连接机械臂。" : _0x222afd(1554));
    }
    await api[_0x222afd(_0xef81ea._0x19d8a9)][_0x222afd(_0xef81ea._0x2010d3)](_0x16385a(_0xef81ea._0x5f25dd), {});
    const _0x56f57a = await aiScanCoarse();
    if (aiCancel) {
      aiProgress(_0x222afd(1060));
      return;
    }
    if (!_0x56f57a.length) {
      aiProgress(lang === "zh" ? _0x16385a(2175) : _0x16385a(2570));
      toast(lang === "zh" ? "未识别到手机" : _0x16385a(2570), _0x222afd(_0xef81ea._0x3f05dc));
      return;
    }
    const _0x3eb65d = aiRenderLayoutMap(_0x56f57a);
    $(_0x16385a(2603)).src = _0x3eb65d;
    $(_0x16385a(685)).textContent = lang === "zh" ? _0x16385a(_0xef81ea._0x12f906) + _0x56f57a.length + _0x222afd(450) : "Detected " + _0x56f57a[_0x16385a(625)] + _0x16385a(_0xef81ea._0x23cbcd);
    aiProgress(lang === "zh" ? "识别到 " + _0x56f57a[_0x16385a(_0xef81ea._0x38e5f5)] + _0x222afd(3216) : "Detected " + _0x56f57a[_0x222afd(_0xef81ea._0x38e5f5)] + " phones — review layout");
    const _0x224833 = await new Promise(_0x4eac74 => {
      const _0x121726 = {
        _0x51d92c: 1278,
        _0x415ef4: 2314,
        _0x20fdae: 2116
      };
      const _0x3490e4 = _0x16385a;
      const _0x5c5d8f = _0x16385a;
      const _0x47f40c = () => {
        _0x3699b2();
        _0x4eac74(true);
      };
      const _0x573d0a = () => {
        _0x3699b2();
        _0x4eac74(false);
      };
      function _0x3699b2() {
        const _0xec1513 = _0xf086;
        const _0x29b62e = _0xf086;
        $(_0xec1513(3056))[_0xec1513(1278)] = null;
        $(_0xec1513(1583))[_0x29b62e(_0x121726._0x51d92c)] = null;
        $(_0x29b62e(615))[_0x29b62e(1278)] = null;
        $(_0xec1513(615))[_0xec1513(_0x121726._0x415ef4)][_0xec1513(_0x121726._0x20fdae)](_0x29b62e(1225));
      }
      $(_0x3490e4(3056))[_0x3490e4(1278)] = _0x47f40c;
      $("#btnAiLayoutCancel").onclick = _0x573d0a;
      $(_0x5c5d8f(_0x2a06c4._0x37f550))[_0x5c5d8f(_0x2a06c4._0x36bd9f)].add("show");
    });
    if (!_0x224833) {
      aiProgress(lang === "zh" ? _0x16385a(776) : _0x222afd(_0xef81ea._0x10697b));
      return;
    }
    aiProgress(lang === "zh" ? _0x16385a(_0xef81ea._0x31fcdb) + _0x56f57a[_0x222afd(625)] + _0x16385a(_0xef81ea._0x99d9c3) : "Fine-scanning " + _0x56f57a[_0x222afd(625)] + _0x16385a(3153));
    const _0x59b1f4 = state[_0x16385a(1025)]?.触控笔宽高极限位置 || [499, 499];
    let _0x32a661 = 0;
    let _0x3172c5 = 0;
    for (let _0xa98cdb = 0; _0xa98cdb < _0x56f57a.length; _0xa98cdb++) {
      if (aiCancel) {
        break;
      }
      const _0x50c417 = _0x56f57a[_0xa98cdb][_0x16385a(_0xef81ea._0x36e833)] || [];
      if (_0x50c417.length === 2 && (_0x50c417[0] < -2 || _0x50c417[0] > _0x59b1f4[0] || _0x50c417[1] < -2 || _0x50c417[1] > _0x59b1f4[1])) {
        logLine(_0x16385a(_0xef81ea._0x3f05dc), "[AI] 候选#" + (_0xa98cdb + 1) + _0x222afd(_0xef81ea._0x3ff59a) + _0x50c417[0][_0x16385a(379)](0) + "," + _0x50c417[1].toFixed(0) + _0x16385a(_0xef81ea._0x383055) + _0x59b1f4[0] + "," + _0x59b1f4[1] + "]，跳过");
        continue;
      }
      _0x32a661 += 1;
      const _0x51ffa3 = await aiFineCalibPhone(_0x56f57a[_0xa98cdb], _0x32a661);
      if (_0x51ffa3) {
        _0x3172c5 += 1;
      }
    }
    aiProgress(lang === "zh" ? _0x16385a(2364) + _0x3172c5 + _0x222afd(1188) : _0x16385a(2997) + _0x3172c5 + _0x16385a(_0xef81ea._0x43dd7f));
    await refreshArms();
    if (_0x3172c5 > 0) {
      const _0x2a87ed = saveArm() && saveArm()[_0x222afd(2847)];
      if (_0x2a87ed) {
        const _0x407948 = state.slot != null ? String(state[_0x16385a(_0xef81ea._0x4790a9)]) : "1";
        try {
          state[_0x16385a(_0xef81ea._0x55a844)] = await api[_0x222afd(_0xef81ea._0x2f2e8e)][_0x222afd(_0xef81ea._0x2186d2)](_0x2a87ed, _0x407948);
          state[_0x222afd(985)] = _0x407948;
          fillFormsFromCfg();
          renderCfg();
          updateSaveBtnLabel();
          renderManualSlots();
          syncSlotChips();
          logLine("ok", _0x16385a(_0xef81ea._0x5a6a5e) + _0x407948 + _0x16385a(2949));
        } catch (_0x54911d) {}
      }
    }
  } catch (_0x13bfbb) {
    aiProgress(lang === "zh" ? _0x222afd(_0xef81ea._0x27244c) + _0x13bfbb.message : _0x222afd(_0xef81ea._0x800315) + _0x13bfbb[_0x16385a(_0xef81ea._0x4c44fd)]);
    toast(_0x13bfbb[_0x16385a(1665)], _0x222afd(_0xef81ea._0x3b4265));
  } finally {
    aiRunning = false;
    state[_0x16385a(_0xef81ea._0x2c9999)] = null;
    $("#btnAiAutoCalib")[_0x222afd(2308)] = false;
    $("#btnAiStop")[_0x222afd(_0xef81ea._0x3ebf6b)][_0x222afd(_0xef81ea._0x5532d2)] = _0x222afd(1885);
  }
}
$(_0x54cfa6(2281))[_0x54cfa6(2875)](_0x3ef6c5(844), aiAutoCalib);
$(_0x54cfa6(662)).addEventListener(_0x54cfa6(844), () => {
  const _0x5c0a32 = {
    _0x1b50f6: 272
  };
  const _0x22c24e = _0x54cfa6;
  aiCancel = true;
  aiProgress(lang === "zh" ? "正在停止…" : _0x22c24e(_0x5c0a32._0x1b50f6));
});
async function aiScanCoarse() {
  const _0x8743a2 = {
    _0x4b6301: 3131,
    _0xcaec57: 752,
    _0x36edaf: 987,
    _0x359086: 1920,
    _0x179915: 2398,
    _0x560da3: 2749,
    _0x38bd90: 379,
    _0x391948: 2709,
    _0x36b965: 656,
    _0x195d61: 2443,
    _0x5374d1: 2885,
    _0x56f415: 1809,
    _0x477bd6: 1650,
    _0x21550a: 1543,
    _0x2a9ede: 3171,
    _0x6cc58c: 2592,
    _0x585562: 2052,
    _0x29bd84: 3186,
    _0x3b0546: 1221,
    _0x2e3f31: 625,
    _0x413863: 1113,
    _0x486fe9: 625,
    _0x7e01bf: 1633,
    _0x103b79: 625
  };
  const _0x3b9f10 = {
    _0x1d827a: 2695,
    _0x38875e: 748,
    _0x2e5e59: 379
  };
  const _0x5a9865 = {
    _0x412a76: 2923,
    _0x1b8068: 379,
    _0x5025bc: 2362,
    _0xf200ea: 314,
    _0x5d7225: 677,
    _0x3c4f3f: 2362
  };
  const _0x208069 = {
    _0xaacd43: 379,
    _0x254368: 2777
  };
  const _0x1c2ede = {
    _0xb9c316: 2695
  };
  const _0x8ea013 = {
    _0xb32d23: 1203,
    _0x582cc1: 815,
    _0x197b67: 1203,
    _0x1f7dea: 2658,
    _0x417770: 2917,
    _0x5217c4: 2917,
    _0x589b07: 2658,
    _0x2024d7: 1203,
    _0xa4d39: 2751
  };
  const _0x15c208 = {
    _0x318e9a: 815,
    _0x57df3b: 1203,
    _0x1271e2: 2658,
    _0xf9da72: 1203
  };
  const _0x472d1e = {
    _0x2310e5: 1766,
    _0x569963: 1259,
    _0x42639d: 1749,
    _0x3d8597: 1920,
    _0x4e5ca3: 3147,
    _0x302921: 1907,
    _0x1a1e70: 2702,
    _0x20b19f: 379,
    _0x3d95be: 2380,
    _0x5274d1: 1925,
    _0xc49b1d: 625,
    _0x5e67b3: 2109,
    _0x3dce69: 1886,
    _0x1c0abc: 1920,
    _0x335b79: 314,
    _0x5a7fa6: 1820,
    _0x46f5e3: 792,
    _0x4a7d91: 2220,
    _0x3be3b8: 3147,
    _0x5570af: 1619,
    _0x47092d: 1710,
    _0x17da1e: 379,
    _0x592459: 2312,
    _0x2087ef: 2312,
    _0x2ec004: 1270,
    _0x1fb52c: 3147,
    _0x15da76: 1007,
    _0x11edd6: 1165,
    _0x4b41cd: 2384,
    _0x1eb8ba: 379,
    _0xa08ce: 1665
  };
  const _0x342285 = _0x54cfa6;
  const _0x4507f1 = _0x54cfa6;
  const _0x121969 = state[_0x342285(_0x8743a2._0x4b6301)];
  const _0x324d50 = _0x121969[_0x4507f1(3127)] || [499, 499];
  const _0x38e542 = _0x121969[_0x342285(346)] || [50, 59];
  const _0x485c51 = Array[_0x4507f1(_0x8743a2._0xcaec57)](_0x121969[_0x342285(_0x8743a2._0x36edaf)]) ? _0x121969[_0x342285(_0x8743a2._0x36edaf)] : [state[_0x4507f1(2220)] / 2, state[_0x4507f1(1749)] / 2];
  const _0x167a07 = 50 / _0x38e542[0];
  const _0x4f788f = 50 / (_0x38e542[1] - 9);
  const _0x33b923 = (_0x38731a, _0x2829d4, _0x278116) => Math[_0x4507f1(2751)](_0x278116, Math[_0x342285(1203)](_0x2829d4, _0x38731a));
  const _0x2a6bb1 = state.resW * _0x167a07;
  const _0x21318e = state.resH * _0x4f788f;
  const _0x226ad2 = Math.max(60, Math.round(_0x2a6bb1 / 2.5));
  const _0x126d55 = Math.max(80, Math.round(_0x21318e / 2.5));
  logLine(_0x342285(_0x8743a2._0x359086), _0x4507f1(2849) + _0x2a6bb1[_0x4507f1(379)](0) + "×" + _0x21318e.toFixed(0) + "mm, step=" + _0x226ad2 + "×" + _0x126d55 + "mm");
  const _0x1faf8a = [];
  let _0x1a0354 = 0;
  for (let _0xd7bb00 = 0; _0xd7bb00 <= _0x324d50[1]; _0xd7bb00 += _0x126d55) {
    for (let _0xf2f938 = 0; _0xf2f938 <= _0x324d50[0]; _0xf2f938 += _0x226ad2) {
      if (aiCancel) {
        return [];
      }
      aiProgress(lang === "zh" ? _0x342285(_0x8743a2._0x179915) + ++_0x1a0354 + _0x342285(2643) + _0xf2f938[_0x342285(379)](0) + ", " + _0xd7bb00[_0x342285(379)](0) + ") mm" : "capturing… " + ++_0x1a0354 + _0x342285(_0x8743a2._0x560da3) + _0xf2f938.toFixed(0) + ", " + _0xd7bb00[_0x4507f1(_0x8743a2._0x38bd90)](0) + _0x4507f1(_0x8743a2._0x391948));
      const _0x332ef9 = await api[_0x4507f1(1748)][_0x342285(500)](_0x342285(2637), {
        x: _0xf2f938,
        y: _0xd7bb00
      });
      if (!_0x332ef9.ok) {
        logLine(_0x4507f1(_0x8743a2._0x36b965), _0x342285(1809) + _0xf2f938[_0x342285(_0x8743a2._0x38bd90)](0) + "," + _0xd7bb00[_0x4507f1(_0x8743a2._0x38bd90)](0) + _0x342285(_0x8743a2._0x195d61) + _0x332ef9.error);
        continue;
      }
      if (_0x332ef9[_0x4507f1(_0x8743a2._0x5374d1)] === false) {
        logLine("info", _0x4507f1(_0x8743a2._0x56f415) + _0xf2f938[_0x4507f1(379)](0) + "," + _0xd7bb00[_0x342285(379)](0) + ") over limit — skipped");
        continue;
      }
      await new Promise(_0x2e5290 => setTimeout(_0x2e5290, 1000));
      const _0x20ab44 = aiGetFrameDataUrl();
      if (_0x20ab44) {
        _0x1faf8a.push({
          frame: _0x20ab44,
          mx: _0xf2f938,
          my: _0xd7bb00
        });
        try {
          const _0x503699 = mkArm();
          if (_0x503699) {
            await api[_0x342285(1013)][_0x4507f1(_0x8743a2._0x477bd6)](_0x503699[_0x4507f1(2847)], _0x20ab44, _0x342285(385) + _0x1a0354 + "_" + _0xf2f938.toFixed(0) + "_" + _0xd7bb00[_0x342285(_0x8743a2._0x38bd90)](0) + _0x342285(_0x8743a2._0x21550a), true);
          }
        } catch (_0x570704) {}
      }
    }
  }
  logLine(_0x342285(_0x8743a2._0x359086), _0x4507f1(371) + _0x1faf8a[_0x4507f1(625)] + _0x342285(924));
  const _0x322f8c = 3;
  const _0x1ce95d = [];
  let _0x48a410 = 0;
  let _0x2c2bf4 = 0;
  async function _0x11b899() {
    const _0x2f40ef = _0x4507f1;
    const _0x5b86a9 = _0x4507f1;
    while (_0x48a410 < _0x1faf8a.length) {
      if (aiCancel) {
        return;
      }
      const _0x4a4a83 = _0x48a410++;
      const {
        frame: _0x33da2f,
        mx: _0x58bfdf,
        my: _0x252e2e
      } = _0x1faf8a[_0x4a4a83];
      aiProgress(lang === "zh" ? _0x2f40ef(_0x472d1e._0x2310e5) + _0x2c2bf4 + "/" + _0x1faf8a.length : _0x2f40ef(_0x472d1e._0x569963) + _0x2c2bf4 + "/" + _0x1faf8a.length);
      try {
        const _0xbd31f4 = aiLitScreenRect(_0x33da2f);
        const _0x42b9ff = await aiCallGeminiJson(aiCoarsePrompt(), _0x33da2f);
        const _0x22de9a = await _0xbd31f4;
        if (_0x22de9a) {
          const _0x5baf41 = {
            x: _0x22de9a.x,
            y: _0x22de9a.y,
            w: _0x22de9a.w,
            h: _0x22de9a.h
          };
          const _0x641e23 = _0x5baf41.x <= 6 || _0x5baf41.y <= 6 || _0x5baf41.x + _0x5baf41.w >= state.resW - 6 || _0x5baf41.y + _0x5baf41.h >= state[_0x5b86a9(_0x472d1e._0x42639d)] - 6;
          if (_0x641e23) {
            logLine(_0x2f40ef(_0x472d1e._0x3d8597), _0x2f40ef(_0x472d1e._0x4e5ca3) + _0x4a4a83 + _0x5b86a9(_0x472d1e._0x302921) + _0x5baf41.x + "," + _0x5baf41.y + "," + _0x5baf41.w + "×" + _0x5baf41.h + ")");
          } else {
            const _0x22790c = _0x5baf41.w * _0x167a07;
            const _0x55fa93 = _0x5baf41.h * _0x4f788f;
            if (_0x22790c >= 40 && _0x22790c <= 120 && _0x55fa93 >= 80 && _0x55fa93 <= 220) {
              const _0x36482c = _0x5baf41.x + _0x5baf41.w / 2;
              const _0x53b157 = _0x5baf41.y + _0x5baf41.h / 2;
              if (_0x36482c >= 0 && _0x36482c <= state[_0x5b86a9(2220)] && _0x53b157 >= 0 && _0x53b157 <= state[_0x5b86a9(_0x472d1e._0x42639d)]) {
                const _0x5f22b1 = _0x58bfdf + (_0x36482c - _0x485c51[0]) * _0x167a07;
                const _0x2b4d8c = _0x252e2e + (_0x53b157 - _0x485c51[1]) * _0x4f788f;
                logLine(_0x2f40ef(1920), _0x2f40ef(817) + _0x5baf41.x + "," + _0x5baf41.y + "," + _0x5baf41.w + "×" + _0x5baf41.h + _0x2f40ef(1386) + (_0x5baf41.w / _0x5baf41.h).toFixed(2) + _0x2f40ef(_0x472d1e._0x1a1e70) + _0x5f22b1[_0x2f40ef(379)](1) + "," + _0x2b4d8c[_0x2f40ef(379)](1) + ")mm physSize=" + _0x22790c[_0x5b86a9(_0x472d1e._0x20b19f)](0) + "×" + _0x55fa93[_0x5b86a9(379)](0) + "mm");
                _0x1ce95d[_0x2f40ef(2456)]({
                  screen: _0x5baf41,
                  armPos: [_0x58bfdf, _0x252e2e],
                  physCenter: [_0x5f22b1, _0x2b4d8c],
                  physX: _0x5f22b1 - _0x22790c / 2,
                  physY: _0x2b4d8c - _0x55fa93 / 2,
                  physW: _0x22790c,
                  physH: _0x55fa93,
                  confidence: 0.9,
                  edge: false
                });
              }
            } else {
              logLine(_0x5b86a9(1920), _0x2f40ef(3147) + _0x4a4a83 + _0x2f40ef(3174) + (_0x5baf41.w * _0x167a07).toFixed(0) + "×" + (_0x5baf41.h * _0x4f788f)[_0x5b86a9(_0x472d1e._0x20b19f)](0) + "mm 超范围");
            }
          }
        }
        const _0x5c4461 = Array[_0x5b86a9(752)](_0x42b9ff[_0x5b86a9(_0x472d1e._0x3d95be)]) ? _0x42b9ff[_0x2f40ef(2380)] : [];
        logLine(_0x2f40ef(_0x472d1e._0x3d8597), _0x2f40ef(2206) + _0x4a4a83 + _0x5b86a9(1873) + _0x58bfdf[_0x2f40ef(379)](0) + "," + _0x252e2e.toFixed(0) + _0x2f40ef(_0x472d1e._0x5274d1) + _0x5c4461[_0x5b86a9(_0x472d1e._0xc49b1d)] + _0x5b86a9(_0x472d1e._0x5e67b3));
        for (const _0x590503 of _0x5c4461) {
          if (!_0x590503[_0x2f40ef(314)]) {
            logLine(_0x5b86a9(_0x472d1e._0x3d8597), _0x5b86a9(_0x472d1e._0x4e5ca3) + _0x4a4a83 + " drop: 无 screen 字段");
            continue;
          }
          if (_0x590503[_0x2f40ef(_0x472d1e._0x3dce69)] === false) {
            continue;
          }
          const _0x32658e = _0x590503[_0x2f40ef(2362)] ?? 0.5;
          if (_0x32658e < 0.4) {
            logLine(_0x2f40ef(_0x472d1e._0x1c0abc), "[AI]   skip low-confidence phone: conf=" + _0x32658e[_0x5b86a9(379)](2));
            continue;
          }
          let _0x3f546b = _0x590503[_0x5b86a9(_0x472d1e._0x335b79)];
          if (["x", "y", "w", "h"][_0x5b86a9(_0x472d1e._0x5a7fa6)](_0x272726 => typeof _0x3f546b[_0x272726] !== _0x5b86a9(3125) || !isFinite(_0x3f546b[_0x272726]))) {
            logLine(_0x2f40ef(_0x472d1e._0x3d8597), _0x5b86a9(3147) + _0x4a4a83 + " drop: screen 字段非数字 " + JSON.stringify(_0x3f546b)[_0x5b86a9(_0x472d1e._0x46f5e3)](0, 120));
            continue;
          }
          const _0x1cc736 = Math[_0x2f40ef(1203)](_0x3f546b.x + _0x3f546b.w, _0x3f546b.y + _0x3f546b.h, _0x3f546b.w, _0x3f546b.h);
          const _0x17558a = Math[_0x2f40ef(1203)](state[_0x2f40ef(_0x472d1e._0x4a7d91)], state[_0x5b86a9(_0x472d1e._0x42639d)]);
          let _0x2e86c4 = aiNormCoords();
          if (!_0x2e86c4 && _0x1cc736 > _0x17558a * 1.05 && _0x1cc736 <= 1001) {
            _0x2e86c4 = true;
          } else if (!_0x2e86c4 && _0x1cc736 <= 1.5) {
            _0x2e86c4 = true;
          }
          let _0x2cd58a;
          if (_0x2e86c4) {
            const _0x4719de = !aiNormCoords() && _0x1cc736 <= 1.5 ? 1 : 1000;
            _0x2cd58a = {
              x: _0x3f546b.x / _0x4719de * state.resW,
              y: _0x3f546b.y / _0x4719de * state[_0x5b86a9(1749)],
              w: _0x3f546b.w / _0x4719de * state[_0x2f40ef(2220)],
              h: _0x3f546b.h / _0x4719de * state[_0x5b86a9(1749)]
            };
            logLine(_0x5b86a9(_0x472d1e._0x3d8597), _0x2f40ef(_0x472d1e._0x3be3b8) + _0x4a4a83 + _0x5b86a9(1073) + _0x4719de + _0x5b86a9(_0x472d1e._0x5570af) + JSON[_0x2f40ef(_0x472d1e._0x47092d)](_0x3f546b) + " → 像素(" + _0x2cd58a.x[_0x2f40ef(379)](0) + "," + _0x2cd58a.y.toFixed(0) + "," + _0x2cd58a.w.toFixed(0) + "×" + _0x2cd58a.h[_0x2f40ef(_0x472d1e._0x17da1e)](0) + ")");
          } else {
            _0x2cd58a = {
              x: _0x3f546b.x,
              y: _0x3f546b.y,
              w: _0x3f546b.w,
              h: _0x3f546b.h
            };
          }
          const _0x13e62e = _0x33b923(Math[_0x2f40ef(_0x472d1e._0x592459)](_0x2cd58a.x), 0, state.resW - 10);
          const _0x3d7156 = _0x33b923(Math[_0x5b86a9(2312)](_0x2cd58a.y), 0, state[_0x5b86a9(_0x472d1e._0x42639d)] - 10);
          const _0x321615 = _0x33b923(Math[_0x2f40ef(2312)](_0x2cd58a.x + _0x2cd58a.w), _0x13e62e + 10, state[_0x2f40ef(2220)]);
          const _0xaf1c8c = _0x33b923(Math[_0x5b86a9(_0x472d1e._0x2087ef)](_0x2cd58a.y + _0x2cd58a.h), _0x3d7156 + 10, state.resH);
          _0x2cd58a = {
            x: _0x13e62e,
            y: _0x3d7156,
            w: _0x321615 - _0x13e62e,
            h: _0xaf1c8c - _0x3d7156
          };
          const _0x3288ad = _0x2cd58a.x + _0x2cd58a.w / 2;
          const _0x4c61d4 = _0x2cd58a.y + _0x2cd58a.h / 2;
          if (_0x3288ad < 0 || _0x3288ad > state[_0x2f40ef(_0x472d1e._0x4a7d91)] || _0x4c61d4 < 0 || _0x4c61d4 > state[_0x2f40ef(1749)]) {
            logLine(_0x5b86a9(1920), _0x5b86a9(_0x472d1e._0x4e5ca3) + _0x4a4a83 + " drop: 屏幕中心(" + _0x3288ad[_0x2f40ef(379)](0) + "," + _0x4c61d4[_0x5b86a9(379)](0) + _0x2f40ef(1266));
            continue;
          }
          const _0x37a17a = _0x2cd58a.w * _0x167a07;
          const _0x59e912 = _0x2cd58a.h * _0x4f788f;
          if (_0x37a17a < 40 || _0x37a17a > 120 || _0x59e912 < 80 || _0x59e912 > 220) {
            logLine("info", "[AI]   shot#" + _0x4a4a83 + _0x2f40ef(1428) + _0x37a17a[_0x2f40ef(379)](0) + "×" + _0x59e912[_0x2f40ef(379)](0) + _0x5b86a9(_0x472d1e._0x2ec004));
            continue;
          }
          const _0x4fa462 = _0x2cd58a.w / _0x2cd58a.h;
          if (_0x4fa462 > 0.8 && _0x4fa462 < 1.25) {
            logLine(_0x5b86a9(1920), _0x2f40ef(_0x472d1e._0x1fb52c) + _0x4a4a83 + _0x2f40ef(2231) + _0x4fa462[_0x5b86a9(379)](2) + _0x5b86a9(_0x472d1e._0x15da76) + _0x2cd58a.x + "," + _0x2cd58a.y + "," + _0x2cd58a.w + "×" + _0x2cd58a.h + _0x2f40ef(_0x472d1e._0x11edd6));
            continue;
          }
          const _0x1a56be = _0x58bfdf + (_0x3288ad - _0x485c51[0]) * _0x167a07;
          const _0x401180 = _0x252e2e + (_0x4c61d4 - _0x485c51[1]) * _0x4f788f;
          const _0x3fb0eb = _0x1a56be - _0x37a17a / 2;
          const _0x48a678 = _0x401180 - _0x59e912 / 2;
          const _0x2487e2 = _0x2cd58a.x <= 8 || _0x2cd58a.y <= 8 || _0x2cd58a.x + _0x2cd58a.w >= state[_0x5b86a9(2220)] - 8 || _0x2cd58a.y + _0x2cd58a.h >= state[_0x2f40ef(_0x472d1e._0x42639d)] - 8;
          logLine("info", _0x2f40ef(876) + _0x32658e[_0x5b86a9(379)](2) + _0x5b86a9(1007) + _0x2cd58a.x + "," + _0x2cd58a.y + "," + _0x2cd58a.w + "×" + _0x2cd58a.h + ")" + (_0x2487e2 ? _0x5b86a9(_0x472d1e._0x4b41cd) : "") + " → physCenter=(" + _0x1a56be[_0x2f40ef(_0x472d1e._0x1eb8ba)](1) + "," + _0x401180[_0x2f40ef(_0x472d1e._0x20b19f)](1) + _0x5b86a9(3081) + _0x37a17a[_0x2f40ef(379)](0) + "×" + _0x59e912[_0x5b86a9(379)](0) + "mm");
          _0x1ce95d.push({
            screen: _0x2cd58a,
            armPos: [_0x58bfdf, _0x252e2e],
            physCenter: [_0x1a56be, _0x401180],
            physX: _0x3fb0eb,
            physY: _0x48a678,
            physW: _0x37a17a,
            physH: _0x59e912,
            confidence: _0x32658e,
            edge: _0x2487e2
          });
        }
      } catch (_0x4fe73c) {
        logLine(_0x2f40ef(656), _0x2f40ef(2811) + _0x4a4a83 + " (" + _0x58bfdf + "," + _0x252e2e + ") failed: " + _0x4fe73c[_0x2f40ef(_0x472d1e._0xa08ce)]);
      } finally {
        _0x2c2bf4++;
      }
    }
  }
  await Promise[_0x342285(_0x8743a2._0x2a9ede)](Array[_0x342285(_0x8743a2._0x6cc58c)]({
    length: Math[_0x4507f1(2751)](_0x322f8c, _0x1faf8a.length)
  }, () => _0x11b899()));
  if (aiCancel) {
    return [];
  }
  function _0x1b055d(_0x3ac432, _0x4ae0d3) {
    const _0x39e74b = _0x342285;
    const _0xc58a7b = _0x342285;
    const _0x8e24e7 = Math.max(_0x3ac432[_0x39e74b(_0x15c208._0x318e9a)], _0x4ae0d3[_0xc58a7b(815)]);
    const _0x3c1cd7 = Math[_0x39e74b(_0x15c208._0x57df3b)](_0x3ac432[_0xc58a7b(_0x15c208._0x1271e2)], _0x4ae0d3[_0x39e74b(2658)]);
    const _0x5778a5 = Math[_0x39e74b(2751)](_0x3ac432[_0x39e74b(815)] + _0x3ac432.physW, _0x4ae0d3[_0xc58a7b(_0x15c208._0x318e9a)] + _0x4ae0d3[_0x39e74b(2917)]);
    const _0x201a87 = Math[_0xc58a7b(2751)](_0x3ac432.physY + _0x3ac432.physH, _0x4ae0d3[_0x39e74b(2658)] + _0x4ae0d3[_0xc58a7b(2802)]);
    const _0x24e935 = Math[_0x39e74b(_0x15c208._0xf9da72)](0, _0x5778a5 - _0x8e24e7);
    const _0x1ea7a0 = Math[_0xc58a7b(1203)](0, _0x201a87 - _0x3c1cd7);
    const _0x54da06 = _0x24e935 * _0x1ea7a0;
    if (_0x54da06 <= 0) {
      return 0;
    }
    const _0x263c9a = _0x3ac432[_0xc58a7b(2917)] * _0x3ac432[_0xc58a7b(2802)] + _0x4ae0d3[_0xc58a7b(2917)] * _0x4ae0d3[_0xc58a7b(2802)] - _0x54da06;
    if (_0x263c9a > 0) {
      return _0x54da06 / _0x263c9a;
    } else {
      return 0;
    }
  }
  function _0x134006(_0x18cdea, _0x1ea75b) {
    const _0x3d24d8 = _0x342285;
    const _0x5dfb7e = _0x342285;
    const _0x465382 = Math[_0x3d24d8(_0x8ea013._0xb32d23)](_0x18cdea[_0x3d24d8(_0x8ea013._0x582cc1)], _0x1ea75b[_0x5dfb7e(815)]);
    const _0x84146a = Math[_0x5dfb7e(_0x8ea013._0x197b67)](_0x18cdea[_0x3d24d8(_0x8ea013._0x1f7dea)], _0x1ea75b[_0x5dfb7e(2658)]);
    const _0x100cd0 = Math[_0x5dfb7e(2751)](_0x18cdea[_0x3d24d8(815)] + _0x18cdea[_0x3d24d8(_0x8ea013._0x417770)], _0x1ea75b.physX + _0x1ea75b[_0x5dfb7e(_0x8ea013._0x5217c4)]);
    const _0x9b5836 = Math.min(_0x18cdea[_0x5dfb7e(_0x8ea013._0x589b07)] + _0x18cdea[_0x3d24d8(2802)], _0x1ea75b[_0x5dfb7e(_0x8ea013._0x1f7dea)] + _0x1ea75b.physH);
    const _0x498c55 = Math.max(0, _0x100cd0 - _0x465382) * Math[_0x3d24d8(_0x8ea013._0x2024d7)](0, _0x9b5836 - _0x84146a);
    const _0x56bf78 = Math[_0x5dfb7e(_0x8ea013._0xa4d39)](_0x18cdea.physW * _0x18cdea[_0x3d24d8(2802)], _0x1ea75b[_0x5dfb7e(2917)] * _0x1ea75b[_0x5dfb7e(2802)]);
    if (_0x56bf78 > 0) {
      return _0x498c55 / _0x56bf78;
    } else {
      return 0;
    }
  }
  function _0x4ed12c(_0x465e88, _0x961ada) {
    const _0x12d4e5 = _0x4507f1;
    const _0x15df23 = _0x4507f1;
    const _0x45501b = _0x465e88[_0x12d4e5(2695)][0] - _0x961ada[_0x15df23(2695)][0];
    const _0x17d41e = _0x465e88[_0x15df23(2695)][1] - _0x961ada[_0x12d4e5(_0x1c2ede._0xb9c316)][1];
    return Math[_0x12d4e5(2731)](_0x45501b * _0x45501b + _0x17d41e * _0x17d41e);
  }
  function _0x21b56b(_0x4a8ac9, _0x3b0fac) {
    const _0x45ff17 = _0x4507f1;
    const _0xfc7ea4 = _0x4507f1;
    const _0x1f52be = _0x1b055d(_0x4a8ac9, _0x3b0fac);
    const _0x2510ab = _0x134006(_0x4a8ac9, _0x3b0fac);
    const _0x2fd857 = _0x4ed12c(_0x4a8ac9, _0x3b0fac);
    if (_0x1f52be >= 0.1) {
      return _0x45ff17(284) + _0x1f52be[_0x45ff17(379)](2);
    }
    if (_0x2510ab >= 0.4) {
      return _0x45ff17(2119) + _0x2510ab[_0x45ff17(_0x208069._0xaacd43)](2);
    }
    if (_0x2fd857 < 40) {
      return _0xfc7ea4(_0x208069._0x254368) + _0x2fd857[_0x45ff17(379)](1) + _0xfc7ea4(785);
    }
    return null;
  }
  _0x1ce95d[_0x342285(2280)]((_0x33a1a2, _0x5bc86a) => _0x5bc86a.confidence * _0x5bc86a.physW * _0x5bc86a.physH - _0x33a1a2[_0x342285(2362)] * _0x33a1a2[_0x4507f1(2917)] * _0x33a1a2.physH);
  const _0x4d3384 = [];
  for (const _0x4df04d of _0x1ce95d) {
    let _0x1bfc38 = null;
    let _0x26a383 = "";
    for (const _0x2cc9b9 of _0x4d3384) {
      let _0x32e878 = null;
      for (const _0x576ae9 of _0x2cc9b9[_0x4507f1(_0x8743a2._0x585562)]) {
        _0x32e878 = _0x21b56b(_0x4df04d, _0x576ae9);
        if (_0x32e878) {
          break;
        }
      }
      if (_0x32e878) {
        _0x1bfc38 = _0x2cc9b9;
        _0x26a383 = _0x32e878;
        break;
      }
    }
    if (_0x1bfc38) {
      _0x1bfc38.members.push(_0x4df04d);
      logLine("info", "[AI] dedup: merge center=(" + _0x4df04d.physCenter[0][_0x4507f1(379)](1) + "," + _0x4df04d[_0x4507f1(2695)][1][_0x4507f1(379)](1) + ") conf=" + _0x4df04d.confidence[_0x4507f1(379)](2) + (_0x4df04d[_0x4507f1(_0x8743a2._0x29bd84)] ? _0x4507f1(2384) : "") + " [" + _0x26a383 + "]");
    } else {
      _0x4d3384[_0x4507f1(2456)]({
        members: [_0x4df04d]
      });
    }
  }
  const _0x2a3058 = _0xce9b9a => {
    const _0x128175 = _0x342285;
    const _0x43426a = _0x342285;
    const _0x146012 = [..._0xce9b9a][_0x128175(2280)]((_0x4e3084, _0x7602c4) => _0x4e3084 - _0x7602c4);
    if (_0x146012[_0x43426a(625)] % 2) {
      return _0x146012[(_0x146012[_0x43426a(625)] - 1) / 2];
    } else {
      return (_0x146012[_0x146012[_0x43426a(625)] / 2 - 1] + _0x146012[_0x146012.length / 2]) / 2;
    }
  };
  const _0x5346c7 = _0x4d3384[_0x342285(_0x8743a2._0x3b0546)](_0x2be0a7 => {
    const _0x5b3121 = {
      _0x3254b1: 2362,
      _0xb1b1ed: 3186
    };
    const _0x543f02 = _0x4507f1;
    const _0x138cd3 = _0x4507f1;
    let _0x4d21b0 = 0;
    let _0xf5226a = 0;
    let _0x1dfa98 = 0;
    _0x2be0a7[_0x543f02(2052)][_0x543f02(3141)](_0x415c2e => {
      const _0x307ece = _0x543f02;
      const _0x42401f = _0x543f02;
      const _0x3d059d = _0x415c2e[_0x307ece(_0x5b3121._0x3254b1)] * _0x415c2e.physW * _0x415c2e[_0x42401f(2802)] * (_0x415c2e[_0x307ece(_0x5b3121._0xb1b1ed)] ? 0.25 : 1);
      _0x4d21b0 += _0x3d059d;
      _0xf5226a += _0x415c2e[_0x42401f(2695)][0] * _0x3d059d;
      _0x1dfa98 += _0x415c2e.physCenter[1] * _0x3d059d;
    });
    const _0x35c4b7 = _0xf5226a / _0x4d21b0;
    const _0x5c8b17 = _0x1dfa98 / _0x4d21b0;
    const _0x40ba87 = _0x2a3058(_0x2be0a7[_0x543f02(2052)][_0x138cd3(1221)](_0xbb6077 => _0xbb6077.physW));
    const _0x3cc8d9 = _0x2a3058(_0x2be0a7[_0x543f02(2052)][_0x138cd3(1221)](_0x13539d => _0x13539d[_0x138cd3(2802)]));
    const _0x621e93 = _0x2be0a7[_0x543f02(2052)][_0x543f02(_0x5a9865._0x412a76)]((_0x230e99, _0x383f3b) => _0x383f3b.confidence > _0x230e99[_0x543f02(2362)] ? _0x383f3b : _0x230e99);
    logLine("info", _0x138cd3(2090) + _0x2be0a7.members[_0x543f02(625)] + " center=(" + _0x35c4b7[_0x543f02(379)](1) + "," + _0x5c8b17[_0x543f02(379)](1) + _0x138cd3(1382) + _0x40ba87[_0x138cd3(_0x5a9865._0x1b8068)](0) + "×" + _0x3cc8d9[_0x543f02(_0x5a9865._0x1b8068)](0) + _0x543f02(2769) + _0x621e93[_0x543f02(_0x5a9865._0x5025bc)][_0x543f02(379)](2));
    return {
      screen: _0x621e93[_0x543f02(_0x5a9865._0xf200ea)],
      armPos: _0x621e93[_0x543f02(_0x5a9865._0x5d7225)],
      physCenter: [_0x35c4b7, _0x5c8b17],
      physX: _0x35c4b7 - _0x40ba87 / 2,
      physY: _0x5c8b17 - _0x3cc8d9 / 2,
      physW: _0x40ba87,
      physH: _0x3cc8d9,
      confidence: _0x621e93[_0x543f02(_0x5a9865._0x3c4f3f)]
    };
  });
  logLine(_0x342285(1920), _0x4507f1(806) + _0x1ce95d.length + _0x4507f1(2576) + _0x4d3384.length + ", after dedup=" + _0x5346c7[_0x342285(_0x8743a2._0x2e3f31)]);
  const _0x5413af = state[_0x342285(1025)]?.触控笔宽高极限位置 || [499, 499];
  const _0x34db96 = _0x5346c7[_0x342285(_0x8743a2._0x413863)](_0x2f57d9 => {
    const _0x4d21a3 = _0x4507f1;
    const _0x52d471 = _0x4507f1;
    const _0x4edde0 = _0x2f57d9[_0x4d21a3(_0x3b9f10._0x1d827a)][0] >= -2 && _0x2f57d9.physCenter[0] <= _0x5413af[0] && _0x2f57d9[_0x4d21a3(2695)][1] >= -2 && _0x2f57d9[_0x52d471(_0x3b9f10._0x1d827a)][1] <= _0x5413af[1];
    if (!_0x4edde0) {
      logLine(_0x52d471(656), _0x52d471(_0x3b9f10._0x38875e) + _0x2f57d9.physCenter[0][_0x4d21a3(_0x3b9f10._0x2e5e59)](1) + "," + _0x2f57d9[_0x4d21a3(_0x3b9f10._0x1d827a)][1].toFixed(1) + _0x52d471(2397) + _0x5413af[0] + "," + _0x5413af[1] + "]");
    }
    return _0x4edde0;
  });
  if (_0x34db96[_0x4507f1(625)] !== _0x5346c7[_0x342285(_0x8743a2._0x486fe9)]) {
    logLine("info", "[AI] 极限过滤: " + _0x5346c7.length + _0x4507f1(_0x8743a2._0x7e01bf) + _0x34db96[_0x4507f1(_0x8743a2._0x103b79)]);
  }
  return _0x34db96;
}
function aiRenderLayoutMap(_0x4b691f) {
  const _0x386b61 = {
    _0x51f209: 2312,
    _0x2e1f64: 1156,
    _0x2ef30f: 2359,
    _0x210178: 1509,
    _0x3253b4: 772,
    _0x2c4ad9: 811,
    _0x16f4a4: 1894,
    _0x30f201: 2388,
    _0x8da576: 680,
    _0x2064f5: 416,
    _0x41bd15: 555,
    _0x19ea5a: 3141,
    _0x583d50: 2068,
    _0x860baa: 1984
  };
  const _0x414511 = {
    _0x28995e: 2695,
    _0x1256e2: 2802,
    _0x197ccc: 811,
    _0x32d356: 1894,
    _0x1a3e4f: 680,
    _0x43ee97: 297,
    _0x48e82b: 801,
    _0x384be9: 602
  };
  const _0x206219 = _0x3ef6c5;
  const _0x4f5150 = _0x3ef6c5;
  const _0x3b7ead = state[_0x206219(3131)];
  const _0x39e9dd = _0x3b7ead[_0x4f5150(3127)] || [499, 499];
  const _0x59069e = 600 / Math[_0x206219(1203)](_0x39e9dd[0], _0x39e9dd[1]);
  const _0x379a86 = Math[_0x4f5150(2312)](_0x39e9dd[0] * _0x59069e);
  const _0x1b9971 = Math[_0x4f5150(_0x386b61._0x51f209)](_0x39e9dd[1] * _0x59069e);
  const _0x41e602 = document[_0x4f5150(_0x386b61._0x2e1f64)](_0x206219(_0x386b61._0x2ef30f));
  _0x41e602[_0x4f5150(1906)] = _0x379a86;
  _0x41e602[_0x206219(757)] = _0x1b9971;
  const _0x19b6ad = _0x41e602[_0x206219(_0x386b61._0x210178)]("2d");
  _0x19b6ad[_0x206219(297)] = _0x206219(_0x386b61._0x3253b4);
  _0x19b6ad[_0x206219(_0x386b61._0x2c4ad9)](0, 0, _0x379a86, _0x1b9971);
  _0x19b6ad[_0x206219(_0x386b61._0x16f4a4)] = _0x206219(_0x386b61._0x30f201);
  _0x19b6ad[_0x206219(_0x386b61._0x8da576)] = 1;
  for (let _0x411262 = 0; _0x411262 <= _0x379a86; _0x411262 += _0x59069e * 50) {
    _0x19b6ad[_0x206219(814)]();
    _0x19b6ad[_0x206219(416)](_0x411262, 0);
    _0x19b6ad[_0x206219(555)](_0x411262, _0x1b9971);
    _0x19b6ad.stroke();
  }
  for (let _0x4e9319 = 0; _0x4e9319 <= _0x1b9971; _0x4e9319 += _0x59069e * 50) {
    _0x19b6ad[_0x206219(814)]();
    _0x19b6ad[_0x206219(_0x386b61._0x2064f5)](0, _0x4e9319);
    _0x19b6ad[_0x4f5150(_0x386b61._0x41bd15)](_0x379a86, _0x4e9319);
    _0x19b6ad[_0x206219(2230)]();
  }
  _0x19b6ad[_0x206219(_0x386b61._0x16f4a4)] = "#6c8cff";
  _0x19b6ad[_0x4f5150(_0x386b61._0x8da576)] = 2;
  _0x19b6ad[_0x206219(3193)](1, 1, _0x379a86 - 2, _0x1b9971 - 2);
  _0x19b6ad[_0x4f5150(297)] = _0x206219(365);
  _0x19b6ad[_0x4f5150(2508)] = _0x206219(2031);
  _0x19b6ad[_0x4f5150(602)](_0x206219(2805) + _0x39e9dd[0] + "×" + _0x39e9dd[1] + _0x206219(2385), 8, 16);
  _0x4b691f[_0x4f5150(_0x386b61._0x19ea5a)]((_0x5f7de0, _0xd71c91) => {
    const _0x2f037e = _0x206219;
    const _0x5ef692 = _0x206219;
    const [_0x1277d0, _0x126673] = _0x5f7de0[_0x2f037e(_0x414511._0x28995e)];
    const _0x4c6065 = _0x5f7de0[_0x2f037e(2917)] * _0x59069e;
    const _0x217565 = _0x5f7de0[_0x2f037e(_0x414511._0x1256e2)] * _0x59069e;
    const _0x35e05 = _0x1277d0 * _0x59069e;
    const _0x53698b = _0x126673 * _0x59069e;
    _0x19b6ad[_0x5ef692(297)] = _0x2f037e(1298);
    _0x19b6ad[_0x5ef692(_0x414511._0x197ccc)](_0x35e05 - _0x4c6065 / 2, _0x53698b - _0x217565 / 2, _0x4c6065, _0x217565);
    _0x19b6ad[_0x2f037e(_0x414511._0x32d356)] = _0x2f037e(801);
    _0x19b6ad[_0x2f037e(_0x414511._0x1a3e4f)] = 2;
    _0x19b6ad.strokeRect(_0x35e05 - _0x4c6065 / 2, _0x53698b - _0x217565 / 2, _0x4c6065, _0x217565);
    _0x19b6ad[_0x2f037e(_0x414511._0x43ee97)] = _0x2f037e(_0x414511._0x48e82b);
    _0x19b6ad.font = _0x5ef692(304);
    _0x19b6ad[_0x5ef692(_0x414511._0x384be9)]("#" + (_0xd71c91 + 1), _0x35e05 - 6, _0x53698b - _0x217565 / 2 - 6);
  });
  return _0x41e602[_0x4f5150(_0x386b61._0x583d50)](_0x206219(_0x386b61._0x860baa));
}
async function aiFineCalibPhone(_0x3e3d22, _0x3b6423) {
  const _0x35adfe = {
    _0x56f159: 752,
    _0x2c1c9b: 3127,
    _0x335ee6: 346,
    _0x1f7503: 752,
    _0x452847: 1545,
    _0x16ee9f: 752,
    _0x792bf9: 2220,
    _0x203fb1: 2695,
    _0x4691f5: 1323,
    _0x351178: 1643,
    _0x367e1e: 2694,
    _0x5740f6: 314,
    _0x4b6dad: 2684,
    _0x5cce89: 1749,
    _0x458127: 834,
    _0x486460: 3239,
    _0x2d6166: 1868,
    _0x527626: 2456,
    _0x18e224: 2800,
    _0x142ea5: 379,
    _0x4447a1: 2395,
    _0x3e4e03: 1323,
    _0xbb51f: 656,
    _0x181a84: 780,
    _0x3a25ba: 2694,
    _0x25b3ff: 1850,
    _0xb645c2: 656,
    _0x49d849: 640,
    _0x3565b2: 2810,
    _0x1e9dce: 2312,
    _0x26cd39: 3049,
    _0x1ea4e4: 1423,
    _0x12f637: 2312,
    _0x3d9ba9: 2312,
    _0x354127: 2548,
    _0x3e8bb8: 2768,
    _0x5164e1: 2717,
    _0x2f6592: 2312,
    _0x2363fb: 279,
    _0x42165c: 783,
    _0x5493ff: 2489,
    _0x477502: 951,
    _0x354011: 1544,
    _0x441ddf: 2939,
    _0x1e0327: 1544,
    _0x31fc37: 2714,
    _0x2af924: 1040,
    _0x3c7e55: 1040,
    _0x5872f8: 1749,
    _0xccf557: 2312,
    _0x46d565: 2220,
    _0x2160c4: 2312,
    _0x529733: 1749,
    _0x59b0f9: 2456,
    _0x2eaf0a: 1488,
    _0x4ea923: 1025,
    _0x12b44d: 2540,
    _0x2ed2b7: 1544,
    _0x228878: 1812,
    _0x3e7f41: 1812,
    _0x409e3d: 627,
    _0x565e40: 1920,
    _0x2d135e: 2204,
    _0x2a5f6d: 1579,
    _0x4be4a8: 1765,
    _0x3124ff: 1570,
    _0x227013: 378
  };
  const _0x37c046 = {
    _0x42b9dc: 500,
    _0x3c8dc1: 2637,
    _0x2c6760: 3181,
    _0x3206d5: 379,
    _0x18bcc0: 3143,
    _0x1bd0b5: 1650,
    _0x510eff: 994,
    _0x1ed5fa: 1850,
    _0x1a629a: 2684,
    _0xf11e5e: 752,
    _0x40cd39: 2684,
    _0x3135cf: 1920,
    _0x2179ea: 1631,
    _0x2f950f: 3125,
    _0x16e431: 656,
    _0x2bbe16: 329,
    _0x318d53: 314,
    _0x458cb7: 792,
    _0x24dbb7: 2858,
    _0x5cda7a: 1850,
    _0x174868: 2627,
    _0x304c09: 2684,
    _0x1e0b4f: 2220,
    _0x248d7b: 1749,
    _0x4c08a7: 3164,
    _0x3e4824: 2312,
    _0x55e98c: 247,
    _0x3c1cd7: 2828
  };
  const _0x35e0a9 = {
    _0x5eb66b: 2648,
    _0x8b4ce2: 984,
    _0x13fa87: 269,
    _0x1a6da1: 2312,
    _0x45c572: 314
  };
  const _0x68beba = {
    _0x6b6d17: 3125,
    _0x570c9d: 2500,
    _0x27e92e: 2312,
    _0x1f0844: 3125,
    _0x513e20: 2312
  };
  const _0x3ae61b = {
    _0x1892ee: 1221,
    _0x5ac2d7: 1113,
    _0xe75a77: 625,
    _0xd8731e: 829,
    _0x450838: 1579,
    _0x572d17: 768
  };
  const _0x596688 = {
    _0xb7ebf9: 1749,
    _0x439d01: 834
  };
  const _0x5b22c7 = {
    _0x39424f: 1749,
    _0x20c1ce: 2220,
    _0x4e6fdd: 3125,
    _0x1dcb43: 2220,
    _0x1a3509: 2312
  };
  const _0x2bcd31 = _0x54cfa6;
  const _0x3eb35c = _0x54cfa6;
  const _0x3ef895 = state[_0x2bcd31(3131)];
  if (!_0x3ef895 || !Array[_0x2bcd31(_0x35adfe._0x56f159)](_0x3ef895[_0x3eb35c(346)])) {
    logLine(_0x2bcd31(656), _0x2bcd31(1151));
    return null;
  }
  const _0xd02a10 = _0x3ef895[_0x3eb35c(_0x35adfe._0x2c1c9b)] || [499, 499];
  if (_0x3ef895[_0x2bcd31(346)][0] < 40 || _0x3ef895[_0x3eb35c(_0x35adfe._0x335ee6)][1] - 9 < 40) {
    logLine("warn", "[AI] 全局标尺卡数据可疑: [" + _0x3ef895[_0x2bcd31(346)][_0x2bcd31(1579)](",") + _0x2bcd31(1855));
  }
  const _0x25afae = Array[_0x3eb35c(_0x35adfe._0x1f7503)](_0x3ef895[_0x2bcd31(_0x35adfe._0x452847)]) ? _0x3ef895[_0x3eb35c(_0x35adfe._0x452847)] : [0, 0];
  const _0x114f5b = Array[_0x2bcd31(_0x35adfe._0x16ee9f)](_0x3ef895.imgPx) ? _0x3ef895[_0x2bcd31(987)] : [state[_0x3eb35c(_0x35adfe._0x792bf9)] / 2, state[_0x2bcd31(1749)] / 2];
  const _0x4a65f1 = 50 / _0x3ef895[_0x2bcd31(_0x35adfe._0x335ee6)][0];
  const _0x38ff75 = 50 / (_0x3ef895[_0x3eb35c(346)][1] - 9);
  const _0x233b60 = (_0x19f4d9, _0x40b6e4, _0x318c8d) => Math.min(_0x318c8d, Math[_0x2bcd31(1203)](_0x40b6e4, _0x19f4d9));
  const _0x708c29 = _0x49d977 => {
    const _0x2b1034 = _0x2bcd31;
    const _0x3c6c48 = _0x2bcd31;
    if (!_0x49d977) {
      return null;
    }
    if (Array.isArray(_0x49d977) && _0x49d977.length === 4) {
      const [_0x2001cc, _0x437cb7, _0xea6a8, _0x56a91c] = _0x49d977;
      const _0xfa6bc6 = _0x233b60(Math.round(_0x2001cc / 1000 * state[_0x2b1034(_0x5b22c7._0x39424f)]), 0, state[_0x2b1034(1749)]);
      const _0x448daf = _0x233b60(Math.round(_0xea6a8 / 1000 * state[_0x3c6c48(1749)]), 0, state.resH);
      const _0x2da3fd = _0x233b60(Math[_0x3c6c48(2312)](_0x437cb7 / 1000 * state.resW), 0, state.resW);
      const _0x4b0bfc = _0x233b60(Math.round(_0x56a91c / 1000 * state[_0x2b1034(2220)]), 0, state[_0x2b1034(_0x5b22c7._0x20c1ce)]);
      if (_0x448daf - _0xfa6bc6 < 10 || _0x4b0bfc - _0x2da3fd < 10) {
        return null;
      }
      return {
        x: _0x2da3fd,
        y: _0xfa6bc6,
        w: _0x4b0bfc - _0x2da3fd,
        h: _0x448daf - _0xfa6bc6
      };
    }
    if (typeof _0x49d977.x === _0x2b1034(_0x5b22c7._0x4e6fdd) && typeof _0x49d977.y === _0x2b1034(3125) && _0x49d977.w > 0 && _0x49d977.h > 0) {
      const _0x4d8699 = _0x233b60(Math[_0x2b1034(2312)](_0x49d977.x), 0, state[_0x3c6c48(_0x5b22c7._0x1dcb43)]);
      const _0x387c5e = _0x233b60(Math[_0x3c6c48(_0x5b22c7._0x1a3509)](_0x49d977.y), 0, state[_0x3c6c48(_0x5b22c7._0x39424f)]);
      const _0xe5f2e2 = _0x233b60(Math[_0x3c6c48(2312)](_0x49d977.w), 10, state[_0x3c6c48(2220)] - _0x4d8699);
      const _0x4bb113 = _0x233b60(Math.round(_0x49d977.h), 10, state.resH - _0x387c5e);
      return {
        x: _0x4d8699,
        y: _0x387c5e,
        w: _0xe5f2e2,
        h: _0x4bb113
      };
    }
    return null;
  };
  const _0x3b6760 = (_0x103a6d, _0x5008f7, _0x521867 = _0x2bcd31(2627), _0x5848b4 = "") => {
    const _0x4ec7f2 = _0x3eb35c;
    const _0x29c7a9 = _0x3eb35c;
    if (!Array.isArray(_0x103a6d) || _0x103a6d[_0x4ec7f2(625)] !== 4 || _0x103a6d.some(_0x4f584f => typeof _0x4f584f !== _0x4ec7f2(3125) || !isFinite(_0x4f584f))) {
      return null;
    }
    const [_0x57091a, _0x54fd9f, _0x3c53c4, _0x303373] = _0x103a6d[_0x29c7a9(_0x3ae61b._0x1892ee)](Number);
    const _0x5cf80e = (_0x3f57a6, _0x96b2a2, _0x37a679, _0xf85431, _0x1e0479) => {
      const _0x1d0513 = _0x29c7a9;
      const _0x276338 = _0x29c7a9;
      if (!(_0x37a679 > _0x3f57a6) || !(_0xf85431 > _0x96b2a2)) {
        return null;
      }
      const _0x1a6588 = (_0xf85431 - _0x96b2a2) / 1000 * state[_0x1d0513(2220)];
      const _0x5b8b38 = (_0x37a679 - _0x3f57a6) / 1000 * state[_0x1d0513(_0x596688._0xb7ebf9)];
      if (_0x1a6588 < 10 || _0x5b8b38 < 10) {
        return null;
      }
      const _0x45f460 = _0x1a6588 / _0x5b8b38;
      const _0x4240a5 = _0x45f460 > 0.82 && _0x45f460 < 1.25;
      let _0x1d5d91;
      if (_0x521867 === "landscape") {
        _0x1d5d91 = _0x45f460 >= 1.25;
      } else {
        _0x1d5d91 = !_0x4240a5;
      }
      let _0x3dea75 = null;
      if (_0x5008f7 && typeof _0x5008f7.x === _0x276338(3125) && typeof _0x5008f7.y === _0x1d0513(3125)) {
        _0x3dea75 = Math[_0x276338(_0x596688._0x439d01)]((_0x96b2a2 + _0xf85431) / 2 - _0x5008f7.x, (_0x3f57a6 + _0x37a679) / 2 - _0x5008f7.y);
      }
      return {
        arr: [_0x3f57a6, _0x96b2a2, _0x37a679, _0xf85431],
        ratio: _0x45f460,
        shapeOk: _0x1d5d91,
        centerErr: _0x3dea75,
        order: _0x1e0479
      };
    };
    const _0x44bc0d = [_0x5cf80e(_0x57091a, _0x54fd9f, _0x3c53c4, _0x303373, _0x29c7a9(2987)), _0x5cf80e(_0x54fd9f, _0x57091a, _0x303373, _0x3c53c4, "xfirst")][_0x4ec7f2(_0x3ae61b._0x5ac2d7)](Boolean);
    if (!_0x44bc0d[_0x4ec7f2(_0x3ae61b._0xe75a77)]) {
      return null;
    }
    const _0x38f6dc = _0xd9f199 => (_0xd9f199[_0x29c7a9(1743)] ? 0 : 10) + (_0xd9f199[_0x4ec7f2(1127)] == null ? 0 : _0xd9f199.centerErr / 50);
    _0x44bc0d[_0x4ec7f2(2280)]((_0x5123a2, _0xdf5414) => _0x38f6dc(_0x5123a2) - _0x38f6dc(_0xdf5414));
    const _0xbbe03f = _0x44bc0d[0];
    if (_0xbbe03f.order === "xfirst") {
      logLine("warn", _0x4ec7f2(1269) + (_0x5848b4 ? "(" + _0x5848b4 + ")" : "") + _0x4ec7f2(956) + _0x103a6d[_0x4ec7f2(1579)](",") + "]" + (_0x4ec7f2(_0x3ae61b._0xd8731e) + _0xbbe03f[_0x4ec7f2(850)][_0x29c7a9(_0x3ae61b._0x450838)](",") + _0x29c7a9(_0x3ae61b._0x572d17) + _0xbbe03f[_0x29c7a9(581)][_0x4ec7f2(379)](2) + ")"));
    }
    return _0xbbe03f[_0x4ec7f2(850)];
  };
  const _0x459e10 = _0x453486 => {
    const _0x4e002b = _0x2bcd31;
    const _0x2ba923 = _0x2bcd31;
    if (!_0x453486) {
      return null;
    }
    if (typeof _0x453486[_0x4e002b(2500)] === _0x4e002b(_0x68beba._0x6b6d17) && typeof _0x453486.y_ratio === _0x4e002b(3125)) {
      return [Math.round(_0x453486[_0x2ba923(_0x68beba._0x570c9d)] / 1000 * state.resW), Math[_0x4e002b(_0x68beba._0x27e92e)](_0x453486.y_ratio / 1000 * state[_0x2ba923(1749)])];
    }
    if (typeof _0x453486.x === _0x4e002b(3125) && typeof _0x453486.y === _0x4e002b(_0x68beba._0x1f0844)) {
      return [Math[_0x2ba923(_0x68beba._0x513e20)](_0x233b60(_0x453486.x, 0, state[_0x4e002b(2220)])), Math[_0x2ba923(2312)](_0x233b60(_0x453486.y, 0, state[_0x4e002b(1749)]))];
    }
    return null;
  };
  const _0x1d361f = async (_0x3a0b9e, _0xc4f35f, _0x5c57bc) => {
    const _0x33d281 = _0x2bcd31;
    const _0x174662 = _0x2bcd31;
    const _0x344be0 = await api[_0x33d281(1748)][_0x33d281(_0x37c046._0x42b9dc)](_0x33d281(_0x37c046._0x3c8dc1), {
      x: _0x3a0b9e,
      y: _0xc4f35f
    });
    if (!_0x344be0 || !_0x344be0.ok || _0x344be0[_0x33d281(2885)] === false) {
      logLine("warn", _0x33d281(_0x37c046._0x2c6760) + _0x3a0b9e[_0x33d281(379)](0) + "," + _0xc4f35f[_0x174662(_0x37c046._0x3206d5)](0) + _0x174662(_0x37c046._0x18bcc0));
    }
    await new Promise(_0x3914c5 => setTimeout(_0x3914c5, 1000));
    const _0x4fcdfc = aiGetFrameDataUrl(false);
    const _0x13b26c = mkArm();
    if (_0x13b26c && _0x4fcdfc) {
      await api.shot[_0x33d281(_0x37c046._0x1bd0b5)](_0x13b26c.uniqueId, _0x4fcdfc, _0x174662(_0x37c046._0x510eff) + _0x3b6423 + "_" + _0x5c57bc + _0x174662(1543), true);
    }
    let _0x2de673 = null;
    if (_0x4fcdfc) {
      for (let _0x1328b7 = 1; _0x1328b7 <= 2 && !_0x2de673; _0x1328b7++) {
        try {
          const _0x2f6edd = await aiCallGeminiJson(AI_FINE_PROMPT, _0x4fcdfc);
          if (_0x2f6edd && _0x2f6edd[_0x33d281(1323)]) {
            _0x2de673 = _0x2f6edd;
            break;
          }
          const _0x7b0ca4 = _0x2f6edd && (_0x2f6edd[_0x33d281(_0x37c046._0x1ed5fa)] || _0x2f6edd[_0x174662(314)]);
          const _0x2e32af = _0x7b0ca4 ? _0x7b0ca4[_0x33d281(_0x37c046._0x1a629a)] || _0x7b0ca4 : null;
          const _0xa5039b = _0x2e32af && (Array[_0x174662(_0x37c046._0xf11e5e)](_0x2e32af) ? _0x2e32af[_0x174662(625)] === 4 : typeof _0x2e32af === _0x33d281(3160) && typeof _0x2e32af.x === _0x33d281(3125));
          if (!_0xa5039b) {
            try {
              const _0x4a21ed = await aiCallGeminiJson(AI_SCREEN_ONLY_PROMPT, _0x4fcdfc);
              const _0x1a0b61 = _0x4a21ed && (_0x4a21ed.bbox || _0x4a21ed[_0x174662(314)] && _0x4a21ed[_0x33d281(314)][_0x174662(_0x37c046._0x40cd39)] || _0x4a21ed[_0x33d281(1850)] && _0x4a21ed[_0x33d281(_0x37c046._0x1ed5fa)][_0x33d281(2684)]);
              if (Array[_0x174662(_0x37c046._0xf11e5e)](_0x1a0b61) && _0x1a0b61[_0x33d281(625)] === 4) {
                _0x2f6edd[_0x174662(1850)] = {
                  bbox: _0x1a0b61
                };
                logLine(_0x33d281(_0x37c046._0x3135cf), _0x33d281(_0x37c046._0x2179ea) + _0x1328b7 + _0x174662(1058) + _0x1a0b61[_0x33d281(1579)](",") + "]");
              }
            } catch (_0x333caa) {}
            const _0x2512bf = _0x2f6edd && (_0x2f6edd.screenBbox || _0x2f6edd[_0x33d281(314)]);
            const _0x467f7e = _0x2512bf ? _0x2512bf[_0x174662(2684)] || _0x2512bf : null;
            const _0x1c1379 = _0x467f7e && (Array.isArray(_0x467f7e) ? _0x467f7e[_0x174662(625)] === 4 : typeof _0x467f7e === "object" && typeof _0x467f7e.x === _0x33d281(_0x37c046._0x2f950f));
            if (!_0x1c1379) {
              logLine(_0x33d281(_0x37c046._0x16e431), _0x174662(_0x37c046._0x2179ea) + _0x1328b7 + _0x33d281(_0x37c046._0x2bbe16) + String(JSON[_0x33d281(1710)](_0x2f6edd ? _0x2f6edd.screenBbox || _0x2f6edd[_0x174662(_0x37c046._0x318d53)] : null))[_0x33d281(_0x37c046._0x458cb7)](0, 160) + _0x174662(_0x37c046._0x24dbb7));
              continue;
            }
          }
          {
            const _0x376480 = _0x2f6edd[_0x174662(_0x37c046._0x5cda7a)] || _0x2f6edd[_0x33d281(314)];
            let _0x43c356 = _0x376480 ? _0x376480[_0x33d281(_0x37c046._0x40cd39)] || _0x376480 : null;
            if (Array.isArray(_0x43c356)) {
              const _0x2ce60f = _0x3b6760(_0x43c356, _0x376480.center || null, _0x33d281(_0x37c046._0x174868), "screen");
              if (_0x2ce60f) {
                _0x43c356 = _0x2ce60f;
                if (Array[_0x174662(_0x37c046._0xf11e5e)](_0x376480[_0x174662(_0x37c046._0x1a629a)])) {
                  _0x376480[_0x33d281(_0x37c046._0x304c09)] = _0x2ce60f;
                } else if (_0x2f6edd[_0x33d281(_0x37c046._0x1ed5fa)]) {
                  _0x2f6edd.screenBbox = {
                    bbox: _0x2ce60f
                  };
                } else if (_0x2f6edd[_0x33d281(314)]) {
                  _0x2f6edd.screen = _0x2ce60f;
                }
              }
            }
            const _0x4bbd31 = _0x43c356 ? _0x708c29(_0x43c356) : null;
            const _0x3b50e5 = state[_0x174662(_0x37c046._0x1e0b4f)] * state[_0x174662(_0x37c046._0x248d7b)];
            const _0x59f900 = (_0x1a8566, _0x2c99b4) => {
              const _0x123161 = _0x33d281;
              const _0x77e41a = _0x33d281;
              const _0x4b37b5 = _0x1a8566[_0x123161(2880)] || {};
              const _0x37c135 = _0x1d2de5 => _0x1d2de5 == null ? "保持" : _0x1d2de5 > 0 ? "+" + _0x1d2de5 : String(_0x1d2de5);
              logLine("info", _0x77e41a(_0x35e0a9._0x5eb66b) + _0x2c99b4 + ") 确认" + _0x1a8566[_0x77e41a(_0x35e0a9._0x8b4ce2)] + _0x77e41a(_0x35e0a9._0x13fa87) + _0x1a8566.x + "," + _0x1a8566.y + "," + _0x1a8566.w + "×" + _0x1a8566.h + _0x123161(1414) + _0x37c135(_0x4b37b5[_0x77e41a(1301)]) + " 下" + _0x37c135(_0x4b37b5[_0x123161(2835)]) + " 左" + _0x37c135(_0x4b37b5[_0x77e41a(2192)]) + " 右" + _0x37c135(_0x4b37b5[_0x77e41a(1335)]) + " (锚框 " + Math[_0x123161(2312)]((_0x2c99b4 === _0x77e41a(620) ? _0x238860 : _0x4bbd31).x) + "," + Math.round((_0x2c99b4 === _0x123161(620) ? _0x238860 : _0x4bbd31).y) + "," + Math[_0x77e41a(_0x35e0a9._0x1a6da1)]((_0x2c99b4 === _0x123161(620) ? _0x238860 : _0x4bbd31).w) + "×" + Math[_0x77e41a(2312)]((_0x2c99b4 === _0x123161(620) ? _0x238860 : _0x4bbd31).h) + ")");
              _0x2f6edd.screenBbox = {
                x: _0x1a8566.x,
                y: _0x1a8566.y,
                w: _0x1a8566.w,
                h: _0x1a8566.h
              };
              delete _0x2f6edd[_0x77e41a(_0x35e0a9._0x45c572)];
              _0x43c356 = _0x2f6edd.screenBbox;
            };
            const _0x238860 = await aiLitScreenRect(_0x4fcdfc);
            let _0x236a59 = false;
            if (_0x238860 && _0x238860.w * _0x238860.h <= _0x3b50e5 * 0.78) {
              const _0x50fce0 = await aiRefineScreenEdges(_0x4fcdfc, _0x238860);
              if (_0x50fce0 && _0x50fce0.confirmed >= 3) {
                _0x59f900(_0x50fce0, "全局分割");
                _0x236a59 = true;
              }
            }
            if (!_0x236a59 && _0x4bbd31) {
              const _0x119b9f = await aiRefineScreenEdges(_0x4fcdfc, _0x4bbd31);
              if (_0x119b9f && _0x119b9f.confirmed >= 2) {
                _0x59f900(_0x119b9f, _0x33d281(_0x37c046._0x4c08a7));
                _0x236a59 = true;
              }
            }
            if (!_0x236a59) {
              logLine("info", _0x33d281(1971) + (_0x238860 ? _0x174662(3241) + Math[_0x33d281(_0x37c046._0x3e4824)](_0x238860.x) + "," + Math[_0x33d281(2312)](_0x238860.y) + "," + Math[_0x174662(_0x37c046._0x3e4824)](_0x238860.w) + "×" + Math.round(_0x238860.h) + _0x174662(2350) + (_0x238860.w * _0x238860.h / _0x3b50e5 * 100)[_0x33d281(_0x37c046._0x3206d5)](0) + "%）" : "") + _0x174662(_0x37c046._0x55e98c));
            }
            const _0x51d76e = _0x43c356 ? _0x708c29(_0x43c356) : null;
            if (_0x51d76e) {
              const _0x3bdd23 = _0x51d76e.w / _0x51d76e.h;
              if (_0x3bdd23 > 0.75 && _0x3bdd23 < 1.35) {
                logLine("warn", _0x33d281(1631) + _0x1328b7 + _0x33d281(_0x37c046._0x3c1cd7) + _0x3bdd23[_0x174662(_0x37c046._0x3206d5)](2) + _0x174662(2626) + JSON.stringify(_0x43c356) + _0x174662(1731));
                continue;
              }
            }
          }
          _0x2de673 = _0x2f6edd;
        } catch (_0x1058cf) {
          logLine(_0x33d281(656), "[AI] fine detect attempt " + _0x1328b7 + _0x33d281(2107) + _0x1058cf[_0x174662(1665)]);
        }
      }
    }
    return _0x2de673;
  };
  const _0x35c915 = [];
  let _0x3f91a3 = _0x3e3d22[_0x2bcd31(_0x35adfe._0x203fb1)][0];
  let _0x21bfc9 = _0x3e3d22[_0x2bcd31(2695)][1];
  let _0x2ffb31 = await _0x1d361f(_0x3f91a3, _0x21bfc9, 1);
  if (_0x2ffb31 && _0x2ffb31[_0x3eb35c(_0x35adfe._0x4691f5)]) {
    logLine("warn", _0x3eb35c(_0x35adfe._0x351178) + _0x3b6423 + _0x3eb35c(2886) + (_0x2ffb31[_0x3eb35c(2324)] || _0x2bcd31(_0x35adfe._0x367e1e)) + " → 跳过");
    return null;
  }
  let _0x510592 = null;
  if (_0x2ffb31) {
    const _0x5c4e5d = _0x2ffb31[_0x3eb35c(1850)] || _0x2ffb31[_0x3eb35c(_0x35adfe._0x5740f6)];
    if (_0x5c4e5d) {
      _0x510592 = _0x708c29(_0x5c4e5d[_0x2bcd31(_0x35adfe._0x4b6dad)] || _0x5c4e5d);
    }
  }
  for (let _0x5c6afd = 0; _0x5c6afd < 4 && _0x510592; _0x5c6afd++) {
    const _0x47806b = 15;
    const _0x2db1c5 = _0x47806b - _0x510592.x;
    const _0x3fe46a = _0x47806b - _0x510592.y;
    const _0x17f2a4 = _0x510592.x + _0x510592.w - (state[_0x3eb35c(2220)] - _0x47806b);
    const _0x3c5be5 = _0x510592.y + _0x510592.h - (state[_0x3eb35c(_0x35adfe._0x5cce89)] - _0x47806b);
    const _0x9b926c = _0x2db1c5 > 0 || _0x3fe46a > 0 || _0x17f2a4 > 0 || _0x3c5be5 > 0;
    const _0x2f47b5 = _0x510592.x + _0x510592.w / 2;
    const _0xc1552c = _0x510592.y + _0x510592.h / 2;
    const _0x3a76e6 = _0x2f47b5 - _0x114f5b[0];
    const _0x1ccad6 = _0xc1552c - _0x114f5b[1];
    const _0x4b9ebd = Math[_0x3eb35c(_0x35adfe._0x458127)](_0x3a76e6, _0x1ccad6);
    if (!_0x9b926c && _0x4b9ebd < 25) {
      break;
    }
    const _0x239dc7 = _0x233b60(_0x3f91a3 + _0x3a76e6 * _0x4a65f1, 2, _0xd02a10[0] - 2);
    const _0x1dc610 = _0x233b60(_0x21bfc9 + _0x1ccad6 * _0x38ff75, 2, _0xd02a10[1] - 2);
    if (Math[_0x3eb35c(_0x35adfe._0x486460)](_0x239dc7 - _0x3f91a3) < 0.3 && Math[_0x2bcd31(3239)](_0x1dc610 - _0x21bfc9) < 0.3) {
      _0x35c915[_0x2bcd31(2456)](_0x2bcd31(_0x35adfe._0x2d6166));
      break;
    }
    _0x35c915[_0x2bcd31(_0x35adfe._0x527626)](_0x3eb35c(_0x35adfe._0x18e224) + (_0x5c6afd + 1) + _0x2bcd31(3192) + _0x3a76e6[_0x2bcd31(_0x35adfe._0x142ea5)](0) + "," + _0x1ccad6[_0x3eb35c(379)](0) + _0x3eb35c(818) + (_0x9b926c ? "[出画]" : "") + _0x3eb35c(_0x35adfe._0x4447a1) + (_0x239dc7 - _0x3f91a3)[_0x3eb35c(379)](1) + "," + (_0x1dc610 - _0x21bfc9).toFixed(1) + ")mm");
    _0x3f91a3 = _0x239dc7;
    _0x21bfc9 = _0x1dc610;
    _0x2ffb31 = await _0x1d361f(_0x3f91a3, _0x21bfc9, "c" + (_0x5c6afd + 2));
    if (!_0x2ffb31) {
      break;
    }
    if (_0x2ffb31[_0x3eb35c(_0x35adfe._0x3e4e03)]) {
      logLine(_0x3eb35c(_0x35adfe._0xbb51f), _0x3eb35c(1643) + _0x3b6423 + _0x2bcd31(_0x35adfe._0x181a84) + (_0x5c6afd + 1) + _0x3eb35c(1659) + (_0x2ffb31[_0x3eb35c(2324)] || _0x3eb35c(_0x35adfe._0x3a25ba)) + " → 跳过");
      return null;
    }
    const _0x1c8afe = _0x2ffb31[_0x2bcd31(_0x35adfe._0x25b3ff)] || _0x2ffb31.screen;
    _0x510592 = _0x1c8afe ? _0x708c29(_0x1c8afe.bbox || _0x1c8afe) : null;
  }
  if (!_0x510592) {
    logLine(_0x3eb35c(_0x35adfe._0xb645c2), "[AI] 候选#" + _0x3b6423 + " 精扫 2 次均未拿到可用屏幕框（bbox 缺失/方形/解析失败）→ 不创建机位，需手动配置");
    toast(lang === "zh" ? _0x3eb35c(3152) + _0x3b6423 + _0x3eb35c(831) : _0x3eb35c(_0x35adfe._0x49d849) + _0x3b6423 + _0x3eb35c(_0x35adfe._0x3565b2), "warn");
    return null;
  }
  const _0xd4269f = {
    x: _0x510592.x + _0x510592.w / 2,
    y: _0x510592.y + _0x510592.h / 2
  };
  const _0x1eab56 = [Math[_0x2bcd31(_0x35adfe._0x1e9dce)](_0x3ef895[_0x2bcd31(472)][0] * 10) / 10, Math[_0x2bcd31(_0x35adfe._0x1e9dce)](_0x3ef895[_0x3eb35c(472)][1] * 10) / 10];
  const _0x11c5d5 = [Math.round((_0x1eab56[0] + _0x25afae[0]) * 10) / 10, Math[_0x2bcd31(_0x35adfe._0x1e9dce)]((_0x1eab56[1] + _0x25afae[1]) * 10) / 10];
  let _0x180474 = [0, 0, [0, 0], [0, 0]];
  const _0x41576a = _0x2ffb31 && _0x2ffb31.keyboard;
  const _0x121ea8 = _0x2ffb31 && _0x2ffb31[_0x2bcd31(_0x35adfe._0x26cd39)];
  const _0x3b3873 = _0x41576a && _0x41576a[_0x3eb35c(1709)] || _0x2ffb31 && _0x2ffb31[_0x2bcd31(_0x35adfe._0x1ea4e4)];
  let _0x14e056 = _0x41576a && _0x41576a[_0x3eb35c(2684)] || _0x121ea8;
  if (Array[_0x2bcd31(752)](_0x14e056)) {
    _0x14e056 = _0x3b6760(_0x14e056, null, _0x2bcd31(1639), "keyboard") || _0x14e056;
  }
  const _0x5b9594 = _0x510592.y + _0x510592.h;
  const _0x10d5a0 = _0x510592.y + _0x510592.h * 0.94;
  let _0x83d7c7 = 0;
  if (_0x3b3873 && _0x14e056) {
    const _0x3b5da1 = _0x708c29(_0x14e056);
    if (_0x3b5da1 && _0x3b5da1.x < _0x510592.x + _0x510592.w && _0x3b5da1.x + _0x3b5da1.w > _0x510592.x && _0x3b5da1.y < _0x510592.y + _0x510592.h && _0x3b5da1.y + _0x3b5da1.h > _0x510592.y) {
      const _0x4117d4 = _0x233b60(_0x3b5da1.x, _0x510592.x, _0x510592.x + _0x510592.w);
      const _0x2abd4e = _0x233b60(_0x3b5da1.x + _0x3b5da1.w, _0x510592.x, _0x510592.x + _0x510592.w);
      let _0x58e63b = _0x233b60(_0x3b5da1.y, _0x510592.y, _0x510592.y + _0x510592.h);
      let _0x1b5897 = _0x233b60(_0x3b5da1.y + _0x3b5da1.h, _0x510592.y, _0x510592.y + _0x510592.h);
      const _0x295e26 = _0x1b5897 - _0x58e63b > _0x510592.h * 0.2;
      if (_0x295e26 && _0x1b5897 < _0x10d5a0 - 10) {
        _0x35c915[_0x2bcd31(2456)](_0x3eb35c(1627) + Math[_0x2bcd31(2312)](_0x1b5897) + _0x2bcd31(2495) + Math[_0x2bcd31(_0x35adfe._0x12f637)](_0x10d5a0) + _0x2bcd31(2486));
        _0x1b5897 = Math[_0x2bcd31(_0x35adfe._0x3d9ba9)](_0x10d5a0);
      }
      _0x180474 = [0, 0, [Math[_0x2bcd31(2312)](_0x4117d4), Math[_0x3eb35c(2312)](_0x58e63b)], [Math[_0x3eb35c(2312)](_0x2abd4e), Math.round(_0x1b5897)]];
      _0x83d7c7 = _0x1b5897;
    } else if (_0x3b5da1) {
      _0x35c915.push(_0x2bcd31(264));
    }
  }
  const _0x20a3a3 = {};
  const _0x93386f = _0x2ffb31 && _0x2ffb31[_0x2bcd31(_0x35adfe._0x354127)] || {};
  const _0x402750 = {
    back: 0.17,
    home: 0.5,
    menu: 0.83
  };
  for (const _0x38b172 of ["back", _0x2bcd31(_0x35adfe._0x3e8bb8), "menu"]) {
    let _0x1abb9b = _0x459e10(_0x93386f[_0x38b172]);
    let _0x555753 = false;
    let _0x11a4a9 = false;
    if (_0x1abb9b) {
      const _0x443b02 = _0x1abb9b[0] / _0x510592.w;
      _0x555753 = _0x443b02 >= 0.05 && _0x443b02 <= 0.95;
      _0x11a4a9 = _0x1abb9b[1] >= _0x10d5a0 && _0x1abb9b[1] <= _0x5b9594 + 5;
      if (_0x11a4a9 && _0x83d7c7 > 0 && _0x1abb9b[1] < _0x83d7c7 - 3) {
        _0x11a4a9 = false;
        _0x35c915[_0x3eb35c(2456)](_0x2bcd31(279) + _0x38b172 + ".y=" + _0x1abb9b[1] + _0x2bcd31(_0x35adfe._0x5164e1) + Math[_0x3eb35c(_0x35adfe._0x12f637)](_0x83d7c7) + _0x3eb35c(1468));
      }
    }
    if (_0x1abb9b && _0x555753 && _0x11a4a9) {
      _0x20a3a3[_0x38b172] = _0x1abb9b;
    } else {
      const _0x42bf22 = Math[_0x2bcd31(2312)](_0x510592.x + _0x510592.w * _0x402750[_0x38b172]);
      const _0x388af6 = Math[_0x2bcd31(_0x35adfe._0x2f6592)](_0x5b9594 - _0x510592.h * 0.02);
      _0x20a3a3[_0x38b172] = [_0x42bf22, _0x388af6];
      if (_0x1abb9b) {
        _0x35c915[_0x2bcd31(2456)](_0x3eb35c(_0x35adfe._0x2363fb) + _0x38b172 + _0x3eb35c(_0x35adfe._0x42165c) + _0x555753 + _0x2bcd31(_0x35adfe._0x5493ff) + _0x11a4a9 + _0x2bcd31(_0x35adfe._0x477502));
      } else {
        _0x35c915.push(_0x2bcd31(279) + _0x38b172 + _0x2bcd31(1150));
      }
    }
  }
  if (_0x20a3a3.back[0] > _0x20a3a3[_0x2bcd31(_0x35adfe._0x354011)][0]) {
    const _0x1ee69e = _0x20a3a3[_0x3eb35c(_0x35adfe._0x441ddf)];
    _0x20a3a3[_0x3eb35c(2939)] = _0x20a3a3[_0x2bcd31(1544)];
    _0x20a3a3[_0x2bcd31(_0x35adfe._0x1e0327)] = _0x1ee69e;
    _0x35c915[_0x2bcd31(_0x35adfe._0x527626)](_0x2bcd31(_0x35adfe._0x31fc37));
  }
  if (!aiCancel) {
    const _0x1f7980 = {
      left: [_0x510592.x, _0x510592.y + _0x510592.h / 2],
      top: [_0x510592.x + _0x510592.w / 2, _0x510592.y],
      right: [_0x510592.x + _0x510592.w, _0x510592.y + _0x510592.h / 2],
      bottom: [_0x510592.x + _0x510592.w / 2, _0x510592.y + _0x510592.h]
    };
    state[_0x3eb35c(1040)] = {
      screen: {
        x: _0x510592.x,
        y: _0x510592.y,
        w: _0x510592.w,
        h: _0x510592.h
      },
      kb: null,
      edges: null,
      center: null
    };
    await new Promise(_0xeaffc => setTimeout(_0xeaffc, 1400));
    if (!aiCancel && (_0x180474[2][0] || _0x180474[2][1])) {
      state[_0x3eb35c(_0x35adfe._0x2af924)] = {
        ...state.aiVis,
        kb: {
          x1: _0x180474[2][0],
          y1: _0x180474[2][1],
          x2: _0x180474[3][0],
          y2: _0x180474[3][1]
        }
      };
      await new Promise(_0x834db7 => setTimeout(_0x834db7, 1400));
    }
    if (!aiCancel) {
      state[_0x2bcd31(1040)] = {
        ...state[_0x2bcd31(1040)],
        edges: _0x1f7980
      };
      await new Promise(_0x22122c => setTimeout(_0x22122c, 1400));
    }
    if (!aiCancel) {
      state[_0x2bcd31(_0x35adfe._0x3c7e55)] = {
        ...state[_0x3eb35c(_0x35adfe._0x2af924)],
        center: [_0xd4269f.x, _0xd4269f.y]
      };
      await new Promise(_0x4c9332 => setTimeout(_0x4c9332, 1200));
    }
    state.aiVis = null;
  }
  const _0x2ef5b9 = _0x114f5b[0] - _0xd4269f.x;
  const _0xd4eaec = _0x114f5b[1] - _0xd4269f.y;
  const _0x4b42af = _0x233b60(Math[_0x3eb35c(2312)](_0x510592.x + _0x2ef5b9), 0, state.resW);
  const _0x62575 = _0x233b60(Math[_0x3eb35c(2312)](_0x510592.y + _0xd4eaec), 0, state[_0x3eb35c(_0x35adfe._0x5872f8)]);
  const _0x292f18 = _0x233b60(Math[_0x2bcd31(_0x35adfe._0xccf557)](_0x510592.x + _0x510592.w + _0x2ef5b9), 0, state[_0x3eb35c(2220)]);
  const _0x359ba3 = _0x233b60(Math[_0x3eb35c(2312)](_0x510592.y + _0x510592.h + _0xd4eaec), 0, state[_0x3eb35c(1749)]);
  const _0x4221ee = {};
  for (const _0x4ffebb of [_0x2bcd31(_0x35adfe._0x441ddf), "home", "menu"]) {
    _0x4221ee[_0x4ffebb] = _0x20a3a3[_0x4ffebb] ? [_0x233b60(Math.round(_0x20a3a3[_0x4ffebb][0] + _0x2ef5b9), 0, state[_0x3eb35c(_0x35adfe._0x46d565)]), _0x233b60(Math[_0x3eb35c(_0x35adfe._0x2160c4)](_0x20a3a3[_0x4ffebb][1] + _0xd4eaec), 0, state.resH)] : null;
  }
  const _0x4e9db7 = _0x233b60(Math.round(_0x180474[2][0] + _0x2ef5b9), 0, state[_0x3eb35c(2220)]);
  const _0x46f7e0 = _0x233b60(Math.round(_0x180474[2][1] + _0xd4eaec), 0, state[_0x3eb35c(1749)]);
  const _0x46ac5a = _0x233b60(Math.round(_0x180474[3][0] + _0x2ef5b9), 0, state[_0x2bcd31(_0x35adfe._0x792bf9)]);
  const _0x5d5af2 = _0x233b60(Math.round(_0x180474[3][1] + _0xd4eaec), 0, state[_0x3eb35c(_0x35adfe._0x529733)]);
  const _0xa7b8e = Math[_0x3eb35c(1203)](0, _0x46ac5a - _0x4e9db7);
  const _0x1271dd = Math[_0x3eb35c(1203)](0, _0x5d5af2 - _0x46f7e0);
  const _0x5b8dd9 = _0xa7b8e >= 120 && _0x1271dd >= 50 ? [_0xa7b8e, _0x1271dd, [_0x4e9db7, _0x46f7e0], [_0x46ac5a, _0x5d5af2]] : [0, 0, [0, 0], [0, 0]];
  if (!(_0xa7b8e >= 120) || !(_0x1271dd >= 50)) {
    _0x35c915[_0x3eb35c(_0x35adfe._0x59b0f9)]("卡饭键盘区域未检出（写入未标定值，输入前请到「机位设置→区域工具」手动拖框标定键盘区域）");
  }
  const _0x55fc33 = 50 / _0x3ef895[_0x3eb35c(_0x35adfe._0x335ee6)][0];
  const _0x1291f6 = 50 / (_0x3ef895[_0x2bcd31(346)][1] - 9);
  const _0x41eec9 = _0x58469b => Math.round(_0x58469b * 10) / 10;
  const _0x337380 = _0x41eec9(_0x1eab56[0] + (_0x4b42af - _0x114f5b[0]) * _0x55fc33);
  const _0x25cc32 = _0x41eec9(_0x1eab56[0] + (_0x292f18 - _0x114f5b[0]) * _0x55fc33);
  const _0x2aafa7 = _0x41eec9(_0x1eab56[1] + (_0x62575 - _0x114f5b[1]) * _0x1291f6);
  const _0x35f9e8 = _0x41eec9(_0x1eab56[1] + (_0x359ba3 - _0x114f5b[1]) * _0x1291f6);
  const _0x107833 = {
    机位_: _0x3b6423,
    图像中心: _0x11c5d5,
    图像中心像素: [Math[_0x2bcd31(2312)](_0x114f5b[0]), Math[_0x2bcd31(2312)](_0x114f5b[1])],
    触控笔中心: _0x1eab56,
    触控笔可控区最左侧位置___: _0x337380,
    触控笔可控区最顶部位置___: _0x2aafa7,
    触控笔可控区最右侧位置___: _0x25cc32,
    触控笔可控区最底部位置___: _0x35f9e8,
    标尺卡宽高像素: [_0x3ef895[_0x2bcd31(346)][0], _0x3ef895[_0x3eb35c(346)][1]],
    图像分辨率宽度像素_: state[_0x3eb35c(_0x35adfe._0x46d565)],
    图像分辨率高度像素_: state[_0x2bcd31(1749)],
    触控笔下降距离_: [4.5, 5],
    卡饭输入法键盘像素数据: _0x5b8dd9,
    资源号: state[_0x2bcd31(_0x35adfe._0x2eaf0a)] || state[_0x3eb35c(_0x35adfe._0x4ea923)] && state.cfg[_0x2bcd31(766)] || 0,
    url地址: state[_0x2bcd31(_0x35adfe._0x4ea923)] && state.cfg[_0x3eb35c(2636)] || _0x2bcd31(_0x35adfe._0x12b44d),
    机械臂截图路径: "",
    触控笔宽高极限位置: [_0xd02a10[0], _0xd02a10[1]],
    back键坐标___: _0x4221ee[_0x3eb35c(_0x35adfe._0x441ddf)],
    home键坐标___: _0x4221ee.home,
    menu键坐标___: _0x4221ee[_0x3eb35c(_0x35adfe._0x2ed2b7)],
    系统类型: _0x2ffb31 && _0x2ffb31[_0x2bcd31(_0x35adfe._0x228878)] && _0x2ffb31[_0x2bcd31(1812)][_0x2bcd31(1880)] || _0x2bcd31(627),
    手机平台: {
      android: "安卓",
      ios: "苹果",
      harmonyos: "鸿蒙"
    }[_0x2ffb31 && _0x2ffb31[_0x3eb35c(1812)] && _0x2ffb31[_0x3eb35c(_0x35adfe._0x3e7f41)].system || _0x3eb35c(_0x35adfe._0x409e3d)] || "安卓",
    手机屏幕像素区域: [_0x4b42af, _0x62575, _0x292f18, _0x359ba3],
    游戏像素区域: [_0x4b42af, _0x62575, _0x292f18, _0x359ba3]
  };
  if (_0x35c915[_0x3eb35c(625)]) {
    logLine("warn", "[AI] slot#" + _0x3b6423 + ": " + _0x35c915[_0x2bcd31(1579)]("; "));
  }
  logLine(_0x3eb35c(_0x35adfe._0x565e40), _0x2bcd31(2462) + _0x3b6423 + " 图像中心=" + _0x11c5d5[_0x2bcd31(1579)](",") + _0x3eb35c(_0x35adfe._0x2d135e) + _0x1eab56[_0x3eb35c(_0x35adfe._0x2a5f6d)](",") + _0x3eb35c(477) + _0x4b42af + "," + _0x62575 + "," + _0x292f18 + "," + _0x359ba3 + _0x2bcd31(_0x35adfe._0x4be4a8) + _0x337380 + ",T" + _0x2aafa7 + ",R" + _0x25cc32 + ",B" + _0x35f9e8 + _0x3eb35c(1366) + _0x4221ee.back + _0x3eb35c(_0x35adfe._0x3124ff) + _0x4221ee[_0x2bcd31(2768)] + _0x3eb35c(3050) + _0x4221ee.menu + _0x2bcd31(437) + _0x5b8dd9[2] + "," + _0x5b8dd9[3] + "]");
  const _0x430f67 = mkArm();
  await api.phones[_0x3eb35c(1459)](_0x430f67.uniqueId, String(_0x3b6423), _0x107833);
  aiProgress(lang === "zh" ? "✓ 机位 #" + _0x3b6423 + _0x2bcd31(_0x35adfe._0x227013) : _0x3eb35c(2888) + _0x3b6423 + " created");
  return _0x107833;
}
$(_0x54cfa6(2759)).addEventListener(_0x54cfa6(844), () => {
  const _0x86c72 = _0x54cfa6;
  $(_0x86c72(1439)).innerHTML = "";
});
$(_0x3ef6c5(2882))[_0x3ef6c5(2875)](_0x54cfa6(844), async () => {
  const _0x209cae = {
    _0x459485: 1093,
    _0x2fbc13: 586
  };
  const _0x1429c4 = _0x54cfa6;
  const _0x56423b = _0x54cfa6;
  await navigator.clipboard[_0x1429c4(1174)]($(_0x1429c4(1439))[_0x56423b(_0x209cae._0x459485)]);
  toast(_0x1429c4(_0x209cae._0x2fbc13), "ok", 1500);
});
state[_0x3ef6c5(2355)] = null;
state[_0x54cfa6(683)] = [];
state.at = {
  running: false,
  cancel: false,
  steps: [],
  iter: 0
};
function _0x237c() {
  const _0x5c8f52 = ["y3vY", "C2f2zwq", "qM94ihrVBYbZBwfSBcaO4OMLohb4kq", "iokgKIaO", "phrYpGOGicaGphrKignSyxnZpsjZzs1PzhGIpG", "i2fPtw9KzwW", "5OMN6kgm6zo+5BYc5BI477YA", "q2XPy2SGDgHLihbOB25LihnJCMvLBIbJzw50CMuGB24GDgHLigzLzwqGDg8GC3rVCMuGDgHLigDSB2jHBcbHBMnOB3i", "zM9YrwfJAa", "vMfSDwu", "ksbMywLSzwqVB3zLCI1SAw1PDa", "swrSzq", "tuflsu5himk3ia", "cKTfwujpqvjeifjfr0LptJOGD2HLBIbHihzPCNr1ywWGA2v5yM9HCMqGAxmGDMLZAwjSzsbVBIbZy3jLzw4SigL0CYbRzxLZig9Jy3vWEsb4igLUifS", "w0fjxsaGihnOB3qJ", "DgfN", "5yI25l2C6isA5PYS77Yi5y+V5AsA6ycj77Yj", "mtCWlxvUAxq", "ugXLyxnLigzPBgWGAw4GDgHLig1VzgvSig5HBwu", "5PY65l2nicm", "ignHBMrPzgf0zxpIGky", "yMf0y2GUB2S", "kg5VBMuGEwv0kq", "C2nYthq", "tg9UzW", "C3rLCcbKB25L", "Ate4BLbO", "B2jQzwn0", "BMv3ihnJCMLWDcdIGjqGBMfTzsbPDcWGDgHLBIbZDgfYDcbTywTPBMCGB3iGywrKihn0zxbZigjLBg93", "5zU+54Mh5yE6546WpYdNM7JKVlZLUQyG4OMLia", "0kdrG9gb0yhqUTc40lK", "5QIH5z6l5Qgg", "z29Vza", "CMvHza", "Bg9VCenVDw50", "qNjHEM8GkenimZqWkq", "5OMl5PY65Bgp5BMv5yY65z+F", "Dgv4DcbUB3qGzM91BMqGkg9UvgLTzw91Dd1HyM9YDcK", "ywXS", "u2f2zsbIBg9JA2vKiokaLcbTAxnZAw5NihjLCxvPCMvKihbHCMfTCZOG", "kEI2HEACUUAISoIhGUAEGEMzKcbB", "ienwigrYB3a6ioEjQEEqHUwWUUwVUca", "ksdIHPiG", "lMTLEvTKyxrHlwTLEt0I", "w0fjlvrHC2TDiow3SUEcUEwhU+oaJos4REIlSEoaJEwiH+AnOUMuRUs4GoASOE+8JowKJEAGUos4JEEHRUwUMU+8JoAmIEw3SUEuN+AvIowKHoEqHU+8IoE7NEs4JEs6JoASOEE/U+I9Ro+8Iq", "6k+g5yIR5RIP5BQMicGWltlVViZLU7RORQ4Gmc4Ykq", "u2f2zsbMywLSzwq6ia", "6kEM5O6N56Yu5lIT5B+d5z2q5Qch5PEG5Pwi77Yi5PY65QkW6iEc5PIV5zcM6l+y5zYO6zU25l2n6zMe6l+r77YF77Yj", "w0fjxsbMAw5Lig1VDMuGDg8Gka", "6k+35AgR5yAz5QIH5z6l5zcn56EW", "q09nihbVCNqGBwLZC2LUzYdIGjqGCMvWBhvNihrOzsbHCM0", "q29UBMv4Aw9UigrLigZIGjLHChbHCMvPBa", "ifVMNkRPQOZOR4fD", "zwrNzq", "u3vWChjPBwvY", "iowmUUMxTo+8JhK9", "5BEY5Qch5A6A", "i2j0BKnVBM5Ly3q", "igr1BxaGzMfPBdOG", "oIdLSy/LUzxKUk3LV4pLGy8O", "C3rYB2TLuMvJDa", "BwvUDEMuRUwDKoAGH19FxW", "5OM+5yIWigzVDw5KicG", "rwrPDg9YigrLihnJCMLWDhm", "BgfIzwW", "A2jpDMvYBgf5t24", "CMvZDgfYDgvK", "BMf0DxjHBeHLAwDODa", "ks4GvgHLigrVy2SGDxn1ywXSEsbJB250ywLUCYbhywXSzxj5l1bOB3rVCY9dyw1LCMeGC2HVCNrJDxrZlIbzB3uGBgfIzwXSzwqGAxqGiG", "56s65l6lidlVVjRLROZMIjdKUidMRkhNGRNLH7VVViGZioADOEAmH+s7PoAmIEMHUUw6J++8Iq", "qxv0Ag9YAxPHDgLVBIbJyw5JzwXLza", "ywn0", "y2fWugLJAW", "imk3ihrHCa", "cLvZzsb0AguGzMv3zxn0igfJDgLVBNm7ihjLlxjLywqGDgHLigDYAwqGzxzLCNKGCM91BMqU", "quKGCMvXDwvZDcbMywLSzwq", "zMfPBgvK", "pc9OmZ4", "msKGu2vSzwn0igfUigfYBsbHBMqGy2XPy2SGq29UBMvJDdSGmIKGzMLUAxnOignHBgLICMf0Aw9Uig9UifnSB3qGu2v0Dxa7idmPihj1BIbHDxrVBwf0Aw9UihDPDgGGu2nYAxb0ifjLy29YzgvYl01HA2vYig9YiefjifrHC2TZlG", "BwLKzgXL", "i21tDgfNzq", "5ywO6yoO5A6m5OIq", "5OMNioIHJa", "ioMdQoAjI+ACUU+8JoIVT+wUOEAFPEw4G+wXGa", "5BEY5yIG6zMK6isA5PYS", "ioEYVUs/RUI/NUE7REwKSEI0Psa", "i2nVBM5mywjLBa", "mZiXnJzbtxDNCeK", "y2HHDa", "ns4G6isA5PYS5yI25l2C6Ag1", "q2XPy2SGDgHLigzLzwqGDg8GCgLJAYaOrxnJihrVignHBMnLBcK", "5z+65yEg5PY65l2nloAwUEwqKsbYkowpSYKVzcJKUiSPloAvSoMhJYZPM7BNGRNPL7tOT50GBw0G4Ocuios+I+wMGIaXlhiSmYW5mG", "8j+KLIbbssdOH6RLIQJPHy3NVA7MNlRKVy0", "kxb477Ym5BMZ5z2h5ygp5BEUicG", "nY4GBMf2lMfP", "rwrPDcbMCMfTzsbYzxnVBhv0Aw9UicHWAxHLBcbJB29YzgLUyxrLihn5C3rLBsK", "A2v5zg93BG", "x3jLzMLUzuzHAwXtDhjLywS", "sM9NihrOzsbWzw4GDgLWig9UDg8GDgHLihbOB25LihnJCMvLBIbJzw50CMuSihrOzw4Gy2XPy2SGugvUignLBNrYzsb0BYbJyxb0DxjL", "iNnJCMvLBIi6ihS", "AgvSCejVzhK", "ufG6icGTlsWGls0P", "igfYBsHZkq", "ugL4zwWGwa", "ksbOyxmGEsbPBNnPzguGDgHLigTLEwjVyxjKihjLz2LVBIbBEsa", "y2fTzxjHihn3yxa6ia", "ywjZ", "ioEuU+MDOUI+G+w7UUIHQoAxTUwpMowmLIa+ncuG4OAsioIVHUwiQ+IHQos9Now6NW", "77Yi5ywO5Bga5Qggia", "5BEY55sF5OIq5PY65l2n", "u2f2zq", "uMvJB3jKigXVzW", "ksdIHPiGka", "6zsU5l2n5y+G5yQG77YA5ywZ", "BwTtDgvWtw9KywW", "cGPBzgLHz10Gs2v5ihzHBgLKlIa", "lcbHCM1jzhG9", "rgv2AwnLig5VDcbJywXPyNjHDgvKoIbWzw4Gy2vUDhjLic8Gy29UDhjVBgXHyMXLihjLz2LVBIbHCMuGC3rPBgWGkdaSmcKUie5VignVBw1HBMqGD2fZihnLBNqUienHBgLICMf0zsb3AxrOihrOzsbVCMLNAw5HBcbJB25MAwCUzxHLigzPCNn0lcbVCIbZD2L0y2GGDgHLignVBMzPzYbMB2XKzxiGDg8GysbJywXPyNjHDgvKig1Lx2nVBMzPzY4", "i2nHBujPBMrtDgf0zq", "lcbLBNy9", "twfKzsbZy3jPChrZicHTDwX0AsK", "DgfWicHUB3qGCMvJB3jKAw5Nkq", "5PAT5BYa6l+E5O6L77YA5A6j5ywO5PAT5BYa77Yi6iEQ5yQO5OQS56Yu5BM25zUE5yIW5zU+5yop5lIT5B+d77Yj44cc", "5QcH5yEg77YA6zMe6l+ridyWChGG5yAf5RkH5PYj6k+g5yIR5Rcu5RoH44cc6k+35ywi54k544cm6k+g5yIR55s76z2I5ywd57sG44cn77Ym5yAn5OYj5l2pifnOAwz0ioEcUEwhU+AFKos4QUE8LUwpT+wBVUAGH+wBVUEuU+EAHoATO+s4REw/G+oaGG", "yxbFBwfUDwfSx2XHBMrZy2fWzq", "rwXPBwLUyq", "57Ui54k5ifGGkhb4kq", "5ywi6ycj5PY65l2n77Ym54k544cm5BYa5AEl5B2v5yI244cn77Ym54s25zco5zYO55s76z2I5lIk5Pon5l2C77YA54k55lIa5lIlpEwnLEwhU++8IoAVJ+ASOEEcUEwhU+ElRoERI+IUSow9LE+8Jow/Q+MaN+I/NUEcUEs4JEs8MUs4OUwKSE+8IE+8M+MCGoIMGEwpJowhU+AxTUwfIoAkIUAOOEw8J+wiH+wiSooaJowpJowhU+oaJEwgJEEcUEEuU+MDOU+8M+AmIEs9J+AlLUwiSowiQ+wKHoADVUw8Gd3MU5hLIQJJGii", "xE+8Jos9HUwTL+AUTEE6P+wfNow6LEAiKowkN+ApKowpLIa", "iIbPCYbot1qGDgHLCMuUifjLlxjLywqGDgHLievoveLsrsbPBwfNzsdIGjqGDgHLigLJB24GAxmGChjVyMfIBhKGFJe1mc0YntbWEcbYAwDODcbHBMqGFJe1mc0ZmdbWEcbIzwXVDYb3AgvYzsb5B3uGBg9VA2vKlIbeBYbot1qGBNvKz2u7ihjLywqGDgHLignVCNjLy3qGCg9ZAxrPB24GzNjVBsbZy3jHDgnOlG", "yxbFy2fTx2fM", "rgvZy3jPyMuGDgHPCYbZDgvWlcbLlMCUihrHCcb0AguGv2vdAgf0igLJB24", "C25HChnOB3qGC2f2zwqG", "w0fjlvrHC2TDignLBNrYzsbYzxn1Bhq9", "z2XVyMfSlG", "4lMb4lIc4lIz4lIb4lILicHdsdm0mcK", "lGOXmc4GkIPjq09oienftLrsrsb2CYburvHuieXbqKvmicHduKLusunbtcbMB3iGAg9Tzs1Zy3jLzw4GyxbWCYKQkJOGt24GDgHLigHVBwuGC2nYzwvUlcbLywnOigfWCcbOyxmGysbZCxvHCMuGueLdvfvsrsaODgHLigLJB24Gz3jHCgHPyYKGB24GDg9WigfUzcbHifrfwfqGtefcruWGChjPBNrLzcbvtKrfuIbPDc4Gww91ie1vu1qGywLTigf0ihrOzsbdru5uuKuGt0yGveHfifnrvufsrsbqsunuvvjflcbot1qGyxqGDgHLihrLEhqGBgfIzwWGyw5Kie5pvcbHDcb0AguGy29TyMLUzwqGCgLJDhvYzsT0zxH0igjVDw5KAw5NigjVEc4Gtg9UzYbSywjLBhmGBgLRzsaI572r57UC5Rwp6kEi5zMOiIaOnsbJAgfYCYKGyxjLifDjrevsihrOyw4GDgHLigLJB24GCgLJDhvYzsdIGjqGAwyGEw91ihvZzsb0AguGDgv4DcbJzw50CMuGB3iGDgHLignVBwjPBMvKigjVEcbJzw50CMuSihLVDxiGEcb3AwXSigjLifDst05hicH1C3vHBgX5ihnOAwz0zwqGCMLNAhqGB250BYb0AguGBMv4DcbPy29Uks4GrM9YigTLEwjVyxjKigTLExmSihrOzsbSzxr0zxiGsvmGy2vUDhjLzcbPBIb0AguGA2v5lcbZBYb0AguGBgv0DgvYignLBNrYzsa9igTLEsbJzw50CMuG4OcuihrOAxmGAxmGD2H5igTLExmGyxjLigvHC2LLCI4GrM9YigHVBwuTC2nYzwvUigLJB25Zlcbjr05puKuGDgHLihrLEhqGBgfIzwWNCYbOB3jPEM9UDgfSihbVC2L0Aw9UoYbYzwfKig9UBhKGDgHLihnXDwfYzsbWAwn0DxjLj3mGy2vUDhjLlGOXms4GkIPotYbhuKLeievyvfjbue9mqvrjt04Gkenssvrjq0fmksOQoIborvzfuIbJB21WDxrLigeGDw5PzM9YBsbNCMLKig9MigLJB24GCg9ZAxrPB25ZigfUzcbMAwXSigLUignVB3jKAw5HDgvZigfYAxrOBwv0AwnHBgX5icHWCMv2Aw91CYbYDw5ZihbYB2r1y2vKigLTCg9ZC2LIBguGCgvYzMvJDca", "lsbbteWGy29VCMrPBMf0zsbMAwvSzhmGkhGSEsX4mIX5mIbHBMqGzxzLCNKGy2fUzgLKyxrLihGSEsKGyxjLie5puK1bteLAruqGsu5uruDfuLmGmc4UmtaWmcbVBIbIB3rOigf4zxmUie5LDMvYig91Dhb1DcbWAxHLBcbUDw1IzxjZigXHCMDLCIb0AgfUideWmdaU", "Dg9mB3DLCKnHC2u", "zMfPBgfJDa", "iokgKIdKV53NLzNMQkhLNOVMOyy", "zxHHy3qGBwf0y2GGkgrLzMf1Bhq6ignVBNrHAw5Zkq", "yMfUza", "DgHLBG", "lsbsrufeihrOzsb0yxjNzxqGCg9ZAxrPB24GywDHAw5ZDcb0AgvZzsbSywjLBhmGyw5KigLUDgvYCg9SyxrLlIbszxr1CM4Gy29VCMrPBMf0zxmGAw4GtK9stufmsvPfrcaWlI4XmdaWihnWywnLig9UiejpveGGyxHLCYaODgHLigDYAwqGBgfIzwXZiefsrsb0AgvZzsb2ywX1zxmPlIbfDMvYEsb4l3KVEdiVEtiGAw4GEw91CIbku09oig11C3qGyMuGyw4GAw50zwDLCIaWlI4XmdaWlG", "quKG7isK7kcv", "w2rHDgeTywn0psjLzgL0iL0", "mY4GtwfUDwfSifrLC3qGCgfNzq", "C3vT", "6l2V5lU25l2/55sO6ygh5yIW6zEU6Aky77Ym5y+V6igu57o75BYa5y+r6icfie5Pyw96Dw4G5zUI6zIF44cc54k55yE75lIl5PA55OYj6zkU6lEZ6l2SifrLBgvNCMfTioAiLIbxAgf0C0fWCo+8Iow4KowpT+s/OEAbR+MAKoIxJ++8IEoaGG", "Dgv4DejHC2vSAw5L", "vgHPCYbPCYbHia", "Bwf0y2HLCIb3B3jRzxiGzxjYB3i", "CMvJlwnOzwnRlwL0zw0", "A2v5", "5RUr5yQO77Yi5PYQ5B2v5yI277Yj", "5A6m5Pw06k6W5B2v5OMl5PY654k55yE75l2n572U5lIo54k55yE76zE06zQu77Ym5l+D5A2y5zco5y+V5zYO6ycj5A6A5PY65l2n5lIk5OYj5BQp5zUE5Ps+44cc", "A2v5yM9HCMtKUi5Zy3jLzw7ML6dKUQtPM4yG4OAsioE9RUMBTG", "icHct1rut00PcIaGicbGygak", "tMv3ienVBM5Ly3rPB24", "uNvSzxiGy2fYzca1mg1T", "5OMl5yQ/6ycj5OUP", "lZtOVRKGChG9ka", "r2XVyMfSihbLBIbJzw50CMuG4OAqicH7Eh0SihT5FsKGBw0", "5P+L5OM+5PAh5A2x", "C3rVChbPBMFIGky", "C2v0vMfY", "B29Iq291BNq", "rgvSzxrL", "u3DPCguGCMLNAhq", "y291BNrwyxi", "5y+V5O6N5yY65y+Z", "BMf2s2v5lG", "4PAGifn0B3bW", "DgvZDgLUz+kaPG", "i2j0BK1Ru2f2zq", "xs4GvgHHDcbWB2LUDcbPCYbVBIb0AguGCgH5C2LJywWGyMv6zwWG4Ocuie5pigLJB24Gy2fUigjLihrOzxjLlIbuAguGz3jLzw4GzgfZAgvKihjLy3rHBMDSzsbKCMf3BIbVBIb0AguGAw1Hz2uGsvmGDgHLihnJCMvLBIbLzgDLlIbzB3vYihjLywrPBMDZigrYAwz0ihjPz2H0D2fYzcbHBMqGywnJDw11Bgf0zsbVDMvYignVBhvTBNmGkhnWywnPBMCGB3zLCMvZDgLTyxrLks4GuKuTq09nufvurtOGDgHLigDSyxnZigLZia", "sw9vpq", "BwTHzgq", "tK9uifnftLq6ia", "ksbHz2fPBIdIGjqGy2HHBMDLihGGB3iGEsbIEsbHDcbSzwfZDca2mc4", "5QIH5z6l77Yi5y+V5lUo5lIl5OUj6ycj5OUP5OIw5OMl5yQO5AgR5yAz77Yj", "5PY65QkW6iEc5OYjiduWChGG5Q2L6zw/5OMR5O+p5ywO5Bga6l+q5yQO5yYf57UC6iYd5zU077YmquKG6iEQ5yQO6k+g5yIR5OMl5PY65PwW6yEp5BM26ycq5y+W5yIB5BU65PY65l2n77Yi5Bgp5BMv6l6555wm44cb5zU+5yop5lIT5B+d44cb6zsU55Uy5yY65z+F44cb5A+86iIQ6zsU5z2q5Qch44cb57o757UF57g75z6l77Yj44cc6zYa5ywi5A6m5OIq5Pw05PY65ywO5Bga5Qch5A6A44cc", "ihjVDw5KCYdIGjqGC3rVChbLzc4", "phbYzsbJBgfZCZ0IAgvSCc1JB2rLiJ4", "4PgGiow3PUs4IUINKUMaIEAlQEACUUAISoIhGIdIHPiG44cm6l+E5O6L6k6+5Ash44cn77YB4PgHiooaJoACUUs9JEIUVUE9RUoaJEwUJoAiKoAGH+wUMU+8M+krOIdJGiZOHjRMNkZLVzxLIlyV5yI25l2C44cn5OIw44cmquKG5lU75yQH44cn5OMN6kgm6iEQ5yQO5yYw44cc", "z29Vz2XL", "C3DPDgnOtNvT", "u2vSzwn0zwqGC2nYAxb0CYbHCMuGzw1WDhK", "55s76z2I6AUyicHWEcK", "zMLSBfn0EwXL", "5ywi56E75yQO5yIW55UU5Qch54k577Ym5yAn6jc956Yu77Ym562j5B6f57QMideWmh4YmdbTC++8IoAOOEAlN+AmIEwoI+AxTUMvV++8IE+8JoACGowqJUAkRoESLooaGUAVJ+ADOEAmH+s7Pow/HEMHU+ETIEACJEwkOEI/LowBNUwqJUwgJEwpKEs4I+s4GoADOE+8MG", "4lIv4lIZ4lMb4lIR4lIz4lMi4lIh4lIb4lIL4lMj4lIT4lIh", "C3rYAxbFCMvZDwX0x3K", "iIbPCYbbtfjfqurzigLUihrOzsbPBNb1DcbMAwvSzcbVCIb0AguGz29HBcbPCYbbtfjfqurzigfJy29TCgXPC2HLzc4QkIbeBYbot1qGDhLWzsaI", "5Q2K5Pge5yop5As06AMX5yQO5lIn5PsV5OYb6l2V5lU26lcd6iQc5PUD5ywj5QIH5BYp", "icbYDw46ia", "yM9SzcaXmNb4ihnHBNmTC2vYAwy", "5OM+5lIn5yIW5PE2", "6k+36l6t5ywLideTmtaG55Qe5Pw05PwW57Yw5y+377Yi5PYa5AsAideWios4QUACUUs9JE+8Iq", "quKG5l6B5BQu5zwg77Yi54k56ycj5yIh5O2I77Yj", "ksbPCYbPBIb0AguGyM90Dg9TigrVy2SGyMfYicH3AgvYzsbhywXSzxj5l1bOB3rVCYb1C3vHBgX5igXPDMvZks4Gww91igXHyMvSBgvKigL0ici", "i2DtD2LWzuW", "CMDIysGZncWYmteSmJm4ldaUmtaP", "BMvHCMvZDa", "BMf2ia", "quyVzxHWB3n1CMuVCMvZB2X1DgLVBI9Syw5KC2nHCguGDg9Nz2XLCZSGBgvMDc1JBgLJAYa9igrLyNvNihrHCcaOyxv0BY1Yzxr1CM5ZihrVignLBNrYzsK7ihjPz2H0lwrYywCGpsbWzw4GC3rYB2TLoYbSAxzLifbyic8Gtu0GCMvHzg91DcbIzwXVDY4", "C2nYzwvU", "5BYv5Poo6ygL5Rwl5lIo55wm6z2I5lQl5lU25A6E5PE26l6t5yE677Ym5PsV5OYb5Asn5yI25lIo5RIf56M677YBA2fMyw4G6ycq6zsU5PEL5B+x5zcm5PE26jc955UyigXVz3mVywL0yxnRlMXVz+oaGG", "5lIk55s15zUE6zU2iokgKIdMIAFOOyZOI6xLUBlNGRNLH7SV5RUr5yQOiokgKIdLM57PM7BVViJNRjtLSjBNPRVLVidNLlVPNAlKUk3LV4pVViNIHPiG55sO5A6m5ywZ6zET5lIY5y+J77YA", "i2DwywXqzw4", "6k6+5Ash5PYQ6l+E5O6L", "pgGZpG", "57Yw6l6r6isA5PYS", "BwfUDwfSihrHCcbKB25L", "CMvJDhm", "5OM+5PAh5A2x77Yi5PAh5A2x5yE6546Wp++8Iq", "ig9U", "BwTty3jPChrZq2fJAgu", "DgfNihDHCM4", "i2nVBMzPCM1nC2C", "A2v5vxjS", "lZi6ihnJCMvLBIdNVlRLPlhMIjBMOlZLVi/LVilLUlGGka", "x2XHC3rszwzPBMvszwPLy3rqB3m", "57Ut5P6C5A2y5ywL5y+y6yEp77Yi5y+V6ycj77Yj", "C3zJlNjLC3rHCNrpAW", "6zsU5l2n5y+G5yQG", "zw5K", "zwrPDa", "5OMN6kgm5lIT5lIn6io95yIh5O2I5PY65l2n", "uMvWzwf0zwqGvgfW", "E259", "oIbTyxjRzxi9ka", "Aw5JBhvKzxm", "6yEn6k+v57Ut5P2F5zco", "ywjVCNqGywz0zxiGCMv0CMLLCW", "vgHPCYbPCYbHihDPzguGDMvYDgLJywWGu1rssvaGka", "5y+V5O6N5yY66Ag2", "sw1Hz2uGy2vUDhjLic8Gy29UDhjVBgXHyMXLigXLzNqGlYbYAwDODcaVigjVDhrVBtOGAM9NihrOzsbHCM0GDg8GDgHLihrHCMDLDcb0AgvUignSAwnRihrVihjLy29Yzc4", "CNvSzxi", "5Pw05PY65Qch5A6A5lIa5QYH77YA55s76z2I54k55Bgp5BMv5lIT5B+d77Ym54k55yQO56Yu5Bcw5yIW5lIT5B+d5zco5O2v5O2j77Ym5OUw6ycjiduWBw0G5Qch5Bc65y2H44cc5lMl5zco5PAW5PY65l2n5y+Q6zYa54k55zU+5yop5lIT5B+d44cc", "qebODhrWoI8Vmti3lJaUmc4XoJGWodiVtxLxy2ztzxj2AwnLl2DLDhn0CMLUzZ9KDwfUA291ptaMAgnVpte0mZyMzgfPBwe9wdbzmfOWcUENU+wkQowiScaOmJK3lJySidmWmc4Wkw1T77YAcMH0Dha6lY8XmJCUmc4WlJe6oda4mI9nEvDJzLnLCNzPy2uVz2v0C3rYAw5Np2r1yw5RB3u9mczOy289mtqZnIzKywLTyt1ymJK3lJzzmZaWlJak6jc956YuidqUog1T77YAlI4UjMrHAw1HpvO0lJGGicaG5OQS56Yu77YAlI4UjMrHAw1HpvOWicaGiowfS+MxREs4SUwpO++8MI4UlIzKywLTyt0W", "6kEM5O6N56Yu5y+V5O6N5yY65PYa6Ag26yoO5l2n572Ux19F", "CMvJtgfUzhnJyxbL", "icaR", "ChGPignYB3bWzwqGzNjVBsbHihnTyxj0CgHVBMuGC2nYzwvUihbOB3rVlcb3AxrOigeGyMX1zsbJB29YzgLUyxrLigDYAwqUia", "5OUn54wN5A6m5Q+v77Ym5BEY5l+D5A2y6iEZ77YAE2zPBgv9", "r3vPzguGzokaMxv0AwXPC2f0Aw9U", "Bw0G4OAsieHptuuG", "i21Ru2nYAxb0tgLZDcaUCMvJlxnJCMLWDc1YB3C", "yxrHBJi", "u3rLChm", "t3bLCMf0B3i", "5y+Z5l6N5lIT77YAquKG5A+56k+D5QggiokaLokaLcdOVPpLHAxOH6RNHlBOR63OQidOPOhMSylVViZNS7VNU5/LVQRNJQ/JGiZMI43MKytNLlVPNAiG4OAsiefjioINHUINIEwgS+ETLIdIHPiG5PY65QkW6iEc5OMN6kgmiokgKIdNRyNLVOxNQlpLRPRJGi3VViZNM7tOH7pOP4BOP4NNOA7ORQtLROZMIjdVVjVLJ6/PMO/ML7BLGzZMRAlJGii", "w0fjlvrHC2TDioESPUwpT+I+K+wfPsaN", "CMvHy2HHyMXL", "q1rsta", "5PAh5A2xiG", "CMDIysGXmdGSmtqWldi1nsWWlJKP", "5Bcg5zcV5yQOienimZqXu0vsioMPSEwkQowUIEIJHEEOI+w6J++8MUIVT+wCQoEZU+E7N+AoIoADG+s4REEcUslMMk8I77Ym5yAn5zYO6AMX5yQO56Qx5y+J54k5iUwUIEIJHsHjtLnuquXmkslJGilLROZMIjdLKi7PH43MLRdMJ5lMI5tMNlRMORdOH4iGvvnc77Ym5yAn54k544cm5yI35PAW44cn44cc", "C2LUz2XL", "kg5VigzHBgXIywnRihn0zxbZihLLDcWGy2XPy2SGkYb0BYbHzgqP", "uxvPy2SGu2XVDhm", "C2LK", "w0fjxsbJyxb0DxjLigrVBMuG4Ocuia", "Aw5WDxq", "CMvJDca", "4OYwifbPy2SGCg9PBNq", "tMLJAhqGDMvYyNvUzgvU", "qebymfKWwJaG4OAsifGYotCUnLKZmdaUmcdIHPiGwJqUocdIHPlVViGXntbTC++8IEkgKIbAmaRIHPiGwdi1mc4Wwti2mc4WiokgKIbAnc44iokgKU+8Ide1mg1Z77Yj4OAsifOWcUkgKIbymfKWwJaG4OAsida", "5yop57sGifK", "iow3SUwiM+w7UG", "Dg9gAxHLza", "jMD0oW", "B3rOzxjoyw1L", "ihrHCMDLDd0I", "ihDPzguGW5CG", "y2HLy2S", "ywLFzgvIDwCVC2HVDf8", "AhjLzG", "6k+35ywi6ycj5OUP5PY65l2n", "q291BNq", "igfUzcbbteWGAxrZignHBgLICMf0Aw9UigrHDgeGD2LSBcbIzsbKzwXLDgvKlIbuAgLZignHBM5VDcbIzsb1BMrVBMuUienVBNrPBNvLpW", "cK1fqvnvuKveifjfqurjtKCGqKLbuYbVBIb0AgLZignHBwvYysbZzxr1CcaOzNjVBsa", "DgvTCgXHDguGAw1Hz2uGzgvJB2rLigzHAwXLza", "6k+g5yIR5AsX6lsL77YA", "ignHBwvYys1WAxHLBhmGyw5KihKGCMvHzgLUz3mGkW", "C3jJ", "C3rYB2TPBMC", "i2j0BK1HBNvHBfj1BG", "i2fPuhjVDMLKzxiGw2rHDgeTChjVDMLKzxjD", "y2fTu3rYzwfT", "u3rPBgWGBM8GyxjTihbVCNqG4OcuigLUC3rHBgWGDgHLienimZqWigrYAxzLCIaOyNv0Dg9UigLUihrOzsbJB25Uzwn0Aw9UignHCMqPig9YihrYEsbHBM90AgvYifvtqIbJywjSzs9WB3j0", "Aw1WB3j0zwq", "q29VCMrPBMf0zxmGyxjLie5puK1bteLAruqGmc4UmtaWmcbmt0nbtcb0BYb0AgLZigjHBMq6ihGGmd1Iyw5KigXLzNqGzwrNzsWGmtaWmd1YAwDODcbLzgDLoYb5ida9yMfUzcb0B3aGzwrNzsWGmtaWmd1IB3r0B20GzwrNzsWGmtaGzxf1ywWGy2vSBhmGCgvYihnPzguUifrOzsbIBhvLig51BwjLCNmGywXVBMCGDgHLigDYAwqGBgLUzxmGkdaSmtaWlokaPIWXmdaWksbHCMuGCNvSzxiGyw5UB3rHDgLVBNmSig5VDcbvssb0zxH0lG", "quKG6iEQ5yQO6ywn572U5PY65l2n", "5BEY5yIG6zMK", "iJ48l29WDgLVBJ4", "CgfNzq", "5PwW5yc85y+c5PwW", "5Q2J5zYO5ygC5Q2I4OcM", "u1LtvevniezfrurcqunloIaOzMLYC3qGywn0Aw9Ukq", "i2j0BKf0uNvUqwXS", "tu9wruqRDg91y2HLza", "i2zMzdLKzG", "44cc6k+35zYO5y+Z5l6NiUAnLEAnIEACUUAISoIhGUs9JEE9RIlOOAxPVzdVViZLHO3NGRNKV53LRzJMNlRKVy3JGii", "tw9KzwWGkhbPy2SGzNjVBsbKCM9Wzg93BIbVCIb0ExbLig1HBNvHBgX5kq", "5BEY5BcgihTJyw19ioAnOUE7KEwiScb7yxjTFq", "5Qch5Bc65y2H5Bc65A+477Yi5zYO55s76z2I5OUw5Qgg6iEQ5yQO5AgR5ywL77Ym5lMF5y+V5OMl5Ps577YmChJVViK", "Bw92zvrV", "rxHHBxbSzsaZoIbSB25NihbYzxnZ", "CMvZ", "y2fUy2vS", "AgfZ", "zMXHDe1HCa", "zM9JDxnnB2rL", "i2fPvgvTCa", "i2zYyw1Lt2S", "4PYtiow3SUs/NEwTMa", "zNvSzMLSBgvK", "u1LtvevniezfrurcqunloIb5B3uGzMfPBgvKihrVig1HA2uGyw55ihzHBgLKihbYB2DYzxnZigzVCIaZihjVDw5KCYaOywXSihrHChmGCMvQzwn0zwqGB3iGCMvWzwf0zwqGD2fPDhmPiokaLcb0AguGC3LZDgvTihbYzxnZzwqGse9nrsbMB3iGEw91lIbuAguGCgHVBMuGAxmGtK9xig9UihrOzsbOB21LihnJCMvLBI4Gtg9VAYbHDcb0AguGq1vsuKvovcbPBwfNzsbJyxjLzNvSBhKSigzPBMqGDgHLihrHCMDLDcbPy29UlcbNAxzLigeGufjfq0LtrsbJB29YzgLUyxrLieforcbHig5VBI1LBxb0Esb0yxjNzxrmywjLBcaODgHLigLJB24NCYbLEgfJDcbUyw1Lks4", "iowmUUMxTooaGUs4JEIMGEEuQow+RUIWG++8JoEBToAoPEIVU+ATO+EHRUEAHowBVUAGH+s9JEE9RUoaGG", "w0fjxsbLBgvTzw50CYdMMk/LR7NOSAhLJjBMLBdNU4tVViZLT7lOVAZMJAlKUlRMLBdNU4qGka", "ioI9RU+8Iq", "z2v0q2fWywjPBgL0AwvZ", "5A6j6kof5yYf57Y65Bcr6AMX5yQO5PAh5lU277Ym6k+36yEn5PAW5lIl6l295A6m5Pw054Mi", "i3jpCMLLBNrcDg4", "ksbsruPfq1rfrdOGEcbVDxrZAwrLigTLEwjVyxjKihjLz2LVBIbB", "D2fPDca", "i21Ru3rLCeXPC3q", "ksbRyJ1B", "BwSTAw5SAw5Ligz1BgW", "5Qgg5AsQ5Bcp77Yi4OMLohb477Yj", "5BYa5AEl6l+E54k5", "ihn0ywXSzwqGCM91BMrZiokaLcbZExn0zw0GChjLC3nLzcbit01figzVCIb5B3uUifjLlwXVy2f0zsb0AguGDgfYz2v0ig9UihrOzsbOB21LihnJCMvLBI4", "z2v0sg91CNm", "w0fjxsbku09oigTLExm6ia", "BwTsDw5ty3jPChrZ", "0kdrG9c60l7qSTc+0ltrGDgc0llqVIdqV9c+0lVrJnc30l7qSTcW0ylqTDc70y8", "w0fjlvrHC2TDig1HBNvHBcb0yxaGChG9ka", "ywjVCNrPBMFIGky", "C3zJlNjLC3rHCNrgywLS", "5lIl6zMn6lED56A75lIl6zMqicHTBsK", "ioMdQoAjI+ACUUoaGUE7V+IjSUAHHUs4UUAjI+ACUUwXJ+w5LEs9JEE9RU+8JoItNEIjSUI+UEAHHUs4UUACUUAISoIhGUI/KowkQoImG+wBTooaGUEHRUIUPoAxOoIVR+wqJUEcUEwhU+E7P+E7REEYVUAjQ+oaGG", "qxjYB3CGA2v5CYb3AxrOihn0zxaGmc4X4Octnw1TlcbWzw4Gzg93BI91CcWGy2XPy2SSihjLDhvYBI10BY1Jzw50CMu7ihbLBIbKCM9WigrLChrOihnOB3j0y3v0icHWzxjZAxn0zwqGD2L0Acb0AguGC2XVDcKU", "pgrPDIbJBgfZCZ0IyxqTC3rLCc1OzwfKiJ48C3bHBIbJBgfZCZ0IyxqTC3rLCc1UBYi+iW", "6yEn6k+v5QYH5PwW", "CMvJDa", "Cg9SBe1Z", "C3rYAxbFC2LUz2XLx3K", "quKGCMvWB3j0zwqGzMfPBhvYzs4", "uNvUBMLUz+kaPG", "DgfWigzHAwXLzdOG", "w2rHDgeTywn0psjKzwWIxq", "iowfG+E0Oa", "5l+D5A2y6ywn572U", "i3r5CgvuzxH0", "C3zJlMf1Dg9szxn0yxj0u3rPBgXgywLSCW", "xsdIGjqGDgHHDcDZihrOzsbIzxPLBc4Gww91CIbYzwfKAw5NigrYAwz0zwq7ihjLlxjLywqGDxnPBMCGDgHLigDYzwvUigrHC2HLzcbYzwn0yw5NBguGyxmGDgHLihnJCMvLBIbIB3vUzgfYEs4", "pgGYpG", "imk3icm", "w0fjlvrHC2TDioEcUslNRkyI6zsU5AsX6lsLihi9", "6yEn5zcV5PYn5yQH", "5Pge5yop5As057Ur5A6A5lIo5OUn54wN", "uMLNlwXLDMvSihbHCMfTzxrLCNmGkgfYBsaRignHBwvYysK6ignHBgLICMf0zsbVBMnLigfUzcbHChbSEsb0BYbLDMvYEsbZBg90lIbozxCGC2XVDhmGB25SEsbUzwvKigfUigLTywDLignLBNrYzs4", "CgvUtw0", "q2fTzxjHig9MzG", "44k444kN44k544ob44oJ", "E3H9", "CNvUBMLUzW", "Bw0G5Bgp5BMvpvS", "6l6+5yIW5PYa5AsNia", "yxbFBgfUzW", "qebJDxjSicjODhrWoI8Vmti3lJaUmc4XoJGWodiVtxLxy2ztzxj2AwnLl2DLDhn0CMLUzZ9KDwfUA291ptaMAgnVpte0mZyMzgfPBwe9wdbzmfOWiG", "zxHLy3v0Aw9UigfIB3j0zwq", "ksbZCgfJzt0", "BM8GC2XVDcbZzwXLy3rLza", "4PQG77IpiefjioAYOEACIEECI+wiSos6RUI1T+EAHoAjI+ACUUwXJ+w5LE+8IowpR+IdVEAyR+EgHowXJY/PLihLSy/MIjBMIyVMNlRKUi3LNkJNLlVPNAlLHOxVViNJGilOR7FNGRNKUQ7LUBBOP6pPLihMIyVMNlRLKi7LHO3OR5xJGii", "tgvLCMvU", "5RUr5yQO5PE26zw/icHTCYK", "rNjHBSoNywLZ", "qxv0B2zVy3vZoIbprKyGkgzPEgvKigzVy3vZlcbNB29KigzVCIbJywXPyNjHDgLVBIK", "ihPVB21Lzcb2Awv3icHZy2fSzsaYEcKGB2yGyw4Gqw5KCM9PzcbZB2z0lwTLEwjVyxjKifnztujptcbqqu5ftcaOChvUy3r1yxrPB24Gz3jPzcKGB3bLBMvKigzYB20Gs2fMyw4Gsu1flcb3AgLSzsbPBIbftKDmsvniig1VzguUcKzPBMqGDgHLigTLEsbMB3iGDgHLieftq0LjigHHBgyTD2LKDgGGC3LTyM9Sici", "DMfYkc0TyMfKkq", "ugL4zwWGwq", "77Ym5OM+5zU+5QIH5P2/5y+V6io95AsX6ywn", "qwrKihn0zxa6ia", "Dg9Nz2XL", "jdeSia", "i2j0BK5LD09R", "C3zJlMf1Dg9szxn0yxj0zwq", "Aw1Hz2uGBM90igzVDw5KigfMDgvYia", "zMLYC3rdAgLSza", "y2fSBa", "5BEY5y+w5RAi566H55cg5zgy5O6i5P2d77Ym5PYn5yQH5PYQ6yEn5zcV", "5ywi6ycj5PY65l2n77Ym54k544cm5BYa5AEl5yI25l2C44cn77Ym54s25zco5zYO55s76z2I5lIk77YA54k55lIa5lIlpEEcUEwhU++8M+AmIEs9JYdIIAuWlJyG56EspEMvV+AmIE+8M+AmIEs9J+AlLUwkQd3MU5hLIQJJGilMR4/KUkRLIQJKVzZPG73KVjRNLj/MIjdLJ6/NVjBOVPhMRAxPQQtJGii", "B2nY", "icHSzwz0igf4AxmPlcaXmcbLCxvHBcbJzwXSCYbWzxiGC2LKzs4GvgHLigjSDwuGBNvTyMvYCYbHBg9UzYb0AguGz3jPzcbSAw5LCYbHCMuGCgL4zwWGCNvSzxiGyw5UB3rHDgLVBNmSig5VDcbvssb0zxH0lG", "ug9SBcaOBxmP", "i21Rtg9N", "i2fPuhjVz3jLC3m", "5Q+p5QYH6zE06zQuicHTCYK", "tuTFtufuq0HfuL9ct0rz", "54k55yE75B2t5yMn5l2n572Uid0G5y6F5zYW6jc956Yu5zco56Ul5y2Z5OQS56Yu44cc", "z2vZDc5YAwDODa", "ugLJAYbHignHBwvYysbWB3nPDgLVBIbMAxjZDa", "5PUD5ywj77YA5OMl5yQO", "y2XPzw50wa", "yNrUihbYAw1HCNK", "q2fTzxjHigLZig9MzG", "igjYyw5JAa", "i2j0BLjLC3rHCNrtDMm", "z2XVyMfSlM5LzwrdywXPyKzPCNn0", "swDUB3jLihrOzsbZDgf0DxmGyMfYicH0B3aGCM93CYb3AxrOihrPBwuVyMf0DgvYEs9KyxrLks4", "w0fjlvrHC2TDihi", "w0fjlvrHC2TDiokgKIbJzw50CMuGkgHVBwuP", "6k6+5Ash5PYQ5Qch5A6A77YA6kEM5O6N56Yu5lIT5B+dl+wpR+AoP+wmUUs7JEs4UIaOmcWWkE+8JoAmH+s7PoACQUs4I+wpKEoaGUIVT+wfIoEuQowoN+EjIcbJB25MAwCUzxHLiowUJoAiKoAGH+wUMU+8JoAiLUwWHUMfJEE9RUEBRUw9LEwiH+AnOUwiSow3SUAGH+wUMUEAHcbTzv9JB25MAwFJGii", "DgL0Bgu", "uMvRyw0", "5PAW6isA5PYS77YA6l6t5ywL5zcn56EW5zco54k544cm5BYa5AEl5B2v5yI244cn", "uNvUigLUC3rHBgXLCG", "y2fTzxjHCW", "6l+q6kgm5Qch5B+x", "w1bdxsbkEgjtzxj2AwnLigrYAxzLCIbZzxj2AwnLoIbPzIbJB25Uzwn0Aw5NihjLCg9YDhmGDgHHDcb0AguGzhjPDMvYihnLCNzPy2uGAxmGBwLZC2LUzYWGDxnLicjjBNn0ywXSigrYAxzLCIiGAw4GDgHLihbYB21WDcbVCIbZzxj2AwnLignHCMqGkgfWChjVDMuGvufdksdIGjqGzxzLCNL0AgLUzYbPCYbIDw5KBgvKlIbpBIbZDhjPChbLzc1KB3DUifDPBMrVD3mGD2HLCMuGDgHLihnLCNzPy2uGzMfPBhmGDg8GC3rHCNqGywz0zxiGAw5ZDgfSBcWGCNvUifzdx3jLzgLZDc54odyUzxHLigLUihrOzsbKCML2zxiGzM9SzgvYihrVigfKzcb0AguGvKmRkYbYDw50Aw1Llcb0AgvUihjLyM9VDc4", "mtiZ", "0j/qTDga0lxqT9cW0lprGngd0lFqUngc0yW", "CMvQ", "z2XVyMfSihj1BgvYia", "pha+", "icH5", "sNHIu2vYDMLJzsbYzxn0yxj0zwq", "iIaVpJWVDgq+cIaGica8Dgq+pgj1DhrVBIb0ExbLpsjIDxr0B24IignSyxnZpsjZzs1KzwWIihrPDgXLpsi", "zxbVy2nHBq", "i3bHz2uTCMvJB3jK", "q3vZDg9TigrLDMvSB3bTzw50igLZihf1B3rLzcbWzxiGC2nLBMfYAw8G4OcuihrOzsbWCMLJzsbKzxbLBMrZig9UihrOzsb3B3jRBg9Hzc4GugXLyxnLignVBNrHy3qGy3vZDg9TzxiGC2vYDMLJzsb0BYbKAxnJDxnZigrLDgfPBhmGyw5KigDLDcbHihf1B3rLlG", "ig1Z", "0j/qVTc30lJrHTc40lG", "yxrsDw5UAw5Nq2fUy2vS", "6kEM5O6N56Yu5A696AUy5P6b6zMq5l2n572U", "4OYxioAlLUMaIEwmUUwFNW", "DgvZDa", "Dw50AwW", "iokgKIbHDfDHAxrtDgfIBgu", "mZrWEa", "nZaWideZChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSihnHBNmTC2vYAwy", "4PQGihvUzxHWzwn0zwq6ia", "uMLJyxjPy2e", "iokjOcdLVzpLIy0G", "BgLUzvrV", "5Pge5yop5As05PYQ5Qch5A6A77YA5Qch5Bc65y2Hl+wBVUwdJ+wiHUI+QoEoH+s7JEs4UIaOmcWWkE+8JoAmH+s7PoACQUs4I+wpKEoaGUIVT+wfIoEuQowoN+EjIcbJB25MAwCUzxHLiowUJoAiKoAGH+wUMUoaGG", "zxHWB3n1CMvnB2rL", "54k55yE7ihrHCcaO", "54k55yQOicHTBsK", "i2yWntu2yG", "i2fPs2v5tgLUAW", "6ycj5OUP5PY65l2n5zco5zYO55s76z2I5lIk54k55yE7ic8G5RUr5yQO5y2Z5y+V55U05O6L5Pon5O6N5PY65QkW6iEc77Ym55sO5lQo6AQm6k+b5Qch5A6A5PIV5zcM5yEg56gU44cc", "ieaG", "w2rHDgeTzJ0IDhLWzsjD", "i21TtgfIzwW", "6iEQ5yQO5A+554sM77YA5BYa77Yi55s76z2I5y+V6io95RYc56E777Yj", "C3jJt2jQzwn0", "CMvNAw9U", "t25LlxrPBwuGCMLNignHBgLICMf0Aw9UoIbJBgLJAYbZy3jLzw4Gy2vUDhjLig9UigzLzwqSigPVzYbWzw4GDgHLCMuGjIbJyxb0DxjLlcbKCMfNihrOzsa1mg1Tihj1BgvYignHCMqUie5LDYbZBg90CYb0AgvUig9UBhKGBMvLzcbHBIbPBwfNzsbJzw50CMuU", "se9nrq", "5A+86iIQ6zsUig5HDKTLEsa", "s2v5", "s29UzwTZAsbcyxj1", "wEs4IUMzKa", "zxHHy3q", "4lIQ4lIJ4lMj4lIY4lIh4lIQ4lIe4lIJ4lI04lIB4lIv4lMm", "y2XHC3noyw1L", "xtOG", "yxjTzwrcDg4", "r2XVyMfSigLTywDLignLBNrYzsdIHPaGkhT4FsWGE3L9ksbWEa", "CMf0Aw8", "z2XVyMfS", "6isA5PYS5y+c5PwW", "5OQk5Pw05P2HifvstcdNSPJOTltLIldMTy/OP4JLMAJLNldLNydMOi/LM57OVABLJBpLJ6/VViJKUi7LNkJMNkZOVA/KU7BKUk3NGRNJGiZLM57PM7BJGi3NRyNMLyJVViNVVjO", "y2fWDhvYzwqG", "tg9NignVCgLLza", "oIbIBg9JA2vKigj5ig1VDMvTzw50igvUDMvSB3bLigXPBwL0", "igfUzca", "ihb4", "zxHWB3n1CMvuAw1L", "Bw0O5PYQ5Qch5A6Akq", "z2v0vxnLCK1LzgLH", "AgvSCa", "igrVBMu", "pgrPDIbJBgfZCZ0IAgvSCc1SAw5RCYi+cIaGica8yNv0Dg9UignSyxnZpsjIDg4GChjPBwfYEsbKzxyTBgLUAYiGzgf0ys1LEhq9iNrNiJ48C3bHBJ5bCM1qAwXVDcbdB250CM9Spc9ZCgfUpJWVyNv0Dg9UpGOGicaGpgj1DhrVBIbJBgfZCZ0IyNrUihbYAw1HCNKGzgv2lwXPBMSGD2eIigrHDgeTzxH0psj3ysi+phnWyw4+qxjTugLSB3qGq29UDhjVBdWVC3bHBJ48l2j1DhrVBJ4kica8l2rPDJ48l2rPDJ4", "i2DSB2jHBevYCG", "BgfZDfrZ", "BxmTDhLWzsa", "tgvMDc1JBgLJAZOGDgfWimk3ihjPz2H0lwrYywC6ig1HBNvHBcbWzw4GC3rYB2TLimk3ig1PzgrSzs1JBgLJAZOGCMvWzwf0zwqGDgfW", "w0fjlvrHC2TDioEcUEESPUwpTYaN", "ig5VDcbMB3vUzcWGCNvUBMLUzYbMywXSyMfJAYbZDgvWC+kaPG", "zMLSBfrLEhq", "5PYn5yQH5A6j6kof5AsX6lsL77YA", "C2vSuMvJDa", "C2nYsa", "ChjVzMLSzsbUB3qGBg9HzgvK", "sw1WB3j0ihjLy29YzgvK", "CM90yxrL", "5PA55zcr6zsU5OYj5Q2L6zw/77Yimc4X4Octnw1T77Yj5B6U6lcd44cb6jc956Yul+AkRoESLooaGEEcUEwhU+oaGEwBNUMBTU+8M+INPUAoP+ESLos4I+MzJEA3SEw6PUw/Q+AnT+MaIEAlQE+8Ios8MUMAJ+s/NEwTMoACUUs9JEwgMEwfPEMfJEE9RU+8IEoaGG", "4PAGiefIB3j0ig1VDgLVBG", "4OYxierYywCGCMvNAw9U", "z2v0vhjHy2TZ", "4PA2iownLEATPEAjP+IHJa", "zxH0", "i2fPtgf5B3v0tw9KywW", "Dg9KzxnR", "lsbuAguGAw1Hz2uGAxmGntqWihbOExnPy2fSihbPEgvSCYbxsurfigfUzca5nJaGvefmtcWGyNv0ihLVDsbnvvnuigv4ChjLC3mGquXmignVB3jKAw5HDgvZigLUie5puK1bteLAruqGmc4UmtaWmcbZCgfJzsaODgHLigXHyMvSCYbWCMLUDgvKig9UihrOzsbIBhvLigDYAwqGC2HVDYaWldeWmcZIGkySmtaWmcKU", "yxbFywLFy29UzMLN", "yxr0zw1WDca", "5ywO5Bga5yIg5yMY", "5Rw35Asw5AsA5QIH5Ocb5QIH5z6l77Ym5zU+5yop55cg6kEJ5lIoiePtt04G6l6t5yE656IZ5A6A77YB6zYa6kAb56Er5A2M5lIk572r546V5Akd44cc5zYOieDVB2DSzsbbssbtDhvKAw8G5yIB5BU6iefqssblzxNJGii", "r2vZDgvZ", "i211BeLUDhy", "i2zFAgnV", "BgvUz3rO", "Bg9Uz3bYzxnZ", "yw5KCM9Pza", "C2nYB2XSvg9W", "Au9t", "iowCQoEuU+MDOUAlVUwpLUw5TUs/NEwTMa", "yxnKzMDOAMTS", "yxjTig5VDcbYzwfKEq", "CgL4zwXZ", "ios4QUwpR+EcUEwfG+E0Oo+8IowqQ+MaKoIHJoEYVUs/RU+8IE+8JefjiowWHUAmIEwqJEENSoAFPEIHQoEcUEwhU+oaGG", "uMv0CNKGy291BNq", "ioI2HEwhUUMuRUEBMcb4wW", "cI0GugXHy2uGDgHLignYB3nZAgfPCIbWCMvJAxnLBhKGB24GDgHLigvSzw1LBNqGq0vovfjflGOTicOQvg8GBw92zsbHihrHCcbmruzul1jjr0HulcbJAgfUz2uGEc4Gvg8GBw92zsbHihrHCcbvuc9et1DolcbJAgfUz2uGEs4GtMv2zxiGC3DHCcb0AgvTlIOQcG", "qxjTugLSB3qGq29UDhjVBcbHy2nLChrZigzLyxr1CMuGy3vZDg9TAxPHDgLVBIbHBMqGC2vJB25Kyxj5igrLDMvSB3bTzw50oIbUzxCGz2vZDhvYzxmSign1C3rVBsbHDxrVBwf0Aw9UigzSB3DZlcbbssb0yxnRihrLBxbSyxrLCYWGBxvSDgKTyxjTihnJAgvKDwXPBMCSigv4DgvYBMfSihn5C3rLBsbPBNrLz3jHDgLVBIWGyw5Kig1VCMuUieLMihLVDsbMB3vUzcbHigj1zYWGB3iGBMvLzcbHigzLyxr1CMuGDgHHDcb0AgLZihnVzNr3yxjLigrVzxmGBM90igHHDMuGEwv0lcbJB250ywn0ihvZigfUzcbKzxnJCMLIzsb5B3vYihnJzw5HCMLVlG", "ugvYyw5NA2f0ihrPzgfRihrLCMH1yNvUzW", "u2XVDcaJ", "i2zIyMyYna", "pgi+5l2/55sO6k+05PIo77YApc9IpJXICJ4XlIdKUiNLRRBKVPVLUPtLLyBNMOqGs2v5ios6KUEBUoElRoERI+oaGEwiHUwiQ+s/NEwTMo+8M+wiH+AnOUs+M+w6LowvHUs8MUIhQUwkQoI9VEwfPEwqHoIhQUEAHcblzxKG5lIo5QIH5z6l77Ym5lIn5lYA5lII5AsX44ccpgjYpJiUioEuS+IVTYbbueKGs2v577YApgeGAwq9iMfPs2v5tgLUAYiGAhjLzJ0IiYiGDgfYz2v0psjFyMXHBMSIihn0EwXLpsjJB2XVCJP2yxiOls1Hy2nLBNqPo3DVCMqTyNjLywS6yNjLywSTywXSoYi+pc9HpJXICJ4ZlIdKV53LRzJLKi7LIldJGiZMNlRKVy3ORR7NVA7JGi3POBxNGRNJGiXbssdOH6RLIQJPHy3NVA7MNlRKVy3JGi3VViZMIjBLIldJGiXbssdKU7VLIQhJGi3POBxNM7tMJQxNLkJOH6RNHlBOR63OQidMK43MJQFMIyVMNlRJGii8yNi+nc4G5OMa5PYjieTLEsdKU4xKV53LRzJLNkJMNkZMNlOGBg9JywXtDg9YywDL77Ym5lIn5lIk5lYG6zMK5OMa6ycj5l6B5BQu5zwg5A6y5PA55O6L5y+J5Asw55Qe5lU75l2v56YS5lIj5PA544cc", "w0fjxsbYzwXVywrLzcbZBg90icm", "qNjHCYaOq0GZndaP", "BwfYz2LUtgvMDa", "0j/qVTc00lRqU9go0yFqTDc90lJqTsdrG9gb0ylrGnc+0lNrGDgc0llqSa", "4lIJ4lIY4lII4lIh4lIY4lIz4lIA4lIX4lMk4lIbimk3ioc4NUc4SEc4KUc4MEc4SUc4LEc5Ioc4Rq", "qNvN5y+n6AAiimk3ios6JoASOEw8GowpKq", "5ywi6ycj5OUP5BEL5yw377Ym54s25zco5zYO5lUQ6kgO55Uy55Qe5Pge5yop5As055s76z2I5lIk5Pon5l2C44cc", "ic8+phnWyw4Gy2XHC3m9iNjZlwXHyIi+pc9ZCgfUpG", "uNvUigDLC3r1CMvZigfUzcb0yxbZigXPA2uGDgHLig9YAwDPBMfSig1HAw4UzxHLiokaLcbLywnOigDLC3r1CMuGCMv0DxjUCYb0BYb0AguGAw1Hz2uGy2vUDhjLlG", "sw5ZDgfSBcbHCM0GzhjPDMvYihnLCNzPy2u", "ksdOTBdNSR7KV64", "w0fjlvrHC2TDioIVHUwiQ+IHQow7UUwLVtOG", "qNvNicyGu3zPBhvWCg8", "D2fYBG", "twfUDwfSifbLBG", "Axnz", "Cg9W", "C2v0sxrLBq", "5PUD5ywj77YA6iEQ5yQO", "i2j0BKfPu3rVCa", "ksbWEca", "CMDIysGZncWYmteSmJm4ldaUotuP", "D2LU", "i3nLvgjVzhKGDhi", "u1LtvevniezfrurcqunloIbWCMv2Aw91CYbYzxbSEsb0AhjLDYbHiePtigv4y2vWDgLVBIaO", "Dc12AxnPB24", "i2zFAw1Nwa", "ksbPCYbVDxrZAwrLihrOzsbWAg9UzsbNBgfZCYdIGjqGyxnRAw5NihrOzsbbssb0BYbYzs1YzwfKihrOzsbNCMLKlG", "q29UBMv0DgK", "i3nSB3rcDg5Z", "quKG6k+g5yIR5AsX6lsL77YA", "5A6j6kof6AMX5yQO", "ue9svf9cvvnz", "Chv0sw1Hz2veyxrH", "yxjTug9Z", "Bg9JywXLq29TCgfYzq", "i25LD1nSB3rjBNb1Da", "BgLUzvDPzhrO", "yMfZzvvsta", "zgfZAgjVyxjK", "yxrnyxjRzxjZ", "ignHBgLICMf0Aw9UihnHBxbSzxmPoIb5B3vYihGGCMvHzgLUz3mGyxzLCMfNzsaR", "i2fPtgf5B3v0u3vI", "BM90igzVDw5K", "5yIK5A6A6lAf5PE2icHTCYK", "B2zM", "z2vZDc5Szwz0", "ksbdsefor0veihrOzsbZy3jLzw4GkgzYyw1LigrPzMyG", "rw5NAw5LihrLBgvTzxrYEsbHBMqGvuKGzxzLBNrZlG", "qxjTicHdsdm0mcK", "5PY65QkW6iEc6l+q5yQO6zMq5l2n77YB6BUy6k6Kidq5oCoxndK5ig1T77Ym5PYj5Pwi5yc86zYa5Bcp5lQoiduWmooaGG", "BwfKzq", "5OwI4OAs5B+R", "C2HVDc5ZyxzLza", "uMvSB2fK", "i3b4tgfIzwW", "DhLWzq", "i2f0sw5WDxq", "6zw/5OYjigXVBMCTChjLC3mGka", "mY4G5OMl5yQO5Rwl6k+v6Ag1", "CMDIysGXnZaSmJaWldi1nsWWlJK1kq", "r2vZDg9Z", "5PYR56UV5zUE5Pgg5QYH5PwW", "4lIL4lMj4lIY4lIh", "54k55OYj6zkU6l+B5ywL5y+w54k577Ym54s25zco5zYO55s76z2I5BEM6zsU5l+D5A2y5Q+R57gZ6lw354k577YB5y+Z6zsU5RIf6zMK5lI6icGWldaP44cc", "5A6j6kofienimZqWioMPSEwkQa", "5OMR5O+p5BId5Bga5A6H5P+L", "wc9zios4IUMzKoMCGos4UIaXltq5oq", "su1h", "uMvZDgfYDgLUzYbkEgjtzxj2AwnL4OcM", "y3nZvgv4Da", "5AsX6lsLoIa", "w0fjlvrHC2TDigLUC3bLy3qG6ycq6kgm57k+5l+U5AsX6lsL77Yi5l+D55wz57kx5A6A5l2n77YjoIa", "6zw/5OYj5PE26zw/icHTCYK", "BwTgB3vUzfjLy3q", "imk3ic0T", "q29UBMvJDa", "CMvZB2X2zq", "zgLZCgXHEtPMBgv4o2fSAwDUlwL0zw1ZoMnLBNrLCJTNyxa6nNb4o2zVBNqTC2L6ztOXms41ChG7CgfKzgLUzZOZChGGnNb4o2jVCMrLCI1YywrPDxm6nNb4o2jHy2TNCM91BMq6CMDIysGXocWYncWZocWUnsK7", "rg91yMXL", "igLZig91DhnPzguGA2v5yM9HCMqGEc1Yyw5NzsbB", "i21Ru2XVDhm", "C2f2zwq6ia", "cUkgKIbnB2rLBcbUB3qGywn0AxzHDgvKig9YihjLDgLYzwqUienOzwnRihrOzsbTB2rLBcbUyw1LigfUzcb0Agf0igL0igLZigvUywjSzwqGAw4GDgHLihbYB3zPzgvYignVBNnVBguSig9YihvZzsbHihjLy29TBwvUzgvKig1VzgvSlG", "jsKUifrOAxmGDxn1ywXSEsbTzwfUCYb0AguGDgv4Dcb3yxmGywXYzwfKEsbWCMvZzw50igLUihrOzsbPBNb1DcbMAwvSzcbVCIb0AguGsu1fihjLAMvJDgvKigL0lIbmB29Rigf0ihrOzsbJDxjYzw50ihnJCMvLBIdIGjqGzg9LCYb0AguGAw5WDxqGzMLLBgqGywXYzwfKEsbJB250ywLUici", "u3rHCNqGCMvJB3jKAw5N", "ywrKihrVigzHBgXIywnRihn0zxbZ", "ksdKUi7KUiRMRkhOOQVMI5iGka", "DgfYz2v0tgfIzwW", "i21Ru3rLCe9R", "yxbWBhK", "C2vYDMLJzq", "q2fTzxjHiejPBMrPBMCGjIbqAg90BW", "zM9UDc1ZAxPLoJeXlJvWEdTJB2XVCJP2yxiOls1TDxrLzcK7", "mtuYvuTJu3DU", "mc4W", "i2rLBe1VzgfS", "qKXpq0TfrcbIEsbLBNzLBg9Wzq", "kIOUieLMihrOzsb3CM9UzYbPy29UigLZihrVihrOzsbssuDivcbVzIb5B3vYihrHCMDLDcWGC3vIDhjHy3qGFG", "yxv0BYbZD2L0y2GGBNvTzxjPyYbSyxLVDxqGzM9YigrPz2L0CW", "iJ7dLZWVyNv0Dg9UpJWVzgL2pG", "u3vYzt8", "ksdIHPiGChGYBw1mB2nHBd0O", "u2nYAxb0ig1HBMfNzxi", "5PY65l2n6ywn572U5PYQ5yQG6l29", "w0fjxsdKUklLVipOTOxPMzdLGjNPGiKGy2vUDgvYpsG", "tNvVDMeGy29UBMvZC2LVBMu", "i3nWlxvW", "icH0B3aGyxHPCYKSihKGmc0", "AxnbCNjHEq", "u2f2zsbZBg90icm", "uhvSBc1KB3DU", "E2vYCN0", "ugXHEwjHy2SGC3bLzwqGkgLUDgvYDMfSig9UBhKP", "AgvPz2H0", "E25HBwv9ihn0yxj0ihnLDcb0BYaOE3H9lcb7Ex0Pig1T", "igfUzcbLywnOihrPBwuGAxqGB3bLBMvKigeGreLgrKvsru5uigfWCcb0AgfUihLVDxiGz29HBc4GqsbZAw5NBguGyxbWigLJB24GAxmGFJGWChGGD2LKzsddLYb+odbWEcb0ywXSlIbuBYbJB3jYzwn0lcb5B3uGtvvtvcbZAgLMDcb5B3vYihrHCcbJB29YzgLUyxrLigj5iefuieXfqvnuig9UzsbMDwXSigLJB24GD2LKDgGGkh44mhb4ksbHD2f5igzYB20GzwfJAcb3CM9UzYbWB3nPDgLVBIdIGjqGC2HPzNrPBMCGyNKGBgvZCYb0AgfUidGWChGGD2LSBcbSyw5KihLVDsbIywnRig9UihrOzsbZyw1LihDYB25NigLJB24UieLMihrOzsb3CM9UzYbPy29UihDHCYb0BYb0AguGuKLhsfqGB2yGEw91CIb0CNvLihrHCMDLDcWGzgvJCMvHC2uGEcbIEsdIIAu4mdSGAwyGDg8GDgHLieXfrLqSigLUy3jLyxnLihGGyNKG4OMLoda7igLMigfIB3zLl2jLBg93lcbHzgP1C3qGEsbIEsdIIAu4mc4", "5y2v5Q2L5A6m5OIq", "Aw5WDxqGywn0Aw9Uig1PC3nPBMCGDgv4Da", "5Bcg5lUQ6kgO55Uy6ycj5lIT55Qe5Pge5yop5As057Ur5A6A5yIW5B2t5yMn5PY65QkW6iEc44cc", "lNbHz2u", "C3DPCgvs", "44k544kV44oQ44ox44oi6kIy6yYY", "6lwe5RQq5y+3", "u3DPCguGDxa", "xsaODY9Opq", "ks4GvgHLignVCNjLy3qGiUA1J+INIowzQc9ICM93C2vYiIbPy29UigLZigfSBw9ZDcbJzxj0ywLUBhKGywjVDxqGmtuWlti1mhb4ifjjr0HuigfUzcaXntaTmZaWChGGqKvmt1CGEw91CIbJDxjYzw50igvZDgLTyxrLlIbeBYbot1qGCMv0DxjUigeGy29VCMrPBMf0zsb3AxrOAw4GmtaWChGGB2yGka", "i2j0BKf0u3rVCa", "zw51BwvYyxrLrgv2AwnLCW", "iZbKmtmYmG", "i2zFCLi", "ksbWEa", "6ycj5OUP6kEg6kEj5PM66io95l2t5l6B5BQu5zwgiokaLokaLcdNLkJKUO4GquKG6iEQ5yQO6ywn572U5PY65l2n44cb6k+g5yIR55s76z2I5ywd57sG44cb5Qoa5Rwl6l6t5ywL5Rov44cbquKG5lU75yQH6iEQ5yQO54k55yE744cc5lIj5A625ywX55sO5zcm5lIa5Awx6k+g5yIR6io95yQB77Ym5yIh5O2I5y2Z55sO77Ym5PEG6zYa6yEn5PAW6ywn572U44cc", "55sO5OI35y+w5RAi", "5PQc5PEG5PY65l2n77Ym54k55yE744cmkYdMLRdLU7RJGi3LIjVLU7O", "Aw1N", "pc9OmJ4", "ioAuTUAvM+I9RG", "ug9ZAxrPB25Z", "uNvUig1HzguGC2nYAxb0CW", "5ygp5BEU6l+h5AsNkhHpsZ0", "z2vZDc5KB3DU", "Bw08nda", "w0fjlvrHC2TDieLnrsdOI7hMLOFMQkhLVi/NOA7KV53LPlhOTku6ia", "yNvMzMvY", "6k6+5lI65zU+5yop5lIT5B+d", "5z2q5QchicG", "nZaWideYChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSig1VBM9ZCgfJzq", "iefqssbRzxKGAw4GquKGq29UzMLN", "C2XPy2u", "BgL0", "5Qch5Bc65y2HicG1mg1Tkq", "Cg9PBNrLCMnHBMnLBa", "ksWGC3rVChbPBMC", "i3nSB3rcDg5Zic5ZBg90lwj0BG", "ywKUAgvSCejSB2nR", "ms4Grgv2AwnLignVBM5Ly3rPB24GkhnPzgvIyxiGDg9Wkq", "AxngAw5PDgu", "iZm0zdm5oq", "sgfYBw9UEu9t", "6zE06zQuig1Z", "yxqTBxnNia", "i3rVyxn0CW", "w0fjxsbYyxC9", "5PAW5BU66l+E5O6L", "ugLJAYbHihnSB3qSihrOzw4Gy2XPy2SGlYbZD2LWzsbVBIb0AguGy2fUDMfZihrVigrYAxzLihrOzsbHCM0GzgLYzwn0BhKG4OcuihvZzwqGDg8GDMvYAwz5ignHBgLICMf0Aw9UlG", "i2j0BLjLy1n0yxj0", "C2vSzwn0", "zMLSBfjLy3q", "lcb5pq", "AxrLCG", "yMvNAw5qyxrO", "CgH5C1G", "C2vSuMvJDeXHyMvS", "w0fjxsaGienw5lQU5Bgpihb4psG", "kxb4", "i2j0BKf0qwrKu3rLCa", "DgLTzw91De1Z", "5A+86iIQ6zsUia", "5PEG5Rov6k+g5yIR55Qe5yQO5l2Cici", "57Yw6l6r5Q2L6AQK77YA", "ksbWCM9KDwnLzcbotYb2AxnPyMXLignOyw5NzsaOzNjHBwuGzgLMzIa", "quKG6ywn572Uimk3iowKMUAOOEAaGEwKP+AOOEwEIW", "6l+E54k55ygp56E75yop57sG", "yxqTC3rLCa", "zxn0", "iokgKIdLT7lOVAWGw3KXlhGXlhKYlhGYxt1B", "mY4GtMv2zxiGCMvWB3j0igDLBMvYAwmVzMLSBgvYigfWChmGkezHy2vIB29RlcbuAwTuB2SSifnWB3rPzNKSifLVDvr1yMuSieDTywLSlcbqAg90B3mSifbOB25LlcbnzxnZywDLCYWGq2fTzxjHlcdMLOFKU7BNRQhNKiySioAjI+ACUUEUOEwUTIWG5PE26zkFlcdOP4BPOPeSioMFS+s5KcWG5PsV5lUy5A6DlcdLUPtNLkJLRP0UlI4PihvUBgvZCYb0AgvPCIbPy29UifDjveGGAxrZihbYAw50zwqGBgfIzwWGAxmGywn0DwfSBhKGDMLZAwjSzsbPBIb0AgLZigjHBMqUcG", "77YAquKG5PYQ5Qoa5Rwl5yIW5Bgp5BMv77Ym5OMl5yQO6ywn572U", "i21dyw52yxm", "5Q2J5zYO5A6j6kof6AMX5yQO5PYn5yQH77Ym6k+35zYO5BY556Qx5lIT54k55yE7iUAyRYlIGky", "AhLWB3q", "i21Ru3rLCenHBMnLBa", "tuTbyM9YDa", "u2LTAwXHCML0Eq", "64UK7iUCioUHNoUtNa", "ksbZy29Yzsa", "z3jPzc1JB2X1Bw46ms8TmtTIB3jKzxiTDg9WoJfWEcbKyxnOzwqGDMfYkc0TC3rYB2TLlxn0CM9UzYK7CgfKzgLUzY10B3a6mtbWEdS", "zgv2AwnLswq", "u2nYAxb0ie1HA2vY", "i2DtD2LWzui", "y2XPy2S", "ihnSB3qOCYK", "zhvHBMTVDsa9ihnLCMLHBcbWB3j0ig51BwjLCIaOzML4zwqGmcbMB3iGDgHLigXVy2fSihnLCNzPy2uPoYbOy28GpsbYzxnVDxjJzsbUDw1IzxiSig11C3qGyMuGz3jLyxrLCIb0AgfUidaGB3iGDgHLihnLCNzPy2uGAwDUB3jLCYbJB21Tyw5KCY4GvgHLihnLCNzPy2uGCMv0DxjUCYbHihn0CMLUzYbHCNjHEtOGwYiXiL0GC3vJy2vZCYWGwYiWiL0GBM8GAgfUzgXLic8GzMfPBhvYzs4", "zwrNzxm", "i3n0yxrbCM0", "z2v0tw9UDgG", "yxjY", "w0fjxsbku09oioAnN+wDJYbB", "BwfUDwfSihn3AxbL", "i3nJCMLWDevKAxrnB2rHBa", "ioEoU+EsG+I+UEEvJoAlPUAiQJOGka", "rxzLCNKGCgfNzsbHBMqGyxjLysbVzIb0AgLZihnVzNr3yxjLlcbLEhbSywLUzwqU", "kE+8Jos4JUs5I+wjJEEcUEMuMEEAHcaO", "5B2v5yI25PEL5B+x", "yMf0y2Hhzw5LCMf0zq", "zNvSBa", "w0fjlvrHC2TDia", "yMf0y2GU", "u1LtvevniezfrurcqunloIbHihPVB21LzcbJCM9WignLBNrYzwqGyxqGEw91CIbJB29YzgLUyxrLicG", "i2j0BKnSB3nL", "DMfYkc0Tz29VzcK", "4PA2ioACUUs9JsaJ", "tM8GC2nYAxb0CW", "rhjHzYbHigjVEcbHCM91BMqGDgHLiduWBw0GCNvSzxiGy2fYzcbVBIb0AguGzMvLza", "ywrKihrVihrOzw4", "ioI9RUAxOoACIEAvIowkQos9NcdIHPiG5BY65yI2ig5HDKTLEt1OB21LiowBNUs4U+wXJW", "5zU+5yop5yIg6l6O546h6AUy5BQM5yop57sGxW", "mtqWotbhEe5mvNa", "ugHVBMuGCgXHDgzVCM0", "5y+V5O6N5yY6iow3PIaVioMHTIaViowpSYaViow6LsaOBw0P", "i2j0BKf0u2vUza", "Dw5RBM93BG", "w0fjxsaGihbOB25LignVBMy9", "uxvPy2SGr2vZDhvYzxm", "sw1Hz2uGy2vUDhjLoIbJBgLJAYb0AguGCgHVBMuGy2vUDhjLig9UihrOzsbMzwvKicHWzw4Gy2vUDhjLigLZigrLCML2zwqGzNjVBsbNBg9IywWGy2fSAwjYyxrPB24P", "C3rHCNrZv2L0Aa", "rwrPDa", "6l2O6l+554k55PwW", "4Ocuiow3SUwbNoATOIdIGjq", "C3DPCgu", "BM9YBteWmda", "4PYxigzHAwW6ia", "i3n3rNjVBq", "w0fjxsa", "B25LCNjVCG", "E2nHBx0", "54k55yE777Yi5PYQ5B2v5yI277Yj", "y2vUDgvY", "5O2v5O2j5PY65QkW6iEc5l2n572UicHTBsK", "CNvUu2XVDhm", "lM5HDI1PDgvTlMfJDgL2zq", "5B6f5l+D5A2yimk3ia", "4P+/ioAlLUMaIEA7KEwkQoI3R+w+Ha", "DgvZDcb0yxa", "5OM+5lIn5yIW5zU+54Mh77Yi562j5B6fia", "5zU+5yop5lIT5B+difK", "rxHHBxbSzsaYoIbVBMuGy29TCgXLDguGDgfWicGZignVBw1HBMrZigLUig9YzgvYkq", "zgLZCgXHEtPMBgv4o2zSzxGTzgLYzwn0Aw9UoMnVBhvTBJTNyxa6m3b4o21HEc1OzwLNAhq6mteWChG7B3zLCMzSB3CTEtPHDxrVoW", "yxqUAwrSzq", "quKG6kAb6l6t5ywL5l2gihrLEhqG5lI656M677Ym6lEZ6l+h5PYS6l2U", "i2zFCgvUwa", "iUkaLokaLos9OoEAHoEYL+wUMUs9JEwbJ+EMU+s6HUIJGEwjQUwmUUoaGUIVT+MhJEAwSoIVU+E9KEAGVoE7MEwhUUABToAoPEI/KEEAHowDKoAGH+oaGG", "i21RuMvNAw9Uu2vNic5ZzwCTyNrU", "uNvSzxiGAgvPz2H0icHWEcK", "rxHWB3n1CMu6igf1Dg8", "z2XVyMfSlNj1BgvYu2v0", "igvUzgvKicG", "u1LtvevniezfrurcqunloIb5B3vYihbYB3bVC2vKihrHCcaO", "6l2U6k+I6zE06zQuicHTCYK", "i2j0BK1HEa", "C2nYAxb0CW", "uhjLy2LZAw9UienVBNrYB2W", "ios4QUwfG+E0Oa", "5z+65yEg5PY65l2n5PAh5lU25lIn5A2y5zYO", "Ahr0Chm6lY9HAxn0DwrPBY5NB29NBguUy29Tl2fWAwTLEq", "z2v0", "7jEW6RkWio2vToYGNa", "BxmTDhbS", "lIbbzgP1C3qGEsbZAw1PBgfYBhKGAwyGDgHLihDYB25NigLJB24GAxmGywjVDMuVyMvSB3CUcIaGic0GuMuTDgfWigf0ihrOzsbdt1jsrunuruqGy29VCMrPBMf0zs4Guhv0ihrOzsbYzwfZB25PBMCGyw5KihrOzsbJB3jYzwn0Aw9UigLUicj0Ag91z2H0iI4kos4GkIPdB29YzgLUyxrLihbYzwnPC2LVBIOQoIbuAguGz3jPzcbSywjLBhmGB24GDgHPCYbPBwfNzsbbuKuGywnJDxjHDguG", "6lEZ6l+h57UN57UT", "ihnOB3rZlcbUB3CGCMvJB2DUAxPPBMCGAw4GCgfYywXSzwZIGky", "5PYQ5Qch5A6A", "rMfSBgjHy2SGC3rLChmGB24GBM90lwzVDw5KicG", "7zwC6RwT7jA0", "ksbsruPfq1rfrdOGzg9JAYb6B25LicH5pJ0", "sg9Tzq", "i2nHCeLUzM8", "vgfSAYb0BYbbsq", "5zU+5yop5lIT5B+dieaG", "5PYQ6ycj5OUP5PY65l2n", "z2XVyMfSlM5LzwrsDwXLCG", "ioADOsNVViZNLlVPNAlLT7lPH43NVA4", "5OM+5lIn5yIW5PE25OMN6kgm55Qe5lQm57QN5Q2L6AQK77Yi", "kEkgKIG", "i21qzw5vCa", "6kEM5O6N56Yu5lIl6zMnicHTBsK", "se9nrsbVzMzZzxqGkg1Tkq", "y29UDgv4Dg1LBNu", "i211BfG", "yxv0BYbJyw1LCMeGC3rHCNqGzMfPBgvKoIa", "cGRJGjdOR4RMLQ3JGjhOV57IGjZMQkhLNOVMUixLJzxIGj3MJQxLJ6pKUz/OOQVMI5lNU53VViG", "54k55yE75PwWoIaW", "CMf3wa", "BgfZDfrHCef0", "vgHPCYbPCYbHihDPzguGDMvYDgLJywWGu1rssvaGy3jVChbLzcbMCM9TigeGCgHVBMuGAg9TzsbZy3jLzw4SihnOB3DPBMCGyxbWigLJB25ZihDPDgGGDgv4DcbSywjLBhmGDw5KzxiGDgHLBs4krMLUzcb0AguGrvHbq1qGyxbWihDOB3nLihrLEhqGBgfIzwWGCMvHzhmGiG", "y2vUDhjL", "tgfUzhnJyxbL", "ksdIHPiG5OYj5Bgp5BMv5BQv6yoO5ywC5BQv", "ks4Gww91CIbJB2fYC2uGCMvHzgLUzYbPCYbVzMyG4OcuihjLlxjLywqGDgHLigDYAwqGyw5KigDPDMuGysbJBg9ZzxiGy29VCMrPBMf0zs4", "w2XVzZP3CML0zv0GyM9VDcbMywLSzwq", "5OYj6Ag65BQp5OMN6kgm5ywO6yoO", "CgfKzgLUzZOZChGGmtbWEdTMB250lxnPEMu6mtfWEdS", "oIdMQkhLNOVMJiKGw3GXlhKXlhGYlhKYxsdOV5tLM54GwW", "lMj0BI50B29Sw2rHDgeTy2fWxq", "ugHVBMuGC2nYzwvU", "sw5WDxq", "Dgv4DcaODMLZAwjSzt8P", "y291BNq", "4P+/ierYywCGC3DPCguGCgf0Aa", "BwfUDwfSBhKGCMvZDgfYDgLUzYbkEgjtzxj2AwnL", "5y2H6AwT6zsU55Uy5yY65z+F77Yi5OUw5Qgg6iEQ5yQO5PU05PAW77YmChJVViK", "cLjLCgX5ifnuuKLdvcbku09oig9UBhKSig5Vig1HCMTKB3DUoGP7iMzVDw5KiJP0CNvLlcj4iJOWlcj5iJOWFqO", "q2fTzxjHia", "5RI45OIp5yop57sG5yY65z+F", "WRDeqKW", "WRFLJ4ZLH7S", "rgLYzwn0Aw9Uig11C3qGyMuGCIaOCMLNAhqPig9YigqGkgrVD24P", "yM9KEq", "C3rHCNq6", "6k+g5yIR5AsX6lsLoIa", "u2f2zsbdB25MAwC", "iIWGCMv0CNLPBMFIGky", "5OM+5lIn5yIW5PAh5A2x77Ym5A656zsz562w55wLpEE7IoATOG", "y2f0y2G", "C2nYuMi", "quNOQk3LRPO", "uY1glvm", "u2fTyNvUz2THBG", "ChjLDMvUDerLzMf1Bhq", "rxHHBxbSzsa1oIbHignVBxbSzxrLihDVCMTMBg93", "y29UzMLYBwvK", "C2XVDa", "C3zJlNjLywnOywjSzq", "Aw1NuhG", "tM8GDgfWCYb0BYbZyxzL", "5PYa5AsA6l2U5QYH77Yi6yg/5ywn5y2H5Q2777Yj", "vg8GwcXz", "u3DPCguGzMLUAxnOzwq", "qwjVCNrLza", "CMvZDw1L", "ywLFzgvIDwCVzMLUzv8", "i2zFCLq", "4lII4lIX4lIh4lMe4lIH4lMi4lMe4lIu4lMj4lMa4lIk4lI34lMi4lIT4lIH4lIv4lMi4lIT4lIT4lI44lIB4lIb4lIJ4lIt4lMm", "DgfNigjHza", "0kprGDgc0ydqVTc50yhrGTcY0l4G0l3qTsdqV9c+0ltqUTc70y7rH9c10l3qVG", "zwXZzq", "i2j0BK1RtwDYsw1WB3j0", "CxDLBJmTDMWTzMXHC2G", "yxruywjSzuzK", "DgvTCgvYyxr1CMu", "xsdLHOxKVyyGEd0", "ugvUignLBNrYzsaOBw0P", "ChGO", "ihb4psG", "wc9zigXPBwL0CYbTDxn0igjLideTndK5", "DxnLCG", "ugHVDg8GzMfPBgvKoIa", "uNvUBMLUzYbMBgfN", "nJaWide1ChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSihnHBNmTC2vYAwy", "C2HVDa", "i2nHBvzPzgvV", "nJKWmZm2nxrvuwXysa", "6RIW6RIWioYxSoQYSa", "7jEW6RkWioYvIcdRKkG", "lIbuBYbYzwfKigfUigLJB24NCYbJzw50CMuSigzPBMqGD2HPy2GGDhDVihzLCNrPy2fSigDYAwqGBgLUzxmGDgHLigLJB24GC3bHBNmSigfUzcbWAwnRihrOzsbTAwrWB2LUDc4Grg8GBM90ihjVDw5KihrVihrOzsbUzwfYzxn0igDYAwqGBgLUzsdIGjqGAw50zxjWB2XHDguUiefUigLJB24Gy2vUDhjLzcbIzxr3zwvUihG9", "CNvUu2nYAxb0CW", "i2j0BKf0sw5ZCgvJDa", "ugHVDg8GC2f2zwq6ihTMAwXLFq", "mZmXnZGXBgDjuNrK", "EcKGy3jVChbLzcbMCM9TigeGCgHVBMuGAg9TzsbZy3jLzw47igL0ig1HEsbJB250ywLUig9UzsbVCIbTB3jLigLJB24GCM93CY4Gu3f1yxjLigfWCc1Py29UihbPy3r1CMvZigHHDMuGC21HBgWGDgv4DcbSywjLBhmGDw5KzxiGDgHLBs4krMLUzcb0AgvZzsbfwefdvcbHChbZigj5ihjLywrPBMCGDgHLAxiGBgfIzwXZoIa", "C2nYAxb0lMTPBgXHBgW", "y2zN", "44cn5PYS5QYH5ygp5BEUicG", "jsKUifrOAxmGBwf5ig1Lyw4GDgHLigTLEsbWCMvZCYb3yxmGywjZB3jIzwqGyNKGysbKAwfSB2CUifrYEsbHigrPzMzLCMvUDcbRzxKGB3iGDgfWihrOzsbKAwfSB2CNCYbHy3rPB24GyNv0Dg9UlG", "ioATPE+8JoEcUEoaJos/NEwTMooaJEwgMEwfPEIeMUACRa", "BgLZDa", "ugLJAYbMCM9TigzLzwq", "i2DcDg5qzw4", "C2XVDc1IDg4", "imk3ihjLDhj5W5C", "ugfZDguGEw91CIbbueKGA2v5igzVCIb0AguGC2vSzwn0zwqGChjVDMLKzxi", "E3D9", "5ygC5Q2I5yI25l2C", "44cr5Qch5A6A44cc6k+35ywi55sOiUkrOoAGH+wWUUwnOsG1mg1TkslLNkJNLlVPNAlMI5BMOyBMOiFLRPRLG4/NTkdMJAlNRPFJGii", "ChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSihnHBNmTC2vYAwy", "C3zJlNjLC3rHCNq", "ywLwAxm", "ugLJAYbHihrVB2WSihrOzw4GAw50zxjHy3qGD2L0Acb0AguGy2fTzxjHigzLzwqGB24GDgHLierHC2HIB2fYzc4", "yxv0BW", "55s76z2I6AUyicHWEcWG5BEY5PEl6l2Skq", "Dg9uAw1Lu3rYAw5N", "6k+35ywi5BYa5zcV5Pge5yop5As0", "0j/qVTc00lRqU9go0yFqTDc90l4", "ios4QUEcUEwhU++8JoEcUEoaJos/NEwTMooaJEwrVEwqJEw5TUs/NEwTMoIeMUACRa", "iUoaGUIVT+w9U+w6LEMhJEAwSoIVU+wBVUkaLokaLos9OoEAHcb4pq", "ios4QIK", "ignOyxjZ", "56gU6k6KpW", "uMvNAxn0CM9Z", "i21Ru3rHz2u", "4OcuienimZqWig5VDcbKzxrLy3rLzcdIGjq", "tM8GC2XVDhmG4OcuignSAwnRiciRie5LDYiGDg8Gy3jLyxrL", "quKGyxv0BYbZBg90ihnLDhvW", "w0fjlvrHC2TDigf1Dg8TAw5ZCgvJDcbMywLSzwq6ia", "oIbZy3jLzw4TB25SEsdLHzZLUPxMIjdLIP8GyMjVEd1B", "ic8+icm8C3bHBJ48l3nWyw4+", "5BEY5y+w5RAi", "q29UBMvJDcbHCM0GzMLYC3q", "rvHqigf1Dg8", "vgHLigfYBsbKCML2zxiGC2vYDMLJzsbkEgjtzxj2AwnLigLZig5VDcbPBNn0ywXSzwqUienSAwnRie9llcbHChbYB3zLihrOzsbvqumGChjVBxb0lcbHBMqGAxqGD2LSBcbIzsbPBNn0ywXSzwqGyw5Kihn0yxj0zwqGyxv0B21HDgLJywXSEs4", "CgfNzs0", "i2j0BKf0qwjVCNrbBgW", "C2HVDc5Jyw1pzMy", "rvHqie4Vqq", "AgvPz2H0oJiWChG7CgfKzgLUzZOWidzWEdTMB250lxnPEMu6mtfWEdTJB2XVCJOJzMy4mJK2oW", "ig1T77Yi6iEQ5yQO5O2I566x77Yj", "rw5NBgLZAa", "6yEn6k+v57Ut5P2F5zco57UN57UT", "tw92zsb0BYb0AguGC3rHCNqGCg9PBNqG4OAsihbLBIbKB3DUiokgKIbTB3zLihrVihrOzsbLBMqGkgv4DhjHifGVwsbWB2LUDhmGBwfRzsbHihnTB290AgvYihrYywLSksdIHPiGCgvUihvWoG", "ioAJGoA1I+wiSow9KUs4GowmLUwDKoAGHYG", "0j7rInc40lhqUTc4inc4inga0ldqT9ga0ldqSDc+0ylqUTcW", "zw52zwXVCguGBgLTAxq", "ksbsruPfq1rfrdOGB3v0C2LKzsbZy3jLzw4Gz2XHC3mGwW", "5Qch5A6A5BEL5l2C5y+W", "BgL2zq", "rgvS", "7jwuicHdsdm0mcK", "77Yj77Ym5BEY5ygC5Q2I5zco57UT5Q2L6AQK", "5Qch5Bc65y2HiduWBw0", "z3jHEq", "zgv2", "u0vsvKLdrv9gsuXfu19nsvntsu5h", "5Qch5Bc65y2H5Bc65A+45PEG5Pwi", "r3jHyMfKB3jH", "zgLZy29UBMvJDa", "y29T", "i21Ru3rLCe1VzgfS", "5OMl5PY65PY65l2n", "ignHBt0O", "Aw5UzxjuzxH0", "q29UzMLNigzVBgrLCIbZD2L0y2HLzcdIGjqGCMvJB25Uzwn0ihrOzsbHCM0GDg8GBg9HzcbPDa", "tMv3", "w0fjlvrHC2TDioADOEw4PG", "5A+86iIQ6zsU", "6kEM5O6N56Yu5lIT5B+difG", "quKGuhjVDMLKzxiGkgnSAwnRihrVihn3AxrJAcK", "qxv0BYbZD2L0y2GGBNvTzxjPyYbSyxLVDxqGzM9YigrPz2L0CW", "zgvSyxK", "ihn0zxbZ", "rhvYyxrPB24Gkg1Zkq", "C3DPCgvdDxn0B20", "igLUihLVDxiGmc4UmtaWmcbYzxbSEsbZCgfJzsKUienptvbftLnbveu6igfMDgvYihjLywrPBMCGyw55ignVB3jKAw5HDguSifnvqLrsqunuia", "ihK9", "57ky6ls05B2t5yMn5l6B5BQu5zwg55QeiefqssblzxK", "u3DPCguGu3rHCNqGug9PBNrZ", "C3vYzq", "iowUJoAiKa", "5BEY5yIh5O2I5yIW5y+m5yE75QIH5BYp77YA5lIl5QYH54k55yE76k6W5B2v5lI65y+m5yE7", "vgvYAhvIDw5N", "zMLSDgvY", "q29TCgXLDguGz2XVyMfSignHBgLICMf0Aw9UigzPCNn0", "qMvUDxr6zxjOyw5KyNvJAa", "mtaUie9YAwDPBMfSigfYBsbbueKGAw50zxjMywnL", "ksbTBsdcTYbit01ficG", "i2zFCgXHDgzVCM0", "55s76z2I5lIk55Qe5zYg5zYil+wnGEwTL+wWSEAyRYbbssdLJBpLSiBNGRNLH7VNMOtKVy3NVA7JGilOR7FKV53MJihMIyVMNlRKUQ7LSy/VViZPNidOPOhMIzpLRzFML7BMJ5dLIy3OSipLH7ROVPpLHAxMS5xPLk7NM5JJGii", "C3DPCgvc", "uMvZB3vYy2uGBM8UicHOy28P", "lMf0lxn0zxaTC3rHDhvZ", "ksbsruPfq1rfrdOGEM9VBs1JAgvJAYb0yxjNzxqGBM90igzVDw5Kig5LyxiGDgHPCYbWB2LUDa", "ugLJAYbHihnSB3qSihbYzxnZifn0yxj0ig1HA2LUzYWGDgHLBIb0yxaGlYbSB25NlxbYzxnZicHOB2XKiokjPtaUnNmPic8GzhjHzYbVBIb0AguGzMvLzc4GrxzLCNKGywn0Aw9UigjLy29TzxmGyw4GzwrPDgfIBguGC3rLCc4", "os4Gtg9NCYbWywDL", "i2zYyw1Lsa", "y2vUDgvYrxjY", "zgvM", "DMfSDwvZ", "CgLJAW", "w0fjlvrHC2TDigLUC3bLy3qJ", "q2fWDhvYzsbHCM0GCg9ZAxrPB24Gkg1Tkq", "i2zFCNvSzxjx", "6kEM5O6N56Yu5y+V5O6N5yY65PYa5BEM5l6N5l2n572Ux19F", "i2fPvgvZDa", "56s65l6lidxVVjRKUidMRkhLROZMLBtLT6xKVzZMTye", "5AEl57Ui5l2/55sO", "q29UzMLNieLb", "igf0v2fPDfn0ywjSzsbYzxr1CM5LzcbUDwXSieLTywDLrgf0ysdIHPiGywjVCNq", "CMvJ", "5lIl5OUj6lw354k5", "ksbVDMvYigrVy2SGy2fUzgLKyxrLCYb1BMXLC3mGDgHLigDVywWGzxHWBgLJAxrSEsbHC2TZigzVCIbHigrVy2SGC2HVCNrJDxqUifDOzw4GBxvSDgLWBguGy2fUzgLKyxrLCYbZAgfYzsb0AguGC2fTzsbSywjLBcWGCgLJAYb0AguGAgLNAgvZDcaOC21HBgXLC3qGEsKGB25LihDPDgGGy29UzIdIIAuGmc42lGO3lIbdB25MAwrLBMnLoIbPzIb5B3uGy2fUBM90ihjLywqGDgHLigXHyMvSig9YignVBMyGpcaWlJySigrVie5pvcb0yxaG4OcuihnLyxjJAcbMB3iGAxqGCgvYihj1BguGncbPBNn0zwfKlGO4lIaQkLnfteyTq09suKvdveLptIbbrLrfuIbbie1juY1uqvaGkenssvrjq0fmksOQoIbjzIb5B3uGDgfWCgvKigeGy29VCMrPBMf0zsbHBMqGDgHLie5fwfqGC2nYzwvUihnOB3DZihLVDsbVCgvUzwqGDgHLifDst05higfWCc9MB2XKzxiGkguUzY4GEw91ihDHBNrLzcaI572r57UC5Rwp6kEi5zMOiIbIDxqGysaIvg9VBhmIigzVBgrLCIbVCgvUzwqPlcb5B3vYignVB3jKAw5HDguGD2fZie9grI4Grg8GtK9uigP1C3qGz28GyMfJAYbHBMqGDgfWihrOzsbZyw1LihGGywDHAw4UieLUC3rLywq6cIaGic0GswrLBNrPzNKGD2HPy2GGAwnVBIb5B3uGqunuvufmtfKGAgL0icH0AguGD3jVBMCGB25LihrOyxqGB3bLBMvKks4kicaGlsbxB3jRig91DcbPDhmGCg9ZAxrPB24GCMvSyxrPDMuGDg8GEw91CIbuuLvfihrHCMDLDcbVBIb0AguGAg9TzsbZy3jLzw4GkguUzY4GiLrVB2XZigLZig9UzsbPy29UihrVihrOzsbssuDivcbVzIdNVzhNU5ZMTy/OP4JLMAGIks4kicaGlsbbihnPBMDSzsbHChaGAwnVBIbVBIb0AgLZihbOB25LigLZigfIB3v0icOQ", "6k+36l6t5ywL6isA5PYS5zcn56EW", "lNjZlw5HBwu", "4PA2ihnSB3qGiW", "5zU+5yop5lIT5B+d5yop57sG", "qw5KCM9Pzc1ZAwrLigHLBhbLCIbJB29YzgLUyxrLCYbZDg9YzwqGAw50BYb0AguGChjVzMLSzsbMB3iGzxH0zxjUywWGyxv0B21HDgLVBI4", "CMvZDgfYDa", "q2fWDhvYzsbHihrLBxbSyxrLigLTywDLigzPCNn0", "57Y65AsXiokgKIdLHzZLUPu", "w0fjxsdLHAJLSydMOiFLRPRMLBdMJA7NVlRLPlhVViZOT7pOV4FNSR7MIAVVViJOR7FLHyJLROZMIjdLHAJLSydMOiFLRPRVViK", "zMXLEa", "w2rHDgeTDMvUzg9Ylw9Wzw5D", "Cg9Z", "5PYQ5O6L57AA", "y3jLyxrLrwXLBwvUDa", "rw50zxiGDMfSAwqGBNvTyMvYCW", "qMfZzsbZBg90igzPBguGzg9LCYbUB3qGzxHPC3q", "DMfYCW", "Dw5YzwfJAgfIBgu", "qMfJAYbHDcbPBwfNzsbJzw50CMu", "5yI25l2C5PY65l2n", "i2nVBMzPCM1uAxrSzq", "z2XVyMfSlMLTz1nLDa", "kE+8JowXGoMdQoINHUMhJUs4JEwpR+s/Oq", "CMvJDdO", "rhjVCcbKAxn0yw5JzsbTyxGGkg1Tkq", "u1LtvevniezfrurcqunloIb5B3vYihbYzxzPB3vZigLUChv0ig9Mici", "C3LZ", "qebymfKWwJaG4OAsifGYotCUnLKZmdaUmcdIHPiGwJqUocdIHPiGkde1mg1ZksdIHPiGwJak4OAsifGYntaUmfKYnJaUmcdIHPiGwJqUocdIHPiGkde1mg1ZksdIHPiGwJak4OAsifGWwtbAmcdIHPiGma", "w0fjlvrHC2TDiokgKIbHDxrVlwLUC3bLy3qGkhbYzs1YDw4Sigj1AwXKAw5NigvSzw1LBNqGDgfIBguP", "cGPBzgLHz10GvgHLig1VzgvSlwXPC3qGCMvXDwvZDcb3yxmGywXZBYbYzwPLy3rLzcaO", "twfUDwfS", "D3jPDgvuzxH0", "44oq44kW5AcX5zgk44o76zAl55M6", "ihrHCcbWEd0O", "5y+V5O6N5yY65BEM", "w0fjxsbHy3rPB24G4OAsia", "y2fTlNjLyMLUza", "5BEY5y+w5RAi5O6i5P2d", "C3rLCca", "w0fjlvrHC2TDigLUC3bLy3qG546755kd6l6555wm6l+h5RUK77Yi57k+5l+U5zco77YjoIdLIztPMAqG", "i2j0BKrLBfnSB3q", "5zU+5yop5yIg6l6O546h5A695BQM5yop57sGxW", "wM9VBsbJAgvJAZOGiG", "C3rHDguUB2zMBgLUzq", "5lIY5y+J6kkR5y2G55sO77Yi6l+u5zUEmo+8IE+8Jow3SUIhQUwkQoMhJEwqR+ACJEwkOEw5TUMhJEI/NG", "ios4QUACUUs9Jq", "os4G6l+q6kgm5PEL5B+x", "CgL4zwXZihDPzguGAw4GveHjuYbPBwfNzq", "q2fSAwjYyxrPB24Gu3r1zgLV", "y2fTlMjPBMq", "ug9ZAwnPW7nUigrLBcb0zwZdQwzVBM8", "6k+35Rgc5Qc85BYp77YAr0vuigH0Dha6lY8XmJCUmc4WlJe6oda4mI9nEvDJzLnLCNzPy2uVz2v0C3rYAw5Np2r1yw5RB3u9mczOy289E+I1HoA6KowpT30MzgfPBwe9E+AmH+s7Ph3VViJLNldLNydKUi7NQ6/LJ6pKU6xMNlRKVy3PHy3NVA7KUk3NMOqGDxjS5zYW5z2aios4UUwhHU+8M+s4I+wiL+EKUUs+I+EAHcbOy289mtqZnIdKU4xKUlRLJAdKVy3VViZOR7FMM7/MJAlKUlRKVAdNMOtLRP7PMyxOTytMUPdLJ7FVViNJGii", "tM8GChjVzMLSzsbSB2fKzwqG4OcuignVBM5Ly3qGzMLYC3q", "5BEY5yIh5O2I6ywn572U55UU5B2v77Ym6k+36yEn5PAW6l+E5O6L5PY65QkW6iEc5lUL5yQG6l295Qch5A6A6ywn572U", "ug9YDhjHAxq", "Aw5Uzxjive1m", "44oy44oR44ox", "i3nLvgjVzhKGlNnLlwLKEa", "ihPVB21LzcbJCM9WicHZy2fSzsaZEcKGB2yGDgHLiejpvfrpts1mruzuifjpvYbVzIbHieTHzMfUicHlywzHBIbjtuuPiefUzhjVAwqGC29MDcbRzxLIB2fYzcWGC2HVD2LUzYbYB3vNAgX5idqGA2v5CYaOmtiZic8GBgfUz3vHz2uTDg9Nz2XLic8Gy29TBweGlYbZCgfJzsKUcKrLDgvYBwLUzsb0AguGA2v5yM9HCMqGq1vsuKvovcbSyw5NDwfNzsbTB2rLoGOTicj6AciGpsbdAgLUzxnLihbPBNLPBIbTB2rLoIb0AguGBgfUz3vHz2uTDg9Nz2XLigTLEsbSywjLBcbJB250ywLUCYbdAgLUzxnLiclKUk0IicHLlMCUios4Rs/OI7ePlcbWDw5JDhvHDgLVBIbRzxLZihnOB3CGzNvSBc13Awr0AcbJB21Tys9WzxjPB2qUcI0GiMvUiIa9ievUz2XPC2GGBw9KztOGDgHLihrVz2DSzsbRzxKGC2HVD3mGru4Vqujdig9YiclOI7eIlcbWDw5JDhvHDgLVBIbZAg93CYbOywXMlxDPzhrOiciSiIbHBMqGiI4IlGPbtfnpigXVy2f0zsb0AguGzxHHy3qGy2vUDhjLig9MihrOzsbmqu5hvufhrs1ut0DhteuGA2v5lGPszxbSEsbtvfjjq1qGsLnptIbVBMX5lcbUBYbTyxjRzg93BJOkEYjTB2rLiJOIEMGIlcjMB3vUzci6Dhj1zsWIEci6mcWIEsi6mh0k", "igf0icG", "Bwf4", "5QcH5yEg5Qc35PYSicm", "q29UzgL0Aw9UihrLEhqGCMvXDwLYzwq", "quKG7j6r7jEf", "q2fSAwjYyxrPB246ig5Vig1HCMTLCIb3AxrOAw4GnJbWEc4GuNvUigLUC3bLy3qGzMLYC3qSihrOzw4Gu2HPzNqRy2XPy2SGDgHLigv4ywn0ignLBNrYzsbVzIbHig1HCMTLzcbPy29UlG", "CgfKu3rHCNq", "vgfWCZOGma", "zM9JDxnnB2rLoIa", "5BEM5yIs6lw354k5", "kYboDw92BW", "vxnLihrOzsbWAwnRigj1DhrVBNmGB3iGDhLWzsbJB29YzgLUyxrLCYbTyw51ywXSEs4", "tgL2zsb2Awv3", "u2f2zsaMigfWCgX5ihrVigfSBcbZBg90CW", "6k+75y+w5PY65l2n55Qe5yIs5yQO6lw354k5kg1TkE+8JoAjP+IHJowUJoAiKowqJUIhQUwkQowBNUwiSowBVUwdJ+s4REw/G+oaGG", "Aw5WDxqTzxjY", "ywjVCNq", "4lIx4lIu4lIQ4lIT4lIA4lIu4lMj4lIN4lII4lIH4lI34lIT", "z2vZDc51Ca", "BwfW", "q29UBMvJDcbHBIbHCM0GzMLYC3q", "ksdLH6dKUy7LROZLHAJNM7JLKiZJGilOR7FLGy/NP7VLIldLHBBKU5BKVy3NVA7JGii", "C2TPCcbHzNrLCIbYzxrYAwvZ", "C2HVDW", "qxL1zge", "E3L9", "i2j0BLjLy1n0B3a", "ruXfvKfusu9ox0nbtKnfteve", "igr5pq", "4PQG77Ipie5VigXPDcbWAg9UzsbZy3jLzw4Gzgv0zwn0zwqGkhnJCMvLBIbVzMyVBg9JA2vKig9YihbOB25Lig91DcbVzIb2Awv3ks4Gv2fRzsbHBMqGDw5SB2nRihrOzsbWAg9UzsWGDgHLBIbYzxrYEs4", "tM8GBwfKzsbZy3jPChrZihLLDcdIGjqGy3jLyxrLig9YigLTCg9YDcbVBMu", "ioIqVEEBMowiHUI+QoEoHYa", "z2vTAw5PlteUns1WCM8", "ywL0yxnR", "sML0DgvYihb4", "z2v0qM91BMrPBMDdBgLLBNrszwn0", "ioIUSow9LEMuMEIVR+EcUEAmIEIUSow/HJOGka", "6lw354k5ifGSwq", "i2j0BK1RtMv3", "CMDIysGWldiYnsWYntuSmc45nsK", "iZiYzdnLzq", "zM9UDc1ZAxPLoJeXChG7y29SB3i6DMfYkc0TBxv0zwqPo2zVBNqTC3r5Bgu6AxrHBgLJo3bHzgrPBMC6nhb4ida7", "rgvZy29Uzwn0ywrV", "i2j0BKzYyw1Lu2L6zq", "BM90zuvU", "ksdIHPiG55U45PY65yop57sGicG", "i2fYBvnLBgvJDa", "y3vYC29Y", "uMvNAw9UigXLzNq", "4PA2ihj1BIbZDgvW", "rMLUzcbPBwC", "i3nSB3rcDg5Zic5ZBg90lwj0BI5Hy3rPDMu", "5lIl5OUj5yI35PAW", "sNHIu2vYDMLJzsb3yxmGyxv0BY1Yzxn0yxj0zwqGyMvMB3jLignVBM5Ly3q", "yNjPz2H0BMvZCYGXlJeYksbJB250CMfZDcGXlJeYksbZyxr1CMf0zsGXlJa0kq", "uKvd", "zwXLBwvUDhm", "CMvJB2DUAxPPBMFIGkyG", "zgjS", "5yIs5yQO6lw354k5", "u2v0ihzHCMLHyMXL", "i3jLy01VzgvtzwCGlNnLzY1IDg4", "tMv3ihDPBMrVDYbMywLSzwq6ia", "Cg9PBNrLCNvW", "kEwhUUEuU++8Jos4OUw8G+wXGoMdQoAHHG", "qw5KCM9Pza", "igLUC3bLy3tMM7/MJAlLKi4", "w0fjxsbIyM94iowDKoAGH+w6J+E6OoATOW", "Bw0G6lAf5yE6idqWlteYmmoxodaTmJiWioImG+wBTa", "uMvXDwLYzw1LBNrZoIbJAg9VC2uGysbWCM92AwrLCIbHBMqGC2v0igL0CYbbueKGA2v5igLUiefjienVBMzPzYaOuxDLBIbYzwnVBw1LBMrLzcbPBIbdAgLUysKSihnSB3qGy2fSAwjYyxrLzcWGy2fTzxjHigf2ywLSywjSztSGs2fMyw4Gsu1figLUC3rHBgXLzcbMB3iGDgv4DcbPBNb1Dc4", "6k6+5Ash6l+E5O6L", "uMvNAw9UifrVB2XZicHKCMfNig9UigzLzwqP", "yxqGBgvHC3qGB25Lihn0zxa", "ksbsruPfq1rfrdOGB3v0C2LKzsbNBgfZCYbIB3vUzhm", "CMvJB3jK", "igTLEwjVyxjKigTLExm9", "B25JBgLJAW", "CgLJA2LUzW", "ufG6icG", "5RI45OIp5yY65z+F77Yi5OUw5Qgg6iEQ5yQO5PU05PAW77YmChJVViK", "iIbPCYbot1qGD2L0AgLUihrOzsbJCM9Wig9MicG", "4PQG77IpifnJCMvLBIbJAgfUz2vKigr1CMLUzYbYzwnVz25PDgLVBIdIGjqGy29VCMrPBMf0zxmGyMvSB3CGy29YCMvZCg9Uzcb0BYb0AguGzNjHBwuGyxqGy2fWDhvYzsb0Aw1LlcbTyxKGBM90ig1HDgnOign1CNjLBNqGC2nYzwvUlG", "mJHXtuLhEKO", "BM8GDgvTCgXHDguGkdyWlte0mhb4ihjLy29TBwvUzgvKkq", "C2nYAxb0rwrPDe1VzgfS", "ksaI", "5l+D5A2y5AsX6lsL77Ym57Y65Bcr5B+f5Ash5y+c5PwW77YA", "ifzLCMLMEsbWCM9NCMvZCYb0B3DHCMqGDgHLigDVywWU", "BwSTC3rLCc1YB3C", "i21wzxjPzNK", "twfUDwfSzq", "AwrZ", "6l+E57UTia", "5y2H6AwT6zsU55Uy5yY65z+F5OUw5Qgg5Qch5yEg77Yi6zIY6zsU5l2n6zsz5l2n77Yj", "yxjJ", "mZbWEa", "CMDIysG1mIWYmteSmtuZldaUmtGP", "qwrKihn0zxa", "C21VB3rO", "Dg9W", "rMfZDcdIHPiGC2XVDW", "quyG5OMl5yQO", "uMvJAgfYz2vY", "yxbWzw5Kq2HPBgq", "tg9N", "BxnN", "5BEY6l6+6l+q5yQO5lIk6zMq", "i3bHz2uTBwfRzxi", "4lIh4lIY4lIziefj", "qwn0DwfSAxPHCG", "DgvZDcbSB25NlxbYzxnZ", "zhjHD0LTywDL", "5B2v5yI25ygC5Q2I77Ym5ywXia", "5l+D5A2y5PY65l2nicm", "jYdLPlhOTkxVVjRPLk7NM5JMOiFLRPRLRR3PQ5JLVilLUlGG", "vgHLigfYBsbZy2fUCYb0AguGBw90Aw9UigvUDMvSB3bLigLUiduWChGGC3rLChm7iefjignVDw50CYbWAg9UzxmGyw5KignYzwf0zxmGysbZBg90igzVCIbLywnOicHZy3jLzw4GyM91BMrZlcbPBwfNzsbJzw50CMuSigTLEwjVyxjKigfYzweSig5HDIbRzxLZlcbpuYb0ExbLks4GuMvXDwLYzxmGz2XVyMfSignHBgLICMf0Aw9UigzPCNn0lG", "6k+35zYO55s76z2I5lIk54k55yE75OMl5PY65Bgp5BMv5lIT5B+d77Ym5l+D5A2y5ywO5Bga6zsA54k5", "Aw1Hz2uGBM90igzVDw5KicHVBLrPBwvVDxq9ywjVCNqP", "zMfPBNq", "i3jLy0XVzW", "yxbFBwfRzxjFBgfUzhnJyxbL", "BM90ugHVBMu", "q2fTzxjHigrYAxzLCIbKB2vZig5VDcbZDxbWB3j0ihnVzNr3yxjLigv4Cg9ZDxjLig1Vzgu", "C3zJlM9MzG", "CMvJuNvUBMLUzW", "CMvZDwX0", "iJ7INju8l2j1DhrVBJ48l3rKpGOGidWVDhi+", "ioMHUE+8IEkgKIdNLkGGquKG5z2q5QchicG", "qMfJAYb0BYbJzw50CMu", "CMfU", "i21RqMfUBMvY", "zNvSBcbMCMfTzq", "uMvHy2HLzca", "CMLNAhq", "i3n3vhLWzq", "vgfW", "imk3iowrVEs4REEcUEwhUW", "zg9Uzq", "zM91BMq", "i2zFAw1Nwq", "quKG5BEY6l+E57UT54k5icG", "ie9TAxqGBgfIzwXZig5VDcb2AxnPyMXLlGPtvfjjq1qGsLnptIbVBMX5lcbUBYbTyxjRzg93BJOGEYjLBgvTzw50CYi6w3SIBgfIzwWIoIjLEgfJDcbSywjLBciSiNGIoJaSiNKIoJb9xx0", "zgLZCgXHEtPMBgv4o2fSAwDUlwL0zw1ZoMnLBNrLCJTQDxn0Awz5lwnVBNrLBNq6C3bHy2uTyMv0D2vLBJTTyxjNAw4TyM90Dg9ToJzWEdS", "quyG5zU65A6A54sM6lED", "4PAGifn0B3a", "y2fTzxjH", "5RoO5Osp5Pw05P2HifvstcdNLkJLVjxLJ7FLJixKVy/VViZPGB/LHy0GjIdOOQVNU4JNQ6/MIkRMLQ3VVjO", "nJaWideYChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSig1VBM9ZCgfJzq", "6isA5PYS566H55cg", "5Rwl6k+v5RUr5yQO", "CMDIysGXmJCSmJi0lde3nIWWlJK1kq", "zMfPBa", "Bg9HzgvK", "5y+Z5yIs6lw354k5", "5A6j6kof5yYf5yAf57Y65Bcr6AMX5yQO5PAh5lU2", "kYdMT7VLIQdKUOZNUQFMRAxPQQq", "ihnJCMvLBI5IyM94pvS", "t3zLCNnOB290ign5y2XLCW", "Ag9TzEMuRUwDKoAGH19FxW", "i21Ru3rLCeXPC3qGw2rHDgeTC2LKpsi", "BwfUDwfSihrHCcbaicG", "iIWGCMvHzcbPDhmGCM93icH5ksbgsvjtvcbHz2fPBNn0ihrOzsbSzwz0igXHyMvSCYWGDgHLBIbPDhmGy29SDw1UicH4ksbHz2fPBNn0ihrOzsb0B3aGBgfIzwXZlIbszw1LBwjLCIb0AguGCgHVBMuGz2XHC3mGAxmGEsbPBIbB", "lM5HDI1PDgvTw2rHDgeTCgfNzt0IzgfZAgjVyxjKiL0", "qxjTugLSB3qGq29UDhjVBcaTtMLHB3P1BG", "xsbUyxyOyMfJAZ0", "DgfWicG", "i2DfBNzz", "C3rVChbLzcdIGjqG", "sw52ywXPzcbYDwXLCIbJyxjKihnPEMu", "5y2H6AwT6zsU55Uy5yY65z+F", "6isA5PYS5B2v5yI2", "i3nSB3rtDgf0zq", "CxDLBG", "i21Ru3rLCeXPC3qGlM1Rlxn0zxaTCM93", "W4LKAxrLDxiGzguGC2nYAxb0CW", "lcbSAw1PDd0", "DMLYDhvHBa", "0kdrG9gh0l3qVTc1ingd0l/rGncW0llqU9c10l3qUnc1", "rvHqig1HBNvHBa", "CgLJAZO", "ksbZAxPLpq", "6k+35ywi5zYOiefjioMfJEE9RUMHTEMaIEAlQEs+M+w6LowvHUw5TUwHQ+wgMsbbueKGs2v5", "ihjLCgvHDfn0CMvHAZ0", "ugvUigrVD24", "ksbYyxrPBZ0", "BMf2s2v5", "u2f2zwq", "BxmTywrKlwnOAwXK", "yxbFyxrFyMLHC19ZBg90", "5Qch5Bc65y2H5Qgg6ycj5y+V55Ar77YA", "r2fTzsbYzwDPB24", "zgf0yxnLDa", "yMXVy2S", "5Rwl6k+v6zw/5OYj", "6l2V5lU25Q+p5lIQ6Ag16z2I44cb5Q+p5lIQ5yY65z+F55Qe5yQF6io96k+05PIo44cc", "C2XVDcaJ", "qwLKzq", "igfIB3j0zwq", "tgLTCgLHCG", "sNHIu2vYDMLJzsdMNi3LIQe", "y2HPBgrYzw4", "rw52zwXVCguGBgLTAxqGCMvHy2HLzcdIGjqGAw5JCMvHC2uGDgHLifGVwsbSAw1PDcbPBIb0AguGC3rHDhvZigjHCIb0BYbTB3zLigz1CNrOzxi", "lcbYDwXLCJ0", "DhjHBNnSyxrL", "sM9NignVBNrYB2W", "w1bOB25LxsbjBNn0ywXSihrOzsblywzHBIbjtuu6ihrLEhqGAw5WDxqGzMvHDhvYzxmGkhnJCMLWDcaIDhLWzsb0zxH0iIbHBMqGquKGDgfZAYb0ExbPBMCPihjLCxvPCMuGiKTHzMfUieLnrsaWlJqUnIiGAw5ZDgfSBgvKigfUzcbZzxqGyxmGDgHLigrLzMf1BhqGA2v5yM9HCMqGB24GDgHLignVBNrYB2XSzwqGCgHVBMuUifn0zxbZoIaOmsKGy2XPy2SGDgHLigj1DhrVBIbIzwXVDYb0BYbVCgvUihrOzsbjtuuGzM9SzgvYoYaOmIKGy29WEsdLJAhPPA3OVPpLHAxMS5vFmc40lJyUyxbRihrVihrOzsbWAg9Uzsb2AweGvvncignHyMXLic8GvvncigrYAxzLic8GysbJAgf0igfWCdSGkdmPihrHCcb0AguGqvblig9UihrOzsbWAg9UzsbHBMqGAw5ZDgfSBcaOywXSB3CGiMLUC3rHBgWGDw5RBM93BIbHChbZiIK7icG0ksbWAg9Uzsbtzxr0Aw5NCYdIHPiGu3LZDgvTiokgKIbmyw5NDwfNzxmGjIbPBNb1DcdIHPiGzw5HyMXLicjlywzHBIbjtuuIigfUzcbTywTLigL0ihrOzsbKzwzHDwX0igTLEwjVyxjKoYaOnsKGDgfWigeGDgv4DcbMAwvSzcbHBMqGy29UzMLYBsb0AguGs2fMyw4GA2v5yM9HCMqGyxbWzwfYCY4GquKGyxv0BY1JB25MAwCGyw5KiefjihrHC2TZigfSC28GDMvYAwz5ihrOAxmGyMvMB3jLihj1BM5PBMCU", "igzHAwXLzdOG", "ios4REw/GYG", "6AMX5yQO5PYn5yQH5A6j6kof5OIq5yQF", "ioASOEAjVUs4JEwiSowBVUEjH++8JoAjP+IHJos6JoE6P+wKHoEqHUATPEMQPokaPG", "i21Ru3rLCenVDw50", "i2j0BKTIt3zLCMXHEq", "ksdKUiO", "C3rHDhvZ", "u2v0igfZigLTywDLignLBNrYzq", "ksdPMytOV5hKUjtLSy/LUzxMR6VML6dLJ43LUPtVViZLT7lMMOlLGzZKU6xLHy3KUBhNGRNJGilOR7FMIOROPOhMSylOR7tLVPFMM7tLHBFKVzpVViJLUkBKUiRLM77MOiFKUiVMLRNNMOtMLOFLRzFVViZKVOVLPOlIGjZNGRNIGjJNVzhNU5ZMTy/OP4JLMAJIGjNIGj3VViNVViZMIjBLHyJNGRNJGiZOR4BLIkVNLlVPNAlLHypNTkdJGi3NOA7ORQtJGii", "6l2U5QYH77YAma", "zNvSBcbTAY1JB25Klxn1yG", "igXVB3aTCM93", "7kEa7jQW6RIW", "i3jLy1nSB3rZ", "AgfZs2v5yM9HCMq", "i3jtDgfNzq", "t3bLBIbMywLSzwq6ia", "5l6l5AAc77YA5OMt5BYa55+T5l+H77Ym57UzideWmdG2iowpKEMaGEwgHEwUUsaXmJm0", "4PYxiowKSEI0PtOG", "igrYB3a6ioEjQEEqHUwWUUwVUca", "u1LtvevniezfrurcqunloIb5B3vYihrHCcbHDcaO", "w0fjlvrHC2TDigLUC3bLy3qG5BM76kEj5y676yEnoIaI", "tuTFqujpuLq", "uMLNAhqGBwLKzgXLoIbbssbJAgf0iokaLcb0ExbLihLVDxiGCMvXDwvZDcbPBIbUyxr1CMfSigXHBMD1ywDLoYb0AguGBg9VCcbVzIbJyxb0DxjLiokgKIbbssb2AxnPB24GzgvJAxnPB24G4OAsigfYBsbHy3rPB24G4OAsihDHAxqGCMvWzwf0CYb1BNrPBcb0AguGz29HBcbPCYb2Axn1ywXSEsbJB25MAxjTzwq7ihn0B3aGyw55DgLTzs4", "tw92zsb0BYb0AguGDgfYz2v0lcbSB3DLCIb0AguGCgvUlcb3ywL0ih4XmdaTmJaWBxmGkhbYzxnZigr1CMf0Aw9UksWGDgHLBIbSAwz0lIbtzw5KigvHy2GGy29TBwfUzcbVBMX5igfMDgvYihrOzsbWCMv2Aw91CYbYzxnWB25ZzsbYzxr1CM5ZoG", "iokjOcbJDxjYzw50ia", "qxjTugLSB3qGq29UDhjVBcdLJ43PPOJKUi7LIP/OG73LRPRLIlBJGii", "4lMc4lIR4lIL4lIu4lMd4lIR4lIH4lMi", "zMLUza", "0jJqMc3qVDcW0yhrGTga0l7qUDc60lG", "i2XVz1zPzxC", "CgH5C2LJywW", "ChJVViZNLPhKVlZORQtPLjNLR7NOSAhVViNIHPiG5l+D55wz57kx5A6A5l2nicG", "rw50zxiGyw4GAw50zwDLCIbIzxr3zwvUideGyw5KideWicHTyxGGmtaGC2XVDhmP", "5yI25l2C5O6N5yI2", "6isA5PYS5BEY5l+D5A2y77YA", "ioEAHcbbueKGs2v5", "5O6L5y+J5zYW5z2aiejHC2uGvvjm77Yi5lIa6iIS5PEG6zYa5l+U5Ps577Yj", "u2vHCMnOihjLz2LVBIbWB2XPy3K", "rxHLy3v0zq", "u3rVCa", "iIaVpJWVDgq+cIaGica8Dgq+pgLUChv0ihr5Cgu9iM51BwjLCIiGzgf0ys1Mpsj4mIiGDMfSDwu9iG", "sgfUzhKTug9ZAxrPB24", "sw5ZDgfSBcbZzxj2AwnL", "BM9YBwfSAxPLzcaWlI4XmdaW", "EcX5igfYzsbPBIbuseLtignYB3aGCgL4zwWGy29VCMrPBMf0zxmGkdaUlG", "ndy4txD0yxvW", "4OcuioIVHUwiQ+IHQos4UUEPUU+8JoATO+wCQoEoSowCUUMhJEw7UUkaPIdIGjq", "CxDLCNr5DwLVCa", "mtnWEa", "D3jPDgu", "w0fjlvrHC2TDieLnrsdLIiFMJAiG", "C3zJlNvUCMvHy2HHyMXL", "i2zFzhjVCe1HEa", "s2LSBc1HBgW", "5A6j6kof5PYn5yQH", "B3bLBKv4DgvYBMfS", "BMv3ihnJCMLWDcdIGjqGBMfTzsbPDcWGDgHLBIbWCMvZCYbtDgfYDcbYzwnVCMrPBMC", "C2LU", "ksdIHPiG5ywC5BQv", "54k55yE75BEY5Qch5A6A55Qe5A+86iIQ6zsU5yop57sG5z2q5Qch77Ym5A6m5OIq5zco5PY65QkW6iEc6iEQ5yQO5zUE5zU+5yop5lIT5B+d44cc5z2q5Qch5zYO44cm6isA5PYS5y+c5PwW44cn5lIT5OU+5y+w44cc", "CMvJB2DUAxPL", "5PYQ6l+E5O6L", "quKGyxv0BYbZDgvWoIbLBxb0EsbNB2fS", "swyGEw91igHHDMuGyw55ihbYB2jSzw0GDxnPBMCGDgHPCYbZB2z0D2fYzsWGy29UDgfJDcb0AguGzgv2zwXVCgvYie5Pyw96Dw4GDgvHBs4Gq2XPy2SGysbIDxr0B24GyMvSB3CGDg8GANvTCcb0BYbVDxiGvgvSzwDYyw0GB3iGv2HHDhnbChaGkgfJy291BNqGzgv0ywLSCYbOAwrKzw4PlG", "q2fUy2vS", "icHLBgv2yxrLzcK", "BwTszwDPB24", "ic5ZzwCTyNrUlMfJDgL2zq", "i2DpzMzy", "DMLKzw9xAwr0Aa", "ywn0Aw9UigjSB2nRzwqVywjVCNrLzcdIGjqGC3rVChbPBMCU", "C3r5Bgu", "mc40", "w0fjlvrHC2TDignLBNrYzsbusfjfvZOG", "5PAW5BU6ic8G5yIG6zMKic8G5yIh5O2I5PY65l2n77Yi5Q+p5y+W5PY65QkW6iEc5PYa5AsAideWios4QU+8IE+8JoAVJ+s4QUACUUs9JEEAHowpGUAvSoElRoERI+s/NEwTMooaGG", "5P2H5lU25yIg5PsV", "zNvUy3rPB24", "uNvUihnJCMLWDhm", "AgnV", "CMfUzg9T", "6kEM5O6N56Yu5y+V5O6N5yY65PYa5y+Z5l6N5l2n572Ux19F", "twvJAgfUAwnHBcb0CMf2zwWGzw52zwXVCgu7igrLzMf1BhqGndK5W5C0otKGBw0SihzHBgLKihzHBhvLCYbHCMuGyMvSB3CGntaWlG", "5AsA5Q2L5lU75yQH", "5RE75yQG5Q2L6AQK", "q29UBMvZC28", "iIbHz2fPBI4Gtg9VAYbHDcb0AguGDgv4DcbMAwvSzcbVBIbZy3jLzw4G4OcuigrVzxmGAxqGywXYzwfKEsbJB250ywLUici", "AxndB25Uzwn0zwq", "6kEM5O6N56Yu5lIT5B+dicHTBsK", "7ikS7jQPioUpHoYBGoUNKa", "ksb0CNv0Ad0O", "i2f0u2XVDeXHyMvS", "xs1B", "uMvMAw5LihjLAMvJDgvKihLVDxiGy29VCMrPBMf0zsaO", "qNvNCYaMietdQxy", "u3rVCcbTywTPBMC", "uMvZB3vYy2uGsuqGkgHJBYK", "CxvLCNLtzwXLy3rVCG", "Dgv4DefSAwDU", "C2vSzwn0zwq", "z2v0q29UDgv4Da", "vhvNyxmGquK", "z2vTAw5PlteUns1MBgfZAa", "mI4G5OMa5PYj5OMl5PY65BEY5Ps+572U5zYO5PY65QkW6iEc6l+q5yQO6iYd5zU05yAfcG", "s29UzMLNiefj", "yxjTzwq", "ioEYVUs/RUs9JEENU+I/H+wKPYbKEd0", "C3DPCguGka", "qxv0B2zVy3vZoIbptIaOAw1Hz2uGBwf5igrYAwz0kq", "5yAf572U5Rwp6kEi5zMO5ywL5y+J77Ym5y+V6k6/6zEUiefjioEBUowfS+E9KEMHTEI1HoA6KooaGG", "sw5ZDgfSBcbKCML2zxi", "Bg9NlwXPBMuG", "ugvUignLBNrLCG", "ugLJAYbHihjLy29YzcbZBg90igzPCNn0", "C3DPCgvm", "yMDHBwvmDa", "DhbS", "uMvNAw9UihjPz2H0", "zM9JDxm", "5PY65QkW6iEcicHdsdm0mcK", "6iEQ5yQO5A+554sM77YA5ywZ77Yi5zU65A6A54sM6lED77Ym6ycc5zci5Qch5A6A77Yj", "tuvovq", "quKG5yIK5A6A5PEG5Rov5A6m5OIq44cc", "Aw5ZDgfSBa", "igLJB24GAxmGywXTB3n0ignLCNrHAw5SEsbOAwDOzxiGDxaGB24GDgHLig1HAw4GAg9Tzs1Zy3jLzw4GCgfNzxmUifjLlxjLywqGDgHLigDYAwqGyw5KihbPy2SGDgHLienpuLjfq1qGAwnVBIWGB3iGC3DPCguGDg8GDgHLig5LEhqGAg9TzsbWywDLigLMig5LzwrLzc4Grg8GtK9uihrHCcb0AguGzg9JAYb6B25LihvUBgvZCYb0AguGz29HBcbLEhbSAwnPDgX5igfZA3mGzM9YigeGzg9JAYbZAg9YDgn1Dc4", "Bw9KzwW", "q2fUBM90igvKAxqGD2HPBguGCNvUBMLUzW", "6k+35ywi55sO54k55yQO6zsU5OQk56Yu5Bcw56E75yIW5OMl5PY65Bgp5BMv5lIT5B+d77Ym5yAn54k544cm6kEM5O6N56Yu5lIT5B+d44cn5O2v5O2j", "5y+V5O6N5yY677YA5zYO55s76z2I5lIk54k55yE76l6557Yy77Ym6iEQ5yQO5O2I566x6kEM5O6N56Yu5z2q5Qch", "igrLBgv0zwq", "s29UzwTZAsbqzxjHBMDRyxq", "zwrPDgLUz0LK", "u3rHCNq", "i2XHBMDtzwXLy3q", "lMPWzW", "BwvUDq", "Ag9Tzu9MzNnLDa", "Aw1Ntw0", "44kI44o844oGicHdsdm0mcK", "55s76z2I5A69icHWEcWG5BEY5PEl6l2Skq", "iowVUEw6LoEAHowBVUAGH+wKP+AMGUEoH+wCQcb5pq", "rK9sq0veig5HDKTLEtPOB21LicHZDgfSBgvKidmGCM91BMrZkq", "ihnWywnPBMCPlIbiB21LihnJCMvLBNmGAgf2zsb2yxj5Aw5Nig1HCMDPBNmGyw5KigDHChmUifjLywqGrufdscbPy29Uj3mGy2vUDhjLigLUzgL2Awr1ywXSEsbHz2fPBNn0ihrOzsbNCMLKigXHyMvSCY4GvhDVigLJB25ZigLUihrOzsbZyw1LihjVDYbTyxKGAgf2zsbKAwzMzxjLBNqGEc1ZCgfJAw5NihrOyw4GAwnVBNmGAw4Gyw5VDgHLCIbYB3CUieLMihLVDsbUB3rPy2uGEw91CIbJyw5KAwrHDguGEc12ywX1zxmGzM9YBsbHBIbLEgfJDcbHCML0Ag1LDgLJihnLCxvLBMnLlcb5B3uGyxjLigv4DhjHCg9SyxrPBMCG4Ocuifnut1aGyw5KihjLlxjLywqGzwfJAcbPy29UihnLCgfYyxrLBhKUcJeYlIaQkKTfwujpqvjeieLoufvuicHduKLusunbtcKQkJOGv2HLBIbHihzPCNr1ywWGA2v5yM9HCMqGAxmGDMLZAwjSzsbVBIbZy3jLzw4Gyw5KihLVDsbUzwvKihrVigvUDgvYihrLEhqGkfvstcWGC2vHCMnOihf1zxj5lcbLDgmUksWGDxnLihrOzsaIAw5WDxqIigfJDgLVBIb3AxrOihrOzsbMDwXSihrLEhqGC3rYAw5NiokaLcbKBYbot1qGDgfWigLUzgL2Awr1ywWGA2v5CYbVBMuGyNKGB25LlIbuAguGiMLUChv0iIbHy3rPB24GDxnLCYb0AguGyxjTj3mGCgvUigLUChv0ig1LDgHVzcb3AgLJAcbPCYbMyxn0zxiGyw5Kig1VCMuGywnJDxjHDguUie9UBhKGDgfWigLUzgL2Awr1ywWGA2v5CYbPzIaIAw5WDxqIigzHAwXZig9YihLVDsbUzwvKigeGC3bLy2LHBcbRzxKGkgjHy2TZCgfJzsWGzw50zxiSihnOAwz0ks4Gs2v5yM9HCMqGA2v5ihrHChmGtvvtvcbSyw5KihDPDgHPBIb0AguGs0vzqK9buKqGuKvhsu9oihnWzwnPzMLLzcbHyM92zs4kmtmUicOQvevstuLoqvrjt04GuLvmrsdIGjqGre9orsbjuYbbifzbteLeiefdveLptIaOq1jjveLdquWPkIO6ifjLDhvYBIbHy3rPB249iMrVBMuIigfZihnVB24GyxmGDgHLigDVywWGAxmGvKLtsujmwsbHy2nVBxbSAxnOzwqUierVie5pvcbRzwvWihr5CgLUzYbVCIb0yxbWAw5NigfMDgvYihrOzsbNB2fSigLZig1LDc4Gu3bLy2LMAwnHBgX5oGOGicaGlsbjzIb0AguGz29HBcbPCYb0BYb0ExbLihrLEhqGyw5KihrOyxqGDgv4DcbPCYbbtfjfqurzifzju0LcteuGAw4GDgHLigLUChv0igzPzwXKicHLDMvUigLMihLVDsbQDxn0ihr5CgvKigL0ksWGCMv0DxjUicjKB25LiIbPBw1LzgLHDgvSEsdIGjqGzg8GtK9uihr5CguGAxqGywDHAw4UcIaGicaTieLMihLVDsbZzwuGysbWCMv2Aw91CYbPBNb1DcbVzIb5B3vYCYbPCYbUB3CGC2HVD24GAw4GDgHLihrLEhqGzMLLBgqGkguUzY4GiMfIy2qIigLZig5VDYb2AxnPyMXLihDOzxjLigL0ihDHC24NDcbIzwzVCMuPlcb0Agf0igLUChv0ihn1y2nLzwrLzcdIGjqGCMv0DxjUicjKB25LiI4kicaGic0GtKvwrviGDhLWzsb0AguGC2fTzsb0zxH0ihr3AwnLlIbjzIb0AguGC2fTzsb0zxH0ihLVDsbQDxn0igLUChv0ihn0AwXSihnOB3DZig5VihzPC2LIBguGy2HHBMDLlcbYzxr1CM4GiMrVBMuIiokaLcbPDcbPCYbHBg1VC3qGy2vYDgfPBMX5igfSCMvHzhKGDgHLCMuUcIaGicaTieLMihLVDsbZzwuGDgHLihrLEhqGEw91ihDHBNqGywXYzwfKEsbPBIb0AguGAw5WDxqGzMLLBgqGqKvgt1jfigfUEsbHy3rPB24SihjLDhvYBIaIzg9UzsiGAw1TzwrPyxrLBhKG4OcuigrVBID0ihjLlxr5CguGAxqUcJe0lIaQkLrfwfqGsu4Gsu5qvvqGrKLftertieLtie5pvcbuqvbqqujmrsOQoIbuzxH0ihrOyxqGyxbWzwfYCYbPBNnPzguGyw4GAw5WDxqGzMLLBgqVC2vHCMnOigjVEc9ICM93C2vYifvstcbIyxiGAxmGtK9uigeGy2XPy2THyMXLifvjigvSzw1LBNqUie5LDMvYihnLDcb0yxjNzxrmywjLBcb0BYb0zxH0ihLVDsbZzwuGAw5ZAwrLigfUigLUChv0igzPzwXKlIbjzIb0AguGDgv4DcbPCYbHBhjLywr5ihrOzxjLlcb0AguGz29HBcbPCYbKB25LiokaLcbYzxr1CM4Gywn0Aw9UpsjKB25LiI4kcKrLy2LKzsb0AguGu0Lor0Xfig5LEhqGCgH5C2LJywWGywn0Aw9UlIbszxr1CM4Gu1rssunuiePtt04GB25SEsaOBM8GBwfYA2rVD24PoGP7cIaIDgHVDwDODci6icj3Agf0ihnJCMvLBIb0AgLZigLZlcb0AguGzxHHy3qGBgfIzwWGEw91ihjLywqSigfUzcb3AhKGDgHPCYbHy3rPB24IlaOGiNrHCMDLDeXHyMvSiJOGiMv4ywn0ig9UlxnJCMvLBIb0zxH0ihvUzgvYihrOzsb0yxjNzxqSig9YicCNiIWkicjJyw5KAwrHDgvZiJOGw3SIBgfIzwWIoIiIlcaIEci6mcWGiNKIoJaSicjJB25MiJOWlJb9xsWkicjHy3rPB24IoIaIDgfWiIb8icjSB25NuhjLC3mIihWGiNn3AxbLiIb8icjPBNb1DciGFcaIBMf2s2v5iIb8icj3ywL0iIb8icjKB25LiIb8icjMywLSiIWkicj4iJOGmcWGiNKIoIaWlaOGiNGYiJOGmcWGiNKYiJOGmcWkicjTCYi6idaScIaIDgv4Dci6iciIlaOGiMTLEsi6icjIywnRiIWkicjTzxnZywDLiJOGiIikFqPgAwvSzcbYDwXLCZOklsb0yxa6ihGSEsa9ignLBNrYzsbVzIb0AguGBgfIzwXSzwqGzwXLBwvUDc4klsbSB25NuhjLC3m6ihGSEsaRig1ZicG0mdaTmZaWmcKUcI0GC3DPCgu6ihGSEsa9igzPBMDLCIbZDgfYDcWGEdiSEtiGpsbLBMqGkgHVBwuTCgfNzsbWywDPBMCGpsbOB3jPEM9UDgfSigrYywCGywnYB3nZihrOzsbTAwrKBgu7igfWCcbKCMf3zxiGpsbKCMfNigzYB20GyM90Dg9TihrVihrVCcKUcI0GAw5WDxq6ihrLEhqGDhLWzwqGDMLHihrOzsbVBI1Zy3jLzw4Gs2fMyw4Gsu1fiokaLcbptKXzihDOzw4Gysb0zxH0igzPzwXKigLZigzVy3vZzwqGyw5KihrOzsbRzxLIB2fYzcbPCYb2AxnPyMXLlGOTig5HDKTLEtOGA2v5id0GyMfJAYaVigHVBwuGlYbTzw51lGOTihDHAxq6ig1ZihrVihDHAxqGzM9YigXVywrPBMCVyw5PBwf0Aw9UlcbTyxGGntaWmc4klsbKB25LoIbNB2fSifzju0LctfKGywnJB21WBgLZAgvKicHTzxnZywDLid0GChjVB2yPlIbMywLSoIbIBg9JA2vKigv2zw4Gywz0zxiGC2vHCMnOicHTzxnZywDLid0GD2HHDcbPCYbVBIbZy3jLzw4PlGO", "5Qch5Bc65y2HicHWEcK", "AgvSCc5JB250ywn0vgL0Bgu", "AgnVig5VDcbHDMfPBgfIBguG4OcuignVBM5Ly3qGDgHLigfYBsbMAxjZDc4", "vmoIy2HLCYbjqq", "rKfjta", "u2XVDcbtzxr1Ca", "i3nLtMfTzq", "sw1Hz2uGy2vUDhjLicHWEcK", "8j+tTYbtyxzLihbOB3rV", "u1LtvevniezfrurcqunloIb5B3vYignVB3jKAw5HDguGka", "BgfZDfK", "sw1Hz2uGy2vUDhjLifK", "wc9zios4IUMzKo+8IoI/KowkQowmHEE7No+8IEoaGEwBVUwdJ+s4REw/G+oaGEINPUAoP+ESLos4REw/G+oaGuHptuuG5ygp56E777YiBw3VViNJGilMLBtMNlRLJ6RMOiFLRPRKUidMRkhVViZLHAJPG6JMNlRKVy3LHBhNLkJVVjVJGiZKV53LRzJLUBBLUPtNLkJLHAJPG6JMNlRKVy3JGi3KUidMRkhMGkFLHPNLHAxJGii", "BM9YBwfSAxPLzcbWB3nPDgLVBNm", "z2XVyMfSlM5LzwrbCM0", "ugHVBMuGC2XVDa", "quKG6iEQ5yQO5Q2L6AQK5PYQ5AgR5yAz55UU5Qch5O+p6l+W", "CM93CW", "lgHVBwu9", "tM9UignVBM5LC3nV", "pc9ZCgfUpGOGicaGica8C3bHBIbJBgfZCZ0ICNmTywn0CYi+cIaGicaGicaGpgj1DhrVBIbJBgfZCZ0IyNrUigDOB3n0iIbKyxrHlwfJDd0IzwrPDci+pc9IDxr0B24+cIaGicaGicaGpgj1DhrVBIbJBgfZCZ0IyNrUigDOB3n0iIbKyxrHlwfJDd0IzgvSiJ48l2j1DhrVBJ4kicaGicaGpc9ZCgfUpG", "y2fWt2zM", "i3bVC1K", "nZaWia", "q29UDhjVBa", "xsdIHPiG5l+D55wz57kx5A6A5l2nicG", "mI4GqwXSihbOB25LCYbWBgfJzwqGD2L0AgLUigfYBsbYyw5NzqO", "AM9PBG", "5lUn5PYQ5y+r546W5PY65QkW6iEc56UV5y+J4Ocu4Ocu6k+35ywi5A6j6kofienimZqWioMPSEwkQo+8IoIUVUwKH+I/NUAoPEwmUUACIEAmIEMsRU+8IE+8JoAiLUABToAnOIbvu0iG57Q/l+AoPEwpO+wqJUMhJEIVLq", "57Ui54k5ifGSwq", "ngTmzw9ovq", "i2j0BKfPtgf5B3v0q2fUy2vS", "tu06icG", "6l6t5ywL5PAh5A2x", "u3vZCgLJAw91CYbYDwXLCIbIB3G6ia", "twfUDwvS", "ChjLC3nnCW", "nc4G5Q+p6yoO5OMl5PY65BEY5OMt5BYa44cm55+T5l+H44cn4OAsioAwSow7UUEFREs/OEEvJoMDOU+8JoMuRUEBMow3SUw8UEwhUGOk", "CMDIysGYnteSmtKXldm2ldaUmtaP", "ksWGtevgvcbSywjLBhmGyxjLihKGkdaT", "uNvSzxiGy2fYzcaOChGP", "xEoaGUwMGUAENos9OoAdS+EcUEMuRUEBMoAmIEMuRU+8JhGG5B+f6Ag75zYO6zsU55Uy5Qgg5yAf77Yi5QMz6iMY6jMA57Q/5Qgg77Yj44cc5BU66k6U5Ps555sOigLUChv0iowkQos9NoI+K+wfPEwUJoAvToAwH+wTL+oaGG", "5RI45OIp5yY65z+F", "i2j0BK11BenSAwnR", "lcbOy289", "w0fjlvrHC2TDigLUC3bLy3qG57k+5l+U5PYQ6AQm6k+b77Yi55Ar5lY85BM76kEj77Ym5P+L6kgO6zMn5P2d77YjoIbB", "ChGGyw5KihKGCMvHzgLUz3mGkW", "rMLUzcbPBwfNzq", "C2HPzNrlzxK", "zxjYB3i", "icHJB29YzgLUyxrLCYbPBIbzt1vsidaUlJeWmdaGCMvWBhKGC3bHy2uPigfUzcbLywnOihrPBwuGAxqGB3bLBMvKigeGreLgrKvsru5uigfWCcb0AgfUihLVDxiGz29HBc4GqsbZAw5NBguGyxbWigLJB24GAxmGFJe0ocb4lxvUAxrZihDPzguGW5CGFJGZihKTDw5PDhmGDgfSBcbPBIb5B3vYidaUlJeWmdaGC3bHy2uUifrVignVCNjLy3qSihLVDsbnvvnuihnOAwz0ihLVDxiGDgfWignVB3jKAw5HDguGyNKGqvqGtevbu1qGB25Ligz1BgWGAwnVBIb3Awr0AcaOFJe0ocb4lxvUAxrZksbHD2f5igzYB20GzwfJAcb3CM9UzYbWB3nPDgLVBIdIGjqGC2HPzNrPBMCGyNKGBgvZCYb3AwXSigXHBMqGEw91igjHy2SGB24GDgHLihnHBwuGD3jVBMCGAwnVBI4GswyGDgHLihDYB25NigLJB24GD2fZihrVihrOzsbssuDivcbVzIb5B3vYihrYDwuGDgfYz2v0lcbKzwnYzwfZzsb4igj5iokjPte0odSGAwyGDg8GDgHLieXfrLqSigLUy3jLyxnLihGGyNKG4OMLmtq4oYbPzIbHyM92zs9IzwXVDYWGywrQDxn0ihKGyNKG4OMLodmU", "CxDLBI12Bc1TyxG", "iU+8JoMhJEIVLEs4REkaPG", "kdePienVBw1HBMrZig11C3qGyMuGC2vYAwfSiokaLcb3ywL0igzVCIbLywnOieHuvfaGCMvZCg9UC2uGyMvMB3jLihnLBMrPBMCGDgHLig5LEhq7ig1VDgLVBIb0ywTLCYb0Aw1LlIaOmIKGwc9zigfYzsbPBIbTAwXSAw1LDhjLCYb3AxrOihrOzsbHCM0Gse9nrsbWB2LUDcbHCYbVCMLNAw4Gkg5VDcb0AguGC2nYzwvUignVCM5LCIKGyw5Kig11C3qGC3rHEsbPBNnPzguGDgHLig1VDgLVBIbLBNzLBg9WzsaOCgvUifGVwsbSAw1PDhmPig9YihrOzsbTB3zLigLZihjLAMvJDgvKlIaOmYKGvgHLifOGzgvWDgGGy29TzxmGzNjVBsb0AguGC2XVDokaMxmGCgvUlwrYB3aGzgLZDgfUy2uGkhr5CgLJywXSEsa0lJuTns4WBw0PoYb0B28GzgvLCcbTyxKGzgfTywDLihrOzsbWAg9Uzs4GkdqPieeGwYiWiL0GCMvWBhKGDxn1ywXSEsbTzwfUCYb0AguGq09nihbVCNqGAxmGBM90ig9Wzw4GB3iGDgHLihjLC291CMnLigHHCYbUBYbOyw5KBguG4OcuignVBM5Ly3qGDgHLigrLDMLJzsbPBIb0AgLZigfWCcbMAxjZDc4GkduPifbPEgvS4OAsBw0Gy29UDMvYC2LVBIbPCYbKB25Ligj5ihrOAxmGyxbWigzYB20Gy2fSAwjYyxrPB24Gkhj1BgvYignHCMqGlYbPBwfNzsbJzw50CMuGlYbWzw4Gy2vUDhjLktSGysbJDxn0B20Gy2XPzw50ig11C3qGAw1WBgvTzw50ihrOyxqGy29UDMvYC2LVBIbPDhnLBgyU", "ChGGD2LKztSGzgL2AwrLigL0igj5ihrOzsbUDw1IzxiGB2yGy29SDw1UCYb5B3uGC2vLihrVigDLDcb0AguGDhj1zsbJB2X1Bw4GC3bHy2LUzYWGyw5KigfUy2HVCIbLywnOignVBhvTBIbMCM9TihrOzsbmruzuigDSyxnZigvKz2uGAw53yxjKlIbuAgLZihrHCcb3yxmGtK9uigv4zwn1DgvKlG", "kg5VBMuP", "5A6j6kofienimZqWios4SUwpO+MPSEwkQa", "Aw50zxj2ywXnCW", "y3jLyxrLza", "zgL2", "u3DPCgu", "6k+35ywi54k544cm5zU+5yop5lIT5B+d44cn77Ym54s25zco5zYO55s76z2I5lIk54k55yE75OMl5PY65Bgp5BMv5lIT5B+d", "nZaWideYChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSihnHBNmTC2vYAwy", "ioIVHUwiQ+IHQoMhJEw7UUwKSEI0PtOG", "iokgKcaO", "iokaLcbZAg93BIbHCYb0AguGr1jfru4Greftseveifjfq1rbtKDmrsbKCMf3BIbVBIb0AguGAw1Hz2uUiev2zxj5igLJB24VyNv0Dg9UigXPDMvZieLou0LersbPDdSGyw55igvSzw1LBNqGEw91ihbSywnLig91DhnPzguGDgHLihjLy3rHBMDSzsbPCYbNDwfYyw50zwvKihDYB25NicHIzxPLBcWGBM90ihnJCMvLBIKUifvZzsb0AguGCMvJDgfUz2XLj3mGtevgvcbLzgDLigfZihrOzsbHBMnOB3iGzM9YihrOzsbMAxjZDcbPy29UignVBhvTBIbHBMqGzgL2AwrLihrOzsbNBgfZCYb3Awr0AcbIEsb0AguGBNvTyMvYig9MignVBhvTBNmGDg8Gz2v0ihrYDwuGC3bHy2LUzY4GtMv2zxiGywLTig91DhnPzguGAxqU", "lMj0BI5KCa", "5yI2ksa", "i3bVC1G", "yNrUihHZig1ZlwfKzc1JAgLSza", "8j+NOcbbssdOH6RLIQJMIAFOOyZLROZMIjdVVjO", "CNvSzxiGy2fYza", "5A+85ywL5OIq5yQF77YA", "i2nHBunHBNzHCW", "ksb3AxrOig5VihnJCMvLBIbJAgfUz2uG4OcuigjSB2nRzwqUifjLCgHYyxnLihDPDgGGDgHLigv4ywn0igLJB24GBgfIzwWGB3iGDxnLieLUC3bLy3qGzMLYC3qU", "A2v5yM9HCMtLUPxOVRK", "C3zJlNjLC3rHCNrdyw5JzwXLza", "i21Rsw1WB3j0q2fUy2vS", "0j7rH9c40yhrGTc40ylrJa", "w0fjxsbMAw5Ligf0DgvTChqG", "z2XVyMfSlMnHBe1PC3nPBMC", "iokgKIa", "lsbKBYbot1qGCgLJAYbIywnRC2XHC2GGiLWIlcb2zxj0AwnHBcbIyxiGiNWIig9YigrPDMLZAw9UihnPz24GiSo3iI4", "igjSB2nRzwqSig1PC3nPBMC6ia", "sM91CM5HDxG", "6k+g5yIR5yIWia", "ks4GugXLyxnLihnOAwz0ihrVigeGzgLMzMvYzw50ihbVC2L0Aw9UlG", "BgfUzhnJyxbL", "CNvUu2nYAxb0", "CMDIysGYndaSoduSmta3ldaUocK", "uMfUzg9T", "w0fjxsdLGjNPGiKJ", "ig91Dc1VzI1NBgfZCYbYzw1VDMvKkq", "wM9VBwvKignYB3aGkdCYmmoxnZiWksbMCM9TigeGCgHVBMuTC2nYzwvUihbOB3rVlIbuAguGy3LHBIbJCM9ZCYbTyxjRCYb0AguGy3jVCcbJzw50CMuUifrHCMDLDdOGDgHLigfWCcbPy29Uic8GyNv0Dg9Uici", "5Bcg5A6j6kof5BM25zcV5yQOieP4yLnLCNzPy2uG6AMX5yQO5PYn5yQH77Yi57QM6zYa5yEG56Es77Yj44cc54k55yE756gU5A6A5zco6k+35zYO57o757UF5O6i5P2d5BY556Qx5lIT6ycj5OUPiUAyRYlJGii", "swyGlYbLBhnL", "igf0ignHBwvYys1WAxHLBcaOEd0", "lMLUChv0lwvYCG", "C2f2zq", "55s76z2I5yIg6l6O546h5BEY5Ps55lI6ia", "6k6+572U5y+y6yEp", "5BEM6zsU77YA54k55yE7imk3iowpS+MuRUAlLUwkQo+8MUAjI+wkQoESLoINPIdcTYdKUk3PLk7VVjROV57NGRK", "BwTmyw5KC2nHCgu", "5BYa5AEliefjioIhQUwkQoMfJEE9RG", "DgfWigzVDw5KignLBNrYzq", "w2rHDgeTzJ0IEdiIxq", "5PYQ5Qoa5Rwl5yIW6AMX5yQO5PYn5yQH", "iowqJUEHRUIUPoMDNUAjI+ACUJOG", "iokaLca", "CMDIysGWldi1nsWXndaSmc45nsK", "x3DYB25NvgfWqMXVy2TtDhjLywS", "DMfY", "rNjVBsbylfK", "BwvZC2fNzq", "ChGG4OAsioINPUAoP+ESLos4REw/GYa", "s2fMyw4GA2v5yM9HCMqGCMvJDa", "5l2n572U6kIT5A6A", "qxv0BW", "C3LT", "y2fSAwiUAw1Hz2vdzw50zxi", "vMvSB2nPDhKGChjVzMLSzq", "rMLUzcb0zxH0", "s2fMyw4GA2v5yM9HCMqGCMvJDcdIGjqGzhjHzYbZDgfUzgfYzcaOChjLDMvUDhmGA2v5ig1PC2fSAwDUBwvUDcK", "zgfUz2vY", "lNnLzY1IDg4", "pgrPDIbJBgfZCZ0IAgvSCc1JB250ywn0iJ48AdmGC3r5Bgu9iM1HCMDPBI10B3a6mci+", "77Yi5A696AUy5BQu5O6L6l+r5Q2J5PA55B2I77Yj44cc6k+35y+Q5Qgg5l2piduWBw0G5Qch5Bc65y2H5PYS6lQR44cc", "u2vSzwn0igf0igXLyxn0ig9UzsbZy3jPChq", "CMDIysGZncWYmteSmJm4ldaUoduP", "5BEY5y+w5RAi5O6i5P2d77Ym5PYn5yQH5PYQ5A6j6kof", "vgfWihK9", "qwLTig9UBhKGyxqGDMLZAwjSzsbWAg9Uzs1Zy3jLzw4Gy29UDgvUDcWGBMv2zxiGyxqGDgHLigjSywnRigjLEMvSigfYB3vUzcbPDc4", "6AMX5yQO5A6j6kof5zcr5A+85BEY5A6m5OIq77Ym6k+36yEn5PAW5O+s5OUuifvtqIdLKi7NGRNJGiZLIlFMLRdJGi0", "iI4GuMvWB3j0ihrOzsbJzw50CMuGB2yGAxrZifnrvufsrsbjq09oifbjq1rvuKuGkgLNBM9Yzsb0AguGDgv4DcbSywjLBcKGAw4GtK9stufmsvPfrcaWlI4XmdaWignVB3jKAw5HDgvZig9MifrisvmGC3rYAxa6ihGGmd1Szwz0igvKz2uSideWmda9CMLNAhqGzwrNztSGEsaWpxrVCcbLzgDLlcaXmdaWpwjVDhrVBsbLzgDLicHPBNrLz2vYCYKUieLUDgvYCg9SyxrLignHCMvMDwXSEs4kvgHLigHVBwuTC2nYzwvUieDVB2DSzsbZzwfYy2GGD2LKz2v0j3mGzgvJB3jHDgL2zsbhigXVz28GlYbTAwnYB3bOB25Lic8GBgvUCYbPy29UCYbHCMuGtK9uigfWChmG4Ocuig5LDMvYihjLCg9YDcb0AgvTlGPjzIaI", "ugvUignLBNrYztOGAM9NihrOzsbWzw4GDgLWihrVihrOzsbWAg9UzsbJzw50CMuSihrOzw4Gy2fWDhvYzsaOyxv0BY1JB3jYzwn0CYbPBwfNzsbJzw50CMuP", "5OM+5PAh5A2x", "y2fTlMHPBNq", "uMvNAw9UihrVB2XZicHKCMfNig9UignHBNzHCYK", "yMDHBwvsyG", "AgLNAa", "ugfYyw1LDgvYCYaMihjLC3bVBNnL", "i3nLu2f2zq", "6k+35ywi6l+E5O6L6k6+5Ash5BM254k55yQO5lIa5QYH5PY65QkW6iEc", "i2DqDwXS", "C2nYAxb0xW", "5lU75yQH5BEY5A6m5OIq44cc", "5OQw5yQOihb4", "5lIl6zMn6lED56A75lIk6zMqicHTBsK", "tMf2igTLEq", "ioIVHUwiQ+IHQoMhJEw7UJOG", "y2fSAwiUCgLJAW", "CMDIysGYntuSmJu1ldi1nsWWlJa4kq", "i21RvgLTzq", "yxbFy2fTx2v4Ca", "nc4GrwfJAcbWAg9UzsbVCgvUihrVifnnuYbJB21WB3nLihDPDgGGA2v5yM9HCMqGDMLZAwjSzqOk", "yxjTswr4", "x19Jyw1qEa", "DMLZAwjSzq", "C3rYAw5NAwz5", "sw5WDxqGDgv4Da", "iIdNMOtOOAJLHOxLGjNPGiNPG73NGRNPLjNOV4CG4OAsioAYV+EuQcbbssdLNzdMOiCGka", "5B6Q546VigXVB3aGW5C", "yNjPz2H0BMvZCYGXlJy1ksbJB250CMfZDcGXlJe4ksbZyxr1CMf0zsGXlJeP", "AxzJyw0", "5A6j6kof5PY65QkW6iEc6AMX5yQO5PYn5yQH", "5PYQ6ywn572UiefjiefqssblzxK", "q2fWDhvYzsbbCM0Gug9ZAxrPB24Gkg1Tkq", "i21qzw5eB3DU", "5OMl5PY65BMZ5y+W", "i21Rsw1WB3j0u2vS", "zgLZDa", "rgvSzxrLifnSB3q", "CgfYC2u", "i2jHDgnOr2vU", "kcGOlISPkYKRksSK", "CxDLBI12Bc1Vy3i", "zMLSBa", "uNvSzxiGy2fYzcbZAxPLicHKCMfNig9UigzLzwqSig9YigvKAxqSihb4kq", "5yI25l2C6isA5PYS5OMN6kgm", "iokgKIdPH43OR5u", "tM90AgLUzYb0BYb0ExbL", "i3nWlxb1BgW", "7ikS7jQPioYvIoUcTa", "i2j0BLjLBg9HzenMzW", "igfSCMvHzhKGzxHPC3rZiokaLcbWAwnRigfUB3rOzxiGBNvTyMvY", "u3rHCNqGquKGqxv0BY1dywXPyNjHDgLVBG", "x21R", "zMXVB3i", "i2zFCNvUBMLUzW", "z29HBa", "z29HBdOGiG", "C2HHCgvpAW", "5zYO55s76z2I5lIk54k55yE75OMl5PY65Bgp5BMv5lIT5B+d77Ym54k55yQO56Yu5Bcw5yIW6k+L5lIT5B+d5zco5O2v5O2j5PY65QkW6iEc5l2n572U77Ym5yAn5OUw6ycjiduWBw0G5Qch5Bc65y2H44cc5l+D5A2y5zco5zce5PY65l2n5lUf5yET5zU+5yop5lIT5B+d5y2Z5y+V6iEQ5yQO5O6O5A+86kEM5O6N56Yu5l2n572U44cc", "q2fSAwjYyxrPB24", "pc9KAxy+", "C2nYAxb0C0nHy2HL", "yxjT", "CMvZsa", "C3DPCguO", "Bg9UzY1WCMvZCW", "v2fPDcaOBxmP", "5BEY5lIT5Q2I", "uMvXDwvZDcbMB3jTyxq6ieDfvcbODhrWoI8Vmti3lJaUmc4XoJGWodiVtxLxy2ztzxj2AwnLl2DLDhn0CMLUzZ9KDwfUA291ptaMAgnVpxTYzxnVDxjJzx0MzgfPBwe9E2nVBw1HBMr9icHHzgrYzxnZl3bVCNqGzM9SBg93CYb0AguGDxjSigzPzwXKigLUihrOzsbZBg90ignVBMzPzZSGAgnVpte0mZyGyMvSB3CGAxmGysbWBgfJzwHVBgrLCIdIGjqGDxnLihLVDxiGCMvHBcbYzxnVDxjJzsbUDw1IzxiPlG", "qNvPBhqTAw4GyNjVD3nLCIbLBNrYEsb0BYbbss1YzwXHDgvKihDLyIbYzxnVDxjJzxmU", "u2nYAxb0ig5HBwu", "q29TBwfUzcb0ywjSzsaOzgfPBweP", "qMfZzsbvuKWGkhvZDwfSBhKGBM8GBMvLzcb0BYbJAgfUz2uP", "DMLYDhvHBgjVEa", "i2zFA2LSBa", "quKGz29HBcbYzxf1AxjLza", "4lIJ4lI14lMa4lIF4lIJ4lIk", "r3vPzgeGDxrLBNrL", "i2f0u3rLChm", "xxb4iowpR+AoP+wmUM1TpvTm", "6k+g5yIR5lIT4OcMia", "A2ji", "6kEM5O6N56Yu5lIT5B+difGGlYbzicHTBsK", "C2nVCMu", "4lIe4lI54lMi4lIH4lI34lIT4lIb4lIY4lIJ4lMd4lIk4lMj4lIh4lIY4lIz", "q29Uzwn0yxi", "C3rHDguUB25SAw5L", "rw50zxi", "igfJDgL2zq", "ww91igfYzsb0AguGDMLZAw9UigjYywLUig9MigeGCM9IB3rPyYbHCM0GDgHHDcbWAhLZAwnHBgX5ig9WzxjHDgvZigeGC21HCNrWAg9UzsbSEwLUzYbMywnLlxvWihvUzgvYigeGDg9WlwrVD24Gy2fTzxjHlGPuAguGyxr0ywnOzwqGAw1Hz2uGAxmGysbZAgfYCgvUzwqSignVBNrYyxn0lwvUAgfUy2vKignHBwvYysbWAg90BYbVzIb0AguGCgHVBMuGC2nYzwvUihDPDgGGysbMywLUDcbctfvfienpt1jesu5bveuGr1jjrcbVDMvYBgfPzc4k", "y2fTrxHWtwfUDwfS", "i3jLy0nVDw50", "i2zMzG", "w0fjlvrHC2TDieLnrsdMQkhLVi/MO4dMTyVLPlhOTku6ia", "ihbPEgvSCYbxsurficHOB3jPEM9UDgfSksbHBMqG", "5lIk5yIs6lw354k5", "CgvUzgLUzW", "0jZqSnc90lJqV9gd0lVrJ9gc0l7rGcaOq0GZndaP", "i3nLvgjVzhKGDhi6BgfZDc1JAgLSza", "y2XPzw50wq", "xsbJyw1LCMeGChGUifrOAxmGDgfWihDHCYbot1qGzxHLy3v0zwqU", "C3rHCNq", "6isA5PYS5zcn56EW", "vMvYDgLJywWGqKforcaO", "5ywO5Bga6k6+572U", "4PYtiowUJoAiKo+8MG", "4QYAioAiQUAOOEADVW", "w2rHDgeTzJ0IEsjD", "C3bHBG", "Aw1Hz2uVANbLzW", "5zU+5yop5lIT5B+d5yop57sG5PEG5Pwi", "5Qch5Bc65y2H5A69icHWEcK", "i2j0BK1RuNvUqwXS", "pc9WpG", "sg9TzsdKUlVLSy8", "BwfUEwnHBq", "tNvLDMeGy29UzxHPW7nU", "ywX3yxLZ", "ugvUignLBNrYzsby", "qvbjieTLEq", "Dg9mB2nHBgvtDhjPBMC", "5OMl5yQO5Rwl6k+v", "Aw5WDxruzxH0", "w0fjxsbTB3zLka", "5Q2L6AQKia", "Aw1Hz2vtBw9VDgHPBMDfBMfIBgvK", "C3rHDhvZqMfY", "5A656zszpEI3S+I/H++8JoE7P+E7REAjP+IHJa", "mta2mdG5DNrurKLi", "v2LKDgGGkhb4kq", "i21RqwrKr3jPzcaUyNrU", "ksdPMytOV5hMSQhMNiKI", "z2vTAw5PltmTzMXHC2GTChjLDMLLDW", "pg9WDgLVBIb2ywX1zt0I", "C29Tzq", "pgLUChv0ihr5Cgu9iMnOzwnRyM94iIa", "B2jQ", "w1fxrejhxsbHy3rPB25FCMf3oIa", "ugvUihvW", "q29TBwfUzcbIBg9JA2vKiokaLcbTAxnZAw5NoIa", "zg91yMXLlxrHCcbTB2rLoIbUzxH0ignSAwnRihjLy29YzhmGyxmGysbKB3vIBguTDgfW", "w2rHDgeTChjVDMLKzxjD", "5Qch5Bc65y2HiowUVsaVioMRMcaOChGSiduWig1Tkq", "5B6aihrOzw4G6l+95yQG5Q2L6AQK", "4PgGioAmH+s7Pow/HEMHU+s4SUIHJo+8MUs4IUs4GoADOsbivfrqioI/LowBNUwqJUwgJEwpKEs4I+s4GoADOE+8JoACUUAISoI/KowkQoMCGoIMGEAxTUMxTooaGUkrOsbyl1KG5y2v5l2n5lI6ig1T77Ym5y6F54k55PIV5PY65QkW6iEcieHptuuG54k577Yi5lIn5PIV5Bgp5BMv5BEM5lIk6kEs77Yj77Ym5z2q5Qch5B+f6Ag75zYO6l+q5yQO5yYf57UC77Yi6kEM5O6N56Yu5A696AUy5P6b6zMq77Yj5yAf77Ym6lAk55wm5lYA6kkR5OUs57UD44cc4PgIifOG5lIl6zMn5REX5BQM5y+w5PY65l2n6ywn572U55Qe44cm6kEM5O6N56Yu5lIl6zMn6lED56A744cn77Yi5lIa6iISidqUnx41lJbTBE+8IE+8JoI/H+A3SEwpR+IdVEwoI+wDJ+AjI+ACUUoaGUkrOYdOV5tLM54GwYiWiL0G5AsA5lI65lIY5y+J5PYQ5OMt5BYa5OIw6lwe5RQq5y+35PEG5y+L5P+e4Ocu4Ocu6zYa5ywi5zYO5PYS6l2V5lU26l+E5O6L6k6+5Ash77Yi5OMt5BYaienptsdLJ6pVViNJGilIKAqG5yop57sG5z2q5Qch5O2I566xig1TioEuSEACRoI9R+s7TUAmIEAGH+wUMU+8IoAGH+wWUUwnOs/LM77LG4/KUk3LV4mV6kEM5O6N56Yu5lIT5B+d77Yj5A6m5OIq77Ym6iEQ56cu56Il5BQp6zYa6iEQ6kgm5A6E546W6k+L5O2I566x44cc", "Bwf4vhvYBNm", "AxrLBxm", "y2fTlNn0B3a", "z3bPy2S6", "i3nLvgjVzhK", "BxmTywn0CW", "5OMl5yUv44og44k544oi", "z2XVyMfSigfUy2HVCIdOP6BMJQFNRjtKUk3LV4mGqca", "5PAW6isA5PYS77YA6l6t5ywL5zcn56EW5zco54k544cm5BYa5AEl5yI25l2C44cn5OIw55sO5lIl5PA55OYj6zkU5RE75yQG5Q2L6AQK", "DgHYzxnOB2XK", "5lIa6zsU5yIh5O2I5PY65l2n77YA5yQG6l296k+L5PY65l2n5Qch5A6A5PwW5O2U77Ym5BM26iEQ5yQO56E75yQO5yIW6k+L5PY65l2n5zU+5yop5lIT5B+d44cc", "7kcC7iQK7lky", "uMvZDgfYDcbMywLSzwq6ihTLCNj9", "uMvXDwLYzxmGs2fMyw4Gsu1ficJLJAhPPA3OVPpLHAxMS5uPigzVy3vZzwqGB24GDgHLihbOB25LigfUzcb0AguGA2v5yM9HCMqGCMvJDcbJywXPyNjHDgvKlG", "i3n3q2jI", "Bw9KzwXZ", "5BEY5yIh5O2I5yIW5y2v5yE75QIH5BYp", "i2j0BKrLBe9R", "5Bgp5BMv54k55yE7", "C2nYzwvUqMjVEa", "y2fUzgLKyxrLCW", "i3nWzwvKu2vNic5ZzwCTyNrU", "pc9ZCgfUpJXZCgfUignSyxnZpsjTiJ48l3nWyw4+", "quKGqvbjigTLEsbUB3qGy29UzMLNDxjLza", "xxb477YintbTBsdMOiFLSlRPGjRLUlJLUPtKUlOGnJaTmtuWChJVViNIGjtIGjrTBsdMJAlNRPFLJ6/OG73MLBtKVzpLPlhLH4BVViZLU7RORQ7PH43MLRdLGzRLHAJLSydMOiFLRPOV5Qch5Bc65y2H5O2v5O2j", "6l+q6kgm5PEL5B+x", "C2v0ug9PBNrLCKnHChr1CMu", "5PIV5zcM6l+q6kgm", "vgfWigHLCMu", "y29UDgLUDw91CW", "6l+y5RkH5Qch5A6A5zU+5yop5lIT5B+d5yop57sG77Ym6k+35ywi5zYO44cm5Qch5A6A5PY65l2n44cn5lIT54k55yE7iUwBVUwdJ+s4REw/GYi", "x2rPC21PC3m", "4PAGioAaPEwbNa", "r2vUzxjHDgvKihnSB3rZ", "CgvUvxa", "5y+Z5l6N5lIl77YA5AsA5Q2L5lU75yQHiokaLokaLcdMT7VLIQdLPjRKUkRMRAxPQQtMJiNPOBRLUO/MIAFOOyZVViZMN5dMRAxLPlhOTkxLJBpLGzZMRAlLKi7NU63JGii", "u2TYAxb0luvKAxrVCG", "5Ps25PwB5ygC5RUE77YA56E75yQO6yEp6kkR5yYf57UC6zkZ5yI2", "5B6Q546VigXVB3aG", "rhjPDMvYigzPBgvZig1PC3nPBMCGAw4GDgHPCYbPBNn0ywXSyxrPB24", "iIdLNzdMOiFPH43LJ6aGka", "i2j0BKnSzwfYvgv4Da", "ieaO", "77Ym6k+354k5iUs/NEwTMoACUUs9JslLHPNLHAxPHy3NVA4", "mda6mda", "ywn0AxzL", "5OYjig1HAw4UzxHLioEAHoAwUEw8J+AjP+IHJoAjI+wkV+s4JUEcUEwhU++8JoAjI+wkV+wUJoAiKowqJUIhQUwkQowBNUwBVUwdJ+s4REw/G+oaGG", "C3rLChm", "i2f0qMfKz2u", "C3LZDgvT", "yxbPs2v5", "lM5HDI1PDgvT", "0j3qVTcY0l7qTsdqV9c+0ltqUTc70y7rH9c10l3qUnc1", "ywjVCNrLza", "BM9Uzq", "C2nYzwvUt24", "yMLUza", "i2j0BK1Ru3rVCfj1BG", "j++8MUEcUslNRkyI6zsUicG", "ug9ZAxPPB25P", "quKGyxv0BW", "odeWEde0nda", "Ahr0Chm6lY9IywLSAwfUlMnVBNnVBguUywXPExvUlMnVBs8/yxbPs2v5pteJl2fWAs1RzxK", "C3rYB2TLu3r5Bgu", "quKG6l+u5zUE6z2EiePtt04GwW", "ndyW4OctnZaW", "C2nYB2XSsgvPz2H0", "CMvZDg9Yzq", "5BYa5AEl57k+5OMR6ywn572Uia", "5B2v5yI25lIT5lIn6io95yIh5O2I5PY65l2n", "nc4G6isA5PYS5B2v5yI26Ag1", "i2fPu2f2zq", "5y+V6l+E5O6L", "6yEn6k+v57Ut5P2F5zco57Ui5Q2I", "i21HBNvHBfnSB3rZ", "D2LKDgG", "ienwigrYB3a6ioAHHUI0Tow4P+I+UsJLSydPG6JOP4BPH47KUk3LV4pKUi3LJ6/KV6ePihb4psG", "rgLZy29UBMvJDa", "tmo2C2nOzw4", "AxaGD2vIy2fT", "BwvKAwfezxzPy2vZ", "ifTbssdLJP/OR7VMLBaGka", "AgLKzgvU", "wos4IUMzKa", "44cc6k+35A6m5OIq5Qch5A6A5zco6yEn6k+v77Yi57QI5Qgg5Qch6k6W77Yj44cc", "igzHAwW", "E2nHBx0G5BEY57Ur5A6A5zYOihTHCM19", "qwjVCNqGCMvXDwvZDgvK", "i3jdyw52yxm", "Aw5MBW", "i2HLBhbcB2r5", "vhLWzwqG", "z3bPy2S6Aw1N", "5l2/55sO5BIU5yQP", "kw1TiokgKIbhzw1PBMKGCMvWB3j0CYa", "6k+35ywi5ygC5Q2I5yI25l2C", "id0G", "5PEG5PY65l2n", "ksbTAxnZAw5NpvS", "5y+y6yEp5Q+u6l6d", "5AsA5QIH5Ocb5AsN5QIH5z6l5l6B5BQu5zwg6ycj5OUP77YA6zI/6yEm5lQr6ycA5lMj5y2d6zEUiff3zw4TvKZVViJLM73LHOxNM7tOV57VViZMJQJOJzaGCxDLBJmTDMWTzMXHC2JVViZLIP/OG73MNidLHAJVViNJGifhB29NBguGr2vTAw5P77Yi5Rw35Asw77Yj44cc5lIK5A625ywX55sO5zcm5lIa5Awx6k+g5yIR5O+q56s66k+n77Ym5yIh5O2I5y2Z55sO44cb5PEG6zYa6yEn5PAW6ywn572U77YB5Q+p5A6255QeiefqssblzxKV5QIH5z6ll+AoPEwpO+wCSowDGoElRoERI+s/NEwTMooaGEs6KUs4JEw9SEwtJEoaGUwpR+IUVUE9RUA4QEw6PU+8IddIGjmY77Ym5BU66k6UidaUmU+8IEw5TUoaJoA1I+IVLEI/NUAoPEoaJE+8JowKSEI0PEAxTUIhQUwkQoIVIUAwREI0PUwpT+wpR+EuQoAOOEwEI+A4HEwnLEoaGUAjGoACIsblzxKG5lUf5l+D5A2y5zYO5PYS5PY644cc", "BxmTC3vT", "BM9YBwfSAxPLzcb4lxvUAxrZihDPzguGAw4GveHjuYbPBwfNzq", "i3bPy2Tcyw5Uzxi", "tM8GAw1Hz2uGy2vUDhjLihbPEgvSihLLDcdIGjqGy2fSAwjYyxrLigzPCNn0", "quKG6iEQ5yQO6ywn572U5PY65l2nimk3iowjJEE9RUAJGoAFPq", "q29TCgXLDguGCgvUihbVC2L0Aw9UAw5NigLUieDSB2jHBcbtzxr0Aw5NCYbIzwzVCMuGCgLJA2LUzYb0AguGAw1Hz2uGy2vUDhjL", "rhjHzYbVBIb0AguGzMvLzcbMCM9Tihn0yxj0ihrVigvUzcaOrxnJihrVignHBMnLBcK", "CMDIysG1mIWYmteSmtuZldaUmtaP", "rwzMywnLCG", "igLTywDLignLBNrYzsaO", "quKGuhjVDMLKzxiGu2v0Dxa", "i2DcDg5jBwC", "y29UBI1KB3qG", "w0fjlvrHC2TDioMuRUEBMoAGOEMQJdOGDgfWpsG", "yxjTtwv0yq", "igfJDgLVBJ0I", "zgvWDgHjBNb1Da", "i3jLy05HBwu", "rhjVCcbKAxn0yw5JzsbTAw4Gkg1Tkq", "5PAT5BYa6l+E5O6L", "y2fTt24", "ugHVBMuGC2nYzwvUicHbssb2Awv3kq", "mJm0mtuYnJjrzhjTufy", "DgfW", "q29UC2vJDxrPDMuGD2fPDhmG4Ocuihn1z2DLC3rPBMCGBMf2s2v5pwHVBwuGDg8GCMv0DxjUihrVigHVBwuGC2nYzwvUigzPCNn0lG", "ksdOT53NPRSGpcaXnxb4icJNRkW", "4lII4lIX4lIh4lMe4lIH4lMi4lMa4lIk4lI34lMi4lIT4lIH4lIv4lMi4lIT", "5l2/55sO44kS44kK44oj", "5OM+5zU+igzPBMqTAw1NicJPMiJLGlWG", "i2zYyw1Ltw9KywW", "77YiquKG5PYn5yQH5zon5BQu6lAf5PE277Ym6ycA5BI45PIV572r57UC5RoI5yQO77Ym562j5yEG56Es5yAn54k55lIa5QYH5y2Z5y+V77YB6k+g5yIR5PYS6lQR5lIn5y+x5B2X5zon77Yj", "6zYa6kAb5BIU5yQP77YF", "77Ym5lIn5PU/5O2I5lI6ici", "w2rHDgeTzJ0IEcjD", "z3jPzc1JB2X1Bw46ms8TmtTMB250lxnPEMu6mtfWEdTJB2XVCJP2yxiOls1TDxrLzcK7BgLUzs1OzwLNAhq6ms41o3bHzgrPBMC6mNb4ida7", "Aw5WDxqGiG", "uhjVzMLSzsbYzwXVywrLza", "77Ym5l2g5ywO5Bga6kEM5O6N56Yu5Qch5A6A57Y65AsX77Ym6kEM5O6N56Yu5lIT5B+d5PYQ5O6O5A+8", "i2j0BLnHDMvdzMC", "w0fjxsbdvUI+UEEvJoIVGEAnRUs4JEI2SW", "BwTdyw5JzwW", "q29UDhjVBgXHyMXLihjLz2LVBIbmic8GvcaVifiGlYbcicHTBsK", "C2f2zsbIBg9JA2vKiokaLca", "iIbWCM9KDwnLzcbotYb2AxnPyMXLignOyw5NzsbMB3iGDgHLifnfq09orcb0Aw1LigLUigeGCM93icHMCMfTzsbKAwzMia", "i3nLrxjY", "5l2/55sO5yMn5O+q77YA5BEY5zYO44cmquKG6ywn572U44cn6ycj5OUP5l6B5BQu5zwg5BM25AgR5yAziefqssblzxNVViJLM73LHOxMJQJOJzdPGjRKUyNLJypPL67VViNJGihLT7lLROZMIjdMNlRKVy3MOiFLRPRJGihMKytLG4/LPltLJ6/NLkJVVjVMLOFMNkZOVPpLHAxPNidLRONOO4xLJAhPPA3OVPpLHAxMS5xJGii", "igzYB20GEsaOAw4GEw91CIaWlI4XmdaWihjLCgX5ihnWywnLksbIzwzVCMuGCMv0DxjUAw5NigL0lIbuAgLZigjPyxmGD2fZig1Lyxn1CMvKigfNywLUC3qGz3jVDw5KihrYDxrOiokaLcb0CNvZDcbPDc4", "7ioi66gC6RoG7lMO", "C3DHCa", "6l+q5yQO5yYf57UC5lIk6zMq", "ifVPLk7NM5JLJlRLHOvD", "5B2t5yMn6ywn572UicHku09okq", "Aw1Hz2uVCg5N", "pc9VChrPB24+cIaGica8l3nLBgvJDd48l3rKpGOGicaGphrKpJXPBNb1Dcb0ExbLpsjUDw1IzxiIigrHDgeTzJ0IEciGDMfSDwu9iG", "zMfPBgvKoIa", "i2nHBvnLBgvJDa", "DMfSDwu", "sw50zxj2ywWGkg1Zkq", "4PAGiejLCMHLBNrP", "t25LignSAwnRihn3AxrJAgvZihnSB3qSihjLBg9HzhmGAxrZignHBgLICMf0Aw9UigfUzcbTB3zLCYb0AguGyxjTihrVihrOyxqGAw1Hz2uGy2vUDhjLlG", "0jFqSnc/0lJrGDgmingb0lRrGnc40l/rGTc+0li", "iIaO", "wsaOChGP", "q29UBMvJDcb0AguGyxjTigfUzcbQB2CGAxqGB25JzsbMAxjZDa", "iU+8IoIHQca", "yxrnyxHjDgvY", "DxbKyxrLzef0", "ms4G6l+E5O6L6k6+5Ash77Yi5BEM5l6N5Qcp6Ag26yoO77Yj", "5zU+5yop5lIT5B+d5yop57sG5BEY5A2yieaG", "qNvNicyGugvUz2vTyMfUz2fU", "i2rLBe1ZzW", "CNvUihrOAxmGC3rLCa", "zw50CMLLCW", "x2XHC3ruyxbqB3m", "y2HHBMDL", "nJaWideZChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSihnHBNmTC2vYAwy", "q2XLyxi", "u3rVCcbTywTPBMCGyMvMB3jLihn3AxrJAgLUzYbZBg90CW", "pc90zd4kicaGidX0zd48C2vSzwn0igrHDgeTzJ0IDhLWzsi+cIaGicaGidXVChrPB24GDMfSDwu9iNrHCciG", "CMv0CNKGBg9VCcaOCNvUigzHBgXIywnRihrOzw4GCMuTzMLUzcK", "yxnZAwDU", "kYbozxC", "y29UBMvJDgvK", "sM9NicHTBsK", "0j3qTDgcinc/0l7qTnc60lVrJTgh0lxqVDc40y8", "5A6E5PE255s76z2I", "rhjPDMvYigzPBguGBwLZC2LUzYbPBIbWywnRywDL", "ENHJDMjUBq", "Dc1JDhjS", "i2j0BK5LD0nHBMnLBa", "phnWyw4Gy2XHC3m9iNjZlw5HBwuIpJWVC3bHBJ48C3bHBIbJBgfZCZ0ICNmTBwv0ysi+", "otK5", "i2j0BK1Ru3rVCa", "4lIv4lIX4lMj4lIh4lIe4lMi4lIYiefj", "lMj0BI50B29Sw2rHDgeTCgLJA10", "5yI25l2C5lITimk3ia", "q2fSAwjYyxrPB24GiW", "5PY65QkW6iEc5PYQ5BcX57UQ", "iZzJognMzG", "mtfWEcbZyw5ZlxnLCMLM", "cGPBzgLHz10Gs2v5igf1DgHLBNrPy2f0zwqSigj1DcbUBYbTB2rLBhmGyxjLigvUywjSzwqUievUywjSzsbHihzPC2LVBIbTB2rLBcbPBIb0AguGChjVDMLKzxiGy29UC29SzsbMAxjZDc4", "qxjTihbVCNqGyNvZEsdIGjqGy2XVC2uGB3rOzxiGy2XPzw50CYb1C2LUzYbPDa", "i2j0BKrLDLrN", "5OMN6kgm5lIT5lIn6io957Yw6l6r5Q2L6AQK", "qMfJAYdOV5tLM54", "u2XVDhmGkgLUig9YzgvYkq", "ywrKihrVigvSC2u", "i2rPC2nVBM5nyxnR", "DgvZDcbZD2LWzq", "i2j0BLjLzNjLC2HbCM1Z", "q29VCMrPBMf0zxmGyxjLieXpq0fmihrVihrOAxmGyMfUzdOGB3jPz2LUigf0ihrOzsbIyw5Kj3mGDg9WlwXLzNqGy29YBMvYlcb4idaT", "kYboB3v2zwf1", "i2j0BKnSAwnRsgvYzq", "iIbIDxqGDgHLihjLywWG", "5ywO5Bga5Qch5Bc65y2HiokgKcb7D33dL3TOFsbWEa", "i2DpzMzz", "54k55yE755s76z2I5y+w54k577YirxnJiowpLUA2Io+8Iq", "BwfRzxi", "z2v0twLUDxrLCW", "xsWGEsbPBIbB", "BwvTyMvYCW", "qxjTigeGyNv0Dg9Ulcb0AgvUigXLzNqTy2XPy2SGDgHLigzLzwqGDg8GC3rVCMuGDgHLig1Tihn0yxj0oYbYAwDODc1JBgLJAYbJBgvHCNmGAxqGDg8GkdaSmcKU", "AgvPz2H0oJiWChG7CgfKzgLUzZOWidzWEdTMB250lxnPEMu6mtfWEdS", "vMfYAwfIBgu", "z2vTAw5PltmTzMXHC2GTBgL0zs1WCMv2Awv3", "x21RtxvSDgK", "C3rVCa", "w2rHDgeTAte4BI1WAf0", "CMDIysGYntuSmJa5ldeWmIWWlJKP", "yMf0y2GGz2vUzxjHDgvKihnSB3rZoIa", "C3rYAxbFEq", "y3jLyxrLt2jQzwn0vvjm", "B3bLBMfP", "uhjVDg9RB2XS", "icdINjmG", "5zYO55s76z2I5lIk5lUo6lw354k55OYj5l2p5OUw5yIW57Ui54k577YirxnJiowpLUA2Io+8Iq", "Dg9eyxrHvvjm", "q2HHBMDLignVBMzPzYbMB2XKzxi", "i2rLChrOsw5WDxq", "DgfNia", "y2XLyxi", "DMvUzg9Yt3bLBG", "qwn0Aw9UCW", "i21Rsw1WB3j0t2S", "6l+E5O6L6k6+5Ash", "D2fPDa", "uMvNAw9UigjVDhrVBq", "6yEn5zcV5zco5lUn5PEG5Rov5OMt5BYa5lIY5y+J77YAE2vYCN0", "i21Ru3rLCfrPDgXL", "lIbqAwnRicyGC2f2zsbPDcbPBIbty3jPChqGugfYyw1LDgvYCYbMAxjZDc4", "zM9UDfnPEMu", "DgfWqcG", "C3bHBJPSyxn0lwnOAwXK", "w0fjlvrHC2TDifbst01qvcbOzwfKoIa", "y29SB3i", "Bwf0y2HLCIb3B3jRzxiGyM9KEsbTAxnZAw5N", "6l6t5ywL6l+z5lIa5Q2L55Qe6kAb5Rgc77Ym5l6l5AAc77YA54k55yE75B6U5l+H5zU+5Qch", "i2DtD2LWzvi", "w0fjxsbKzwr1CdOGs0vfucbJBhvZDgvYig49", "s0iGB3zLCMXHEtOGBM8Gy2zNic8GA2v5yM9HCMqGBM90ignHBgLICMf0zwq", "iowVUEw6LoEAHowBVUAGH+wKP+AMGUEoH+wCQcb4pq", "6yEn5zcV5AsX6lsL77YAE2vYCN0", "Aw1Hz2vtBw9VDgHPBMDrDwfSAxr5", "i21RuNvUu2nYAxb0CW", "55U45lY85BQM6zIi5yc8", "rw5KifKGkhb4kq", "u2f2zsbWCM9MAwXL", "jYdLPlhOTkuGCJ0", "qw5HBhL6zsb0AgLZihbOB3rVlIbszxr1CM4Gu1rssunuiePtt04GB25SEs4kcK1btKrbve9swtOGzxzLCNKGzMLLBgqGAw4GDgHLiePtt04GC2nOzw1HigjLBg93ie1vu1qGyMuGChjLC2vUDcb3AxrOihjLywWGDMfSDwvZiokaLcaIC2nYzwvUiJOGBNvSBcbVCIbHBIbLBxb0EsaIC2nYzwvUiIbVyMPLy3qGAxmGysbgquLmvvjflIbjzIb0AguGCgHVBMuGzgLZCgXHEsbPCYbOyxjKihrVihnLzsWGC3rPBgWGz2L2zsb5B3vYigjLC3qTzxn0Aw1HDguGyMjVEcbPBIbot1jnquXjwKveienpt1jesu5bvevtifT5x21PBIWGEf9TAw4SihLFBwf4lcb4x21HEf0UcGPgsvjtvdOGzgv0zxjTAw5LihDOzxrOzxiGDgHLihbOB3rVigfJDhvHBgX5ihnOB3DZigeGu01buLrqse9orsaOysbZAw5NBguGC2XHyIb3AxrOigeGy29UDgLUDw91CYbNBgfZCYbKAxnWBgf5ihnOB3DPBMCGvuK6igfWCcbPy29UCYWGDgv4DcWGyNv0Dg9UCYWGC3rHDhvZigjHCIKUcKXfrcbKB3qTBwf0CML4igjVyxjKCYWGCgvNyM9HCMrZihDPDgGGy29SB3jLzcbKB3rZlcbTzxnOl3bLCMzVCMf0zwqGCgXHDgvZlcbSAwDODhmSihjLzMXLy3rPB25Zig9Uig1LDgfSl3bSyxn0AwmSigfUzcbWyxj0AwfSigrHCMSGC2HHCgvZigfYzsbot1qGC21HCNrWAg9UzxmUcKLMihrOzxjLigLZie5pihjLywWGC21HCNrWAg9UzsbVy2n1ChLPBMCGysbSyxjNzsbWB3j0Aw9Uig9MihrOzsbMCMfTzsWGCMv0DxjUigv4ywn0BhK6cNSIBM90ugHVBMuIoIb0CNvLlcaICMvHC29UiJOGiNnOB3j0ihjLyxnVBIj9cGPjzIbHihjLywWGC21HCNrWAg9UzsbPCYbWCMvZzw50lcbVDxrWDxqGyM91BMrPBMCGyM94zxmGAw4GtK9stufmsvPfrcbdt09sreLoqvrfuZOGw3LFBwLUlcb4x21PBIWGEv9TyxGSihHFBwf4xsWGD2HLCMuGEt0WigLZigLTywDLihrVCcWGEt0XmdaWigLZigLTywDLigjVDhrVBsWGEd0WigLZigXLzNqSihG9mtaWmcbPCYbYAwDODc4GqwXSihzHBhvLCYbHCMuGAw50zwDLCNmGmc0XmdaWlGPpuKrfuIbfwefnueXficHTzw1VCML6zsb0AguGC2XVDcbWB3nPDgLVBNmPoIbHigrPC3bSyxKGz2XHC3mGC3bHBM5PBMCGEd00mc4UodyWigfUzcb5pteWlI45otaGtvvtvcbIzsb3CML0DgvUicjIyM94iJPBmtaSndaSotKWldG2mf0G4OcuihnSB3rZigfYzsbBEv9TAw4SihHFBwLUlcb5x21HEcWGEf9TyxHDlcbPlMuUihKGDMfSDwvZigLUihnSB3rZideGyw5KidmSihGGDMfSDwvZigLUihnSB3rZidiGyw5KidqUifDYAxrPBMCGwZqWldeWldG2mcW5otbDicH4igzPCNn0ksbPCYbHiezbvefmigvYCM9YlIbnywTLihn1CMuGiMnLBNrLCIiGBwf0y2HLCZOGEYj4iJO0ntaSiNKIoJuWmh0UcGP7cIaGiM5VDfbOB25LiJOGzMfSC2uScIaGiNnJCMvLBKjIB3GIoIb7iMjIB3GIoIbBmcWWldaSmf0SicjJzw50zxiIoIb7iNGIoJaSiNKIoJb9FsWkicaIC3rHDhvZqMfYiJOGEYjZExn0zw0IoIaIyw5KCM9Pzcj8iMLVCYj8iMHHCM1VBNLVCYiSicjOzwLNAhrFCMf0Aw8IoIaWFsWkicaIBMf2s2v5CYi6ihSkicaGicjIywnRiJOGEYj4x3jHDgLViJOWlcaIEv9YyxrPBYi6mh0ScIaGicaIAg9Tzsi6ihSIEf9YyxrPBYi6mcWGiNLFCMf0Aw8IoJb9laOGicaGiM1LBNuIoIb7iNHFCMf0Aw8IoJaSicj5x3jHDgLViJOWFqOGih0ScIaGiMTLEwjVyxjKiJOGEYjIyM94iJOGwZaSmcWWldbDlcaIDMLZAwjSzsi6ihrYDwv9cN0kcLj1BgvZigzVCIaIC2nYzwvUqMjVEciGkgfUie9csKvdvcb3AxrOigeGyMjVEcbHCNjHEsdIGjqGtKvwrviGysbZDhjPBMCSie5fvKvsig51BgWPoGOTicjZy3jLzw5cyM94iIbTzwfUCYb0AguGyM91BMrPBMCGyM94ig9MihrOzsbWAg9UzsDZigDSyxnZigrPC3bSyxKGCgfUzwWUieL0igLZigfUig9IAMvJDcb7iMjIB3GIoLT5x21PBIX4x21PBIX5x21HEcX4x21HEf0SicjJzw50zxiIoNSIEci6lI4SiNKIoI4UFx0Sig5VDcbHihrLEhqGzgvZy3jPChrPB24UcI0GswyGB3rOzxiGB2jQzwn0CYbHCMuGDMLZAwjSzsbUzwfYihrOzsbWAg9UzsaOyw5VDgHLCIbKzxzPy2uSihrHyMXLCYWGyM94zxmSigzPEhr1CMvZksWGAw5JBhvKzsbptKXzihrOzsbWAg9UzsDZigDSyxnZihbHBMvSiokaLcbUzxzLCIbSzxqGDgHLigjVEcbZCgLSBcbVBNrVig5LAwDOyM91CMLUzYbVyMPLy3rZig9YihrOzsbKzxnRihn1CMzHy2uUcI0Gu2fUAxr5ignOzwnRigjLzM9YzsbHBNn3zxjPBMC6igeGCgHVBMuGC2nYzwvUigLZigeGDgfSBcbYzwn0yw5NBguGkhDPzhrOl2HLAwDODcdIIyGGmc40ltaUnYbPBIbWB3j0CMfPDcKUieLMihLVDxiGyM94igLZignSB3nLihrVigeGu1fvqvjflcbPDcbPCYbxuK9orYdIGjqGEw91igLUy2X1zgvKig5VBI1Zy3jLzw4GyxjLyxm7ihnOCMLUAYb0BYb0AguGywn0DwfSigDSB3DPBMCVvuWGzgLZCgXHEsbNBgfZCY4klsbuAguGC2nYzwvUigLZihrOzsbftLrjuKuGz2XHC3mGzgLZCgXHEsbWyw5LBcbVzIb0AguGCgHVBMuSigzYB20GzwrNzsb0BYbLzgDLig9MihrOzsbHy3rPDMuGzgLZCgXHEsbHCMvHlGOTifrOzsbIB3vUzgfYEsbPCYb3AgvYzsb0AguGzgLZCgXHEsbNBgfZCYbTzwv0CYb0AguGCgHVBMuNCYbWAhLZAwnHBcbWBgfZDgLJl21LDgfSigzYyw1LiokaLcbot1qGD2HLCMuGyNjPz2H0ignVBNrLBNqGzw5KCY4klsbjtvbpuLrbtLq6ifrOzsbZy3jLzw4Gsu5dtfvervmGzgfYAY9IBgfJAYbHCMvHCYb0Agf0igfYzsbZDgLSBcbWyxj0ig9MihrOzsbKAxnWBgf5oIb0AguGyMXHy2SGDMLYDhvHBcbUyxzPz2f0Aw9UigjHCIbHDcb0AguGyM90Dg9TicH3AxrOigjHy2SVAg9Tzs9Tzw51igLJB25ZksWGDgHLig5VDgnOl3b1BMnOlwHVBguGyxjLysWGyw5KigfUEsbKyxjRifvjlIbbigjSywnRig5HDMLNyxrPB24GyMfYihnOB3DPBMCGzMfPBNqGC3LZDgvTigLJB25ZigLZifnusuXmifnduKvftIWGBM90igjLEMvSlGOTienssvrjq0fmiokaLcbKyxjRihDHBgXWyxbLCIbPCYbtq1jfru4Sig5VDcbIzxPLBdOGB24GysbOB21LihnJCMvLBIb3AxrOigeGzgfYAY9IBgfJAYb3ywXSCgfWzxiSihrOzsbSyxjNzsbKAw0GyxjLysbIzxr3zwvUihrOzsbZDgf0DxmGyMfYicHJBg9JAY9Iyxr0zxj5ihjVDYbHDcb0B3aPigfUzcb0AguGzMLYC3qGyNjPz2H0ihDPzgDLDhmVAwnVBNmGAxmGu1rjteWGteLuierju1bmqvKGyw5Kig11C3qGyMuGsu5tsurfihrOzsbIyM94lIbuAguGDg9WigvKz2uGC2L0CYbYAwDODcbHDcb0AguGC3rHDhvZigjHCIbYB3CGkg9MDgvUihLFBwLU4OMimc00mcKSig5LDMvYigf0ihrOzsbMAxjZDcbICMLNAhqGC2vHCMnOigjHCIbVCIbPy29UihjVDY4GqM94Aw5Nig9UBhKGDgHLigjYAwDODcbJB250zw50igjHBMqGBwfRzxmGDgHLigjVEcbMyxiGDg9VihnOB3j0iokaLcbHigzHDgfSigvYCM9YlGOTierVie5pvcbPBMnSDwrLihrOzsbWAhLZAwnHBcbIzxPLBc9MCMfTzs9IB2r5ig91DhnPzguGDgHLigDSyxnZlcb0AguGDgfIBguSig9YihjLzMXLy3rPB25Zig9Uihn1CNjVDw5KAw5Nig9IAMvJDhmUcI0GvhjHy2uGywXSigzVDxiGzwrNzxmGChjLy2LZzwX5oIbSzwz0Bw9ZDcbNBgfZCYbJB2X1Bw4SihjPz2H0Bw9ZDcbNBgfZCYbJB2X1Bw4SihrVCg1VC3qGz2XHC3mGCM93icHQDxn0igfIB3zLihrOzsbZDgf0DxmGyMfYignSB2nRl2LJB25ZihjVDYKSigjVDhrVBw1VC3qGz2XHC3mGCM93icHIzwXVDYb0AguGC3LZDgvTig5HDMLNyxrPB24GAwnVBNmPlGOTifrOzsb0B3aGzwrNzsbPCYb3AgvYzsb0AguGC3rHDhvZigjHCIbYB3CGyMvNAw5ZiokaLcbHihDPzguGC29SAwqTyMXHy2SGyxjLysbbqK9wrsb0AguGy2XVy2SVAwnVBNmGCM93ignVBNrHAw5PBMCGC3bLywTLCIbZBg90CYWGC2nYzxDZlcbVCIbWBgfZDgLJigLZihbOB25LigjVzhKGkgjLEMvSksWGBM90ihnJCMvLBIWGyw5Kig11C3qGyMuGzxHJBhvKzwqUcGPsDwXLCYbMB3iGiMLTywDLignLBNrLCIi6cI0Gq2vUDgvYig9MihrOzsbKAxnWBgf5igjVDw5KAw5NigjVEcbPBIbUB3jTywXPEMvKignVB3jKAw5HDgvZicGWlteWmdaPlGOkuNvSzxmGzM9YicjZDgf0DxncyxiUC3LZDgvTiJOklsaIAw9ZiIa9igLqAg9Uzs9PugfKoIbPt1mGC3rHDhvZigjHCIaODgLTzsbVBIbmruzuihnPzguGB2yGDgHLig5VDgnOl0r5BMfTAwmGsxnSyw5KlcbZAwDUywWVD2LMAs9Iyxr0zxj5ig9UihrOzsbYAwDODcKSig5ViefUzhjVAwqTC3r5BguGDgHYzwuTyNv0Dg9Uig5HDIbIyxiSihjVDw5KignVCM5LCNmGD2L0AcbKAxn0Aw5JDgL2zsbPt1mGBg9VAY4klsaIAgfYBw9UEw9ZiIa9ieH1yxDLAsbiyxjTB255t1m6ihn0yxr1CYbIyxiGAwnVBNmGyw5Kihn5C3rLBsbvssbPBIbiDwf3zwKGC3r5Bgu7igLMigL0ignVDwXKigjLigvPDgHLCIbbBMrYB2LKig9YieHHCM1VBNLpuYbHBMqGq2HPBMvZzsbjtuuVshvHD2vPigvSzw1LBNrZigfYzsb2AxnPyMXLlcbWCMvMzxiGiMHHCM1VBNLVCYiUcI0GiMfUzhjVAwqIid0GzxzLCNL0AgLUzYbLBhnLicHZDgfUzgfYzcbbBMrYB2LKihn0yxr1CYbIyxi6ihrPBwuGB24GDgHLihjPz2H0lcbIywnRl2HVBwuVCMvJzw50CYbUyxyGyNv0Dg9UCYbHDcbIB3r0B20PlGOkuNvSzxmGzM9YicjUyxzlzxLZiJOklsbdzw50zxiGB2yGzwfJAcbtwvnuru0GBMf2AwDHDgLVBIbIDxr0B24GkhrOzsbpuY1SzxzLBcbIywnRl2HVBwuVCMvJzw50CYbIDxr0B25ZigLUihrOzsbZExn0zw0GBMf2AwDHDgLVBIbIyxiGyxqGDgHLihzLCNKGyM90Dg9Tig9MihrOzsbZy3jLzw4SihvZDwfSBhKGysbIBgfJAY9KyxjRigjHCIKUcI0GiMjHy2SIid0Gtevgve1pu1qGkhrYAwfUz2XLl2fYCM93ksWGiMHVBwuIid0GtuLereXficHJAxjJBguVAg9YAxPVBNrHBcbSAw5LksWGiM1LBNuIid0GuKLhsfrnt1nuicHZCxvHCMuVDgHYzwuGBgLUzxmPlGOTifrOzxnLigfYzsbPBIb0AguGyM90Dg9TidyLig9MihrOzsbtq1jfru4G4OcuihrOzxKGBwf5igfWCgvHCIbHCYbMywLUDcbPy29UCYbVBIbHigjSywnRigjHCI4Grg8GtK9uignVBMz1C2uGDgHLBsb3AxrOigTLEwjVyxjKigTLExmGB3iGAw4TyxbWigj1DhrVBNmUcI0GswyGB25SEsbHigDLC3r1CMuGCgLSBcbPCYb2AxnPyMXLicHUBYbPy29UCYKSigvZDgLTyxrLihHFCMf0Aw89ntaWigzVCIbOB21LigfUzcbSzwf2zsbIywnRl21LBNuGyxqGDgHLigjHCIDZigjVDhrVBsbJB3jUzxjZlGOkuNvSzxmGzM9YicjRzxLIB2fYzci6cI0GswyGyw4GB24TC2nYzwvUigTLEwjVyxjKigLZihzPC2LIBguSigDPDMuGAxrZihbYzwnPC2uGyM91BMrPBMCGyM94lGOTifrOzsbRzxLIB2fYzcbjtKnmvurfuYbPDhmGyM90Dg9Tigz1BMn0Aw9UihjVDYaODgHLihjVDYb3AxrOideYmY9ZEw1IB2WGC3DPDgnOlcbJB21TysWGC3bHy2uVBwLJlcbWzxjPB2qSievUDgvYl1jLDhvYBIbHBMqGyw55igXHBMD1ywDLihrVz2DSzsbRzxLZks4GvgHLigTLEwjVyxjKj3mGyM90Dg9TigvKz2uGC2L0CYbKAxjLy3rSEsbbqK9wrsb0AguGC3LZDgvTig5HDMLNyxrPB24GyMfYiokaLcb0AgvYzsbPCYbUBYbNyxaGyMv0D2vLBIb0AgvTlGOTienssvrjq0fmoIbuAguGA2v5yM9HCMqNCYb0B3aGzwrNzsbPCYb0AguGve9qie9gifrirsbgsvjtvcbmrvrurviVtLvnqKvsieTfwsbst1CGkhrOzsbYB3CGD2L0AcbrlI5qig9UigeGuvDfuLrzigXHEw91DcKUierVie5pvcbPBMnSDwrLigfUExrOAw5Niefct1zfihrOzsbSzxr0zxjZiokaLcb0AguGy2fUzgLKyxrLl3n1z2DLC3rPB24GD29YzcbIyxiGkhbYzwrPy3rLzc13B3jKCYbZDhjPCcKSihrOzsbLBw9QAs92B2LJzs9Zzxr0Aw5NCYb0B29SyMfYlcbHBMqGDgHLigfWCcDZig93BIbPBNb1DcbIyxiGyxjLigfSBcbpvvrtsurfihrOzsbRzxLIB2fYzcbIB3GUieLUy2X1zgLUzYb0Agf0igz1BMn0Aw9UigfYzweGC3rYzxrJAgvZihrOzsbRzxKGBgf5B3v0igfUzcbLDMvYEsb0yxaGBgfUzhmGB2zMihrHCMDLDc4klsbjzIbUBYbRzxLIB2fYzcb2AxnPyMXLlcbZzxqGDMLZAwjSzt1MywXZzsbHBMqGyMjVEcb0BYbBmcWWldaSmf0U", "6k+35yU+6ycj6iEZ5Bcr5lIa5lIQ5PY65l2n", "w0fjxsbZDgfYDcbZy2fUiokaLcbOy289", "4OcuiowfQoMdQoATPEMQPoE7K+ADNYdIGjq", "zxHWB3n1CMvnB2rLoIa", "qxr0AxzPDmoGieLb", "z2XVyMfSlNbLBLnLDa", "lZiGzMfPBgvKoIa", "y2fW", "ihbOB25LkhmP", "5BEY5A+85ywL", "zg93BG", "w2rHDgeTzJ0IEtiIxq", "qwXPyMfIysbdBg91zcdcTYbuB25NEwKGuwLHBNDLBIbrD2vUlvzm", "5BEY5A6j6kof", "CMDIysG5nIWXndaSmJu1ldaUnsK", "CMvTB3zL", "Ahr0Chm6lY9Nzw5LCMf0AxzLBgfUz3vHz2uUz29Vz2XLyxbPCY5JB20VDJfIzxrH", "DgfWrM91BMq", "y29UDgfPBJ0", "r2XVyMfSifnLDhrPBMDZ", "5OM+5PAh5A2xigzPBMqTDgv4DcaI", "q29UBMvJDgvKimk3igHJBYa", "ywn0Aw9U", "tK9uifnftLq", "ktOG", "z2XVyMfSlNj1BgvYsgLUDa", "i21Ru3rLCezVCM0", "ksb0D2LJzsdIGjqGiG", "4OcuigLUC3bLy3rPBMCGC2nYzwvUigvSzw1LBNrZ4OcMiokaLa", "wc9zigXPBwL0CYaOzw52zwXVCguPlcbPBwfNzsbJzw50CMuSihbLBIbJzw50CMuSieHptuuGB2zMC2v0icHTBsKUienHBgLICMf0zwqGB25JzsbWzxiGCMLNlcbZAgfYzwqGyNKGywXSihnSB3rZoYaIu2f2zsaMigfWCgX5ihrVigfSBcbZBg90CYiGD3jPDgvZigv2zxj5DgHPBMCGyxqGB25Jzs4", "q291BNqGzNjVBsb2yxjPywjSzsaOB3b0Aw9UywWP", "B3bHy2L0Eq", "r2vYW6r0zxzLCMjPBMr1BMC", "CMDIysG1mIWYmteSmtuZldaUotuP", "q3jLyxrL", "cGRJGjdOR4RMLQ3JGjflzxKG5PYj5Pwi44cc6k+L6lsM5y+35B2t5yMn5y+V6k6/6zEUia", "44cc6k+35zYO5PY65l2n6k6+572U44cm6isA5PYS5y+c5PwW44cn5lIT5OU+5y+w5BM25l+D5A2y5zco5yAn5OMN6kgm", "u0nsruvo", "q2XPy2SGDgHLigLTywDLiokaLcb0AguGyxjTig1VDMvZihrOzxjLigfUzcb0yxbZlG", "s0Lmta", "6k+35zYO55s76z2I5lIk5OUw5Qgg6ycj5lITiduWBw0G5Qch5Bc65y2H5PYS6lQR", "kYbozxu", "E2nHBx0GAxmGyM91BMqGDg8GE2fYBx0", "uMvIAw5K", "u2XVDYdIHPiGzMfZDa", "yNrUigDOB3n0", "qwn0AxzPDhKGtg9N", "y2zNrMXHC2G", "6k+36l6t5ywLiefjioEBRUAGH+ApJ+I/Sa", "5yAz5ywL6ywn572U5PAh5lU255Qe5A6j5y2t6l6f5yQP6isA5PYS5z2q5Qch77Ym5l6B5Asw6yoO6iEQ5yQO5yYw5l2/55sO44cc", "5y+m5yE75OUg5OIq5lIK5QYH54k55yE777YB5RUr5yQO6l2S5lI65RUr5yQO5Q2L6AQK77YB5Q+p5Q2L55Qe6k6W5B2v6zE06zQu6l2S5lI65Q2L6AQK5BU25PE244cc", "ChrZ", "qNvNCYaMien1C3rVBsbezxzLBg9WBwvUDa", "ioACQUAiKowkN++8Ia", "Aw1Hz2uGkeeGDMLZAwjSzt8P", "q09nihbVCNqGD2fZihn0DwnRiokaLcbZzxj2AwnLigf1Dg8TCMvZDgfYDgvKlcbYzwnVBM5Ly3rPBMC", "ywXSu2v0DgXLza", "jYdIHPiG6lEZ6l+h77Yi6z2I5P2/5y+V6io95PYQ5Bgv5BYa5OIw5zYO5yw25lUw5yIg6Ag177Yj", "rgvSyxKGyMvMB3jLicHTCYK", "CMvWBgfJzufSBa", "6zI/6yEm5lQrimk3ioMaMUs5IEwnG+MxRIaOuxDLBI1wtcK", "57Ui5Q2I6isA5PYS", "kYdSG4JROzWG66Em65oK6RIW", "z2v0sw1Hz2veyxrH", "rgv2AwnLie5VDcbdB25Uzwn0zwq", "iJ48l3rLEhrHCMvHpG", "DgHLigLUDgvUzgvKihrHCMDLDa", "icH4pq", "A2LUza", "nJu0nu9psKjzvq", "z2v0rwXLBwvUDej5swq", "5y+Q5zYi5OYj6zsU5yY677YA5lIk6l655y6l6B2q5A2x5Q+n56YS5lIa5O6s77Yiux5q77Yj55Qe6Ag26yoO77Ym5lIl6l655y6l6B2q5BQv6kgm77YimtiZl+s4REIlSs/NQBRMOlWV56YMl+wpKEMaGE+8IEEAHos4I+AYV+oaGUE7NEs4JEIdVEAkIUwTL+AVJEs4IUAwUEEAHowkN+IdVEADOEwCIoI/M+ADPEkaLokaLowaMEMaIEIVJs/OGztMG7pMOi/JGihOOAJMG4xJGihORR7NVA7LM77MOiFPGQpKUidMNAhPG73KUi3NRPFPLk7NM5JVVjVPLk7KVy3LNzdMOiFMJiNNN6NLVAlMR5tKVOVMJAlNRPFVViZLPjRLNiJKUidMNAhMLBtNU4tPLk7KVy3LSlhOOQVMI4NKVlJLGy/NP7VVViJLRzFMR43OOyZNGRNLIldLGjNPGiNMOi/JGihLUPxOOyZNGRNLIldPLk7NM5JLPjBVViNJGilMI5BLROZLIldJGiZMIyVLIQJMTyVOR5xJGi3NGRNJGiZPLk7KVy3LJ6dLIQdJGi3VViZPU4tLNiJKUi7NNj/LRP7MJiNPLk7PH43LKiJLJBpKUlRLH4BNOA7JGii", "i2j0BLj1BKfIB3j0", "C2vYDMLJzsbYzxn0yxj0igzHAwXLzdOG", "5PYQ6k+g5yIR5yIW5lU75l2v5OMl5PY677Ym6k+35Qoa5P+L5OMl5PY65Pgg5Ps+5zkm5Pge5yop5As0", "qxjTihn3zwvWCYb0AguGBw90Aw9UigvUDMvSB3bLigf0iduWChGGC3rLChmUiefjigrLDgvJDhmGCgHVBMvZigfUzcbJCMvHDgvZigeGC2XVDcbMB3iGzwfJAcWGzMLSBgLUzYbPBIbZy3jLzw4GyM91BMrZlcbPBwfNzsbJzw50CMuSigTLEwjVyxjKihjLy3qSig5HDI1RzxKGy29VCMrPBMf0zxmGyw5Kihn5C3rLBsb0ExbLlIbszxf1AxjLCYb0AguGz2XVyMfSihjPzYbJywXPyNjHDgLVBIbMAxjZDc4", "6l+E5O6L6k6+5Ash77YA5OMt5BYa5lIY5y+J5BM25yID5AEl5yYw5PY65QkW6iEc77Ym6l+E5O6L5OIq5yQF5zco5OMn6io95l2/55sO5ywO6yoO5yQF6io944cc6AAw5QYH5l2/55sO6iUL5O+q56s6iUACQUAJGoA1I+wiSoMPSEwkQoACJEwkOslVViZNGRNLH7VJGiZLRONOO4xPQBhLIQJJGi3VViJMIjBOV57MJQxML7BLVlNNQPFNGRNNOA7LRPRVViNVViZLNkGGvufdioAoIoADG+s4REEcUslMMk8I77Ym6AMX5yQO5PYn5yQH77YisNHIu2vYDMLJzE+8IEs8MUIhQUwkQowUIEIJHEw5TUwqR+wkQo+8JoMPSEwkQoAwH+s7TUw3SUMAJ+I9R+s7TUwgHEE9RU+8JoAxOoMCGowpPUAjVUwUIEIJHEwmHEoaGG", "5Rwl6k+v6l+E5O6L", "C2f2zvzHCG", "ieXVB2SGyxqGDgHLign1CNjLBNqGC2nYzwvUoIbKAwqGEw91ig9Wzw4GDgHLienpuLjfq1qGyxbWigzVCIb0AguGz29HBcWGB3iGDgHLifDst05hig9UzsaOzs5NlIbHigzVBgrLCIbVCIbHigrPzMzLCMvUDcbHChaPpW", "zhjVAwrJyw0", "Aw5ZDgfSBgvK", "BwTjBxbVCNrnB2rHBa", "kYdMLRdOPO8", "kxb4lcbHDMCGka", "z2XVyMfSlNbPy2TiAw50", "qxjTigrYB3bKB3DUicSGuMvMCMvZAdOGBgLZDhmGCgX1z2DLzcbdsdm0mcbHCM1ZoYbWAwnRihrOzsbKzxzPy2uGDg8GDxnLlG", "tg9VCa", "z3jLy3q6", "5OMl5PY65Bgp5BMv5yop57sG5yY65z+F", "Ev9YyxrPBW", "BgvMDa", "vMLZAw9UluXmtsbWCM92AwrLCIbWAwnRzxi6iefSAwjHyMeGuxDLBI1wtcaOzgLYzwn0ienOAw5HigfJy2vZCYWGCxDLBJmTDMWTzMXHC2GGCMvJB21Tzw5KzwqSignVDMvYCYbHBgWGzMvHDhvYzxmPigfUzcbhB29NBguGr2vTAw5PicHVDMvYC2vHCYKUiejVDgGGC2HHCMuGDgHLifnbtuuGCMvJB2DUAxrPB24GChjVBxb0CYdIGjqGANvZDcbZD2L0y2GGyw5KihvZzsWGBM8GCMuTDhjHAw5PBMCUievHy2GGChjVDMLKzxiGA2v5l21VzgvSl2jHC2vvuKWGAxmGC2f2zwqGAw5KzxbLBMrLBNrSEs4GvgvTCgvYyxr1CMuGkddIGjmYlcaWlJiGCMvJB21Tzw5KzwqPihbSDxmGysaIvgvZDcbJB25Uzwn0Aw9UiIbIDxr0B24GDgHHDcbHDxrVlwrPywDUB3nLCYbHDMfPBgfIBguGBw9KzwXZig9UigzHAwX1CMuUieTLExmGC3rHEsbVBIb0AgLZig1Hy2HPBMuGB25SEs4", "5RUr5yQOicG", "ihn0zxbZiokaLa", "4Ocuihj1BM5PBMCG", "sgvSCa", "kYdMLRdLU7O", "r29Vz2XLieDLBwLUAq", "ywLby3rPB24", "zgvWDgG", "zxzLCNK", "5OYh5lUK5PYQ5lIl5y+r77Ym6l+y57Y65Qch5A6A6Ag577YA", "Bw0G6kEM5O6N56Yu5lIT5B+dpq", "iUwhUUEoSd8", "w0fjxsbZAg90iW", "C3DPCgvqEa", "r3vHCMrHCG", "CMDIysGYnteSmtKXldm2ldaUmtqP", "tM8GC3rLChmGDg8GC2f2zq", "ksdMM7/MJAiGquKG5z2q5QchicG", "i3jqEeXHyMvS", "z2XVyMfSignHBgLICMf0Aw9UigfWCgXPzwqGDg8G", "Bg9VCa", "i2DtD2LWzvq", "ihnJCMvLBIbRzxLZpq", "lcbZBg90pq", "ioEYVUs/RJOGiG", "77Ym5BEY6yEn6k+via", "CMvZvW", "w2rHDgeTzJ0IzgvSyxKIxq", "5PEG55s76z2I", "CMDIysGYndaSoduSmta3ldaUotuP", "pc9VChrPB24+cIaGicaGidXVChrPB24GDMfSDwu9iNn3AxbLiIa", "5BYv5Poo6ygL5Rwl5lIo55wm6z2I5lQl5lU244cc", "Dgv4DgfYzwe", "4PA2ioI/KoIHJowfQoMdQca", "ig5HDKTLEtPOB21LiokgKIdMUixNQBOGD3jVBMDuyxbZicG", "B3v0", "C3rYB2TL", "igrYB3a6ioAOOEwEI+AHHUI/KEAwUEw9OIbYyxrPBZ0", "vhjHDMvSievUDMvSB3bL", "z2XVyMfSq2fS", "y2fTzxjHignVBNrYB2WGCMvQzwn0zwq6ia", "u3rPBgWGy2fUBM90ig9Wzw4GDgHLihbVCNqGywz0zxiGCMvZDgfYDdOGE2vYCN0", "q2fTzxjHig5VDcbJywXPyNjHDgvKoIbYDwXLCIbJyxjKic8GzNjHBwuGC2L6zsbHCMuGC3rPBgWGkdaSmcKUie5VignVBw1HBMqGD2fZihnLBNqUienHBgLICMf0zsb3AxrOihrOzsbVCMLNAw5HBcbJB25MAwCUzxHLigzPCNn0lG", "EcX5igfYzsb0AguGA2v5ienftLrsrsbPBIbot1jnquXjwKveignVB3jKAw5HDgvZig9MifrisvmGy3jVCdOGEcaWpwXLzNqGzwrNzsWGmtaWmd1YAwDODcbLzgDLoYb5ida9Dg9WigvKz2uSideWmda9yM90Dg9TigvKz2uGkgLUDgvNzxjZidaTmtaWmcKU", "sNHIu2vYDMLJzsdLT7lPH43LKk8", "55sO6iEQ54s26k+T6kIa5O+p6l+W5l2G6kAb5ygA5lUa5lMi77YmquKG6ycA6l+h5Pge5yop5As06kEc5A+F5OMl5PY655s76z2I77Ym6iEQ5lI75yAZ562w54k55yE7l+A7KEwkQc/OVPpLHAxLUBBPQBhLIQJMNlRMORdOH4lMIAFOOyZIGjtIGjtNNiVKUidNNlZJGihLGzRKUidMRAxVViZNM7tLIldLROZMIjdJGilLJ6/MIORLPjRKUkROPOhMSylMJiNMRAxPQQtKUllOGztVViZKVP3MRkhMIAFOOyZJGii", "Cg9PBNrLCMXLyxzL", "cKXPC3qGzxzLCNKGyxbWigLJB24GEw91ignHBIbtruuGAw4GveHjuYbIyw5KicHPBMnSDwrPBMCGDgHLigjVDhrVBsbKB2nRigjHCIbPy29UCYbSAwTLifbOB25LlcbnzxnZywDLCYWGq2HYB21LlcbqAg90B3mSienHBwvYysbPzIbWCMvZzw50ktOGCMvWB3j0ihrOzsbJzw50CMuGB2yGAxrZifnrvufsrsbPy29UihbPy3r1CMuGkg5VDcb0AguGDgv4DcbSywjLBcKSihjLywrPBMCGywDHAw5ZDcb0AguGte9dquWGz3jPzc4GuKvbrcb0AguGzxHHy3qGBgfIzwWGDgv4DcbWCMLUDgvKihvUzgvYihrOzsbPy29UlGO", "z2vZDc5WDwXS", "BwfUDwfSihrHCdOG", "i3jLy3rjBMzV", "icHZAg91BgqGyMuGBMvHCI1ZCxvHCMuPlIbeCMfNigfYB3vUzcb0AguGntbTBsbJyxjKig9UBhKU", "zxHLy3v0Aw9UignOywLUigv4y2vWDgLVBJOG", "ChjVDMLKzxi", "CMDIysGYnteSmtKXldm2ldaUosK", "BwfRAw5N", "5PY65l2n5OMl5PY65Bgp5BMv", "lcdLHAJLUkC", "nI4GquKGvgfZA3mGCgfNzq", "Bw9Kzq", "u1LtvevniezfrurcqunloIb5B3vYihrHCcbHDcbJyw1LCMeTCgL4zwWGka", "6igu57o75OIr5lUS77Yi54k55yE76lEZ6l2S77Yj77YA", "ioMuMEIVR+wDKoAGH+AlPUAiQUI/NUE7Rsa", "qw5HBhLZzsb0AgLZihnOyxjWzw5LzcbZBwfYDhbOB25LihnJCMvLBIbWAg90BYb3AxrOihrOzsbIBhvLignVB3jKAw5HDguGz3jPzc4kvgHLigLTywDLigLZia", "qebymJK3lJzzmZaWlJaGicdIHPiGifO0lJGGicdIHPlVViJNRyNLVOuGodaWFJe1mdbTC++8IEkgKIaGwJa", "twfUDwfSifrLC3q", "56s65l6lidBVVjPJDxjS77Yiv2LUzg93CYbdtuqGlYbmAw51EcdLNyFLJ6/VViK", "quNJGR/JGRNJGQ8", "lNjZlwXHyG", "q29VCMrPBMf0zxmGAw4GveHjuYbZDhjPCcDZihbPEgvSCYWGB3jPz2LUihrVCc1Szwz0lG", "icHHCM1Zpq", "5zU+5yop5lIT5B+difGGlYbzicHTBsK", "uhjLCc4GuemGjIbWAg9UzsbZzxr1CcbIzwzVCMuGzMLYC3qGDxnL", "i2zYyw1LvW", "z2v0u2v0DgLUz3m", "uMvJB2DUAxPLzca", "Aw5KzxHpzG", "ksbPCYbpvvrtsurfihrOzsbWAg9UzsbNBgfZCYbHBMqGD2fZie5pvcbLEgvJDxrLzc4GuMuTCMvHzcb0AguGz3jPzcbHBMqGDgHLigjVDw5KCYWGyw5KigfUC3DLCIb3AxrOigfUigLUlxnJCMvLBIbJB29YzgLUyxrLig9YihnLyxjJAcbMB3iGDgHLihrHCMDLDc4", "iow3SUwTMowCQo+8JoIVT+ABToAnOUE8LUwpTW", "5zU+5yop5lIT5B+d", "u2nYAxb0ifjLy29YzgvY", "iIdIHPiGiW", "Bg9N", "ihrHChmGy2fWDhvYzwqUifbYzxnZifnHDMuU", "tMv1igXHzgvU", "i3n3AxrJAe51Bq", "C29YDa", "i2j0BKfPqxv0B0nHBgLI", "B3bLBG", "5RkH5PYj5y+V5yIG6zMK55Qe5PY65l2n", "56s65l6lidpVVjRPLB/MJiK", "u2nHBIbmyxLVDxqGuMv2Awv3", "y2fUy2vSzwq", "q29UzxHPW7nUigrLigrPC3bVC2L0AxzV", "ieniquLoievyq0vqveLptJOG", "Dhj1zq", "q29UBMvJDcbMAxjZDa", "Ate4BG", "tM8GyxjTihnLBgvJDgvK", "nc4GtMv2zxiGCMvWB3j0ihr3BYbLBgvTzw50CYbJBg9ZzxiGDgHHBIa3nsbUB3jTywXPEMvKihvUAxrZicHHyM91Dca0mcbJyw1LCMeGCgL4zwXZks4", "lM5HDMTLEs1IDg5Bzgf0ys1UyxzRzxLD", "6k+35ywi6l+E5O6L5PY65QkW6iEc", "6kEM5O6N56Yu5lIT5B+d", "4PYtihnHDMvK", "z2XVyMfSlMnHBerVBMu", "qxjT", "B25SB2fK", "iokaLcbYzwzYzxnOig9YihjLy29UBMvJDa", "ksdLNkJLSy/LUzxNJRVNKOpOJipLM7qGwW", "vgLKywSGDgvYAhvIDw5N", "CgvUu3rYB2TL", "w2rHDgeTy2fWzgLTpsi", "igTLEsbJB29YzgLUyxrLig1PC3nPBMCG4OcuihbPy2SGAxqGD2L0AcdIJjyG", "vgHPCYbPBNn0ywXSCYbHBMqGC3rHCNrZihrOzsbkEgjtzxj2AwnLigrYAxzLCIaOysbMzxCGC2vJB25KCYKUienSAwnRie9llcb0AgvUignOB29ZzsaIwwvZiIbPBIb0AguGvufdihbYB21WDc4", "zgLZywjSzwq", "igLUihrOAxmGAw1Hz2uNCYbWAxHLBcbZCgfJzsKGyMvMB3jLihjLDhvYBMLUzYbPDc4GvgHPCYbIAwfZihDHCYbTzwfZDxjLzcbHz2fPBNn0igDYB3vUzcb0CNv0AcdIGjqGDhj1C3qGAxqU", "5yop57sGifG", "ksdLKOZKVAdKUyVLIy3NGRNPLjNOV4FNMOqGka", "CM91BMq", "zgvSzxrL", "y2XHC3nmAxn0", "5OYj6zsU5z2q5QchicHWEcK", "lsbdt09sreLoqvrfifndquXfoIb1C2uGtK9stufmsvPfrcaWlI4XmdaWieLovevhrviGy29VCMrPBMf0zxm6ihGGyw5KihCGyxjLihjLBgf0AxzLihrVihrOzsbPBwfNzsbxsuruscaOmd1Szwz0igvKz2uSideWmda9CMLNAhqGzwrNzsKSihKGyw5KigGGCMvSyxrPDMuGDg8GDgHLigLTywDLieHfsuDivcaOmd10B3aSideWmda9yM90Dg9Tks4GuMfUz2vZoIaWpd14pd0XmdaWlcaWpd15pd0XmdaWlcaWpd13pd0XmdaWlcaWpd1Opd0XmdaWoYb4k3C8pteWmdaSihKRAdW9mtaWmc4", "6ycF5BQM5PUY57Q/", "5Qch5A6A5PwW5O2U5PEG5Pwi", "quKG55UU5Qch77Yi6iEQ54s26k+T6kIa5O+p6l+W6kAb5ygA5lUa5lMi77Yj", "nc4GtMv2zxiGCMvWB3j0ihr3BYbLBgvTzw50CYbJBg9ZzxiGDgHHBIa0mhb4lG", "BwfUDwfSihrHCa", "iowaMEMaIEMaIEs8Mo+8MUAOOEwEI+MaIsaO", "5Q+u6l6d5yc8", "CMvHC29U", "pt8IxhmQoLXZkIGTp1TCzc5DkYK", "y29UBMvJDgvKia", "pgrPDIbJBgfZCZ0IAgvSCc1Hy3rPB25ZiJ4", "Bg9VCevUza", "C3bLzwq", "u3rVCcbTywTPBMCGzMLYC3q", "ksdOKl3LNkJLUPxPG6GGzg9JAYdMOi/VViJLUlJMLl7NM7JLHOWV55U45PY677Yj77Ym5l2G6k+06kAb5OM+iG", "y2fTq2fWCW", "i3n3vg8", "DhjPBq", "5OMt5BYa5AsX6lsL77YA", "uMvWBhKGD2L0AcbLEgfJDgX5oIbpsW", "4lIb4lIY4lIJ4lMa4lIk4lI34lMi4lIT4lIH4lIv4lMi4lIT4lMd4lIR4lIH4lMi", "5y2H6AwT6l6t5ywL5Rov6zsU55Uy5yop57sG5PwW5O2U", "C2nYB2XSsw50B1zPzxC", "vgLTzw91DcaOBxmP", "5lIo54k55yE755U45zcm77Ym5y+Q5PIV6jc956Yu5zco55Qe562j5B6f5OUj6zw/5yIWidGWmh4XntaWBxpVVjO", "iZa0mtqXyW", "E2fYBx0", "i2f0sxrLCG", "y2fTqwzpBG", "5Q+R57gZ57QN56E75yQO44cb54k55yE75lIo6iEQ5A6A5lMj6lsD5AgE5Bcu6l2O6l+55OMl5yQ/44cc", "nc4Gu2nYAxb0ifjLy29YzgvYihbHz2u", "tM8GC3rLChm", "i3bHz2uTBwfUDwfS", "ioMDOUENRW", "ihbOB25LkhmPlIbhCMvLBIbIB3HLCYa9ihbOB25LihnJCMvLBNmSigjSDwuGyM9YzgvYid0GyxjTihjHBMDLlIbdB25MAxjTihrVignVBNrPBNvLigzPBMuTC2nHBI4", "6kEM5O6N56Yu5y+V5O6N5yY65PYa5BQv6yoO5l2n572Ux19F", "i2j0BK1PBG", "i2DfBNzy", "yxrnyxjRzxi", "i21nBuXHyMvS", "imoxia", "kYdMT7VLIQdMRAxPQQq", "y2fUDMfZ", "54k55yE755s76z2I5lU75Osp5l2n572U77Ym5PY65QkW6iEc56E75yQO5yIW6k+L54k55BM254k55yE777Yi5y6F54Miig1HAw4UzxHLiowqJoASVU+8IEoaGG", "v29YA2LUzYb3Awr0Ac9OzwLNAhqGywz0zxiGCM90yxrPB247ihbPEgvS4OAsBw0Gy29UDMvYC2LVBIbPCYbIyxnLzcbVBIb0AgLZlIbqB3j0CMfPDcbPCYb1C3vHBgX5idu0mcddLYa5nJaU", "y29UzMLKzw5Jzq", "C3rHCNrLzef0", "4PYtiowUJoAiKo+8JowfSEwiM+w7UIa", "rgvZy3jPyMuGD2HHDcb5B3uGD2fUDcbPBIbUyxr1CMfSigXHBMD1ywDLlIbuAguGquKGD2f0y2HLCYb0AguGCgHVBMuGC2nYzwvUihrOCM91z2GGDgHLignHBwvYysbHBMqGzhjPDMvZihrOzsbHCM0GDg8GDgfWic8GC3DPCguGlYb0ExbLlcbVBMuGDMLZDwfSigrLy2LZAw9Uigf0igeGDgLTzs4Gq2HHAw4GBxvSDgLWBguGC3rLChmGDgHHDcbYDw4GAw4GB3jKzxiU", "u3rHCNqGBwfRAw5N", "xsbJzw50zxi9", "vgHLihbOB25LigDSyxnZig9Jy3vWAwvZihGGAw4GwW", "q2XPy2SGsw1Hz2uGy2vUDhjLigzPCNn0lcb0AgvUignSAwnRihrOzsbWAg9UzsbZy3jLzw4Gy2vUDhjLig9UihrOzsbMzwvK", "xs4GswyGDgfYz2v0Aw5NigeGA2v5lcb4ig11C3qGyMuGAw5ZAwrLihrOzsbRzxLIB2fYzcbYzwn0yw5NBguGkg9Yyw5NzsbKyxnOzwqPlIbdB25ZAwrLCIb1C2LUzYb0AguGiMLUChv0iIbHy3rPB24GAw5ZDgvHzc4", "i2nHBgLIsgLUDa", "5P2H5lU257g75z6l", "5zUE5yIW5zU+5yop5lIT5B+d", "Aw5WDxq6iG", "tM8GC2XVDhm", "xsb5wW", "uhvSAxnJAq", "i2j0BKnVBMzPCM1pAW", "56s65l6lidFVVjPqExrOB27VViHYzxf1zxn0CYdKUllOOyZLJ5hPGihVViK", "CgHVBMvZ", "rhjPDMvYihnLCNzPy2uGAw5ZDgfSBgvK", "B25uAw1LB3v0pxnRAxaG4OAsignVBNrPBNvL", "AgvSCc5JB250ywn0qM9KEq", "ifTLzgDLxq", "ig1T", "6zw/5OYjicG", "BwTsDw5tBg90CW", "CMDIysGXmdGSmtqWldi1nsWWlJeYkq", "B25uAw1LB3v0", "ieLMihDYB25Nlcb5B3vYihrHCcbJB29YzgLUyxrLihDHCYbprKyG4OcuigLKzw50Awz5ihrOzsb3CM9UzYbPy29Uj3mGCg9ZAxrPB24GCMvSyxrPDMuGDg8GEw91CIbuuLvfihrHCMDLDcbHBMqGq09suKvdvcb0AguGy29VCMrPBMf0zs4GuMvTzw1Izxi6ihGGAxmGse9ssvPptLrbtcaOBgvMDc1YAwDODcKSihKGAxmGvKvsveLdquWGkhvWlwrVD24PlIbjzIb0AguGD3jVBMCGAwnVBIbPCYb0BYb0AguGuKLhsfqGB2yGEw91CIb0yxjNzxqSierfq1jfqvnfihGGyNKGFJGWoYbPzIb0BYb0AguGtevgvcWGsu5duKvbu0uGEcbIEsb+odaUierVie5pvcb0yxaGDgHLihnHBwuGy29VCMrPBMf0zsbHz2fPBI4", "5zYO5A6E5PE255s76z2I5lIk5OUw5Qgg5y+w5yc877Ym5OIw5O2v5O2j5PY65QkW6iEc5B2t5yMn5l2n572U77Ym54s25zco5l+D5A2y44cc", "sw52ywXPzcbWzw4Gy2vUDhjLig1TicHPCYb0AguGyxjTihn0AwXSig5LyxiGAg9Tzt8P", "quyGyxv0BW", "6kEM5O6N56Yu5A6A5l2n77Yi5Pw05PY65Qch5A6A77Ym5lIa5QYH5y2Z5y+V77Yj", "iokgKIdNP7SO", "quKG5A+56k+D", "kw1TioI2HEwhUUAEGEMzKcbB", "5OUn54wN5lIT4OcMia", "nI4GquKG5lU75yQH6Ag1", "8j+NOcbbssdOH6RLIQJMIAFOOyZVVjO", "s2v5ienVB3jKAw5HDgvZicHWEcK", "i21dzw50CMu", "y2fTtgfUzhnJyxbL", "Cg9PBNq", "Dg9tDhjPBMC", "zMLUzeLTzW", "igLUC3bLy3tMM7/MJAlLKi7NSR7KV67LVilLUlG6ia", "i2j0BLjLy1nHDMu", "lNnLzY1NCM91Ca", "i2nVBM5eB3q", "igHVCML6B250ywWSidaUlG", "i2j0BKnHBvrVz2DSzq", "rmoPy29UBMvJDgvY", "rxHHBxbSzsa2oIbJDxjSicHxAw5KB3DZiennrcaVieXPBNv4kq", "Dg9HC3qG", "C3rHCNqUy2XLyxjLza", "uMvJB3jKigv2zxj5ihbOB25LihrHCcb3AxrOigL0CYbPBNrLCNzHBcWGDgHLBIbWBgf5ihrOzsbZy3jPChqGyMfJAYbVBIbZzwXLy3rLzcbZBg90CY4", "tg9JyxrLihrOzsbZBwfYDhbOB25Lj3mGz2XHC3mGzgLZCgXHEsbWyw5LBcbPBIb0AgLZihbOB3rVlIbszxr1CM4Gu1rssunuiePtt04GB25SEsWGBM8GBwfYA2rVD24Sig5Vigv4DhjHihrLEhq6cNSIyMjVEci6w3LFBwLUlhHFBwLUlhLFBwf4lhHFBwf4xx0klsbjBNrLz2vYCYaWlteWmdaGBM9YBwfSAxPLzcbJB29YzgLUyxrLCYaOEt0WigLTywDLihrVCcWGEd0WigLTywDLigXLzNqPlIbtBg90ig9YzgvYigLZihKSEcX5lhGG4Ocuigv4yw1WBguGz2XHC3mGC3bHBM5PBMCGEd00mc4UodyWlhK9mtaUlJK5mcdIHPiGwZeWldqWldK5mcW4nJbDlGOTieLUy2X1zguGDgHLievoveLsrsbNBgfZCYbKAxnWBgf5icHIBgfJAYbUyxyGyMfYigf0ihrOzsbIB3r0B20Gyw5Kig5VDgnOl3b1BMnOlwHVBguGAw5JBhvKzwqPlcbLEgnSDwrLihrOzsbWAhLZAwnHBcbMCMfTzs9IzxPLBc4", "yxbFyxrFC3rLChm", "yxbW", "yxbFCMvJB3jKx2XHBMrZy2fWzq", "i3nWlxjPz2H0", "E2H9", "ms4Gr2XVyMfSignHBgLICMf0Aw9UigrVBMuG4PYtcG", "7jEW6RkW65cO", "sw5ZDgfSBgLUzYbKCML2zxiG4OcuihbSzwfZzsbHChbYB3zLihrOzsbvqumGChjVBxb04OcM", "5P2H5lU2igLMiokgKIa", "5OM+5zU+5PcC57sI5yY65z+F562w55wL", "5OMl5yQO5RUr5yQO", "vhvYBIbVBIbYzwnVCMrPBMCSignSAwnRic8GC3DPCguGB24GDgHLignHBNzHCYbHBMqGzxzLCNKGywn0Aw9UigLZignHChr1CMvKigfZihn0zxbZoYbYzxbSyxKGD2L0AcbZCgvLzcbJB250CM9SigfUzcbZyxzLlIbty3jPChrZigfYzsbZAgfYzwqGyNKGywXSigfYBxmU", "Dw5RBM93BIbHy3rPB24GiG", "i21Rq2fUDMfZ", "0jJqMc3qT9cW0ltqSngh0lG", "yxbWBgLJyxrPB24VAMf2yxnJCMLWDa", "xsbWzw5nBt1B", "ic8G", "cKLMihrOzsbOywXMlxDPzhrOici", "5zg95lITigHPDcaO", "i2fPqxbPs2v5", "z2vTAw5PltiUmc1MBgfZAc1LEha", "CxDLBJmTDMWTCgX1CW", "5B6a44cm5OM+5lIn5yIW5PE244cn5lQm57QN5Q2L6AQK6l+95yQG", "ksbMywLSzwq6ia", "DgvTCgXHDguGCMvHzhK", "CMvWzwf0", "rw5YzwDPC3rYzxi", "i2zFzhjVCe1PBG", "y2fTzxjHignHCgfIAwXPDgLLCZOG", "yMfZzsbZBg90lcbKAxjLy3rPB24GCIHPz2H0ks9Kkg93BIKSignVDw50lcbZCgfJAw5Nig1TiokaLcbLlMCUideSCIWZldKY", "DMfYAwfIBguGy29TCgfYzq", "BgfZDfbVCW", "5QcH5yEg6AQm6k+b", "tMf2", "i3bHz2uTzgfZAgjVyxjK", "5y+y6yEp5zcn", "ChvZAa", "qwT0DwfSAxnPzxjLBG", "5y+y6yEpihnLDca", "sw5ZDgfSBgvYigzPBMLZAgvKiokaLcbYzxbSDwCGvvncigfUzcbJBgLJAYbszwzYzxnO", "BwfUDwfS", "y29UDgfPBNm", "w0fjxsbZBg90iW", "E25HBwv9", "rMvOBgvYicyGrw50D2LJA2X1BMC", "5OUw6ycj5PcC57sI5yY65z+F77Yi5P2+5BYa55sF5Pwi77YmrxnJiowpLUA2Io+8Iq", "lMf0lxn0zxaTzgvS", "zMLSzq", "t3zLCNnLyxmGBxvSDgLTB2rHBcbTB2rLBcb3AxrOihn0CM9UzYb2AxnPB24Gz3jVDw5KAw5NigfUzcbku09oig91Dhb1DdSGCMvXDwLYzxmGysbWCM94EsbPBIbTywLUBgfUzcbdAgLUys4Gq3jLyxrLigfUiefqssbRzxKGAw4Gr29Vz2XLiefjifn0DwrPBY4", "phnWyw4Gy2XHC3m9iNqIpG", "CgXHy2vOB2XKzxi", "phnWyw4Gy2XHC3m9iMrVDci+pc9ZCgfUpJXZCgfUpG", "qKfdsW", "q2XPy2SGuNvSzxiGy2fYzca1mg1TigfUzcbKCMfNigeGyM94igfYB3vUzcb0AguGntbTBsbJyxjKig9UihrOzsbMzwvK", "ioATPE+8Iq", "5OMN6kgm6isA5PYS", "tgLTAxqGyxbWBgLLzcb0BYb7BN0GC2XVDcHZkq", "ksGP", "pt8IxhmQoLXZkIiOkd86w14IxfXDFfXClIKQksi", "6k+35ywi5zYO44cm5ywO5Bga6k6+572UiokgKIdOP6BMJQFNRjtLRPRKVy3JGi3LROZMIjdMLBtMNlRMOiFLRPRVViZLUBBLNkJMNkZMNlRKVy3NGRNLH7VLM77LG4/KUk3LV4pLKi7PH43OR5u", "i2j0BLnOB3q", "5Ps+5AsN5Qoa5P+L5y+r546WicG", "y2fUy2vSBgvKigj5ihvZzxi", "r2vZDhvYzq", "ioAwSowDKoAGHYaO", "kE+8Jos4OUw8GYaI", "kEMxToACIEEPUUMAMsdIHPiG5BU25lY4koIHPEwBNUw6LEMdQowkN+IdVEIHJcK", "kYdGUypGUkVGUkhGUyG", "5zU+5yop5lIT5B+d77YA5zYO55s76z2I54k55yE75OMl5PY65Bgp5BMv5lIT5B+d5y2Z5y+V77Yi6kEM5O6N56Yu5lIT5B+d55sX5ywO5Bga5Qch5A6A6iEQ5yQO5O6O5A+877Yj", "lhLpsZ0", "Bw0O", "i2j0BK1RuNvUqwjVCNq", "rNvSBcbMCMfTzq", "zhvY", "ugLJAYbHihbYB3zPzgvYigfUzcbZzxqGAxrZiefqssbRzxKGAw4GquKGq29UzMLN", "5lIo5A+86iIQ5QcpkoMHTJ0", "vMLZDwfSihn0zxaGzwrPDg9YoIb0yxaGlYbSB25NlxbYzxnZic8GC3DPCguGlYbpq1iGlYbMAw5KlwLTywDLihDPDgGGyNjHBMnOzxmSigXVB3bZigfUzcb2yxjPywjSzxmG4Ocuigv4zwn1DgvKigj5ihrOzsbHCM0GD2L0AcbJyw1LCMeGDMLZAw9UlG", "oIaI", "4OYwioEuU+MDOUwpLUEcUq", "5B+R5O235OMl5yQ/", "Ef9YyxrPBW", "5B6aigvSC2uG6l+95yQG5Q2L6AQK", "r2vZDgK", "zhvHBMTVDsa9ios4SUwpO+wpT++8IoACRoACUUACJEwkOEwBUUwUMIaW77Yj77YBAgnVid0G6lwe5RQq5y+377Ym5B+f6Ag75AsN5lQoiddVViZLKkBLIjNMNi3LIQhKUi3LK43LUPtMJiFKU6tJGilMNi3LIQhOV5tLM57LRzFNRkBKUllMLBdNU4tVVjPBiJeIxsdMIjdLIP/JGifBiJaIxsdML6dLJ6xMN4qV5AsX6lsL44cc", "5PYQ5OIQ5y+w77Yi5BU66k6UidyWlte0mhb4iowWJ+wBVU+8Iq", "iokaLcb0yxaGDgHLigzLzwq", "5OM+5lIn5yIW5zU+54Mh77Ym5A656zsz562w55wLpEE7IoATOG", "y29UC3rYDwn0B3i", "zM9UDa", "rwrPDg9YigrPihnJCMLWDa", "44cq5OMl5PY644cr5A6j6kof5y2H6AwT6l6t5ywL5Rov77YA5PYS6l2V5lU255Qe5PAh5A2x6l6t5ywL5yQF6io977Yi6isA5PYSiUI+K+wfPEAwH+ACRclJGifbssdKU7VLIQhOVPpLHAxVViNLV4xPOBVLNkJOOQVMJQFMIyVMNlRKUiRLRONOO4uI5y2H6AwT6l6t5ywL5RovidaUnc42iUw5TUIUVUs4UUM7MoIUPoMuRUEBMooaGUATPEMQPo+8MUkrOcdNGRNKUiVMLRNMJiNPKQ7MIzpLVidOVPpLHAxMS5xMLOFKU7BLPlNVVjVIKAeG5OQkiownOEMLREI+K+wfPEAZLv8WlJqUnI5HCgSG6ycA6l+h5PwW5O2U57Q/ic8GvsdNM5GGlYdOGyRLPkNLT6xLHBFKVkdLIldMIyVMNlRVVjVIKAiG5zYO5OMl5PY65lIk54k55yE7iefqsYdLROZMIjdLRONOO4xVViJPNidLHyhORRGI5A6j6kof5PYQ55+L5P2L5RQq5BQu55sOiU+8IE+8M+krOYdMIyVMNlOG6k6+572UiokgKIdNS7VNU58G4OAsioIVREIOGowsJoI+K+wfPEAZLE+8IoMdQowiHUACUUwEI+s4UIlPLk7NM5JKUi7OVPpLHAxMS5uI77Yj4OAsiowqR+EuQclLJAhPPA3OVPpLHAxMS5uI5BM26k6+5lI65B2t5yMn6BUy6k6K6l6t5ywL5Rov77YB4PgKioEcUEwhU+I+K+wfPEAHHUEHRUIUPow8UEwhUUEAHoAyR+wnOEMLREMuRUEBMooaGKfjioIhQUwkQoMfJEE9RI9bssdKU7VLIQhMIAFOOyZLIy3KUz/KVjRMO4dMN6xOR6xOVPpLHAxMS5xMMk/LKkBLSlhNU6RJGii", "vgvZDcbdB25Uzwn0Aw9U", "BwvHC3vYzvrLEhq", "i2zFyMfJAW", "562j5B6fihDHAxqG", "5PwW5A2x6iEQ5yQO5yIh5O2I5PwW5A2x6zsU55Uy", "5RUH6lAZ5lUL5lIk5P2H5lU25zco54k55yE744cm56gU5A6A44cn5BYa5AEl6iEQ5yQO5OMR5O+p6ywn572U44cc", "txvSDgKTC3rLCcb0yxnR", "5OMN6kgm5AsX6lsL", "ios4QUAOOEwEI++8JowjJsaYmcdKUkRVVjOk", "BwTsDw5UAw5N", "C3bHy2u", "igvSzw1LBNrZicG", "ksdLNkJMIyVMNlRLSy/LUzxLPjBVViZLT7lOPOhMSyiGquKG6yEn55Yl572r5Qc844cc", "5zU+5yop5lIT5B+difG", "iowUJoAiKo+8Ia", "vg9Vig1HBNKGC2XVDhmG4Ocuig1HEcaXmcbWzxiGyxjT", "5l+D5A2y5AsX6lsL77YA", "C2nYAxb0ihnHDMvKoIa", "lsbsrufeihrOzsb0yxjNzxqGCg9ZAxrPB24GywDHAw5ZDcb0AgvZzsbSywjLBhmGyw5KigLUDgvYCg9SyxrLlIbszxr1CM4Gy29VCMrPBMf0zxmGAw4GveHjuYbPBwfNzsDZigfJDhvHBcbWAxHLBcbZCgfJzs4", "5y+Z5l6N5lIk77YA6ycj5OUP5PY65l2n77Yi5ywi5yQG6l296k+L5OMl5PY655Qe5Qch5A6A6ywn572U77Yj44cc", "C3bSAxq", "iIbYyxC9ka", "rxjYB3jLCYb5igrLC2fYCM9SBg8", "5zU95yAf55U06l+E44cb6ycF5BQM5B+R44cb5lU35Qc85l2o77YmCxDLBJmTDMWTzMXHC2GG5PsV5OYb6kEg6kEj5A6A5l2n5lIo57Ut5P6e5yYwiePtt04G6l6t5yE677Ym5PY65l2n5OMR5O+pl+wfG+E0OoIVHUwiQY9bssdKU7VLIQhLHAJPG6JPGilNLkJJGilLNkJPMl/PH4ZKUPhNMB7NGRZMJQFLIlBLJ7dLIjVLU7OGqvbjluTfwE+8JoAOOEwEI+MMLUASOEIWG+EuQos8MUIhQUwkQow8GoMaMU+8Ios5N+wpR+wCQooaJoAOOEwEI+w5V+wCUUoaJEAjI+wkQow8GoMaMU+8IEoaGG", "i21pCMLLBNrcDg4", "CMvJB3jKAw5N", "6lw354k5ifGGkhb4kq", "E2fYBx0G5BEY57Ur5A6AihTJyw19", "56s65l6lidtVVjRMU5hLIQJVViJKUiRMU5hKUlRKVOVVViK", "Ahr0CdOVlZeYnY4WlJaUmtO4mdGYl015v2nMu2vYDMLJzs9NzxrZDhjPBMC", "6l+q6kgm5lIT", "CMvSB2fK", "u2vUzcaMihj1BG", "xEkaLokaLoIlPEIIQ+wjLoEAHoAyR+ECN+wUNUwBVUAGH++8JoIVT+wCQoACUUs9JEIUVUE9RUMhJEAwSoAGH+wUMUoaJoAjI+ACUUwXJ+w5LEwdJ+E0OowmUUwFN+oaJE+8Iow9K+wjJEwpS+I+UEEvJowpR+IdVEwbJ+wWJ++8Iq", "6isA5PYS5yI25l2C", "rNjHBwuGC2L6zsbZzxqGDg8G", "y29Uza", "BMf2s2v5CW", "cUkgKIdOR6xMQkhLNOVMNkRLVidPGjRMIjyGsuqG5BEY5AsX5Pwi44cc6k+35yIW5l6B5BQu5zwg5O6N5yI25y+W56gU6k6K5QIH5z6l5zcn5OU85yAz5Q2J56gU5lIu5BEY5BYa6ycA77Ym5OIw5Ps555sO5O6O6i2q5QIH5z6l44cc", "A2jsyG", "cLnuuKLdvcbku09oig9UBhKSig5Vig1HCMTKB3DUoIb7iNnJCMvLBIi6iNnOB3j0igrLC2nYAxb0Aw9UiIWIzwXLBwvUDhmIoLT7iMXHyMvSiJOIzxHHy3qGDMLZAwjSzsb0zxH0iIWIDhLWzsi6iMfWChXIDxr0B258DgfIFgLUChv0Fg1LBNv8BgLUAYiSiNGIoJaSiNKIoJaSiMnVBMyIoJaUmh1DFq", "zgLZCgXHEq", "6k+35ywi6ycj5OUP5B2v5yI25PY65l2n", "ksdIGjqGAw5Qzwn0zwqGAw50BYbbssbWCM9TChrZlG", "vxnLCIbhDwLKzq", "ksbJB25Mpq", "sg9YCYbSAwDUzq", "5OMN6kgm5PY65l2n77Yi5OYj5y+36Ag65BQp77Yj", "DgfYz2v0", "q2XPy2S", "phrLEhrHCMvHihjVD3m9iJiIihbSywnLAg9SzgvYpsi", "u3rVCcbYzwnVCMrPBMCGyMvMB3jLihn3AxrJAgLUzYbZBg90CW", "twLZC2LUzYbUyxyTA2v5ignVB3jKAw5HDgu6ia", "ugvUigrLChrOicHTBsK", "z2vTAw5P", "qwz0zxiGCMv0CMLLCW", "iIbWCM9KDwnLzcbSAxr0BguGDMLZAwjSzsbJAgfUz2uGkgzYyw1LigrPzMyG", "zwXZzvn0zxbZ", "CMvWBgfJzq", "tM8GCgHVBMvZigrLDgvJDgvK", "C2LT", "BMfTzq", "r2XVyMfSihj1BgvYignHCMqG4OAqihT3FCoxE2H9ihb4", "quyG6iEQ5yQO", "C2L6zq", "lcbJBhvZDgvYCZ0", "i2j0BK1RuNvUrxHLyW", "lIbdB21WBgv0zsbJywXPyNjHDgLVBIaOCMvKlwHPz2HSAwDODgvKigzPzwXKCYKU", "5PY65l2n6k6+572U", "qMLUza", "6k+g5yIR55s76z2I5ywd57sG", "imk3iokjPa", "zxnJyxbL", "kYbbzgqGzMfSBgjHy2SGC3rLCa", "wcaOChGP", "B3b0Aw9UCW", "iJOG", "x19RAwXSqwXSx18", "CMvJB3jKu2XVDa", "6k+35ywi5ygC5Q2I5B2v5yI2", "iYm8yNv0Dg9UignSyxnZpsjIDg4Gz2HVC3qGC20IigrHDgeTDMvUzg9Ylw9Wzw49iMLTzsi+5OMt5BYa6l6t5ywL5RoviefqsYdMLOFKU7BLPlK8l2j1DhrVBJ4Gpgj1DhrVBIbJBgfZCZ0IyNrUigDOB3n0ihnTiIbKyxrHlxzLBMrVCI1VCgvUpsjKCML2zxiIpUAjK+w8GoMPSEwkQoEOI+w6J+AwH+s7TUwKUtWVyNv0Dg9UpG", "zNjVBq", "6k+36l6t5ywL5y+y6yEp5zcn", "Dw5RBM93BIbZDgvWihr5Cgu6ia", "u2nYAxb0CYaOBxvSDgKP", "ig1VzgvSCYbHy2nLC3nPyMXLlIbgAxjZDcaYmdOk", "tgf1BMnOAw5NigrYAxzLCIbPBNn0ywXSzxlIGky", "quKGzxjYB3i6ia", "q29Uzwn0ywrV", "rxnJyxbL", "C2XVDhm", "rNjHBwuGAgvPz2H0icHWEcWGCM90yxrLzcK", "i2fPtgf5B3v0sw1N", "rvHqioAjI+wkQa", "vu5dquXjqLjbveve", "44cq55s16isr44cr5A6j6kofienimZqWios4SUwpO+MPSEwkQo+8MUACUUAISoIhGUMaMUI/HYbdsdm0mc9dsdm0msbvu0iG6iQV54Mh5lIo55s16isr6ycA5l+H44cc6iUL6k6+5Ash5yIx6kgO6yEm5OMR5O+p5lIn5yIW5PY65QkW6iEc56UV5y+J77Yi5PI+56s6ienimZqWig5VDcbKzxrLy3rLzo+8IE+8JoIVT+wfIowUIEIJHsbdsdm0mcdPQBhLIQJVViZLHO3PH43MLRdMJ5lMI5tMNlRMORdOH4iGvvnc44cb54k544cm5yI35PAW44cn77YB5lUn5OMR5lIn5yIW5y+V5PU05O2IifvtqIdMLBdMJA7NUR/MIjBMJQxLJ6pVViJKVjJLHyJNM7tOV57KUlVMNB8GvvnciowpO++8JowlV+EuQoAjQEwXLEwDNU+8IEoaGG", "rg91yMXLihrHChmGyMvJB21Lihr3BYbJBgLJAYbZDgvWCZSGC3DPCgvZigjLy29TzsbZD2LWzsbZDgvWCZSGzxzLCNKGz2fWigjLy29TzxmGDgHLihn0zxaGzgvSyxKU", "ihzLCNrPy2fSBhKPlG", "kYdqNDc+0llrI9c5", "BwfKzv8", "5PAW5BU65PY65l2n", "qMfJAW", "6kEM5O6N56Yu5lIT5B+dl+wpR+AoP+wmUG", "5ywO5BIN5PcC57sI", "quKGz29HBcaOD2HHDcb0BYbKBYK", "ioMuRUEBMowmUUwFN+AlPUAiQJOGDgfWihK9", "u2nYAxb0ifbHCMfTzxrLCNm", "y2fTlM5VDejVDw5K", "wcbTyxG", "CMDIysGYndaSoduSmta3ldaUosK", "5yI25l2C5lIT5lIn6io95yIh5O2I5PY65l2n", "y2XVC2vqyxrO", "6k+35ywi5zYOiefjioMfJEE9RUMHTEwHQ+wgMsa", "ignYzwf0zwq", "quyV5PUD5ywjl+wiHUI+QoEoHY/MQkRNQ5BLSy/LIiFMJAlVVjVLT6BPLk7NGRNLH7VNLlVPNAiGpsdOSipOR5xNGRNLH7VVViJNGRNLROZOH6RLIQJLM57LM77LG4/KUk3LV4pVViNVVjVLJ7pPLk7MI5BLIQGGpsdNRjtLIjlVVjVKUiVMLRNMMl7NPlOGufGGlYbntsdLRP7ML7BLNzdMOiFJGii", "77Yi5O6L6l+r5PA55B2I77Ym6z2E5OMl5PY65Bgp5BMv77YjyMjVEd0", "Cg9YDhjHAxq", "57Y65Bcr5OYj6zsU5z2q5Qch77YA", "qebymJK3lJzzmZuWlJdVViJOTBFNGRNVViNIHPiGifO0lJJVViJOKl3NRjtVViKk4OAsifGYotCUnLKZmJaUmcdIHPiGwdi5nY42wti5mc4WiokgKIbymJK3lJzzmJyWlJdVViJOVAJOV7NNGRNVViKk4OAsifOW77Yi5OQS56Yu77Yj", "BNvSBa", "EMGTq04", "q2fUBM90ihn3AxrJAcbZBg90CYb3AgLSzsbYDw5UAw5N", "4PYtigrVBMu6ia", "i2f0q2HHDa", "yNv0Dg9U", "DxjS5zYW5z2a", "Bw92zq", "quyGzML4zwq", "5Q2J5zYO5zcV5yQO6AMX5yQO5A6j6kof56Il5BQp4OcM", "rw5KifGGkhb4kq", "uxvVDguGDgHLihDOB2XLifvstcbZBYb0AguGC2HLBgWGzg9LCYbUB3qGDhj1BMnHDguGAxqGyxqGjJO", "iZaWma", "iow8OcaO", "xsbIDxqGEd0", "5Q2J5zYO5lIT5Q2I4OcM", "i2j0BLjLy05LDW", "6lw354k5ifKGkhb4kq", "w0fjxsbdvUI+UEE8MoE7HUwmLIG", "5Pge5yop5As05PYQ5BYa5zcV", "q29UBMvJDcb0AguGyxjTlcbQB2CGDg8GBg9JyxrLihrOzsbWAg9UzsWGy2fWDhvYzsaMihnHDMuGC2XVDcbWyxjHBwv0zxjZlG", "wdbzmfOWid0G5lIk55s15zUE6zU277YBwhTTBx1zE21TFsa9ioESLowWLUw5S+MDOUENU+wkQowiScaOwcXzksdMR6VNSBpVVjTAE21TFsa9ioINPUAoP+ESLcbAioI9Tos4I+MzJEwiSoAmH+wUMUAVQ+EXS++8IoIqVEESLo+8IE+8M1OWid0G5OQS56Yu77YBmca9iowfS+MxREs4SUwpO+oaGG", "vhLWzq", "BM8Gy2fTzxjHigzYyw1L", "Cg9PBNrLCKLK", "twvUDq", "kE+8JoEuU+MDOUs4IUAjVUs4JEwiSci", "Cg9PBNrLCM1VDMu", "CgH5C1K", "q3jLyxrLic8GzgvSzxrLic8GC3DPDgnOihnSB3rZicHTyxGGmtaGCgvYigfYBsKUievHy2GGC2XVDcbRzwvWCYbPDhmGB3DUihbHCMfTzxrLCNmU", "w0fjlvrHC2TDioE7MowiTUMuRUEBMoAHHJOGyxrlyKjVDw5KCZ0", "iIb3AxrOAw4GmtGWignHBwvYys1WAxHLBhmGB2yGDgHHDcbWB2LUDc4Gww91igfYzsbYzwfKAw5NihrOzsbxuK9orYbPy29UlIbszs1Zy2fUihrOzsbftLrjuKuGAg9TzsbZy3jLzw4Gy2fYzwz1BgX5iokaLcbSB29Rigf0ievwrvjzigLJB24Sie5pvcbQDxn0ihrOzsbVBMuGBMvHCIaO", "i2nHBvn0ywDL", "ioAUTtOG", "C2v0tgLUzurHC2G", "igfUzcaR", "5y2H6AwT6zsU55Uy5yY65z+F44cb5OMl5PY65Bgp5BMv44cb5RI45OIp5yY65z+F77YA54k55yE75OYj6zkU5zco5zYO55s76z2I5lIk5OUw5yE65A+55BQu5yY65z+F77Ym6zQp5l+D5A2y5PY65l2n5yAz5ywL6ywn572U44cc", "6k+35ywi5A6m5OIq5ywO5Bga5Qch5A6A77Yi6l+q5yQO5yYf57UCl+INPUAoP+ESLos4REw/GY/LM77LG4/KUk3LV4mV5Qch5Bc65y2H77Yj", "sw1WB3j0ihjLy29YzgvKihnJCMLWDa", "swDUB3jLihrOzsbZExn0zw0GBMf2AwDHDgLVBIbIyxiGyxqGDgHLihzLCNKGyM90Dg9TlG", "z2v0sxrLBq", "lsb0AguGq2HPBMvZzsbMDwXSlxDPzhrOihbLCMLVzcaI44cciIbPCYbHieXbuKDfigHVBgXVDYbYAw5NiokaLcbKBYbot1qGCgLJAYbPDc4klsbKBYbot1qGCgLJAYbJB21TysaIlciGy29SB24GiJOIig9Yigj1BgXLDcaIWRCIlG", "uNvSzxiGy2fYzcbxic8GscaOChGSiduWig1Tkq", "BMv3tw9KywW", "C2vHCMnO", "Dw5IAw5K", "ug9PBNrZ", "ksbWEcdcTYbWzw4Gka", "i2zFCKW", "5PY65QkW6iEc6l6t5ywL", "rgLYzwn0ienOAw5HigfJy2vZCYWGzMfZDcbHBMqGy2HLyxa7ihf3zw4ZlxzSlwzSyxnOihn1ChbVCNrZihzPC3vHBcbNCM91BMrPBMCGyw5Kihn0CNvJDhvYzwqGsLnptIbHBMqGy292zxjZihnSB3qGC2nHBM5PBMCSigvSzw1LBNqGCMvJB2DUAxrPB24Gyw5KiefjihrHC2TZlIbdCMvHDguGyw4GqvbjluTfwsbPBIbbBgLIywjHie1VzgvSifn0DwrPBZSGDgHLig1VzgvSigfJDgL2yxrLCYbVBIbMAxjZDcbJywXSicHVCIbLBMfIBguGAxqGAw4Gtw9KzwWGugXHEMePlG", "DwLK", "ksbKB2nRwt0", "i21HBNvHBfnSB3q", "yMjVEa", "i21Rt3jPzw50qNrU", "BwTtBg90C1nLBa", "iIbHBNL3AgvYzs4Gww91CIbYzwfKAw5NigLZig1VCMuGDgHHBIb+mtGWignHBwvYys1WAxHLBhmGyxDHEsbMCM9TihrOzsb0CNvLigLJB24UieXVB2SGyxqGDgHLiezvteWGAw1Hz2uGywDHAw46igzPBMqGiG", "BMf0DxjHBfDPzhrO", "vw5IAw5K", "z2XVyMfSlM5LzwrjBwC", "u3rLCa", "uMvWzwf0zwqGDgfWig5LyxiGka", "5RkH5PYj5y+V5A+85ywL55Qe5B2v5yI26isA5PYS", "BM90igeGCgHVBMu", "CgH5C0nLBNrLCG", "6lwe5RQq5y+3icHOy28P", "i2zFCgvUwq", "i2j0BKjHDgnOr2vU", "i2j0BKrPC2nVBM5Ly3q", "otjWEa", "ihnSB3rZignYzwf0zwq", "iokgKIbWAhLZq2vUDgvYpsG", "i21Rq291BNq", "5PYQ5OM+5yIW5PAh5A2x77Yi562j5B6fia", "pc9ZCgfUpG", "q29UDgfJDcb1CYaOy2XPy2SGDg8GANvTCcK6", "iokgKca", "rwrPDcbZy3jPChq", "ksbTBq", "sgLSzMu", "cUkgKIbuAguGqvbjigTLEsbPCYb3CM9UzYbVCIbYzxzVA2vKoYbWBgvHC2uGCMuTy2HLy2SGAxqU", "0khqVTgf0ydqSnc90lJrGTgm", "ios4QUwXJ+wKLUwfG+E0OcbB", "yMfJAY9Tzw515BEM5y+Z6AkG5ycsiokgKIdKUQtMJAi", "x19guKfnruHFxW", "cNjLDhj5Aw5NlI4U", "6jc95zYO6zsU55Uy5yAf6yoOkoMuRUEBMow6Lt0", "BxmG4OAsia", "i2f0q2fUDMfZ", "uMvIB3vUzcb7y2fTFsb0BYb7yxjTFq", "i2j0BKLUC3rHBgXtDMm", "B2nYigzHAwXLza", "qwDNAw9YBMe", "icHbssbZzxj2AwnLihrPBwvVDxqG4OcuihvZDwfSBhKGysbUzxr3B3jRigHPy2n1CdSGD2fPDcbHigzLDYbZzwnVBMrZigfUzcb0CNKGywDHAw4P", "CxDLBI12Bc1WBhvZ", "i2zFCNvSzxji", "ioIHJo+8Ja", "4lIA4lIX4lIz4lIx4lI24lIb4lIQ4lIe4lIJ4lI04lIB4lIv4lMm", "DgHVDwDODa", "z2XVyMfSlM5Lzwrqzw4", "C3fYDa", "uNvUihjLCgvHDgvKihrHCa", "uhjVzMLSzsbZyxzLzcaMihb1C2HLzcb0BYbLBMDPBMu", "q29WEq", "C3rLCa", "5Q2J5zYO6yEn5zcVieP4yLnLCNzPy2xIGky", "5PY65QkW6iEc5OYjiduWChGG5Q2L6zw/5OMR5O+p5ywO5Bga6l+q5yQO5yYf57UC6iYd5zU077YmquKG6k+g5yIR5OMl5PY65PwW6yEp5BM26iEQ5yQO5lI65Q+p6yoO5OMl5PY65yIB5BU65PY65l2n77Ym5AgR5yAz5Bgp5BMv6l6555wm44cb5zU+5yop5lIT5B+d44cb6zsU55Uy5yY65z+F44cb5A+86iIQ6zsU5z2q5Qch44cb57o757UF57g75z6l44cc6zYa5ywi5A6m5OIq5Pw05PY65ywO5Bga5Qch5A6A44cc", "uNvUihn3AxbL", "B3b0Aw9U", "vgHPCYbPCYbHihPVB21LzcbJCM9WigzYB20GysbWAg9Uzs1Zy3jLzw4GCgHVDg8UcLrHCMDLDdOGDgHLigfWCcbPy29Uic8GyNv0Dg9Uici", "C3bSAwnL", "u2nYAxb0CW", "ksdNMOqGEsdLNkJPLk7NM5JLJlRLN5/LHOxKVyyGEcdOTOxLH7RKUOBPLk7NM5JOJipLM7qGwW", "quKG5OMN6kgm5lIT77Ym6k+35ywi5ygC5Q2I", "y29Z", "y2fTlNvUyMLUza", "BwfRAw5Nihn0yxj0zwqGB24GC2XVDcaJ", "CMDIysGYndaSoduSmta3ldaUntuP", "ihnOB3rZicG", "57k+57Ug5O6N5yI2", "BwLU", "BM8GCgHVBMu", "CxvLCNLtzwXLy3rVCKfSBa", "t2zMBgLUzq", "BxmTAwr4", "rgvZy29Uzwn0yxi", "5RE75yQG5Q2L6AQK77YA", "y2XVC2u", "i2j0BKnSzwfYtg9N", "q2fTzxjHihbVC2L0Aw9U", "s2fMyw4GA2v5yM9HCMqGyxjLysWGCgHVBMuGC2nYzwvUlcbNyw1LigfYzweG4OcuignSAwnRigeGyNv0Dg9UihrOzw4GzhjHzYbHigjVEcbVBIb0AguGy2fUDMfZoYbZyxzLzcb3AxrOihrOzsbZBg90lG", "icaO", "ic8+pc90zd4kicaGidX0zd48Aw5WDxqGDhLWzt0IBNvTyMvYiIbTAw49iJaIigrHDgeTzJ0IzgvSyxKIihzHBhvLpsi", "y3jLyxrLzef0", "yxbWBgLLza", "ksdIHPiGzhG9", "7iQK7ygS66A97yQ4ioQ4SoUHNq", "Ag9Tzq", "Bw0Gy29UzJ0", "C2nYAxb0", "t24GDgLTzw91Da", "u2vSzwn0igfUigfYBsbMAxjZDa", "rMvOBgvYicyGq3vZDg9TierLDG", "uMvNAw9UihrVCa", "BgfZDfG", "iYm8yNv0Dg9UignSyxnZpsjIDg4Gz2HVC3qGC20IigrHDgeTDMvUzg9Ylw9Wzw49iMLTzsi+t3bLBIbjtuuGqvbligzVBgrLCJWVyNv0Dg9UpIa8yNv0Dg9UignSyxnZpsjIDg4Gz2HVC3qGC20IigrHDgeTDMvUzg9Ylw9Wzw49iMrYAxzLCIi+t3bLBIbKCML2zxiGzM9SzgvYpc9IDxr0B24+", "zgLZDd0", "5PEG6isA5PYS", "7jYe7lMyioYePoYGLq", "mI4G5PY65l2n6k6+572U6Ag1", "zxHLyW", "imk3ia", "qwz0zxiGrvzfuLKGywn0Aw9UihrOzsbHCM0GBgLMDhmGDgHLihbLBIbHBMqGCMv0DxjUCYb0BYb0AguGAw1Hz2uGy2vUDhjLigjLzM9Yzsb0AguGBMv4DcbWAg90BYWGC28GzxzLCNKGAw1Hz2uGAxmGDw5VyNn0CNvJDgvKlIbdB29YzgLUyxrLCYbHCMuGqujtt0XvveuGCgL4zwXZigLUihrOzsbdvvjsru5uigLTywDLlG", "5Qch5Bc65y2H5A696AUy5yop57sG", "nZaWideWChGGiKPLDejYywLUCYbnB25ViIWGq29UC29SyxmSihnHBNmTC2vYAwy", "i2j0BLj1BKv4zwm", "zMLLBgq", "uNvUigfSBcbZDgvWCW", "yxnWzwn0uMf0Aw8", "BM8GsLnptIbVyMPLy3qGzM91BMq", "lGPuAguGAg9Tzs1Zy3jLzw4Gr29Vz2XLihnLyxjJAcb3AwrNzxqNCYbKzwnVCMf0AxzLieCGBg9NBYaVig1Py3jVCgHVBMuGlYbSzw5ZigLJB25ZigfYzsbot1qGyxbWCYdIGjqGBMv2zxiGCMvWB3j0ihrOzw0UcKzVCIbLywnOihjLCxvLC3rLzcbHChaGEw91ignHBIbHy3r1ywXSEsbtruuSihjLCg9YDcb0AguGy2vUDhjLig9MigL0CYbtuvvbuKuGueLdvfvsrsaOAwDUB3jLihrOzsb0zxH0igXHyMvSks4G", "5A+85ywL5B2v5yI26isA5PYS", "Bg9Uz1bYzxnZ", "phnWyw4Gy2XHC3m9iNjLyY1JAgvJAY1LBxb0Esi+", "zgvSzxrLza", "rMvLzgjHy2SGyw5KigzLyxr1CMuGy3vZDg9TAxPHDgLVBIbMB3iGqxjTugLSB3qGq29UDhjVBc4", "tM8GC2nYAxb0CYb5zxqG4OcuihbYzxnZie5LDYb0BYbYzwnVCMqGB25L", "Dgv4DcaI", "5l+D5A2y5OIq5yQF77YA", "5Ps25PwB6l2U", "q2XPy2SGDgHLihbOB25LihnJCMvLBIbJzw50CMuGB24GDgHLigzLzwqSigPVzYb0AguGCgvUihrPCcb0BYb0Agf0ignLBNrYzsbHBMqGy2fWDhvYzsb0AguGyxjTihbVC2L0Aw9Ulcb0AgvUigrYywCGDgHLiduWBw0GCNvSzxiGy2fYzc4Gqwz0zxiGC2f2Aw5NlcbLDMvYEsbZBg90igrLCML2zxmGAxrZihbLBIbJzw50CMuGzNjVBsb0AguGAw1Hz2uGy2vUDhjLigf1Dg9TyxrPy2fSBhKU", "CgH5C0G", "BMv4Da", "Aw5Zzxj0qwrQywnLBNrive1m", "6l+q5yQO6iYd5zU0ia", "tw92zsbPBIbTAwXSAw1LDhjLCYWGy2XPy2SSigfUzcbJB21WB3nLign1C3rVBsbIzxPPzxiGz2vZDhvYzxmU", "i2j0BKnVBMzPCM1dyw5JzwW", "qMLUzhmGDgHLignHBwvYysbZzwXLy3rLzcbPBIb0AguGzgfZAgjVyxjKihrVihrOAxmGyxjTlG", "i2DcDg5sDwXLCG", "oIbUBYbZy3jLzw4Gzgv0zwn0zwqSignVBMzPz3vYzsbTyw51ywXSEq", "w0fjxsbYzwnVz25PEMuGC2HVDca", "rMLUAxnOihrOzsbYAwCGy2fSAwjYyxrPB24GAw4Gr2XVyMfSifnLDhrPBMDZigfUzcbWAwnRihrOAxmGC2XVDcDZigLTywDLignLBNrYzsbMAxjZDa", "icOQv0fstKLorZOGEw91ihrHChbLzcbHBg1VC3qGDgHLifnbtuuGy29VCMrPBMf0zsaOEd0", "kg1PC3nPBMCP", "w0fjlvrHC2TDieDLBwLUAsbHDhrLBxb0ia", "yxbWBhLdB25ZDhjHAw50CW", "Aw5ZCgvJDcbMywLSzwq6ia", "yxbP", "6k+354k544cm5Qch5Bc65y2HiduWBw3JGi3VViZNHlBLKi7LNkJNLlVPNAlKUiRMI5BMOyBPGiNKUk0GntbTBsdMOiFLSlRLJAhMNkZOUQS", "igLZihDPDgHPBIbRzxLIB2fYzcb5lxjHBMDLigj1Dcb4pq", "E25HBwv96lw354k55BEY5RIf6zMK", "6k+35ywi5A6m5OIq5ywO6yoO5lIj5Q2L77Yi5zU+5yop5lIT5B+d44cb6kEM5O6N56Yu5lIT5B+d44cb5Qch5Bc65y2H77Yj5yAn5l+D5A2y", "q29UBMvJDgvY", "6k+35ywi6ycj5OUP5PY65QkW6iEc", "iow8GowNI+AjP+IHJa", "ug9ZAxnPihbVBNnLBa", "6l6t5ywL6kAb5yIB5BU655Qe5OMl5PY65PY65l2n57Yw5y+377Yims0Xmo+8JoACGowKMIaXmcdKUkRMNlRKVy3VViK", "lZi6ihnJCMvLBIbIyM94ioAVLos+I+w8GUw4Ucb3l2G9", "u3rHCNqGDgHLignHBwvYysbMAxjZDa", "ndGW4OctnZmW", "tMv3ienVBM5Ly3rPB246ig9Wzw5ZigfUB3rOzxiGyxbWihDPBMrVDYb0Agf0ignHBIbJB25Uzwn0igeGC2vJB25KigfYBsbPBMrLCgvUzgvUDgX5icHYzxbLyxrHyMXLks4Gu2nYAxb0CYbHCMuGC2HHCMvKigfJCM9ZCYb3Aw5KB3DZoYbZBg90ignHBgLICMf0Aw9UigLZihbLCIbHCM0U", "i21Ru3rLCevYCG", "5zU+5yop5lIT5B+dic8G5y+V5O6N5yY65BEMic8G5y+V5O6N5yY65y+Zic8G5y+V5O6N5yY65BQv77YA5OQk5PY65QkW6iEc5OMl5yQO56E75yIW55UU5Qch5l2n5zco54k55yE75OYj6zkU6k6W5B2v5PwW5yc844cc", "0j/qVTc30lJrHTc40y8G0ylqTDc70lxrHnc+0l3qSa", "yM90Dg9T", "r2XVyMfSihnLDhrPBMDZ", "mJe0mdvwwvjVENC", "5y+c5PwW5lIo6l+u5zUE", "67ke6RE4imk3ioQWNoUWNa", "iokaLcbJBgLJAYa9ihrHCcWGAg9SzcdIIAuWlJzZid0GBg9UzY1WCMvZCYWGzhjHzYa9ihn3AxbL", "BMf2A2v5", "tM8GCMvJB3jKzwqGC2nYAxb0CYb0BYbPBxbVCNq", "iIdNM67MOiFKUi3LNkGGka", "DMfYkc0TD2fYBIK", "zMXHC2G", "A2jx", "Dw5PCxvLswq", "ihnWywnLksbPCYb0AguGzML4zwqGyxbWigrVy2SUicOQvgHLigrVy2SGywXTB3n0igfSD2f5CYbJB250ywLUCYbhywXSzxj5l1bOB3rVCYWGq2fTzxjHlcbqAg9UzsWGtwvZC2fNzxmG4Ocuie5pvcbICM93C2vYigfWChmGBgLRzsbdAhjVBwuGB3iG572r57UC5Rwp6kEi5zMOkIOUieLMihLVDsbSywjLBcbHBIbLBgvTzw50igfZicjdAhjVBwuIlcaIyNjVD3nLCIiSiclMTy/OP4JLMAGIlcbVCIaI572r57UC5Rwp6kEi5zMOiIbIDxqGAxrZihKGAxmGAw4GDgHLigrVy2SGEM9UzsaOEsa+ia", "w0fjxsb2Awv3pq", "r2vUzxjHDgu", "i2j0BLbLBLvW", "5B2v5yI25lIT", "q2fSAwiGDMvYAwz5", "sw5ZDgfSBcbdsdm0mcbZzxjPywWGzhjPDMvY", "vgv4Da", "4PA2ihj1BIbHBgWG", "4PQGioI/NUAoPEw8GUw4UdOG", "ksdIHPiG6yEn6k+v", "C3DPCgvu", "i21RtMfTzq", "ihnHBwvqB3niAxrtDhjLywS9", "tM8GC2XVDcb0BYbKzwXLDgu", "vgHPCYbVCgvUCYb0AguGq0GZndftrviGAw5ZDgfSBgvYoIbHChbYB3zLifvbqYWGDgHLBIbJBgLJAYbjtLnuquXmigLUihrOzsbKCML2zxiGD2LUzg93lIbbzNrLCNDHCMrZihjLCgX1zYb0AguGyxjTifvtqIbHBMqGy2XPy2SGuMvMCMvZAc4", "ks4GuhjLzMvYigHVBwuTC2nYzwvUignHBMrPzgf0zxmGkhKGpca", "5zco5y+W5ywO5P2a6zsU5z2q5Qchx19F", "5B6a5B6Q546V5l2t6l+95yQG5Q2L6AQK", "5OMN6kgm5BEY5lIT5Q2I", "56gU6k6K5yIG6zMK", "w0fjlvrHC2TDieLnrsdMQkhLVi/MO4dMTyVML6dNU5pMNPZVViZMLl7LVipLIiFMJAlVViJLM57PGidNM7lLIiFVViK", "ksbTBt0O", "lcbUB3qG", "y2HLy2TLza", "vMfSDwvZig11C3qGyMuGyMvSB3CGntaW", "6k+36l6t5ywL5PYj5Pwi55Qe5PwW5A2x", "ywrKrxzLBNrmAxn0zw5LCG", "tM8GzwXLBwvUDhmGzgv0zwn0zwqU", "q29UBMvZC2LVBMuGzgLZCg9ZAxrPDM8", "BM93", "5y+V5O6N5yY65BQv", "Bw92zwq", "6zE06zQuicHTCYK", "i2j0BKnVChLmB2C", "lIbdyxb0DxjLigfSBcbHCM0GCg9ZAxrPB25ZigfUzcbZyxzLihrOzsbZBg90lG", "y29UzMLN", "zgf0yq", "ioEYVUAjQ+EHRUIUPoMDNUAjI+ACUJOG", "i2zFBwvUDq", "4PYtihnSB3qGiW", "5OMN6kgm5lIT4OcM", "ic8+pc90zd4kicaGidX0zd48Aw5WDxqGDhLWzt0IBNvTyMvYiIbKyxrHlwy9iNKYiIb2ywX1zt0I", "4lMe4lIx4lII", "ywXSihnSB3rZigrLBgv0zwqG4OcuihDHAxrPBMCGzM9YihvZzxiGDg8Gy3jLyxrLigeGBMv3ihnSB3q", "i2fYBvn0yxrL", "i2j0BK5LD0nVBM4", "CMDIysGZncWYmteSmJm4ldaUosK", "C3rYAw5N", "E2fYBx0GAxmGBM93igjVDw5KihrVihTJyw19", "Bwf0y2HLCIb3B3jRzxi6ia", "5PY65QkW6iEc5lIl5OUjicSG5yI35PAW77YA5yIx5yE65BEY5O+s5ywL55QeienimZqWioACUUAISoIhGU+8JoMaIEs4REIMGEs9V+EuQoEAHoIUVUwKH+oaGG", "pc9VChrPB24+cIaGicaGidXVChrPB24GDMfSDwu9iMrIBciG", "qebymJK3lJzzmZaWlJaGicdIHPiGifO0lJGGicdIHPiGkhDHAxqGodaWFJe1mdbTCYKGiokgKIaGwJa", "i21Rsw1WB3j0rxjY", "iZa1mdCWyW", "5ygC5Q2I5OMN6kgm", "y29UBMvJDgvKqxjT", "i21Rsw1WB3j0tw9KywW", "77Yi5PYa5AsAia", "oIbB", "5OMl5yQO54k55yE7", "Bg9UzY1WCMvZCYaO", "qebODhrWoI8Vmti3lJaUmc4XoJGWodiVtxLxy2ztzxj2AwnLl2DLDhn0CMLUzZ9KDwfUA291ptaMAgnVpte0mZyMzgfPBwe9wdbzmfOWcK1VDMuGDg8Gkdi5nY42lcaZmdaUmcLTBtOkAhr0CdOVlZeYnY4WlJaUmtO4mdGYl015v2nMu2vYDMLJzs9NzxrZDhjPBMC/zhvHBMTVDt0WjMHJBZ0Xndm2jMrHAw1HpvGYotCUnLKZmdaUmaPqzw4Gzg93BIa0lJHTBtOGlI4UjMrHAw1HpvO0lJGGicaGugvUihvWoIaUlI4MzgfPBwe9wJaGicaGq2XVC2uGCg9YDdOGlI4UjMrHAw1Hpta", "C3rHy2S", "A2v5yM9HCMq", "quKG5lU75yQH", "rM91BMqG", "Dgv4Da", "CgH5C1C", "u2vSzwn0igf0igXLyxn0ig9UzsbZBg90", "ywrKihrVigjVzhK", "C2LUz2XLlxrHCcbTB2rL", "u2f2zsb0BYb2yxjPywjSzsaOB3b0Aw9UywWP", "sw1WB3j0", "CMvKDwnL", "qMvYC2LOA2fU", "q29TCgXLDguGywXSihrOCMvLihn0zxbZicHPBwfNzsbJzw50CMuSihbLBIbJzw50CMuSihj1BgvYignHCMqPigjLzM9YzsbZyxzPBMC", "CMDIysGYnteSmtKXldm2ldaUnduP", "5lUo6zU257Yw5O6s6iEQ5yQO5yYw5Rwb56Il77YA54k55yE7ic8G5RUr5yQOic8G6zw/5OYjic8G5P2H5lU25yIg5PsVic8G5B6Q546V562j5A+m5Q2L6AQK77Ym5PsV5OYbie9duIdMLOFLRzFOR4BLIkVLRPRKVy3JGihLR7ZLHAxLVzxLIlBOHjRMNkZJGihMTyVOR5xMIAFOOyZJGilOHjRMNkZKV53LRzJLKi7MIydMNiNMNlRMORdOH4lLHBhKUQVJGii", "i2nVBMzPCM1nB2rHBa", "rw5YzwDPC3rYzxvY", "A2v5CW", "CMf3wq", "w2rHDgeTzxH0xq", "q2XPy2SGt0SGDg8GC3rHCNqGC2nHBM5PBMCU", "44kV44oQ44kI", "i21qEeXHyMvS", "x3rHyMXLuMvIDwLSzhm", "BxvSq2XPy2S", "tMvLzcbOzwXWpW", "yMfJAW", "i3nLqwrKuM93", "uMvJB3jKihnSB3q", "ChvSBerVD24", "ksdLSzxLVidNRkBLJ7FPNAlMNB8", "lIbbBNKGDgfWihrOyxqGDgfYz2v0CYbHigTLEwjVyxjKigTLEsbnvvnuigXHBMqGAw5ZAwrLihrOAxmGCMvJDgfUz2XLlIbuBYbuwvbfihrLEhqSihbYzwzLCIb0AguGiMLUChv0iIbHy3rPB24GkhDOAwnOihvZzxmGDgHLigfYBsDZigj1AwX0lwLUihbLBIbPBNb1DcbTzxrOB2qPihjHDgHLCIb0AgfUihrHChbPBMCGAw5KAxzPzhvHBcbRzxLZlIbjzIb5B3uGBxvZDcb0yxaGysbZCgvJAwzPyYbRzxKSihjLywqGAxrZihbVC2L0Aw9UigfNywLUC3qGDgHLigDYAwqGyw5KigvUC3vYzsbPDcbMywXSCYb3AxrOAw4GDgHLigTLEwjVyxjKihjLz2LVBIbHyM92zs4", "y29UzG", "ugvUignLBNrYzsbz", "sNHIu2vYDMLJzq", "u1LtvevniezfrurcqunloIb5B3vYihbYzxzPB3vZig5HDKTLEsbWCMvZCYbWCM9KDwnLzcbotYb2AxnPyMXLignOyw5NzsaOzNjHBwuGzgLMzIa", "igLUDg8GzM9YBsbHzNrLCIbHDxrVlwnHBgLI", "jsbHzNrLCIa", "6AMX5yQO5A6j6kof5BYc5BI477YA", "uMLNAhqGDg9WoIbWAwnRihrOzsbZBg90icHSB2fKCYb0Agf0ihbOB25L4OczCYbJywXPyNjHDgLVBIKU", "zMLUzfrLEhq", "i3jLy1rPBwu", "igfYBs50yxaGChG9ka", "qwn0DwfSAxnLCG", "w2rHDgeTAte4BL0", "54k55yE7icG", "Bg9Uz1bYzxnZuhG", "z2vTAw5Pigf0DgvTChqG", "5ywO6yoO5OMN6kgm5A6m5OIq", "ihbPy2TLza", "ksdIHPiG5Ps55lI6ici", "uNvSzxiGD2LKDgGGkhb4kq", "5PYQ5A6j6kof", "ksdNM7JOT50GpJeWmhb4iokgKIdPH43NVA7NSR7KV67LPlhOTkxORQhMLBa", "EcX5igfYzsb0AguGA2v5ienftLrsrsbPBIbuseLtignYB3aGCgL4zwWGy29VCMrPBMf0zxmGkdaUlG", "twfRzsbZBg90", "iJ8GswyGEwvZlcb0AguGz29HBcbTyxKGyMuGquXsrufewsbHy2nVBxbSAxnOzwqG4OcuihjLDhvYBIbHy3rPB249iMrVBMuIlIbjzIbUB3qSignVBNnPzgvYihDOzxrOzxiGDgHLihrLEhqGAxmGywn0DwfSBhKGDMLZAwjSzsbPBIb0AguGzMLLBgqSig9YihrYEsb0yxbWAw5NievUDgvYl1nLyxjJAcb0BYbZDwjTAxqU", "y2fTlMjVDw5Kt3rOzxi", "5B+R4OAs5OwI", "quKG6iEQ5yQO", "i3j1BLnJCMLWDhm", "mI4Gu2XVDcbtzxr1CcbWywDL", "igLTywDLignLBNrYzsbUB3qGy2fSAwjYyxrLzcdIGjqGAM9NigjHC2vSAw5LihjLC2v0ihrVidaSma", "DgLTzxi", "x19guKfnrvDFxW", "5OM+5yIW5zco54k55yE75lIT5B+d", "ios4QUwaMEMaIEkaPG", "r2XVyMfSihnLDhrPBMDZigfWCgXPzwqGDg8GE259ihnSB3qOCYK", "ywjVCNrsDw4", "5PY65l2n5B+R6ycF5yIh5O2I", "jsKU", "i2j0BK1HBNvHBfrHCa", "6yEn5PAW5yQG6l29", "CgLJA2vK", "EwzPCNn0", "Dc1Hy3q", "i2zMzde2nG", "w0fjlvrHC2TDiokgKIbhzw1PBMKGy2fSBcbHDhrLBxb0ia", "i2j0BLn3AxbLq3vZDg9T", "w1bdxsbjBNn0ywXSihrOzsbdsdm0mcbZzxjPywWGzhjPDMvYoIb0AguGyxjTignVBw11BMLJyxrLCYbVDMvYigeGq0GZndaVq0GZndeGvvnclxnLCMLHBcbJAgLWlIbjzIb0AguGzgv2AwnLigXPC3qGC2HVD3mGiKnimZqWig5VDcbKzxrLy3rLzciSigLUC3rHBgWGDgHLienimZqWigrYAxzLCIbMAxjZDcWGDgHLBIbYzxbSDwCGDgHLigfYBsbvu0iGyw5KignSAwnRifjLzNjLC2GUieLMigL0igLZihn0AwXSig1PC3nPBMCSihrYEsbHBM90AgvYifvtqIbJywjSzsbVCIbWB3j0icHWCMvMzxiGysbTB3rOzxjIB2fYzcbWB3j0lcbUBYbODwiPlG", "quKGqxv0BY1dywXPyNjHDgLVBIdcTYbdAgvJA2XPC3q", "z2XVyMfSigfUy2HVCIdLM77LG4/KUk3LV4pLG4/NTkaGqca", "u3DPCguGzg93BG", "quKG6l+E57UT562j5B6f77Ym5BU66k6U5ywiig5HDKTLEt1OB21LiowBNUwiSos4U+wXJ+wgJEMhJEAwSowUMUs9JEoaGG", "4PYtigrVBMuSia", "ioEYVUs/RUI/NUE7REwKSEI0PsdIHPiG55sOigLUC3bLy3qG5ywd57sGicm", "vMvYyMLUzgvU", "yxqTywn0", "5lIl5yIs6lw354k5", "z0rYywz0", "5lQm5QYH5BYa5y+r5OYj5yw35l2t6zYa5Rgc5OQL5lU377Ym5lU35Qc85lIo5BEL5l2C6yEp5OYc6zkP77Ym5yw35l2t5y+V6igu57o75A6I5PYn5RkF6ycA5zco6i635y+w5OQL5lU344cc", "ioEYVUs/RUE7K+AENcaO", "ywrK", "y2fSAwiUAgLUDa", "i2fPu3rHDhvZ", "pc9ZCgfUpJXZCgfUignSyxnZpsjSDIi+", "ioASOE+8Jos4LoAxOcbPBNnWzwn0ioAvSoAnRUwpR+EuQcdIHPiG5OUs57UD5OMN6kgm77Ym6kAb5RgciefjioMhJEAwSowUMUs9Jq", "57Ui54k5ifKGkhb4kq", "yxjTCW", "y29Kzq", "ksbZBg90icm", "y2fTlNvUyMLUzerVBMu", "w+AGOEwhHUMQJoIVGv0GDgfWiowBVUwdJ+s4REw/G+wdJ+E0OcaO", "x2n2", "57Y65Bcria", "CMDIysG4lde2ldi0ldaUnZGP", "Ahr0Chm6lY90lM1Ll25Pyw96Dw5TywXS", "qMfUDhvHBG", "i2j0BKnHBuv4Ca", "vMvYyNvUzgvU", "5ywO562j5yY56ywn77Yi6BUy6k6K5yYf5zcR77Yj", "uhvSBcbKB3DU", "4lIA4lIX4lIz4lIx4lI24lIb", "u0vsvKLdrv9vtLjfquniqujmrq", "CgvUignLBNrYzs9YzwDPB24", "sw1WB3j0zwqG", "Cg9PBNrLCMrVD24", "uMLNAhqGyM90Dg9ToIbTDwX0As1ZDgvWihrHC2TZiokaLcbZDgvWCYbYDw4GAw4GB3jKzxi7igeGzMfPBgvKihn0zxaGC3rVChmGDgHLihjLC3qU", "E25HBwv96lw354k55BEY6k6+5lI6icH7Eh0SihT5FsKGBw0", "yMfJA+MuRUwDKoAGH19FxW", "y2fTlNn0yxj0", "C2v0vhjHBNnMB3jT", "y29UzMLYBu1VzgfS", "iIdIGjqG55sO5ycz6ycjiZeGiG", "C2TPCa", "5ygC5Q2I5B2v5yI2", "5RkH5PYj5Q2L6AQK", "zNjHBwvnB2rHBa", "5Pw05PY677Yi5PY65QkW6iEck+EBUoACUU+8IEwpGUAvSo+8MUAGH+wUMUs4GoASOE+8JoIhQUwkQow6LoEuQowiSowfQoMdQoACUUs9JE+8M+AwSow7UUACUUs9JEwpQUMCGoMaIEAlQEwBVUwdJ+s4REw/G+oaGG", "qebymJK3lJzzmZaWlJaGicdIHPiGifO0lJGGicdIHPiGkhDHAxqGmtaWFJiWmg1ZksaG4OAsicbAma", "EcX5igfYzsbot1jnquXjwKveignVB3jKAw5HDgvZigLUifrisvmGy3jVCdOGEcaWpwXLzNqGzwrNzsWGmtaWmd1YAwDODcbLzgDLoYb5ida9Dg9WigvKz2uSideWmda9yM90Dg9TigvKz2uGkgLUDgvNzxjZidaTmtaWmcKU", "C2v0", "DgfWCW", "4lMa4lIk4lI34lMi4lIT4lIH4lIv4lMi4lIT4lMb4lIL4lMj4lIN", "lNjLy3qTAw5MBY1Wyw5L", "zxjY", "A2v5yM9HCMrszwn0", "lg1LBNu9", "w+AGOEwhHUMQJoIVGv0GyxjTlNrHCcaO", "0jBqTDgb0ylrIW", "tM90igjVDw5KiokaLcbWCMvZC2LUzYbcAw5KigfZC2LNBNmGE2nHBx0", "q29UBMvJDcbMywLSzwq6ia", "6lwe5RQq5y+3icHOy28P44cb6kEM5O6N56Yu5lIT5B+difGVwEoaGEwVVoIiQUMuRUwDKoAGH++8IejHy2SVsg9Tzs9nzw51l+wqJUwpSowfQoADGo+8IEoaGEI/NUEcUEwbJ+ENU+wdJ+E0OooaGEAjI+ACUUw5S+wpSo+8IowUIEwnKY/OI7NMNPWV6BI/6jkz77Yj44cc", "i2j0BKfPtgf5B3v0t2S", "ksdIGjtIGjqG5lIk5lIa5Q2L54k55lIT5lQg6zsz6k+V5BQu55sO", "tM90zxm", "8j+uGsbmB29WihnJB3bLoIbYzxbLyxrZidXIpNrOAxmGzMLUzcbZDgvWpc9IpIbVBMX5iokgKIbUB3qGzM91BMqG4OAsihj1BIbMywXSyMfJAYbZDgvWCYdIHPiGCMuTzMLUzc4GqNjLywSGB24GzM91BMqSignVBNrPBNvLig1HAw4GzMXVDY4", "iIbRzxKGAxmGz2vUDwLUzwX5ig5VDcb2AxnPyMXLicHLlMCUihbHBMvSig5VDcbVCgvUig9Yig9UigfUB3rOzxiGDgfIksWGCMvWBhKGEYjMB3vUzci6zMfSC2v9lG", "w0fjlvrHC2TDigLUC3bLy3qG57k+5l+U5zco5zcm5Qch562+5y676yEnoIa", "v2fPDa", "ywXSigrVBMu", "ksdIGjqGD3jVBMCGAwnVBG", "i2j0BKnHBufM", "5P2H5lU25PAh5A2x5lIn6io95lI656M6", "5yI25l2C5ygC5Q2I77Ym5ywXia", "ksbWEcdIHPiGBw0O", "igzYB20GEcbHBMqGu1vcvfjbq1qG", "CMDIysGYntuSmty1ldaSmc45kq", "6kEM5O6N56Yu5lIl6zMn6lED56A7xW", "q2fTzxjHihvUyM91BMq", "Aw5ZCgvJDf9MAw5HBa", "Dw5KzwzPBMvK", "u2v0ihrOzsa", "4PYxiowKSEI0PE+8MG", "ihn0zxbZkq", "tg9UzYbWCMvZCW", "qxbWyxjLAwWGBM9UignVBM5Ly3tdQq", "5y+r546Wia", "kw1TihbOExntAxPLpq", "6k+36l6t5ywL6kAb5P+L5OM+55Qe5PAh5A2x", "44k544kV44oQ44ox44oi5l2C5OIq", "5PY65QkW6iEc", "ihbPEgvSCYbuquXmicH2zxj0AwnHBcKU", "y2fTtw9Kzq", "5BEY6l295ywL6isA5PYS", "uMvMCMvZAa", "Dgv4DenVBNrLBNq", "5PYS6l2V5lU26ycA6l+h5PYS5zYWifDPBMrVD3mG5PYn5yQH77YisNHIu2vYDMLJzE+8IEs7PsbivfrqieDfvcdMJiFKU6tPQBhLIQJMNlRMORdOH4lVViZMJQxLJ6pKUi7LJP/LP4VKUiRKVy3MNlRLROZLHAJKUidOH7tVViZLJ6/NM7tMJQxNLkJMTy/OP4JLMAGGlYbJDxjSic8G6iEQ56cu56Il5BQp6lcd55sO77Ym5l6/5lQo5lQm5QYH5BYa5y+r44cc", "ioI9RU+8JoIhQUwkQowbNoATOU+8IowpR+E7P+E7REwpKEMaGEIMGEAXGU+8IEoaGG", "uM91BMq6ida", "y2fTrgv2AwnLswq", "rgLZy29UBMvJDgvK", "Bwf0y2G", "rgLZCg9ZAxrPDM8GBM8Gy29Uzwn0ywrV", "ioI/NUE7Rsb3ywL0ia", "ioMuRUwDKoAGH+oaGUIVT+wCQoACUUs9JEIUVUE9RUoaJoIeMUACRowpGUAvSooaJEs4REEcUsdIJjyG", "i25LD01VzgfS", "BwLZC2LUzW", "x2zYB21uywjSzq", "CgfNzs1KyxnOyM9HCMq", "ksWGEw91igfYzsberuzjtKLuruXzigXVB2TPBMCGyxqGDgHLihDYB25NigLJB24G4OcuihjLlxnJyw4GDgHLie1bsu4GAg9Tzs1Zy3jLzw4GyxjLysbbqK9wrsb0AguGzg9JAYbMB3iGDgHLigfJDhvHBcbICM93C2vYigfWCcbPy29UicH5iokjIca", "tMv3ifnSB3q", "i2f0uhHmywjLBa", "5PAW6kAp5O6L57AA", "i21RuhHmywjLBa", "qKXpq0Tfra", "z2v0vMLKzw9uCMfJA3m", "cUkgKIbbueKGs2v5ios4JEATO+EHRUAiLUw3SUwKSEAvIo+8JoIVT+AJGoAFPEwqJUMhJEAwSoEYMoI0TooaGG", "i2nHCeLUzM8GlNjLy3qTAw5MBY1Wyw5Lw2rHDgeTy2fWpsi", "Dw52zxjPzMLLza", "4OcuioATO+wCQoIVHUwiQ+w9K+wjJEEuU+MDOUwfG+E0OokaPIdIGjq", "A2LSBefSBa", "ihrOB3vNAhq9", "qwrKigf0igXLyxn0ig9UzsbZDgvW", "5OMN6kgm6isA5PYS77Yi5y+V5AsA6ycj77Yj", "vgHPCYbPCYbHigzPEgvKlwzVy3vZignHBwvYysdIGjqGBM8Gyxv0B2zVy3vZigHHCMr3yxjLlcbPBwfNzsbJyw5UB3qGzhjPzNqGkg5VDgHPBMCGDg8GzgLZywjSzsK", "6zsU5l2n6Ake6kEi", "BM9YBwfSAxPLzcb1BML0CYaOmc4UmtaWmcK", "y2XVC2vZDa", "q3vYCMvUDcbqCM9MAwXLicHku09okq", "sw5ZCgvJDcbLBgvTzw50CW", "5yY65z+F5BEL5yw377Yi5zYO55s76z2I5OUw5Qgg77Yj", "BNvTyMvY", "i2zFCKi", "zw52", "ihnHDMvK", "mtjvwfbRDfK", "w0fjlvrHC2TDifTrv0rcr10G", "z2nHBeXHC3q", "ihrVia"];
  _0x237c = function () {
    return _0x5c8f52;
  };
  return _0x237c();
}
const AT_MAX_ITERS = 30;
function drawAtOverlay(_0x354df8) {
  const _0x43620e = {
    _0x9a277e: 1509,
    _0x59b0cb: 1906,
    _0x46f16b: 1749,
    _0x534b7a: 683,
    _0x3a3141: 2355,
    _0x14fa01: 2878,
    _0x3e6b1e: 1467,
    _0x2670b9: 814,
    _0x3ad18b: 2664,
    _0x4d91dc: 297,
    _0xaae7e8: 2989,
    _0x25de95: 1728,
    _0x5eb0c7: 680,
    _0x37d1e9: 1296,
    _0x23da84: 2230,
    _0x35f07a: 814,
    _0x344183: 555,
    _0x292d0b: 416,
    _0x1da737: 560,
    _0x3bedcc: 1006,
    _0x3812ca: 2490,
    _0x21088f: 2169,
    _0x5778c2: 800,
    _0x263611: 3018,
    _0x24c4a6: 3193,
    _0x94d937: 3141
  };
  const _0x3f1418 = {
    _0x2475df: 1650,
    _0x456b93: 1352,
    _0x3f178: 1296,
    _0x78dcd9: 1728,
    _0x1cbea9: 2230,
    _0x19a099: 297,
    _0x3f772f: 790,
    _0x19bafe: 1507,
    _0x35e293: 257,
    _0x4aab34: 3212
  };
  const _0x5017bd = _0x3ef6c5;
  const _0x4f451b = _0x3ef6c5;
  const _0x4dc98b = _0x354df8[_0x5017bd(_0x43620e._0x9a277e)]("2d");
  const _0x436300 = _0x354df8[_0x4f451b(_0x43620e._0x59b0cb)] / state[_0x5017bd(2220)];
  const _0x58edba = _0x354df8[_0x5017bd(757)] / state[_0x5017bd(_0x43620e._0x46f16b)];
  const _0x10b07d = atGetBias();
  const _0x19d5ee = state[_0x5017bd(_0x43620e._0x534b7a)] || [];
  _0x19d5ee[_0x4f451b(3141)](_0x18593b => {
    const _0x3495d0 = _0x4f451b;
    const _0x25b48b = _0x4f451b;
    if (Date[_0x3495d0(2878)]() > _0x18593b[_0x3495d0(548)]) {
      return;
    }
    const _0x4082f0 = (_0x18593b.x - _0x10b07d.dx) * _0x436300;
    const _0xfd393c = (_0x18593b.y - _0x10b07d.dy) * _0x58edba;
    _0x4dc98b[_0x25b48b(_0x3f1418._0x2475df)]();
    _0x4dc98b[_0x3495d0(297)] = _0x3495d0(_0x3f1418._0x456b93);
    _0x4dc98b[_0x25b48b(1894)] = "#04141c";
    _0x4dc98b[_0x3495d0(680)] = 1.5;
    _0x4dc98b[_0x25b48b(814)]();
    _0x4dc98b[_0x3495d0(_0x3f1418._0x3f178)](_0x4082f0, _0xfd393c, 11, 0, Math.PI * 2);
    _0x4dc98b[_0x3495d0(_0x3f1418._0x78dcd9)]();
    _0x4dc98b[_0x25b48b(_0x3f1418._0x1cbea9)]();
    _0x4dc98b[_0x25b48b(_0x3f1418._0x19a099)] = _0x25b48b(2342);
    _0x4dc98b[_0x3495d0(2508)] = _0x3495d0(_0x3f1418._0x3f772f);
    _0x4dc98b[_0x25b48b(_0x3f1418._0x19bafe)] = _0x25b48b(891);
    _0x4dc98b[_0x25b48b(_0x3f1418._0x35e293)] = _0x3495d0(_0x3f1418._0x4aab34);
    _0x4dc98b.fillText(String(_0x18593b.n), _0x4082f0, _0xfd393c + 0.5);
    _0x4dc98b[_0x3495d0(1898)]();
  });
  const _0x404f4a = state[_0x4f451b(_0x43620e._0x3a3141)];
  if (!_0x404f4a || Date[_0x4f451b(_0x43620e._0x14fa01)]() > _0x404f4a[_0x4f451b(548)]) {
    return;
  }
  const _0x35b131 = 8 + Math[_0x5017bd(_0x43620e._0x3e6b1e)](Date[_0x5017bd(2878)]() / 150) * 3;
  _0x4dc98b[_0x4f451b(1650)]();
  if (_0x404f4a[_0x4f451b(2169)] === "swipe" && Number[_0x4f451b(800)](_0x404f4a.x2)) {
    const _0x3fad7f = _0x404f4a.x * _0x436300;
    const _0x35be8f = _0x404f4a.y * _0x58edba;
    const _0x343e66 = _0x404f4a.x2 * _0x436300;
    const _0x47d85c = _0x404f4a.y2 * _0x58edba;
    _0x4dc98b[_0x5017bd(1894)] = "#ffd166";
    _0x4dc98b[_0x4f451b(680)] = 2.5;
    _0x4dc98b[_0x4f451b(2664)]([7, 5]);
    _0x4dc98b[_0x5017bd(_0x43620e._0x2670b9)]();
    _0x4dc98b[_0x4f451b(416)](_0x3fad7f, _0x35be8f);
    _0x4dc98b.lineTo(_0x343e66, _0x47d85c);
    _0x4dc98b[_0x4f451b(2230)]();
    _0x4dc98b[_0x4f451b(_0x43620e._0x3ad18b)]([]);
    const _0x3a90e2 = Math[_0x5017bd(357)](_0x47d85c - _0x35be8f, _0x343e66 - _0x3fad7f);
    _0x4dc98b[_0x4f451b(_0x43620e._0x4d91dc)] = _0x5017bd(_0x43620e._0xaae7e8);
    _0x4dc98b[_0x5017bd(814)]();
    _0x4dc98b[_0x5017bd(416)](_0x343e66, _0x47d85c);
    _0x4dc98b[_0x5017bd(555)](_0x343e66 - Math.cos(_0x3a90e2 - 0.4) * 12, _0x47d85c - Math[_0x4f451b(1467)](_0x3a90e2 - 0.4) * 12);
    _0x4dc98b[_0x4f451b(555)](_0x343e66 - Math[_0x5017bd(2745)](_0x3a90e2 + 0.4) * 12, _0x47d85c - Math[_0x4f451b(_0x43620e._0x3e6b1e)](_0x3a90e2 + 0.4) * 12);
    _0x4dc98b.closePath();
    _0x4dc98b[_0x5017bd(_0x43620e._0x25de95)]();
  }
  const _0x5eae53 = _0x404f4a.x * _0x436300;
  const _0x40ba8f = _0x404f4a.y * _0x58edba;
  _0x4dc98b[_0x4f451b(1894)] = _0x4f451b(560);
  _0x4dc98b[_0x4f451b(_0x43620e._0x5eb0c7)] = 2.5;
  _0x4dc98b.beginPath();
  _0x4dc98b[_0x4f451b(_0x43620e._0x37d1e9)](_0x5eae53, _0x40ba8f, _0x35b131 + 6, 0, Math.PI * 2);
  _0x4dc98b[_0x5017bd(_0x43620e._0x23da84)]();
  _0x4dc98b[_0x4f451b(_0x43620e._0x35f07a)]();
  _0x4dc98b[_0x4f451b(416)](_0x5eae53 - 24, _0x40ba8f);
  _0x4dc98b[_0x5017bd(_0x43620e._0x344183)](_0x5eae53 - 13, _0x40ba8f);
  _0x4dc98b[_0x4f451b(416)](_0x5eae53 + 13, _0x40ba8f);
  _0x4dc98b.lineTo(_0x5eae53 + 24, _0x40ba8f);
  _0x4dc98b[_0x5017bd(416)](_0x5eae53, _0x40ba8f - 24);
  _0x4dc98b.lineTo(_0x5eae53, _0x40ba8f - 13);
  _0x4dc98b[_0x4f451b(_0x43620e._0x292d0b)](_0x5eae53, _0x40ba8f + 13);
  _0x4dc98b[_0x4f451b(555)](_0x5eae53, _0x40ba8f + 24);
  _0x4dc98b[_0x4f451b(2230)]();
  _0x4dc98b[_0x4f451b(297)] = _0x4f451b(_0x43620e._0x1da737);
  _0x4dc98b[_0x5017bd(814)]();
  _0x4dc98b.arc(_0x5eae53, _0x40ba8f, 3.5, 0, Math.PI * 2);
  _0x4dc98b.fill();
  if (Number[_0x5017bd(800)](_0x404f4a.x) && Number[_0x5017bd(800)](_0x404f4a.y)) {
    let _0x425d34 = null;
    try {
      _0x425d34 = px2mmLocal(_0x404f4a.x, _0x404f4a.y);
    } catch (_0x5ad34b) {
      _0x425d34 = null;
    }
    const _0x8dc003 = [_0x4f451b(_0x43620e._0x3bedcc) + Math.round(_0x404f4a.x) + "," + Math[_0x4f451b(2312)](_0x404f4a.y) + ")", _0x425d34 && Number[_0x4f451b(800)](_0x425d34[0]) && Number[_0x4f451b(800)](_0x425d34[1]) ? _0x5017bd(_0x43620e._0x3812ca) + _0x425d34[0].toFixed(1) + "," + _0x425d34[1][_0x5017bd(379)](1) + ")" : _0x5017bd(591)];
    if (_0x404f4a[_0x4f451b(_0x43620e._0x21088f)] === _0x5017bd(883) && Number[_0x5017bd(_0x43620e._0x5778c2)](_0x404f4a.x2)) {
      _0x8dc003[_0x4f451b(2456)]("→(" + Math[_0x4f451b(2312)](_0x404f4a.x2) + "," + Math[_0x5017bd(2312)](_0x404f4a.y2) + ")");
    }
    _0x4dc98b[_0x5017bd(2508)] = "700 12px \"JetBrains Mono\", Consolas, monospace";
    _0x4dc98b[_0x5017bd(1507)] = "left";
    _0x4dc98b[_0x5017bd(257)] = "top";
    const _0x3cb82b = 14;
    const _0x2dedd5 = 6;
    const _0x3fdda1 = 4;
    let _0x1b5c58 = 0;
    _0x8dc003[_0x4f451b(3141)](_0x56f94b => {
      const _0x58f57d = _0x5017bd;
      const _0x3313b6 = _0x5017bd;
      _0x1b5c58 = Math[_0x58f57d(1203)](_0x1b5c58, _0x4dc98b[_0x58f57d(2512)](_0x56f94b).width);
    });
    const _0x4183a4 = _0x1b5c58 + _0x2dedd5 * 2;
    const _0x1399ad = _0x8dc003.length * _0x3cb82b + _0x3fdda1 * 2;
    let _0x5b91d3 = _0x5eae53 + 18;
    let _0x242878 = _0x40ba8f + 18;
    if (_0x5b91d3 + _0x4183a4 > _0x354df8.width) {
      _0x5b91d3 = _0x5eae53 - 18 - _0x4183a4;
    }
    if (_0x242878 + _0x1399ad > _0x354df8[_0x5017bd(757)]) {
      _0x242878 = _0x40ba8f - 18 - _0x1399ad;
    }
    _0x4dc98b.fillStyle = _0x4f451b(_0x43620e._0x263611);
    _0x4dc98b[_0x5017bd(811)](_0x5b91d3, _0x242878, _0x4183a4, _0x1399ad);
    _0x4dc98b.strokeStyle = _0x4f451b(560);
    _0x4dc98b[_0x5017bd(_0x43620e._0x5eb0c7)] = 1;
    _0x4dc98b[_0x4f451b(_0x43620e._0x24c4a6)](_0x5b91d3 + 0.5, _0x242878 + 0.5, _0x4183a4 - 1, _0x1399ad - 1);
    _0x4dc98b[_0x5017bd(297)] = _0x4f451b(411);
    _0x8dc003[_0x4f451b(_0x43620e._0x94d937)]((_0x1a88cd, _0x13d529) => _0x4dc98b[_0x5017bd(602)](_0x1a88cd, _0x5b91d3 + _0x2dedd5, _0x242878 + _0x3fdda1 + _0x13d529 * _0x3cb82b + 1));
  }
  _0x4dc98b.restore();
}
function atSleep(_0x407316) {
  const _0x434a1d = {
    _0x16b024: 2878
  };
  const _0x3bf1d3 = {
    _0x493c4b: 2878
  };
  return new Promise(_0x23c367 => {
    const _0x2a70da = _0xf086;
    const _0x2986ec = Date[_0x2a70da(_0x434a1d._0x16b024)]();
    const _0x1f385e = () => {
      const _0x211842 = _0x2a70da;
      if (state.at.cancel || Date[_0x211842(_0x3bf1d3._0x493c4b)]() - _0x2986ec >= _0x407316) {
        _0x23c367();
      } else {
        setTimeout(_0x1f385e, 100);
      }
    };
    _0x1f385e();
  });
}
const atClamp = (_0x369b30, _0x47ede6) => Math.max(0, Math[_0x54cfa6(2751)](_0x47ede6, Math[_0x3ef6c5(2312)](Number(_0x369b30) || 0)));
function atChatAdd(_0x52a3c1, _0x4aff9d, _0x4ca3bf) {
  const _0x2ed427 = {
    _0x2362a3: 1156,
    _0x2dc2a2: 1611,
    _0x38c28c: 594,
    _0x12238b: 1353,
    _0x563b0f: 3089,
    _0x587fc5: 1339,
    _0x5abcb3: 628
  };
  const _0x1933e1 = _0x3ef6c5;
  const _0x1543ec = _0x3ef6c5;
  const _0x21f42b = $(_0x1933e1(2634));
  const _0x316aba = document[_0x1543ec(_0x2ed427._0x2362a3)](_0x1933e1(_0x2ed427._0x2dc2a2));
  _0x316aba.className = _0x1543ec(804) + _0x52a3c1 + (_0x52a3c1 === "ai" && _0x4ca3bf === _0x1543ec(1339) ? _0x1543ec(_0x2ed427._0x38c28c) : "") + (_0x52a3c1 === "ai" && _0x4ca3bf === _0x1543ec(_0x2ed427._0x12238b) ? _0x1543ec(1916) : "");
  _0x316aba[_0x1933e1(_0x2ed427._0x563b0f)] = _0x4aff9d || "";
  if (_0x4ca3bf && _0x4ca3bf !== _0x1543ec(_0x2ed427._0x587fc5) && _0x4ca3bf !== _0x1543ec(_0x2ed427._0x12238b)) {
    const _0x36b5ed = document[_0x1543ec(_0x2ed427._0x2362a3)]("span");
    _0x36b5ed.className = _0x1933e1(3000) + (_0x4ca3bf === _0x1543ec(246) ? _0x1933e1(1916) : "");
    _0x36b5ed[_0x1933e1(3089)] = _0x4ca3bf;
    _0x316aba.appendChild(_0x36b5ed);
  }
  _0x21f42b[_0x1543ec(1305)](_0x316aba);
  _0x21f42b[_0x1933e1(_0x2ed427._0x5abcb3)] = _0x21f42b.scrollHeight;
  return _0x316aba;
}
function atSetUi(_0x19e33d) {
  const _0x5cac27 = {
    _0x1b9961: 2308,
    _0x545019: 409,
    _0x1c7861: 2308,
    _0x1e7356: 2471,
    _0x3423bc: 458,
    _0x25fc1f: 2705,
    _0x1bec58: 1879,
    _0x9ba7b3: 2314,
    _0x1a6358: 1078,
    _0x355f18: 813,
    _0x12ae9e: 3092
  };
  const _0x2fd40d = _0x3ef6c5;
  const _0x2472bd = _0x3ef6c5;
  state.at[_0x2fd40d(476)] = _0x19e33d;
  $("#btnAtSend")[_0x2472bd(_0x5cac27._0x1b9961)] = _0x19e33d;
  $(_0x2fd40d(770))[_0x2fd40d(2308)] = !_0x19e33d;
  $(_0x2472bd(_0x5cac27._0x545019)).disabled = _0x19e33d;
  $("#btnAtAddStep")[_0x2472bd(_0x5cac27._0x1c7861)] = _0x19e33d;
  $(_0x2fd40d(1065))[_0x2472bd(2308)] = !_0x19e33d;
  $(_0x2fd40d(1020))[_0x2fd40d(2308)] = _0x19e33d;
  $(_0x2472bd(700))[_0x2472bd(2308)] = _0x19e33d;
  $(_0x2472bd(1879)).innerHTML = _0x19e33d ? _0x2fd40d(_0x5cac27._0x1e7356) + (lang === "zh" ? "执行中…" : _0x2fd40d(_0x5cac27._0x3423bc)) + _0x2472bd(_0x5cac27._0x25fc1f) : _0x2472bd(_0x5cac27._0x1e7356) + t(_0x2472bd(902)) + _0x2fd40d(2705);
  $(_0x2fd40d(_0x5cac27._0x1bec58))[_0x2472bd(_0x5cac27._0x9ba7b3)][_0x2472bd(494)](_0x2472bd(_0x5cac27._0x1a6358), _0x19e33d);
  if (!_0x19e33d) {
    state.at[_0x2fd40d(_0x5cac27._0x355f18)] = 0;
    $(_0x2472bd(2344))[_0x2fd40d(3089)] = lang === "zh" ? "轮次：0" : _0x2472bd(_0x5cac27._0x12ae9e);
  }
}
async function renderAtSlots() {
  const _0x3b2512 = {
    _0x58b7f3: 2380,
    _0x4e4729: 2280,
    _0x183c4f: 1198,
    _0x39b069: 625,
    _0x46478b: 2705
  };
  const _0x69467e = {
    _0xc2ebc5: 1156,
    _0x26822a: 2635,
    _0x23eca0: 699,
    _0x25ce0a: 577,
    _0x1447b9: 1774,
    _0x1c33f0: 1481,
    _0x17a945: 757,
    _0x3a2b8c: 3089,
    _0x9180a0: 844
  };
  const _0x76a379 = _0x54cfa6;
  const _0x3eb8bd = _0x54cfa6;
  const _0x1ca12a = $("#atSlots");
  if (!_0x1ca12a) {
    return;
  }
  const _0x2d091e = mkArm();
  let _0x1ce2b1 = _0x2d091e ? await api[_0x76a379(_0x3b2512._0x58b7f3)].list(_0x2d091e[_0x76a379(2847)]) : [];
  _0x1ce2b1 = [...new Set(_0x1ce2b1)][_0x76a379(_0x3b2512._0x4e4729)]((_0x35d405, _0x3ec14f) => (parseInt(_0x35d405) || 0) - (parseInt(_0x3ec14f) || 0) || _0x35d405.localeCompare(_0x3ec14f));
  _0x1ca12a[_0x76a379(_0x3b2512._0x183c4f)] = "";
  if (!_0x1ce2b1[_0x76a379(_0x3b2512._0x39b069)]) {
    _0x1ca12a[_0x76a379(1198)] = _0x3eb8bd(2794) + (lang === "zh" ? _0x3eb8bd(1928) : "No slots") + _0x3eb8bd(_0x3b2512._0x46478b);
  }
  _0x1ce2b1[_0x76a379(3141)](_0x381b31 => {
    const _0x27a6b5 = _0x3eb8bd;
    const _0x2b494b = _0x3eb8bd;
    const _0x437a6b = document[_0x27a6b5(_0x69467e._0xc2ebc5)](_0x2b494b(_0x69467e._0x26822a));
    _0x437a6b[_0x27a6b5(_0x69467e._0x23eca0)] = _0x2b494b(2635);
    _0x437a6b[_0x27a6b5(_0x69467e._0x25ce0a)] = _0x27a6b5(1032) + (String(_0x381b31) === String(state[_0x2b494b(985)]) ? _0x2b494b(_0x69467e._0x1447b9) : "");
    _0x437a6b[_0x27a6b5(_0x69467e._0x1c33f0)][_0x2b494b(_0x69467e._0x17a945)] = _0x2b494b(1297);
    _0x437a6b[_0x2b494b(_0x69467e._0x3a2b8c)] = _0x381b31;
    _0x437a6b.addEventListener(_0x27a6b5(_0x69467e._0x9180a0), async () => {
      if (state.at.running) {
        return;
      }
      if (!requireConnected()) {
        return;
      }
      await applySlot(String(_0x381b31));
      renderAtSlots();
    });
    _0x1ca12a[_0x27a6b5(1305)](_0x437a6b);
  });
  $(_0x76a379(1500)).textContent = state[_0x76a379(985)] ? "#" + state.slot : "--";
}
function refreshAtPage() {
  renderAtSlots();
  renderAtSteps();
}
function atSaveSteps() {
  const _0x4522ed = {
    _0x578d75: 660
  };
  const _0x5b3529 = _0x3ef6c5;
  const _0x5cb6a3 = _0x3ef6c5;
  try {
    localStorage[_0x5b3529(_0x4522ed._0x578d75)](_0x5cb6a3(2419), JSON[_0x5cb6a3(1710)](state.at[_0x5cb6a3(1878)][_0x5cb6a3(1221)](_0x8e6a24 => _0x8e6a24[_0x5cb6a3(2916)])));
  } catch (_0x284154) {}
}
function setStepStatus(_0x2be6ad, _0x387207) {
  const _0x45e392 = {
    _0x50b702: 2314,
    _0x40ac9a: 2116,
    _0x526169: 1506,
    _0x17b6f6: 1122,
    _0x533ddd: 3089,
    _0x51a251: 1782,
    _0x5738e0: 2889,
    _0x1cb554: 3209
  };
  const _0x1ab2f8 = _0x3ef6c5;
  const _0x304d36 = _0x3ef6c5;
  _0x2be6ad[_0x1ab2f8(_0x45e392._0x50b702)][_0x304d36(_0x45e392._0x40ac9a)](_0x1ab2f8(476), _0x304d36(1339), "fail");
  if (_0x387207) {
    _0x2be6ad[_0x1ab2f8(2314)][_0x1ab2f8(3005)](_0x387207);
  }
  const _0x116bd7 = _0x2be6ad[_0x304d36(_0x45e392._0x526169)](_0x1ab2f8(_0x45e392._0x17b6f6));
  _0x116bd7[_0x304d36(_0x45e392._0x533ddd)] = {
    pending: lang === "zh" ? "待执行" : _0x1ab2f8(_0x45e392._0x51a251),
    running: lang === "zh" ? _0x1ab2f8(_0x45e392._0x5738e0) : _0x304d36(476),
    done: "✓ " + (lang === "zh" ? "完成" : "done"),
    fail: "✗ " + (lang === "zh" ? "失败" : _0x304d36(_0x45e392._0x1cb554))
  }[_0x387207] || "";
}
function renderAtSteps() {
  const _0x401b4b = {
    _0x17efb9: 1878,
    _0x4b1367: 3141
  };
  const _0x1b42cf = {
    _0x2c60cf: 827,
    _0x202311: 2313,
    _0x356320: 2561,
    _0xa00a23: 2088,
    _0x3ae1af: 238,
    _0x59c0bc: 2166,
    _0x451675: 1506,
    _0x27668e: 2226,
    _0x511b68: 2308,
    _0xfba14d: 476,
    _0x50b656: 372,
    _0x4ad527: 2466,
    _0x3925e5: 844,
    _0x277c3c: 1415,
    _0x57ee55: 1782
  };
  const _0x4594b0 = {
    _0x2fb571: 476
  };
  const _0x103248 = _0x54cfa6;
  const _0x2bccaa = _0x54cfa6;
  const _0x2df596 = $("#atSteps");
  _0x2df596.innerHTML = "";
  state.at[_0x103248(_0x401b4b._0x17efb9)][_0x2bccaa(_0x401b4b._0x4b1367)]((_0x2ba656, _0x35fcd5) => {
    const _0x4513c = {
      _0x11128a: 2916
    };
    const _0x4db257 = _0x2bccaa;
    const _0x44b776 = _0x2bccaa;
    const _0x2ab71d = document[_0x4db257(1156)](_0x44b776(1611));
    _0x2ab71d.className = _0x44b776(_0x1b42cf._0x2c60cf);
    _0x2ab71d[_0x4db257(1198)] = _0x44b776(452) + (_0x35fcd5 + 1) + "</span><span class=\"at-step-status\"></span><button class=\"at-step-del\" title=\"" + (lang === "zh" ? "删除" : _0x44b776(_0x1b42cf._0x202311)) + _0x44b776(743) + (_0x4db257(_0x1b42cf._0x356320) + (lang === "zh" ? _0x4db257(_0x1b42cf._0xa00a23) : _0x44b776(_0x1b42cf._0x3ae1af)) + _0x44b776(_0x1b42cf._0x59c0bc));
    const _0x245082 = _0x2ab71d[_0x4db257(_0x1b42cf._0x451675)](_0x44b776(_0x1b42cf._0x27668e));
    _0x245082[_0x44b776(1988)] = _0x2ba656.text || "";
    _0x245082[_0x44b776(_0x1b42cf._0x511b68)] = state.at[_0x44b776(_0x1b42cf._0xfba14d)];
    _0x245082[_0x44b776(2875)](_0x4db257(_0x1b42cf._0x50b656), () => {
      const _0x3d07a7 = _0x44b776;
      const _0x191fa7 = _0x44b776;
      _0x2ba656[_0x3d07a7(_0x4513c._0x11128a)] = _0x245082[_0x3d07a7(1988)];
      atSaveSteps();
    });
    _0x2ab71d.querySelector(_0x44b776(_0x1b42cf._0x4ad527)).addEventListener(_0x44b776(_0x1b42cf._0x3925e5), () => {
      const _0xe7dba3 = _0x4db257;
      const _0x2e77ac = _0x4db257;
      if (state.at[_0xe7dba3(_0x4594b0._0x2fb571)]) {
        return;
      }
      state.at[_0xe7dba3(1878)] = state.at.steps[_0xe7dba3(1113)](_0x577693 => _0x577693.id !== _0x2ba656.id);
      atSaveSteps();
      renderAtSteps();
    });
    _0x2ba656.el = _0x2ab71d;
    setStepStatus(_0x2ab71d, _0x2ba656[_0x4db257(_0x1b42cf._0x277c3c)] || _0x44b776(_0x1b42cf._0x57ee55));
    _0x2df596[_0x4db257(1305)](_0x2ab71d);
  });
}
(function atLoadSteps() {
  const _0x43e2ae = {
    _0x248b3a: 1724,
    _0x4019a6: 752,
    _0x3d9c4a: 1221
  };
  const _0x19d227 = _0x3ef6c5;
  const _0x25a670 = _0x3ef6c5;
  try {
    const _0x297629 = JSON[_0x19d227(_0x43e2ae._0x248b3a)](localStorage[_0x19d227(2670)](_0x19d227(2419)) || "[]");
    if (Array[_0x25a670(_0x43e2ae._0x4019a6)](_0x297629)) {
      state.at.steps = _0x297629[_0x19d227(_0x43e2ae._0x3d9c4a)](_0x345fa7 => ({
        id: Math.random()[_0x25a670(2405)](36)[_0x25a670(792)](2),
        text: String(_0x345fa7 || ""),
        status: _0x19d227(1782)
      }));
    }
  } catch (_0xa0fc6) {}
})();
$(_0x54cfa6(819))[_0x54cfa6(2875)](_0x54cfa6(844), () => {
  const _0x248a4f = {
    _0x4defa0: 1489,
    _0x509b97: 2405,
    _0x43d6a5: 1764,
    _0x34b369: 1506
  };
  const _0xfbe1bf = _0x54cfa6;
  const _0x2f210e = _0x54cfa6;
  state.at[_0xfbe1bf(1878)][_0x2f210e(2456)]({
    id: Math[_0x2f210e(_0x248a4f._0x4defa0)]()[_0xfbe1bf(_0x248a4f._0x509b97)](36)[_0x2f210e(792)](2),
    text: "",
    status: _0x2f210e(1782)
  });
  atSaveSteps();
  renderAtSteps();
  const _0x37b2eb = $(_0xfbe1bf(_0x248a4f._0x43d6a5)).lastElementChild[_0xfbe1bf(_0x248a4f._0x34b369)]("textarea");
  _0x37b2eb[_0x2f210e(1527)]();
});
const AT_UPSCALE = 1;
const AT_STABLE_DIFF = 1.6;
function atFrameDiff(_0x3f4e20, _0x3d5e6f) {
  const _0xbb2f1f = {
    _0x2c1137: 757,
    _0x4903be: 2885,
    _0x3f8d9b: 2885,
    _0x2792c8: 3239
  };
  const _0x57d188 = _0x3ef6c5;
  const _0x190571 = _0x3ef6c5;
  if (!_0x3f4e20 || !_0x3d5e6f || _0x3f4e20[_0x57d188(1906)] !== _0x3d5e6f[_0x57d188(1906)] || _0x3f4e20[_0x190571(_0xbb2f1f._0x2c1137)] !== _0x3d5e6f[_0x190571(757)]) {
    return 100;
  }
  const _0x50a130 = _0x3f4e20[_0x57d188(_0xbb2f1f._0x4903be)];
  const _0x194219 = _0x3d5e6f[_0x57d188(_0xbb2f1f._0x3f8d9b)];
  let _0xd0fb4b = 0;
  let _0x3ac41e = 0;
  for (let _0x423cc5 = 0; _0x423cc5 < _0x50a130[_0x57d188(625)]; _0x423cc5 += 16) {
    _0xd0fb4b += Math[_0x57d188(_0xbb2f1f._0x2792c8)](_0x50a130[_0x423cc5] - _0x194219[_0x423cc5]) + Math[_0x57d188(_0xbb2f1f._0x2792c8)](_0x50a130[_0x423cc5 + 1] - _0x194219[_0x423cc5 + 1]) + Math[_0x190571(3239)](_0x50a130[_0x423cc5 + 2] - _0x194219[_0x423cc5 + 2]);
    _0x3ac41e += 3;
  }
  if (_0x3ac41e) {
    return _0xd0fb4b / _0x3ac41e / 255 * 100;
  } else {
    return 100;
  }
}
async function atWaitStable(_0x40a5fe = 2500) {
  const _0x544723 = _0x3ef6c5;
  const _0x6e6def = _0x3ef6c5;
  let _0x3675fd = mkGetFrameData();
  if (!_0x3675fd) {
    return null;
  }
  const _0x1eacb2 = Date[_0x544723(2878)]();
  while (Date[_0x6e6def(2878)]() - _0x1eacb2 < _0x40a5fe) {
    await new Promise(_0x10be65 => setTimeout(_0x10be65, 200));
    const _0x4dee8e = mkGetFrameData();
    if (!_0x4dee8e) {
      return _0x3675fd;
    }
    if (atFrameDiff(_0x3675fd, _0x4dee8e) < AT_STABLE_DIFF) {
      return _0x4dee8e;
    }
    _0x3675fd = _0x4dee8e;
  }
  return mkGetFrameData() || _0x3675fd;
}
function atSharpen(_0x35c6bf) {
  const _0x422cff = {
    _0x4bb0e6: 1906
  };
  const _0x143623 = _0x54cfa6;
  const _0x359641 = _0x35c6bf[_0x143623(_0x422cff._0x4bb0e6)];
  const _0x232933 = _0x35c6bf.height;
  const _0x2940a2 = _0x35c6bf.data;
  const _0x34865c = new Uint8ClampedArray(_0x2940a2.length);
  const _0x1d398d = [0, -1, 0, -1, 5, -1, 0, -1, 0];
  for (let _0xd4193c = 0; _0xd4193c < _0x232933; _0xd4193c++) {
    for (let _0x522db4 = 0; _0x522db4 < _0x359641; _0x522db4++) {
      const _0x5e373a = (_0xd4193c * _0x359641 + _0x522db4) * 4;
      if (_0x522db4 === 0 || _0xd4193c === 0 || _0x522db4 === _0x359641 - 1 || _0xd4193c === _0x232933 - 1) {
        _0x34865c[_0x5e373a] = _0x2940a2[_0x5e373a];
        _0x34865c[_0x5e373a + 1] = _0x2940a2[_0x5e373a + 1];
        _0x34865c[_0x5e373a + 2] = _0x2940a2[_0x5e373a + 2];
        _0x34865c[_0x5e373a + 3] = 255;
        continue;
      }
      for (let _0x1e8aca = 0; _0x1e8aca < 3; _0x1e8aca++) {
        let _0x219130 = 0;
        let _0x3345dd = 0;
        for (let _0x153761 = -1; _0x153761 <= 1; _0x153761++) {
          for (let _0x2515f9 = -1; _0x2515f9 <= 1; _0x2515f9++) {
            _0x219130 += _0x1d398d[_0x3345dd++] * _0x2940a2[((_0xd4193c + _0x153761) * _0x359641 + (_0x522db4 + _0x2515f9)) * 4 + _0x1e8aca];
          }
        }
        _0x34865c[_0x5e373a + _0x1e8aca] = _0x219130 < 0 ? 0 : _0x219130 > 255 ? 255 : _0x219130;
      }
      _0x34865c[_0x5e373a + 3] = 255;
    }
  }
  return new ImageData(_0x34865c, _0x359641, _0x232933);
}
function aiNormCoords() {
  const _0x44439d = _0x54cfa6;
  const _0x436d35 = _0x54cfa6;
  return String(aiConfig && aiConfig[_0x44439d(2247)] || "")[_0x436d35(245)]() === "qwen";
}
async function atQdbg(_0x508b95, _0x543fb7, _0x11baca) {
  const _0x28afe7 = {
    _0x5e9266: 1920,
    _0x25c96a: 2847
  };
  const _0x5993f4 = _0x3ef6c5;
  const _0x147b8a = _0x3ef6c5;
  try {
    if (_0x11baca != null) {
      logLine(_0x5993f4(_0x28afe7._0x5e9266), "[AI-Task] [QWDBG] " + _0x508b95 + ": " + (typeof _0x11baca === _0x5993f4(2896) ? _0x11baca : JSON[_0x5993f4(1710)](_0x11baca)[_0x5993f4(792)](0, 2500)));
    }
    if (_0x543fb7) {
      const _0x2c9529 = mkArm();
      if (_0x2c9529) {
        await api.shot[_0x147b8a(1650)](_0x2c9529[_0x5993f4(_0x28afe7._0x25c96a)], _0x543fb7, "ai_debug/qdbg_" + _0x508b95 + "_" + Date[_0x147b8a(2878)]() % 1000000 + ".jpg", true);
      }
    }
  } catch (_0x506c9f) {
    logLine("warn", _0x147b8a(3130) + _0x508b95 + _0x5993f4(3191) + _0x506c9f.message);
  }
}
function aiMpx(_0x1aebb0, _0x271056) {
  const _0x4475d7 = _0x54cfa6;
  const _0x271647 = +_0x1aebb0;
  if (!Number[_0x4475d7(800)](_0x271647)) {
    return 0;
  }
  if (aiNormCoords()) {
    return _0x271647 / 1000 * _0x271056;
  } else {
    return _0x271647;
  }
}
function atDrawGrid(_0xc0abb8, _0x56e348, _0xdaec01, _0x3bb17d = false) {
  const _0x55b096 = {
    _0x1f9121: 1650,
    _0x29676b: 1894,
    _0x522d5d: 680,
    _0x723b71: 1349,
    _0x1f76fb: 2751,
    _0x4037d1: 1906,
    _0x403074: 297,
    _0x65a0cd: 703,
    _0x16058e: 1301,
    _0x5145bd: 2312,
    _0x430f9c: 814,
    _0x572690: 555,
    _0x5851ac: 297,
    _0x1b2908: 1507,
    _0x1e5b7a: 257,
    _0x151255: 602,
    _0x2d437b: 2115,
    _0x26f80: 3193
  };
  const _0x43b30e = _0x54cfa6;
  const _0x24eb45 = _0x54cfa6;
  _0xc0abb8[_0x43b30e(_0x55b096._0x1f9121)]();
  _0xc0abb8[_0x24eb45(_0x55b096._0x29676b)] = "rgba(96,140,255,0.20)";
  _0xc0abb8[_0x24eb45(_0x55b096._0x522d5d)] = 1;
  _0xc0abb8[_0x43b30e(2508)] = _0x24eb45(_0x55b096._0x723b71);
  const _0x4a3db9 = "rgba(8,12,24,0.62)";
  for (let _0xdbfd06 = 0; _0xdbfd06 <= 10; _0xdbfd06++) {
    const _0x323848 = Math[_0x24eb45(2312)](_0x56e348 * _0xdbfd06 / 10);
    const _0x48b387 = Math[_0x24eb45(_0x55b096._0x1f76fb)](_0x323848, _0x56e348 - 1);
    _0xc0abb8.beginPath();
    _0xc0abb8[_0x43b30e(416)](_0x48b387 + 0.5, 0);
    _0xc0abb8.lineTo(_0x48b387 + 0.5, _0xdaec01);
    _0xc0abb8[_0x43b30e(2230)]();
    const _0x286041 = _0x3bb17d ? String(_0xdbfd06 * 100) : String(_0x323848);
    const _0x505c1e = _0xc0abb8[_0x43b30e(2512)](_0x286041)[_0x24eb45(_0x55b096._0x4037d1)];
    _0xc0abb8.fillStyle = _0x4a3db9;
    _0xc0abb8[_0x43b30e(811)](Math.min(_0x48b387 + 2, _0x56e348 - _0x505c1e - 5), 2, _0x505c1e + 5, 14);
    _0xc0abb8[_0x43b30e(_0x55b096._0x403074)] = _0x24eb45(_0x55b096._0x65a0cd);
    _0xc0abb8.textAlign = "left";
    _0xc0abb8.textBaseline = _0x24eb45(_0x55b096._0x16058e);
    _0xc0abb8[_0x43b30e(602)](_0x286041, Math[_0x43b30e(_0x55b096._0x1f76fb)](_0x48b387 + 4, _0x56e348 - _0x505c1e - 3), 3);
  }
  for (let _0x508a0a = 0; _0x508a0a <= 10; _0x508a0a++) {
    const _0x275eb7 = Math[_0x24eb45(_0x55b096._0x5145bd)](_0xdaec01 * _0x508a0a / 10);
    const _0x1926ae = Math[_0x24eb45(2751)](_0x275eb7, _0xdaec01 - 1);
    _0xc0abb8[_0x24eb45(_0x55b096._0x430f9c)]();
    _0xc0abb8[_0x24eb45(416)](0, _0x1926ae + 0.5);
    _0xc0abb8[_0x24eb45(_0x55b096._0x572690)](_0x56e348, _0x1926ae + 0.5);
    _0xc0abb8.stroke();
    const _0x3bc67d = _0x3bb17d ? String(_0x508a0a * 100) : String(_0x275eb7);
    _0xc0abb8[_0x43b30e(_0x55b096._0x5851ac)] = _0x4a3db9;
    _0xc0abb8.fillRect(2, Math[_0x24eb45(2751)](_0x1926ae + 1, _0xdaec01 - 16), _0xc0abb8.measureText(_0x3bc67d)[_0x24eb45(1906)] + 6, 14);
    _0xc0abb8.fillStyle = _0x43b30e(703);
    _0xc0abb8[_0x43b30e(_0x55b096._0x1b2908)] = _0x24eb45(2192);
    _0xc0abb8[_0x43b30e(_0x55b096._0x1e5b7a)] = _0x24eb45(1301);
    _0xc0abb8[_0x43b30e(_0x55b096._0x151255)](_0x3bc67d, 5, Math.min(_0x1926ae + 2, _0xdaec01 - 15));
  }
  _0xc0abb8[_0x24eb45(1894)] = _0x43b30e(_0x55b096._0x2d437b);
  _0xc0abb8[_0x24eb45(_0x55b096._0x26f80)](0.5, 0.5, _0x56e348 - 1, _0xdaec01 - 1);
  _0xc0abb8[_0x43b30e(1898)]();
}
function atFrameToDataUrl(_0xfcf230) {
  const _0x388154 = {
    _0x1277f5: 757,
    _0x5dc39c: 1509,
    _0xda6a03: 757,
    _0x29b138: 1906,
    _0x24a233: 1811,
    _0x2d96eb: 1113,
    _0x47a957: 1885,
    _0x1b1b83: 1650,
    _0x1f80d8: 1894,
    _0x5c2108: 1661,
    _0x3d3733: 680,
    _0x20c13b: 1894,
    _0x1a5e8b: 2664,
    _0x285578: 1898,
    _0x103141: 1795
  };
  const _0x590313 = _0x54cfa6;
  const _0x3a6609 = _0x54cfa6;
  if (!_0xfcf230) {
    return null;
  }
  const _0x5bc030 = atSharpen(_0xfcf230);
  const _0x274f02 = document.createElement(_0x590313(2359));
  _0x274f02[_0x3a6609(1906)] = _0xfcf230[_0x590313(1906)];
  _0x274f02.height = _0xfcf230[_0x590313(_0x388154._0x1277f5)];
  _0x274f02[_0x590313(_0x388154._0x5dc39c)]("2d").putImageData(_0x5bc030, 0, 0);
  const _0x46a90d = Math.round(_0xfcf230[_0x590313(1906)] * AT_UPSCALE);
  const _0x584c59 = Math.round(_0xfcf230[_0x590313(_0x388154._0xda6a03)] * AT_UPSCALE);
  const _0x5a66d3 = document.createElement(_0x3a6609(2359));
  _0x5a66d3[_0x590313(_0x388154._0x29b138)] = _0x46a90d;
  _0x5a66d3.height = _0x584c59;
  const _0x5d66e4 = _0x5a66d3[_0x590313(_0x388154._0x5dc39c)]("2d");
  _0x5d66e4[_0x3a6609(_0x388154._0x24a233)] = true;
  _0x5d66e4.imageSmoothingQuality = "high";
  _0x5d66e4[_0x590313(_0x388154._0x2d96eb)] = "brightness(1.12) contrast(1.12) saturate(1.04)";
  _0x5d66e4[_0x590313(1313)](_0x274f02, 0, 0, _0x46a90d, _0x584c59);
  _0x5d66e4[_0x3a6609(1113)] = _0x3a6609(_0x388154._0x47a957);
  atDrawGrid(_0x5d66e4, _0x46a90d, _0x584c59, aiNormCoords());
  const _0x1d66ab = state[_0x3a6609(1025)] && state.cfg.手机屏幕像素区域;
  if (Array.isArray(_0x1d66ab) && _0x1d66ab.length === 4 && _0x1d66ab[2] > _0x1d66ab[0] && _0x1d66ab[3] > _0x1d66ab[1]) {
    _0x5d66e4[_0x3a6609(_0x388154._0x1b1b83)]();
    _0x5d66e4[_0x3a6609(_0x388154._0x1f80d8)] = _0x3a6609(_0x388154._0x5c2108);
    _0x5d66e4[_0x3a6609(_0x388154._0x3d3733)] = 4;
    _0x5d66e4[_0x3a6609(2664)]([14, 9]);
    _0x5d66e4[_0x590313(3193)](_0x1d66ab[0] * AT_UPSCALE, _0x1d66ab[1] * AT_UPSCALE, (_0x1d66ab[2] - _0x1d66ab[0]) * AT_UPSCALE, (_0x1d66ab[3] - _0x1d66ab[1]) * AT_UPSCALE);
    _0x5d66e4.restore();
  }
  const _0x54828d = atKbBounds();
  logLine("info", _0x3a6609(2660) + (_0x54828d ? JSON.stringify(_0x54828d) : "null"));
  if (_0x54828d && _0x54828d.x2 > _0x54828d.x1 && _0x54828d.y2 > _0x54828d.y1) {
    _0x5d66e4.save();
    _0x5d66e4[_0x590313(_0x388154._0x20c13b)] = _0x3a6609(3070);
    _0x5d66e4[_0x590313(680)] = 3;
    _0x5d66e4[_0x590313(_0x388154._0x1a5e8b)]([10, 6]);
    _0x5d66e4[_0x3a6609(3193)](_0x54828d.x1 * AT_UPSCALE, _0x54828d.y1 * AT_UPSCALE, (_0x54828d.x2 - _0x54828d.x1) * AT_UPSCALE, (_0x54828d.y2 - _0x54828d.y1) * AT_UPSCALE);
    _0x5d66e4[_0x3a6609(_0x388154._0x285578)]();
  }
  return _0x5a66d3.toDataURL(_0x590313(_0x388154._0x103141), 0.72);
}
async function atRefineTap(_0x96c6f4, _0xad4e1a, _0x53ba54, _0x6a2894) {
  const _0x43da57 = {
    _0x3e94a3: 1203,
    _0x476e1c: 2312,
    _0x307d75: 1509,
    _0x4a7c13: 676,
    _0x5503d7: 1906,
    _0x4b90dd: 757,
    _0x8b25c: 2094,
    _0x1f1bea: 1691,
    _0xa0becf: 1906,
    _0x3efd08: 1906,
    _0x4b06ab: 757,
    _0x11dbce: 1894,
    _0x47f7ae: 1241,
    _0x3885aa: 680,
    _0x17bdca: 555,
    _0x52236d: 555,
    _0x56269f: 2230,
    _0x101de0: 3074
  };
  const _0x361e1d = _0x54cfa6;
  const _0x573f66 = _0x54cfa6;
  if (!_0x96c6f4) {
    return null;
  }
  const _0x533073 = 360;
  const _0x251ff7 = 2;
  const _0x4b12f6 = Math[_0x361e1d(_0x43da57._0x3e94a3)](0, Math[_0x573f66(2751)](state.resW - _0x533073, Math[_0x573f66(_0x43da57._0x476e1c)](_0xad4e1a - _0x533073 / 2)));
  const _0x5c3b30 = Math[_0x361e1d(1203)](0, Math[_0x573f66(2751)](state[_0x573f66(1749)] - _0x533073, Math[_0x573f66(2312)](_0x53ba54 - _0x533073 / 2)));
  const _0x203786 = document[_0x573f66(1156)](_0x361e1d(2359));
  _0x203786[_0x361e1d(1906)] = _0x96c6f4.width;
  _0x203786.height = _0x96c6f4[_0x361e1d(757)];
  _0x203786[_0x361e1d(_0x43da57._0x307d75)]("2d")[_0x573f66(_0x43da57._0x4a7c13)](_0x96c6f4, 0, 0);
  const _0x413134 = document[_0x573f66(1156)](_0x361e1d(2359));
  _0x413134[_0x573f66(_0x43da57._0x5503d7)] = _0x533073 * _0x251ff7;
  _0x413134[_0x361e1d(_0x43da57._0x4b90dd)] = _0x533073 * _0x251ff7;
  const _0x2832a9 = _0x413134.getContext("2d");
  _0x2832a9[_0x361e1d(1811)] = true;
  _0x2832a9[_0x573f66(_0x43da57._0x8b25c)] = _0x573f66(_0x43da57._0x1f1bea);
  _0x2832a9[_0x361e1d(1313)](_0x203786, _0x4b12f6, _0x5c3b30, _0x533073, _0x533073, 0, 0, _0x413134[_0x361e1d(_0x43da57._0xa0becf)], _0x413134.height);
  const _0x4bd79f = _0x413134[_0x361e1d(_0x43da57._0x3efd08)] / 2;
  const _0x20544b = _0x413134[_0x573f66(_0x43da57._0x4b06ab)] / 2;
  if (!aiNormCoords()) {
    _0x2832a9[_0x573f66(_0x43da57._0x11dbce)] = _0x573f66(_0x43da57._0x47f7ae);
    _0x2832a9[_0x361e1d(_0x43da57._0x3885aa)] = 3;
    _0x2832a9[_0x573f66(814)]();
    _0x2832a9.moveTo(_0x4bd79f - 28, _0x20544b);
    _0x2832a9[_0x361e1d(555)](_0x4bd79f - 8, _0x20544b);
    _0x2832a9[_0x573f66(416)](_0x4bd79f + 8, _0x20544b);
    _0x2832a9[_0x361e1d(555)](_0x4bd79f + 28, _0x20544b);
    _0x2832a9.moveTo(_0x4bd79f, _0x20544b - 28);
    _0x2832a9[_0x361e1d(_0x43da57._0x17bdca)](_0x4bd79f, _0x20544b - 8);
    _0x2832a9.moveTo(_0x4bd79f, _0x20544b + 8);
    _0x2832a9[_0x573f66(_0x43da57._0x52236d)](_0x4bd79f, _0x20544b + 28);
    _0x2832a9[_0x573f66(_0x43da57._0x56269f)]();
  }
  const _0x53bfd3 = _0x413134[_0x361e1d(2068)](_0x361e1d(1795), 0.85);
  let _0x54a63b;
  if (aiNormCoords()) {
    const _0x290514 = _0x573f66(2740) + (_0x6a2894 || _0x573f66(2167)) + "\". Report the exact centre of its square PICTURE / touchable area in NORMALIZED coordinates of THIS crop: x 0=left edge, 1000=right edge; y 0=top edge, 1000=bottom edge. Interpolate carefully — do NOT default to the image centre. Reply STRICT JSON only, no markdown:\n{\"found\": true, \"x\": 0, \"y\": 0}\nIf the target is not visible anywhere in this crop, reply {\"found\": false, \"x\": 0, \"y\": 0}.";
    _0x54a63b = await atCallGemini(_0x290514, _0x53bfd3, 1, 25000);
    if (!_0x54a63b || typeof _0x54a63b.found === _0x573f66(_0x43da57._0x101de0)) {
      return null;
    }
    const _0x18e4cb = (aiMpx(+_0x54a63b.x, _0x413134.width) - _0x4bd79f) / _0x251ff7;
    const _0x32df1b = (aiMpx(+_0x54a63b.y, _0x413134.height) - _0x20544b) / _0x251ff7;
    return {
      found: !!_0x54a63b[_0x361e1d(1340)],
      dx: _0x18e4cb,
      dy: _0x32df1b
    };
  }
  const _0x1a05e9 = _0x361e1d(1645) + (_0x6a2894 || "the intended target") + "\". Is the target's square PICTURE centred under the cross? Reply STRICT JSON only, no markdown:\n{\"found\": true, \"dx\": 0, \"dy\": 0}\ndx = pixels to move the cross RIGHT (negative = left), dy = pixels to move it DOWN (negative = up), so it sits exactly on the target's centre, measured in THIS 720×720 crop. If the target is not visible anywhere in this crop, reply {\"found\": false, \"dx\": 0, \"dy\": 0}.";
  _0x54a63b = await atCallGemini(_0x1a05e9, _0x53bfd3, 1, 25000);
  if (!_0x54a63b || typeof _0x54a63b.found === "undefined") {
    return null;
  }
  return {
    found: !!_0x54a63b[_0x573f66(1340)],
    dx: (+_0x54a63b.dx || 0) / _0x251ff7,
    dy: (+_0x54a63b.dy || 0) / _0x251ff7
  };
}
function atApplyRefineDelta(_0x2ae042, _0x2b4949, _0x10f787, _0x5a68f4, _0x4ff305) {
  const _0xe9de66 = {
    _0x39bea0: 3239,
    _0x403fc2: 3239,
    _0x45dbd8: 1515,
    _0x2d9585: 1441,
    _0x2843ef: 2312,
    _0x43765d: 1749,
    _0x57214e: 1025,
    _0x32756e: 752,
    _0x296c09: 625,
    _0x20edf9: 860,
    _0x46ddef: 3004
  };
  const _0x4e5d08 = _0x54cfa6;
  const _0x2879d8 = _0x54cfa6;
  const _0x28d991 = 45;
  if (!Number.isFinite(_0x10f787) || !Number.isFinite(_0x5a68f4)) {
    return {
      x: _0x2ae042,
      y: _0x2b4949,
      applied: false
    };
  }
  if (Math[_0x4e5d08(_0xe9de66._0x39bea0)](_0x10f787) > _0x28d991 || Math[_0x2879d8(_0xe9de66._0x403fc2)](_0x5a68f4) > _0x28d991) {
    logLine("warn", "[AI-Task] " + _0x4ff305 + _0x2879d8(_0xe9de66._0x45dbd8) + _0x10f787[_0x4e5d08(379)](0) + _0x4e5d08(1230) + _0x5a68f4.toFixed(0) + "（阈值" + _0x28d991 + _0x2879d8(_0xe9de66._0x2d9585) + _0x2ae042 + "," + _0x2b4949 + ")");
    return {
      x: _0x2ae042,
      y: _0x2b4949,
      applied: false
    };
  }
  const _0x47b8bb = atClamp(Math[_0x2879d8(_0xe9de66._0x2843ef)](_0x2ae042 + _0x10f787), state[_0x4e5d08(2220)]);
  const _0x668a75 = atClamp(Math.round(_0x2b4949 + _0x5a68f4), state[_0x4e5d08(_0xe9de66._0x43765d)]);
  const _0x2366b5 = state[_0x4e5d08(_0xe9de66._0x57214e)] && state.cfg[_0x2879d8(2190)];
  if (Array[_0x2879d8(_0xe9de66._0x32756e)](_0x2366b5) && _0x2366b5[_0x2879d8(_0xe9de66._0x296c09)] === 4 && (_0x47b8bb < _0x2366b5[0] - 8 || _0x47b8bb > _0x2366b5[2] + 8 || _0x668a75 < _0x2366b5[1] - 8 || _0x668a75 > _0x2366b5[3] + 8)) {
    logLine(_0x4e5d08(656), _0x4e5d08(_0xe9de66._0x20edf9) + _0x4ff305 + _0x4e5d08(_0xe9de66._0x46ddef) + _0x47b8bb + "," + _0x668a75 + ") 移出屏幕玻璃 [" + _0x2366b5[0] + "," + _0x2366b5[1] + "," + _0x2366b5[2] + "," + _0x2366b5[3] + _0x2879d8(1577) + _0x2ae042 + "," + _0x2b4949 + ")");
    return {
      x: _0x2ae042,
      y: _0x2b4949,
      applied: false
    };
  }
  return {
    x: _0x47b8bb,
    y: _0x668a75,
    applied: true
  };
}
async function atDetectImeMode(_0x46e6ed) {
  const _0x20e38a = {
    _0xc86426: 2751,
    _0x271218: 2312,
    _0x50f22d: 1156,
    _0x51f758: 757,
    _0x173f0f: 676,
    _0x24ab9c: 1811,
    _0x15202a: 2094,
    _0x52f5d3: 1313,
    _0x42095c: 1906,
    _0x1c1fb7: 2068,
    _0xd412ef: 3043,
    _0x22ab0a: 1906,
    _0x2487ff: 757,
    _0x443246: 2608,
    _0x35eb55: 2253,
    _0x109e31: 800,
    _0xf5e3b6: 2253
  };
  const _0x1eba68 = _0x54cfa6;
  const _0x5ab3d6 = _0x54cfa6;
  if (!_0x46e6ed) {
    return null;
  }
  const _0x4237ba = atKbBounds();
  const _0x2b247f = _0x4237ba ? _0x4237ba.x1 : 79;
  const _0xaea249 = _0x4237ba ? _0x4237ba.y2 : 877;
  const _0x5994d5 = 280;
  const _0x1afb8c = 54;
  const _0x4ae404 = Math.max(0, Math[_0x1eba68(_0x20e38a._0xc86426)]((state[_0x1eba68(2220)] || 540) - _0x5994d5, Math[_0x5ab3d6(_0x20e38a._0x271218)](_0x2b247f + 8)));
  const _0x55ef06 = Math[_0x1eba68(1203)](0, Math.min((state[_0x1eba68(1749)] || 960) - _0x1afb8c, Math[_0x5ab3d6(2312)](_0xaea249 - _0x1afb8c - 14)));
  const _0x49c3e2 = document[_0x5ab3d6(_0x20e38a._0x50f22d)](_0x5ab3d6(2359));
  _0x49c3e2.width = _0x46e6ed[_0x5ab3d6(1906)];
  _0x49c3e2[_0x1eba68(_0x20e38a._0x51f758)] = _0x46e6ed[_0x1eba68(_0x20e38a._0x51f758)];
  _0x49c3e2[_0x1eba68(1509)]("2d")[_0x1eba68(_0x20e38a._0x173f0f)](_0x46e6ed, 0, 0);
  const _0x48d578 = 3;
  const _0x2ab492 = document[_0x5ab3d6(1156)](_0x1eba68(2359));
  _0x2ab492.width = _0x5994d5 * _0x48d578;
  _0x2ab492[_0x1eba68(757)] = _0x1afb8c * _0x48d578;
  const _0x547912 = _0x2ab492[_0x5ab3d6(1509)]("2d");
  _0x547912[_0x5ab3d6(_0x20e38a._0x24ab9c)] = true;
  _0x547912[_0x5ab3d6(_0x20e38a._0x15202a)] = _0x1eba68(1691);
  _0x547912[_0x1eba68(_0x20e38a._0x52f5d3)](_0x49c3e2, _0x4ae404, _0x55ef06, _0x5994d5, _0x1afb8c, 0, 0, _0x2ab492[_0x1eba68(_0x20e38a._0x42095c)], _0x2ab492[_0x5ab3d6(_0x20e38a._0x51f758)]);
  const _0x2733de = _0x2ab492[_0x1eba68(_0x20e38a._0x1c1fb7)](_0x1eba68(1795), 0.85);
  const _0x53aa63 = aiNormCoords() ? _0x5ab3d6(_0x20e38a._0xd412ef) : _0x1eba68(1454) + _0x2ab492[_0x5ab3d6(_0x20e38a._0x22ab0a)] + " horizontally, 0.." + _0x2ab492[_0x5ab3d6(_0x20e38a._0x2487ff)] + _0x1eba68(_0x20e38a._0x443246);
  const _0x4a96c9 = _0x1eba68(258) + _0x2ab492[_0x1eba68(_0x20e38a._0x22ab0a)] + "x" + _0x2ab492[_0x5ab3d6(757)] + _0x1eba68(1201) + _0x53aa63 + " If no language-toggle key is visible anywhere in the crop, set found=false.\nIMPORTANT: if this crop does NOT show a soft keyboard at all, reply {\"mode\":\"\",\"found\":false}.";
  const _0x3c0a2d = await atCallGemini(_0x4a96c9, _0x2733de, 1, 9000);
  if (!_0x3c0a2d || _0x3c0a2d.mode !== "zh" && _0x3c0a2d[_0x5ab3d6(_0x20e38a._0x35eb55)] !== "en") {
    return null;
  }
  const _0x24aef6 = !!_0x3c0a2d[_0x1eba68(1340)] && Number.isFinite(+_0x3c0a2d.x) && Number[_0x5ab3d6(_0x20e38a._0x109e31)](+_0x3c0a2d.y);
  return {
    mode: _0x3c0a2d[_0x1eba68(_0x20e38a._0xf5e3b6)],
    found: _0x24aef6,
    tx: _0x24aef6 ? _0x4ae404 + (aiNormCoords() ? aiMpx(+_0x3c0a2d.x, _0x5994d5) : +_0x3c0a2d.x / _0x48d578) : 0,
    ty: _0x24aef6 ? _0x55ef06 + (aiNormCoords() ? aiMpx(+_0x3c0a2d.y, _0x1afb8c) : +_0x3c0a2d.y / _0x48d578) : 0
  };
}
async function atEnsureImeMode(_0x40e47a) {
  const _0x3f0dec = {
    _0xd084d: 1025,
    _0x3a698d: 752,
    _0x4ec9ac: 419,
    _0x406e80: 656,
    _0x3a1f5c: 1665,
    _0x320f11: 1340,
    _0x1de7c2: 1460,
    _0x199cad: 2312,
    _0x547bb9: 2312,
    _0x4e53c9: 1920,
    _0x5644a8: 3177,
    _0x33eedb: 2869
  };
  const _0x3da731 = _0x3ef6c5;
  const _0x25ceee = _0x3ef6c5;
  const _0x3ce2e3 = state[_0x3da731(_0x3f0dec._0xd084d)] && state[_0x3da731(_0x3f0dec._0xd084d)][_0x25ceee(2338)];
  let _0x12dc91 = 203;
  let _0x41c69e = 836;
  if (Array[_0x25ceee(_0x3f0dec._0x3a698d)](_0x3ce2e3) && Array[_0x3da731(_0x3f0dec._0x3a698d)](_0x3ce2e3[2])) {
    let _0x4a5030 = +_0x3ce2e3[0] || 0;
    let _0x27d288 = +_0x3ce2e3[1] || 0;
    if ((!_0x4a5030 || !_0x27d288) && Array[_0x3da731(752)](_0x3ce2e3[3])) {
      _0x4a5030 = _0x3ce2e3[3][0] - _0x3ce2e3[2][0];
      _0x27d288 = _0x3ce2e3[3][1] - _0x3ce2e3[2][1];
    }
    if (_0x4a5030 > 0) {
      _0x12dc91 = _0x3ce2e3[2][0] + _0x4a5030 * 0.221;
    }
    if (_0x27d288 > 0) {
      _0x41c69e = _0x3ce2e3[2][1] + _0x27d288 * 0.893;
    }
  }
  let _0x404632 = false;
  for (let _0x36378f = 0; _0x36378f < 2; _0x36378f++) {
    if (state.at && state.at[_0x3da731(_0x3f0dec._0x4ec9ac)]) {
      return false;
    }
    let _0x57c490 = null;
    try {
      _0x57c490 = await atDetectImeMode(await atWaitStable(1200));
    } catch (_0x4678ef) {
      logLine(_0x3da731(_0x3f0dec._0x406e80), _0x3da731(1779) + _0x4678ef[_0x25ceee(_0x3f0dec._0x3a1f5c)]);
      _0x57c490 = null;
    }
    if (_0x57c490 && _0x57c490.mode === _0x40e47a) {
      return true;
    }
    if (_0x57c490 && !_0x404632) {
      const _0x50dbde = _0x57c490[_0x25ceee(_0x3f0dec._0x320f11)] ? _0x57c490.tx : _0x12dc91;
      const _0xd453a0 = _0x57c490[_0x3da731(1340)] ? _0x57c490.ty : _0x41c69e;
      logLine(_0x3da731(1920), _0x3da731(_0x3f0dec._0x1de7c2) + _0x57c490[_0x25ceee(2253)] + "->" + _0x40e47a + "，点击 (" + Math[_0x3da731(2312)](_0x50dbde) + "," + Math[_0x3da731(_0x3f0dec._0x199cad)](_0xd453a0) + ")");
      const _0x216b21 = await run(_0x25ceee(1955), {
        px: Math[_0x25ceee(_0x3f0dec._0x547bb9)](_0x50dbde),
        py: Math[_0x3da731(2312)](_0xd453a0)
      });
      if (_0x216b21 === null || _0x216b21 === false) {
        return false;
      }
      _0x404632 = true;
      await atSleep(650);
      continue;
    }
  }
  if (_0x404632) {
    logLine(_0x3da731(_0x3f0dec._0x4e53c9), _0x3da731(_0x3f0dec._0x5644a8));
    return true;
  }
  logLine(_0x3da731(656), _0x25ceee(_0x3f0dec._0x33eedb));
  return false;
}
async function atTypeSymbol(_0x17b6aa) {
  const _0xf320c9 = {
    _0x2dfbca: 656,
    _0x140542: 361,
    _0x3c172d: 1316,
    _0x423748: 2312,
    _0x1df372: 2943,
    _0x542026: 1955,
    _0x435c00: 1203,
    _0x582f08: 1906,
    _0x4a4b76: 757,
    _0x3e912a: 1509,
    _0x386dfb: 1811,
    _0x50df75: 2094,
    _0x2ec1ec: 1795,
    _0x1bdda7: 1634,
    _0x83e9fe: 965,
    _0x566d2d: 2967,
    _0x15833b: 1906,
    _0x20a3fa: 1340,
    _0x4cc1b4: 656,
    _0x218833: 2158,
    _0x4710c0: 1920,
    _0xb88f2e: 2312,
    _0x3efdc4: 1247,
    _0x39fb5d: 600
  };
  const _0x2a03b5 = _0x54cfa6;
  const _0x1e5615 = _0x54cfa6;
  const _0x3bb1b2 = state.cfg && state[_0x2a03b5(1025)].卡饭输入法键盘像素数据;
  if (!Array.isArray(_0x3bb1b2) || !Array.isArray(_0x3bb1b2[2])) {
    logLine(_0x1e5615(_0xf320c9._0x2dfbca), _0x2a03b5(361) + _0x17b6aa + "' 失败：缺少键盘标定数据");
    return false;
  }
  const _0x1f846b = +_0x3bb1b2[0] || 0;
  const _0x139814 = +_0x3bb1b2[1] || 0;
  if (_0x1f846b <= 0 || _0x139814 <= 0) {
    logLine(_0x2a03b5(_0xf320c9._0x2dfbca), _0x2a03b5(_0xf320c9._0x140542) + _0x17b6aa + _0x1e5615(_0xf320c9._0x3c172d) + _0x1f846b + "×" + _0x139814);
    return false;
  }
  const _0x538299 = +_0x3bb1b2[2][0];
  const _0x2501ab = +_0x3bb1b2[2][1];
  const _0x549af1 = Math.round(_0x538299 + _0x1f846b * 0.796);
  const _0x2ac737 = Math[_0x2a03b5(_0xf320c9._0x423748)](_0x2501ab + _0x139814 * 0.893);
  logLine(_0x2a03b5(1920), _0x2a03b5(_0xf320c9._0x140542) + _0x17b6aa + _0x1e5615(1889) + _0x549af1 + "," + _0x2ac737 + _0x2a03b5(_0xf320c9._0x1df372));
  let _0x959049 = await run(_0x2a03b5(_0xf320c9._0x542026), {
    px: _0x549af1,
    py: _0x2ac737
  });
  if (_0x959049 !== true) {
    logLine(_0x2a03b5(656), _0x1e5615(468) + _0x959049);
    return false;
  }
  await atSleep(800);
  const _0xad5db8 = await atWaitStable(900);
  if (!_0xad5db8) {
    return false;
  }
  const _0x3ac350 = atKbBounds() || {
    x1: _0x538299,
    y1: _0x2501ab,
    x2: _0x538299 + _0x1f846b,
    y2: _0x2501ab + _0x139814
  };
  const _0x383408 = Math[_0x2a03b5(_0xf320c9._0x435c00)](0, Math.round(_0x3ac350.x1 - 6));
  const _0x435bbf = Math.max(0, Math[_0x1e5615(_0xf320c9._0x423748)](_0x3ac350.y1 - 150));
  const _0x39ecfa = Math[_0x1e5615(2751)](state.resW || 540, Math[_0x2a03b5(2312)](_0x3ac350.x2 + 6));
  const _0x22edf7 = Math[_0x2a03b5(2751)](state.resH || 960, Math[_0x1e5615(_0xf320c9._0x423748)](_0x3ac350.y2));
  const _0x2851b4 = _0x39ecfa - _0x383408;
  const _0x488d58 = _0x22edf7 - _0x435bbf;
  const _0x127a41 = 2;
  const _0x5da08e = document[_0x1e5615(1156)](_0x2a03b5(2359));
  _0x5da08e[_0x2a03b5(_0xf320c9._0x582f08)] = _0xad5db8.width;
  _0x5da08e[_0x1e5615(757)] = _0xad5db8[_0x1e5615(757)];
  _0x5da08e.getContext("2d")[_0x1e5615(676)](_0xad5db8, 0, 0);
  const _0x2d8d8a = document[_0x2a03b5(1156)](_0x1e5615(2359));
  _0x2d8d8a[_0x1e5615(1906)] = _0x2851b4 * _0x127a41;
  _0x2d8d8a[_0x1e5615(_0xf320c9._0x4a4b76)] = _0x488d58 * _0x127a41;
  const _0x5970aa = _0x2d8d8a[_0x1e5615(_0xf320c9._0x3e912a)]("2d");
  _0x5970aa[_0x1e5615(_0xf320c9._0x386dfb)] = true;
  _0x5970aa[_0x1e5615(_0xf320c9._0x50df75)] = _0x1e5615(1691);
  _0x5970aa[_0x1e5615(1313)](_0x5da08e, _0x383408, _0x435bbf, _0x2851b4, _0x488d58, 0, 0, _0x2d8d8a.width, _0x2d8d8a.height);
  const _0x11c721 = _0x2d8d8a.toDataURL(_0x2a03b5(_0xf320c9._0x2ec1ec), 0.85);
  const _0x2683ce = _0x17b6aa === ".";
  const _0x50e67d = "This is a " + _0x2d8d8a[_0x2a03b5(1906)] + "x" + _0x2d8d8a.height + _0x2a03b5(489) + _0x17b6aa + "\"" + (_0x2683ce ? " — a TINY solid dot, the period used in website URLs like www.baidu.com" : " — the forward slash used in URLs like https://") + ".\nCRITICAL look-alikes to REJECT:\n" + (_0x2683ce ? _0x2a03b5(2671) : _0x2a03b5(_0xf320c9._0x1bdda7)) + _0x2a03b5(_0xf320c9._0x83e9fe) + (aiNormCoords() ? _0x2a03b5(2237) : _0x1e5615(_0xf320c9._0x566d2d) + _0x2d8d8a[_0x2a03b5(_0xf320c9._0x15833b)] + _0x1e5615(2411) + _0x2d8d8a.height + " vertical).") + _0x2a03b5(2437) + _0x17b6aa + _0x1e5615(3060);
  const _0x336b3e = await atCallGemini(_0x50e67d, _0x11c721, 1, 9000);
  if (!_0x336b3e || !_0x336b3e[_0x2a03b5(_0xf320c9._0x20a3fa)] || !Number[_0x2a03b5(800)](+_0x336b3e.x) || !Number[_0x2a03b5(800)](+_0x336b3e.y)) {
    logLine(_0x1e5615(_0xf320c9._0x4cc1b4), "[AI-Task] 符号面板未找到半角 '" + _0x17b6aa + _0x2a03b5(_0xf320c9._0x218833));
    return false;
  }
  const _0x5292b5 = Math[_0x2a03b5(2312)](_0x383408 + (aiNormCoords() ? aiMpx(+_0x336b3e.x, _0x2851b4) : +_0x336b3e.x / _0x127a41));
  const _0x472886 = Math.round(_0x435bbf + (aiNormCoords() ? aiMpx(+_0x336b3e.y, _0x488d58) : +_0x336b3e.y / _0x127a41));
  logLine(_0x1e5615(_0xf320c9._0x4710c0), "[AI-Task] 符号 '" + _0x17b6aa + "' 定位在裁剪图(" + Math[_0x1e5615(_0xf320c9._0xb88f2e)](+_0x336b3e.x) + "," + Math[_0x2a03b5(2312)](+_0x336b3e.y) + _0x1e5615(_0xf320c9._0x3efdc4) + _0x5292b5 + "," + _0x472886 + ")，点按");
  _0x959049 = await run(_0x2a03b5(_0xf320c9._0x542026), {
    px: _0x5292b5,
    py: _0x472886
  });
  if (_0x959049 !== true) {
    logLine(_0x1e5615(656), _0x2a03b5(_0xf320c9._0x39fb5d) + _0x17b6aa + _0x2a03b5(2099) + _0x959049);
    return false;
  }
  await atSleep(500);
  return true;
}
function atSplitAsciiForInput(_0x4a0bff) {
  const _0xea1dca = _0x3ef6c5;
  const _0x307d0e = _0x3ef6c5;
  const _0x3715e3 = new Set([".", "/"]);
  const _0x3d05d4 = [];
  let _0x1e5f73 = "";
  for (const _0x260954 of _0x4a0bff) {
    if (_0x3715e3[_0xea1dca(420)](_0x260954)) {
      if (_0x1e5f73) {
        _0x3d05d4[_0xea1dca(2456)]({
          t: _0xea1dca(2916),
          v: _0x1e5f73
        });
        _0x1e5f73 = "";
      }
      _0x3d05d4[_0x307d0e(2456)]({
        t: "sym",
        v: _0x260954
      });
    } else {
      _0x1e5f73 += _0x260954;
    }
  }
  if (_0x1e5f73) {
    _0x3d05d4[_0x307d0e(2456)]({
      t: "text",
      v: _0x1e5f73
    });
  }
  return _0x3d05d4;
}
async function atRefineInspectRows(_0x44d860, _0x5b8808) {
  const _0x2e6a25 = {
    _0x11ac53: 1025,
    _0x3e733c: 1025,
    _0x3b865d: 2280,
    _0xd9d942: 1156,
    _0xf3a347: 2359,
    _0x489512: 1906,
    _0x4c3689: 757,
    _0x4925d3: 1221,
    _0x4f0557: 1221,
    _0x23d1ca: 1665,
    _0x501453: 625,
    _0x5352e7: 1597,
    _0x44fe31: 1579,
    _0x5821c3: 2727,
    _0x43ab7c: 3141,
    _0x4618ec: 1129,
    _0x239ac6: 656,
    _0x4d4ed1: 625
  };
  const _0x10cc89 = {
    _0x4997a0: 919,
    _0x530b6c: 3044,
    _0x522979: 3112,
    _0x561130: 2945
  };
  const _0x23c23b = {
    _0x367c41: 3197,
    _0x15c0a5: 3197
  };
  const _0x3faee4 = {
    _0x39a064: 1203,
    _0x5ce296: 2312,
    _0x38075a: 2751,
    _0x491be3: 1749,
    _0x2335a9: 2312,
    _0x5d5efd: 757,
    _0xfa68db: 2094,
    _0xbc275b: 1113,
    _0x93d987: 625,
    _0x5f7c57: 948,
    _0x264209: 1685,
    _0x3cd1c5: 1340,
    _0x3b1f95: 800,
    _0x4a1aea: 1221,
    _0x2a848a: 1023,
    _0x421703: 1579,
    _0x2e9185: 2791,
    _0x5a3d37: 1343,
    _0x552844: 752,
    _0x1df9e3: 1258,
    _0x5cc0bf: 2062,
    _0x24eb64: 1113,
    _0x2c3e84: 1221,
    _0x427384: 2280,
    _0x2ebb7a: 300,
    _0x3425f9: 2312
  };
  const _0x426022 = {
    _0x2eacd2: 3197,
    _0x2a9d43: 1832
  };
  const _0x1130b4 = {
    _0x2b40ec: 1832,
    _0x325515: 2456,
    _0x582b2f: 625
  };
  const _0x33feba = _0x54cfa6;
  const _0x55c139 = _0x54cfa6;
  const _0x51d43a = state[_0x33feba(_0x2e6a25._0x11ac53)] && state[_0x33feba(_0x2e6a25._0x3e733c)][_0x33feba(2190)];
  if (!_0x44d860 || !Array.isArray(_0x51d43a) || _0x51d43a.length !== 4) {
    return _0x5b8808;
  }
  const _0x4d89fa = [];
  [..._0x5b8808][_0x33feba(_0x2e6a25._0x3b865d)]((_0x16293e, _0x1e4309) => _0x16293e.y - _0x1e4309.y)[_0x55c139(3141)](_0xc03ee6 => {
    const _0x3583f5 = _0x55c139;
    const _0x506ebe = _0x55c139;
    let _0x2437de = _0x4d89fa[_0x3583f5(1437)](_0x5838f7 => Math[_0x506ebe(3239)](_0x5838f7.cy - _0xc03ee6.y) < 60);
    if (!_0x2437de) {
      _0x2437de = {
        items: [],
        sum: 0
      };
      _0x4d89fa[_0x3583f5(2456)](_0x2437de);
    }
    _0x2437de[_0x3583f5(_0x1130b4._0x2b40ec)][_0x3583f5(_0x1130b4._0x325515)](_0xc03ee6);
    _0x2437de.sum += _0xc03ee6.y;
    _0x2437de.cy = _0x2437de[_0x506ebe(255)] / _0x2437de.items[_0x3583f5(_0x1130b4._0x582b2f)];
  });
  const _0x1587ca = document[_0x33feba(_0x2e6a25._0xd9d942)](_0x33feba(_0x2e6a25._0xf3a347));
  _0x1587ca[_0x55c139(1906)] = _0x44d860[_0x33feba(_0x2e6a25._0x489512)];
  _0x1587ca[_0x55c139(_0x2e6a25._0x4c3689)] = _0x44d860[_0x33feba(757)];
  _0x1587ca[_0x55c139(1509)]("2d")[_0x55c139(676)](_0x44d860, 0, 0);
  const _0x220b89 = async _0x2759c2 => {
    const _0x2d7522 = {
      _0x303658: 420,
      _0x152d51: 3044,
      _0xbdadbf: 919
    };
    const _0x3930d9 = _0x33feba;
    const _0xad787b = _0x33feba;
    const _0x59d247 = Math[_0x3930d9(_0x3faee4._0x39a064)](0, Math[_0xad787b(_0x3faee4._0x5ce296)](_0x51d43a[0] - 8));
    const _0x4e1048 = Math[_0xad787b(2751)](state[_0x3930d9(2220)], Math.round(_0x51d43a[2] + 8));
    const _0x205878 = 270;
    const _0x387b71 = Math.max(0, Math[_0xad787b(_0x3faee4._0x38075a)](state[_0xad787b(_0x3faee4._0x491be3)] - _0x205878 * 2, Math.round(_0x2759c2.cy - _0x205878)));
    const _0x5506a7 = _0x387b71 + _0x205878 * 2;
    const _0x521105 = 1.5;
    const _0x4bc86e = Math[_0xad787b(_0x3faee4._0x2335a9)]((_0x4e1048 - _0x59d247) * _0x521105);
    const _0x959451 = Math[_0xad787b(2312)]((_0x5506a7 - _0x387b71) * _0x521105);
    const _0x44fa7f = document.createElement(_0xad787b(2359));
    _0x44fa7f.width = _0x4bc86e;
    _0x44fa7f[_0x3930d9(_0x3faee4._0x5d5efd)] = _0x959451;
    const _0x4ad5d8 = _0x44fa7f[_0x3930d9(1509)]("2d");
    _0x4ad5d8[_0x3930d9(1811)] = true;
    _0x4ad5d8[_0x3930d9(_0x3faee4._0xfa68db)] = "high";
    _0x4ad5d8[_0x3930d9(1313)](_0x1587ca, _0x59d247, _0x387b71, _0x4e1048 - _0x59d247, _0x5506a7 - _0x387b71, 0, 0, _0x4bc86e, _0x959451);
    const _0x388da4 = _0x2759c2.items[_0x3930d9(1221)](_0x2e8dc1 => _0x2e8dc1[_0x3930d9(3197)])[_0xad787b(_0x3faee4._0xbc275b)](Boolean);
    if (!_0x388da4[_0x3930d9(_0x3faee4._0x93d987)]) {
      return new Map();
    }
    const _0x50c30b = _0x44fa7f.toDataURL("image/jpeg", 0.8);
    const _0x321d16 = new Map();
    if (aiNormCoords()) {
      for (const _0x597569 of _0x388da4) {
        const _0x1c9178 = _0xad787b(_0x3faee4._0x5f7c57) + _0x597569 + _0xad787b(_0x3faee4._0x264209) + _0x597569 + "\" is not visible in this strip, reply {\"found\":false}.\nReply STRICT JSON only, no markdown: {\"found\":true,\"x\":0,\"y\":0}";
        const _0x19426d = await atCallGemini(_0x1c9178, _0x50c30b, 1, 25000);
        if (_0x19426d && _0x19426d[_0x3930d9(_0x3faee4._0x3cd1c5)] && Number[_0x3930d9(_0x3faee4._0x3b1f95)](+_0x19426d.x) && Number[_0x3930d9(800)](+_0x19426d.y)) {
          const _0x48e352 = _0x59d247 + aiMpx(+_0x19426d.x, _0x4e1048 - _0x59d247);
          const _0x411e40 = _0x387b71 + aiMpx(+_0x19426d.y, _0x5506a7 - _0x387b71);
          _0x321d16.set(_0x597569, {
            x: _0x48e352,
            y: _0x411e40
          });
        }
      }
      await atQdbg(_0x3930d9(456) + _0x387b71 + "-" + _0x5506a7, _0x50c30b, {
        took: [..._0x321d16.entries()][_0x3930d9(_0x3faee4._0x4a1aea)](([_0xaebff0, _0x3905ff]) => _0xaebff0 + "@" + Math.round(_0x3905ff.x) + "," + Math[_0x3930d9(2312)](_0x3905ff.y))
      });
      return _0x321d16;
    }
    const _0x5e0c50 = _0xad787b(2263);
    const _0x3d9e0d = _0xad787b(343) + _0x4bc86e + "×" + _0x959451 + "px, scale " + _0x521105 + _0x3930d9(_0x3faee4._0x2a848a) + _0x388da4[_0xad787b(_0x3faee4._0x421703)]("、") + _0x3930d9(_0x3faee4._0x2e9185) + _0x5e0c50 + _0xad787b(_0x3faee4._0x5a3d37);
    const _0xdef42b = await atCallGemini(_0x3d9e0d, _0x50c30b, 1, 40000);
    const _0x47806e = Array[_0x3930d9(_0x3faee4._0x552844)](_0xdef42b && _0xdef42b[_0x3930d9(_0x3faee4._0x1df9e3)]) ? _0xdef42b[_0x3930d9(_0x3faee4._0x1df9e3)] : [];
    if (aiNormCoords()) {
      await atQdbg(_0xad787b(_0x3faee4._0x5cc0bf) + _0x387b71 + "-" + _0x5506a7, _0x50c30b, {
        labels: _0x388da4,
        raw: _0x47806e
      });
    }
    const _0x34223b = [];
    _0x47806e.forEach(_0x48b06d => {
      const _0x166c62 = {
        _0x2455f7: 3197,
        _0x28ecf6: 340,
        _0x98ba00: 834
      };
      const _0x40cca4 = _0x3930d9;
      const _0x5dbea5 = _0x3930d9;
      if (!_0x48b06d || !_0x48b06d[_0x40cca4(_0x426022._0x2eacd2)]) {
        return;
      }
      const _0x4892c4 = aiNormCoords();
      const _0x1c98f7 = _0x4892c4 ? _0x59d247 + aiMpx(+_0x48b06d.x, _0x4e1048 - _0x59d247) : _0x59d247 + (+_0x48b06d.x || 0) / _0x521105;
      const _0x1665a3 = _0x4892c4 ? _0x387b71 + aiMpx(+_0x48b06d.y, _0x5506a7 - _0x387b71) : _0x387b71 + (+_0x48b06d.y || 0) / _0x521105;
      const _0x28c993 = _0x4892c4 ? _0x1c98f7 : (+_0x48b06d.x || 0) / AT_UPSCALE;
      const _0x1fb25e = _0x4892c4 ? _0x1665a3 : (+_0x48b06d.y || 0) / AT_UPSCALE;
      _0x2759c2[_0x5dbea5(_0x426022._0x2a9d43)].forEach(_0x4f86a9 => {
        const _0x3ccea0 = _0x40cca4;
        const _0x42e316 = _0x40cca4;
        if (!_0x4f86a9.label) {
          return;
        }
        if (_0x4f86a9[_0x3ccea0(3197)] === _0x48b06d[_0x42e316(_0x166c62._0x2455f7)] || _0x4f86a9[_0x42e316(3197)][_0x42e316(_0x166c62._0x28ecf6)](_0x48b06d[_0x3ccea0(3197)]) || _0x48b06d[_0x42e316(_0x166c62._0x2455f7)][_0x42e316(_0x166c62._0x28ecf6)](_0x4f86a9.label)) {
          const _0x85faec = Math[_0x42e316(_0x166c62._0x98ba00)](_0x1c98f7 - _0x4f86a9.x, _0x1665a3 - _0x4f86a9.y);
          const _0x30e53a = Math[_0x42e316(834)](_0x28c993 - _0x4f86a9.x, _0x1fb25e - _0x4f86a9.y);
          const _0x442035 = Number[_0x42e316(800)](_0x30e53a) && _0x30e53a < _0x85faec;
          const _0x1e1827 = _0x442035 ? _0x28c993 : _0x1c98f7;
          const _0x88b187 = _0x442035 ? _0x1fb25e : _0x1665a3;
          _0x34223b.push({
            it: _0x4f86a9,
            cx: _0x1e1827,
            cy: _0x88b187,
            d: Math[_0x42e316(834)](_0x1e1827 - _0x4f86a9.x, _0x88b187 - _0x4f86a9.y)
          });
        }
      });
    });
    const _0xa0a5d7 = new Map();
    _0x34223b.forEach(_0x20544c => {
      const _0x4d1dc9 = _0x3930d9;
      const _0x26d6b8 = _0x3930d9;
      if (!_0xa0a5d7[_0x4d1dc9(_0x2d7522._0x303658)](_0x20544c.it[_0x26d6b8(3197)])) {
        _0xa0a5d7[_0x4d1dc9(_0x2d7522._0x152d51)](_0x20544c.it.label, []);
      }
      _0xa0a5d7[_0x4d1dc9(_0x2d7522._0xbdadbf)](_0x20544c.it[_0x4d1dc9(3197)])[_0x4d1dc9(2456)](_0x20544c);
    });
    const _0x193c7b = [..._0xa0a5d7[_0x3930d9(1129)]()][_0x3930d9(_0x3faee4._0x24eb64)](_0x5add5f => _0x5add5f.length === 1 && _0x5add5f[0].d <= 260)[_0x3930d9(_0x3faee4._0x2c3e84)](_0x20a3c2 => _0x20a3c2[0].cy - _0x20a3c2[0].it.y)[_0x3930d9(_0x3faee4._0x427384)]((_0x52df7a, _0x248137) => _0x52df7a - _0x248137);
    const _0x565743 = _0x193c7b[_0x3930d9(625)] ? _0x193c7b[Math[_0xad787b(1739)](_0x193c7b.length / 2)] : null;
    const _0x3fc300 = new Set();
    const _0x4022b6 = _0x54b52f => {
      const _0x1a2945 = _0x3930d9;
      const _0x306be1 = _0x3930d9;
      const _0x5d2fa8 = _0x54b52f.cx + "|" + _0x54b52f.cy;
      if (_0x3fc300.has(_0x5d2fa8) || _0x54b52f.d > 260) {
        return false;
      }
      _0x3fc300[_0x1a2945(3005)](_0x5d2fa8);
      _0x321d16.set(_0x54b52f.it[_0x1a2945(3197)], {
        x: _0x54b52f.cx,
        y: _0x54b52f.cy
      });
      return true;
    };
    _0xa0a5d7[_0x3930d9(3141)]((_0x41f14f, _0x5e1633) => {
      if (_0x41f14f.length === 1) {
        _0x4022b6(_0x41f14f[0]);
      }
    });
    _0xa0a5d7[_0xad787b(3141)]((_0x4ca1a8, _0xe7d5f3) => {
      const _0x2512a2 = _0x3930d9;
      const _0x1836e8 = _0x3930d9;
      if (_0x4ca1a8.length <= 1) {
        return;
      }
      if (_0x565743 != null) {
        _0x4ca1a8[_0x2512a2(2280)]((_0x1f2b1e, _0x988113) => Math[_0x1836e8(3239)](_0x1f2b1e.cy - _0x1f2b1e.it.y - _0x565743) - Math.abs(_0x988113.cy - _0x988113.it.y - _0x565743));
      } else {
        _0x4ca1a8[_0x2512a2(2280)]((_0x1f56f7, _0x1d803d) => _0x1f56f7.d - _0x1d803d.d);
      }
      _0x4ca1a8.some(_0x40cd24 => _0x4022b6(_0x40cd24));
    });
    if (aiNormCoords()) {
      await atQdbg(_0xad787b(_0x3faee4._0x2ebb7a) + _0x387b71 + "-" + _0x5506a7, null, {
        took: [..._0x321d16[_0x3930d9(2004)]()][_0x3930d9(1221)](([_0x37b2b7, _0x11c09f]) => _0x37b2b7 + "@" + Math[_0x3930d9(2312)](_0x11c09f.x) + "," + Math[_0x3930d9(2312)](_0x11c09f.y)),
        medDy: _0x565743 == null ? null : Math[_0xad787b(_0x3faee4._0x3425f9)](_0x565743)
      });
    }
    return _0x321d16;
  };
  let _0x2c1267;
  try {
    const _0x19b0a8 = await Promise[_0x55c139(2157)](_0x4d89fa[_0x55c139(_0x2e6a25._0x4925d3)](_0x220b89));
    _0x2c1267 = _0x19b0a8[_0x55c139(_0x2e6a25._0x4f0557)](_0x2cc473 => _0x2cc473[_0x55c139(1415)] === _0x33feba(426) ? _0x2cc473[_0x55c139(1988)] : null);
  } catch (_0x58358f) {
    logLine(_0x33feba(656), _0x33feba(715) + _0x58358f[_0x55c139(_0x2e6a25._0x23d1ca)]);
    return _0x5b8808;
  }
  let _0x12ef7b = 0;
  const _0x1784ec = [];
  const _0x11717d = _0x5b8808[_0x55c139(1221)](_0x189481 => {
    const _0x295431 = _0x55c139;
    const _0x154cdb = _0x55c139;
    for (const _0x453591 of _0x2c1267) {
      if (!_0x453591) {
        continue;
      }
      const _0x2a6289 = _0x189481[_0x295431(_0x23c23b._0x367c41)] && _0x453591[_0x295431(919)](_0x189481[_0x154cdb(3197)]);
      if (_0x2a6289) {
        _0x12ef7b++;
        return {
          ..._0x189481,
          x: _0x2a6289.x,
          y: _0x2a6289.y
        };
      }
    }
    _0x1784ec[_0x154cdb(2456)](_0x189481[_0x295431(_0x23c23b._0x15c0a5)] || "?");
    return {
      ..._0x189481,
      unverified: true
    };
  });
  if (_0x1784ec[_0x55c139(_0x2e6a25._0x501453)]) {
    logLine(_0x55c139(656), _0x55c139(_0x2e6a25._0x5352e7) + _0x1784ec[_0x33feba(_0x2e6a25._0x44fe31)]("、") + "]");
  }
  logLine("ok", "[AI-Task] inspect 逐行精修: " + _0x4d89fa[_0x55c139(625)] + _0x33feba(_0x2e6a25._0x5821c3) + _0x12ef7b + "/" + _0x5b8808.length + " 个元素获得精修坐标");
  const _0x51d5e4 = new Map();
  _0x11717d[_0x33feba(_0x2e6a25._0x43ab7c)](_0x1db034 => {
    const _0xe7459d = _0x33feba;
    const _0x275094 = _0x33feba;
    const _0x2a3329 = (_0x1db034[_0xe7459d(3197)] || "")[_0x275094(2334)]();
    if (!_0x2a3329) {
      return;
    }
    const _0x7cabf3 = _0x51d5e4[_0xe7459d(_0x10cc89._0x4997a0)](_0x2a3329);
    if (!_0x7cabf3) {
      _0x51d5e4[_0x275094(_0x10cc89._0x530b6c)](_0x2a3329, _0x1db034);
      return;
    }
    const _0x4468b6 = !_0x1db034[_0xe7459d(_0x10cc89._0x522979)] && _0x7cabf3[_0xe7459d(_0x10cc89._0x522979)] || (+(_0x1db034[_0xe7459d(_0x10cc89._0x561130)] || 0) || 0) > (+(_0x7cabf3[_0xe7459d(2945)] || 0) || 0);
    if (_0x4468b6) {
      _0x51d5e4.set(_0x2a3329, _0x1db034);
    }
  });
  const _0x5012ff = [..._0x51d5e4[_0x33feba(_0x2e6a25._0x4618ec)]()];
  if (_0x5012ff[_0x55c139(625)] < _0x11717d[_0x55c139(_0x2e6a25._0x501453)]) {
    logLine(_0x33feba(_0x2e6a25._0x239ac6), _0x55c139(3061) + _0x11717d[_0x33feba(_0x2e6a25._0x4d4ed1)] + _0x33feba(1633) + _0x5012ff.length);
  }
  return _0x5012ff;
}
function atKbBounds() {
  const _0x4d9d85 = {
    _0x3e5575: 1025,
    _0x9fcdbb: 752,
    _0x22f8d3: 625,
    _0x164f42: 3125
  };
  const _0x177289 = {
    _0x138c89: 752,
    _0x3527c8: 3160,
    _0x146c74: 1988,
    _0x4f8c8f: 625,
    _0x48455d: 1988
  };
  const _0x4a71e4 = _0x54cfa6;
  const _0x33e6a8 = _0x54cfa6;
  const _0x2e6d5e = state[_0x4a71e4(_0x4d9d85._0x3e5575)] && state.cfg.卡饭输入法键盘像素数据;
  if (!Array[_0x33e6a8(_0x4d9d85._0x9fcdbb)](_0x2e6d5e) || _0x2e6d5e[_0x33e6a8(_0x4d9d85._0x22f8d3)] < 4) {
    return null;
  }
  const _0x4272e2 = _0x556cbb => {
    const _0x6472ca = _0x4a71e4;
    const _0x42e934 = _0x4a71e4;
    if (Array[_0x6472ca(_0x177289._0x138c89)](_0x556cbb) && _0x556cbb.length >= 2) {
      return [_0x556cbb[0], _0x556cbb[1]];
    }
    if (_0x556cbb && typeof _0x556cbb === _0x6472ca(_0x177289._0x3527c8) && Array[_0x6472ca(752)](_0x556cbb[_0x6472ca(_0x177289._0x146c74)]) && _0x556cbb[_0x42e934(_0x177289._0x146c74)][_0x42e934(_0x177289._0x4f8c8f)] >= 2) {
      return [_0x556cbb[_0x42e934(_0x177289._0x48455d)][0], _0x556cbb.value[1]];
    }
    return null;
  };
  let _0x5dcf66 = _0x4272e2(_0x2e6d5e[2]);
  let _0x181953 = _0x4272e2(_0x2e6d5e[3]);
  if (_0x5dcf66 && _0x181953) {
    return {
      x1: _0x5dcf66[0],
      y1: _0x5dcf66[1],
      x2: _0x181953[0],
      y2: _0x181953[1]
    };
  }
  if (typeof _0x2e6d5e[0] === _0x4a71e4(_0x4d9d85._0x164f42) && typeof _0x2e6d5e[2] === "number" && _0x2e6d5e[2] > _0x2e6d5e[0]) {
    return {
      x1: _0x2e6d5e[0],
      y1: _0x2e6d5e[1],
      x2: _0x2e6d5e[2],
      y2: _0x2e6d5e[3]
    };
  }
  return null;
}
function atScreenBoundsLine(_0x3f12fa = 1, _0x832d6d = _0x3f12fa, _0x5b1427 = false) {
  const _0x379d7e = {
    _0xb67d13: 1025,
    _0x2bffc2: 633,
    _0x12a902: 625,
    _0x7f4272: 1683,
    _0x2062bd: 3146,
    _0x3b0d79: 2051
  };
  const _0x5cae31 = _0x54cfa6;
  const _0x22f2f0 = _0x54cfa6;
  const _0x9e7aae = state[_0x5cae31(_0x379d7e._0xb67d13)] && state[_0x5cae31(1025)].手机屏幕像素区域;
  const _0x5a91e2 = _0x5b1427 ? _0x22f2f0(3120) : _0x5cae31(_0x379d7e._0x2bffc2);
  let _0x3f8301 = "";
  if (Array.isArray(_0x9e7aae) && _0x9e7aae[_0x5cae31(_0x379d7e._0x12a902)] === 4 && _0x9e7aae[2] > _0x9e7aae[0] && _0x9e7aae[3] > _0x9e7aae[1]) {
    const _0x5037af = _0x1c716e => Math[_0x22f2f0(2312)](_0x1c716e * _0x3f12fa);
    const _0x12532c = _0x74366f => Math[_0x5cae31(2312)](_0x74366f * _0x832d6d);
    _0x3f8301 = _0x5cae31(2368) + _0x5037af(_0x9e7aae[0]) + ", " + _0x5037af(_0x9e7aae[2]) + "], y in [" + _0x12532c(_0x9e7aae[1]) + ", " + _0x12532c(_0x9e7aae[3]) + "] " + _0x5a91e2 + _0x22f2f0(1617);
  } else {
    _0x3f8301 = _0x5cae31(_0x379d7e._0x7f4272);
  }
  const _0x2734be = atKbBounds();
  if (_0x2734be) {
    const _0x515fcf = _0x1d3039 => Math[_0x22f2f0(2312)](_0x1d3039 * _0x3f12fa);
    const _0x35d37c = _0x1a695e => Math[_0x22f2f0(2312)](_0x1a695e * _0x832d6d);
    _0x3f8301 += _0x22f2f0(_0x379d7e._0x2062bd) + _0x515fcf(_0x2734be.x1) + ", " + _0x515fcf(_0x2734be.x2) + _0x5cae31(_0x379d7e._0x3b0d79) + _0x35d37c(_0x2734be.y1) + ", " + _0x35d37c(_0x2734be.y2) + "] " + _0x5a91e2 + _0x22f2f0(2944);
  }
  return _0x3f8301;
}
function atNormalizePts(_0x17d771) {
  const _0x7587a5 = {
    _0x267362: 946,
    _0x27fd2a: 2220,
    _0x5ed4ec: 752,
    _0x45846a: 1851,
    _0x4f7eb2: 2312
  };
  const _0x39ef1d = {
    _0x1c2b53: 800
  };
  const _0x4230ef = {
    _0x25253d: 800
  };
  const _0x5c5e6e = _0x54cfa6;
  const _0x3efd0c = _0x54cfa6;
  const _0x678091 = ["x", "y", "x2", "y2"];
  if (!aiNormCoords()) {
    _0x17d771[_0x5c5e6e(_0x7587a5._0x267362)] = Number(_0x17d771.x) || 0;
    _0x17d771[_0x3efd0c(2931)] = Number(_0x17d771.y) || 0;
  }
  let _0x3d0f3d = 0;
  let _0x5f4da2 = 0;
  _0x678091[_0x5c5e6e(3141)](_0x4d7f69 => {
    const _0x3654e9 = _0x5c5e6e;
    const _0x448a3e = _0x5c5e6e;
    const _0x5cd7a8 = Math.abs(Number(_0x17d771[_0x4d7f69]) || 0);
    if (_0x4d7f69[0] === "x") {
      _0x3d0f3d = Math[_0x3654e9(1203)](_0x3d0f3d, _0x5cd7a8);
    } else {
      _0x5f4da2 = Math[_0x3654e9(1203)](_0x5f4da2, _0x5cd7a8);
    }
  });
  if (aiNormCoords()) {
    return {
      up: false,
      norm1000: true,
      maxSeen: {
        x: _0x3d0f3d,
        y: _0x5f4da2
      },
      outWh: {
        W: state[_0x3efd0c(_0x7587a5._0x27fd2a)],
        H: state.resH
      }
    };
  }
  const _0xe7874 = AT_UPSCALE > 1;
  if (_0xe7874) {
    _0x678091[_0x3efd0c(3141)](_0x1b46fb => {
      const _0x44d22e = _0x3efd0c;
      const _0x1cef27 = _0x3efd0c;
      if (Number[_0x44d22e(_0x4230ef._0x25253d)](Number(_0x17d771[_0x1b46fb]))) {
        _0x17d771[_0x1b46fb] = Math[_0x1cef27(2312)](Number(_0x17d771[_0x1b46fb]) / AT_UPSCALE);
      }
    });
    if (Array[_0x3efd0c(_0x7587a5._0x5ed4ec)](_0x17d771.candidates)) {
      _0x17d771[_0x5c5e6e(_0x7587a5._0x45846a)].forEach(_0x40b1ea => {
        const _0x673fce = _0x3efd0c;
        const _0x184ea7 = _0x3efd0c;
        if (Number[_0x673fce(_0x39ef1d._0x1c2b53)](+_0x40b1ea.x)) {
          _0x40b1ea.x = Math.round(+_0x40b1ea.x / AT_UPSCALE);
        }
        if (Number[_0x184ea7(_0x39ef1d._0x1c2b53)](+_0x40b1ea.y)) {
          _0x40b1ea.y = Math[_0x184ea7(2312)](+_0x40b1ea.y / AT_UPSCALE);
        }
      });
    }
  }
  return {
    up: _0xe7874,
    maxSeen: {
      x: _0x3d0f3d,
      y: _0x5f4da2
    },
    outWh: {
      W: Math[_0x3efd0c(2312)](state[_0x5c5e6e(2220)] * AT_UPSCALE),
      H: Math[_0x5c5e6e(_0x7587a5._0x4f7eb2)](state[_0x5c5e6e(1749)] * AT_UPSCALE)
    }
  };
}
function atQwenActionToCam(_0x5671e1) {
  const _0x169c6d = {
    _0x1b9801: 1710,
    _0x32a19a: 2220,
    _0x3d7347: 1749,
    _0xd1be5b: 3141,
    _0x58740b: 1851
  };
  const _0x97806d = {
    _0x47da0c: 1820
  };
  const _0x44bdf1 = {
    _0x29c057: 800
  };
  const _0x427e03 = _0x3ef6c5;
  const _0x3fac27 = _0x3ef6c5;
  if (!aiNormCoords() || !_0x5671e1 || _0x5671e1[_0x427e03(1708)]) {
    return;
  }
  logLine(_0x427e03(1920), _0x3fac27(1823) + JSON[_0x427e03(_0x169c6d._0x1b9801)](_0x5671e1)[_0x3fac27(792)](0, 2200));
  const _0x163232 = state[_0x427e03(_0x169c6d._0x32a19a)];
  const _0x3f9309 = state[_0x427e03(_0x169c6d._0x3d7347)];
  const _0x54e0ca = (_0x37bfc7, _0x701481) => Number[_0x427e03(800)](+_0x37bfc7) ? +_0x37bfc7 / 1000 * _0x701481 : +_0x37bfc7;
  _0x5671e1[_0x3fac27(946)] = Number(_0x5671e1.x) || 0;
  _0x5671e1.rawY = Number(_0x5671e1.y) || 0;
  if (Number[_0x427e03(800)](+_0x5671e1.x)) {
    _0x5671e1.x = _0x54e0ca(_0x5671e1.x, _0x163232);
  }
  if (Number[_0x3fac27(800)](+_0x5671e1.x2)) {
    _0x5671e1.x2 = _0x54e0ca(_0x5671e1.x2, _0x163232);
  }
  if (Number[_0x3fac27(800)](+_0x5671e1.y)) {
    _0x5671e1.y = _0x54e0ca(_0x5671e1.y, _0x3f9309);
  }
  if (Number[_0x3fac27(800)](+_0x5671e1.y2)) {
    _0x5671e1.y2 = _0x54e0ca(_0x5671e1.y2, _0x3f9309);
  }
  if (Array[_0x3fac27(752)](_0x5671e1.candidates)) {
    _0x5671e1.candidates[_0x3fac27(_0x169c6d._0xd1be5b)](_0x5d79bb => {
      const _0x9d45bd = _0x3fac27;
      if (Number[_0x9d45bd(_0x44bdf1._0x29c057)](+_0x5d79bb.x)) {
        _0x5d79bb.x = _0x54e0ca(_0x5d79bb.x, _0x163232);
      }
      if (Number.isFinite(+_0x5d79bb.y)) {
        _0x5d79bb.y = _0x54e0ca(_0x5d79bb.y, _0x3f9309);
      }
    });
    const _0x205401 = [];
    _0x5671e1[_0x427e03(_0x169c6d._0x58740b)].slice().sort((_0x48da5b, _0x141e17) => (+_0x141e17[_0x427e03(2945)] || 0) - (+_0x48da5b.conf || 0))[_0x427e03(3141)](_0xd6a493 => {
      const _0x3d130d = _0x3fac27;
      const _0x4dbef8 = _0x3fac27;
      if (!_0x205401[_0x3d130d(_0x97806d._0x47da0c)](_0x418800 => Math[_0x3d130d(834)]((+_0x418800.x || 0) - (+_0xd6a493.x || 0), (+_0x418800.y || 0) - (+_0xd6a493.y || 0)) < 25)) {
        _0x205401[_0x3d130d(2456)](_0xd6a493);
      }
    });
    _0x5671e1[_0x3fac27(1851)] = _0x205401;
  }
  _0x5671e1[_0x3fac27(1708)] = true;
}
const AT_SYS_PROMPT = (_0x5dea16, _0x55a95f, _0x33b944) => {
  const _0x337db0 = {
    _0x5d1e54: 2312,
    _0x2b6079: 1896,
    _0x1a6ec7: 1749,
    _0x3200cb: 1775,
    _0x1ed084: 3085,
    _0x5d7149: 265,
    _0x505cc6: 625,
    _0x14e139: 1221,
    _0x24ea2b: 1579,
    _0x3da1b1: 2848,
    _0x33da1f: 3103,
    _0x5a8453: 1190,
    _0x3ffa44: 741,
    _0x93295c: 1018,
    _0xc5a533: 243,
    _0x2dbe76: 3150,
    _0x1f86ae: 1551,
    _0x17c78e: 3207
  };
  const _0x316d49 = _0x3ef6c5;
  const _0x398c92 = _0x3ef6c5;
  const _0x179352 = aiNormCoords();
  const _0x2729f5 = _0x179352 ? 1000 : Math.round(AT_UPSCALE * 540);
  const _0x1d42fa = _0x179352 ? 1000 : Math[_0x316d49(_0x337db0._0x5d1e54)](AT_UPSCALE * 960);
  const _0x2eb53d = _0x179352 ? 780 : Math[_0x398c92(_0x337db0._0x5d1e54)](AT_UPSCALE * 960 * 0.78);
  const _0x2825f0 = _0x179352 ? _0x316d49(2830) : _0x398c92(_0x337db0._0x2b6079);
  const _0x5ae584 = _0x179352 ? 148 : Math.round(AT_UPSCALE * 80);
  const _0x586bf9 = _0x179352 ? atScreenBoundsLine(1000 / (state[_0x316d49(2220)] || 540), 1000 / (state[_0x398c92(1749)] || 960), true) : atScreenBoundsLine(AT_UPSCALE);
  const _0x54c36a = _0x179352 ? atBiasPromptLine(1000 / (state[_0x398c92(2220)] || 540), 1000 / (state[_0x316d49(_0x337db0._0x1a6ec7)] || 960), true) : atBiasPromptLine(AT_UPSCALE);
  const _0x1c15ba = _0x179352 ? _0x316d49(251) : _0x398c92(2529);
  const _0x1774b1 = _0x179352 ? "After EVERY action the arm lifts the pen and returns to the image centre before the next photo, so every image is unobstructed. Coordinates are ABSOLUTE normalized 0..1000 values in the CURRENT image (not relative deltas)." : _0x398c92(2783);
  const _0x3174ca = _0x179352 ? "\nNOTE ON FEEDBACK/HISTORY COORDINATES: coordinates quoted in SYSTEM FEEDBACK and in \"Actions already taken\" are CAMERA PIXELS (540 wide × 960 tall), which differ from your 0..1000 reply convention. Translate: x_reply = round(x_cam/540*1000), y_reply = round(y_cam/960*1000); and 80 camera pixels ≈ 148 of your x-units (≈83 y-units)." : "";
  return _0x316d49(_0x337db0._0x3200cb) + (_0x179352 ? _0x316d49(617) : "- The image you see is " + Math.round(AT_UPSCALE * 540) + _0x316d49(1780) + Math.round(AT_UPSCALE * 960) + _0x316d49(_0x337db0._0x1ed084)) + "\n- **COORDINATE AXES (read carefully — do NOT swap them):**\n  - **x** = HORIZONTAL axis (left ↔ right). x=0 is the LEFT edge, x=" + _0x2729f5 + " is the RIGHT edge. x increases as you go RIGHT.\n  - **y** = VERTICAL axis (top ↔ bottom). y=0 is the TOP edge, y=" + _0x1d42fa + " is the BOTTOM edge. y increases as you go DOWN.\n  - Numbers printed along the TOP edge are x values; numbers printed along the LEFT edge are y values.\n  - ASCII map of this image:\n    ```\n    x=0                              x=" + _0x2729f5 + "\n    +----------------------------------+  y=0 (TOP)\n    |         ↑ y increases DOWN       |\n    |         |                        |\n    |  x increases RIGHT →             |\n    |                                  |\n    +----------------------------------+  y=" + _0x1d42fa + _0x398c92(_0x337db0._0x5d7149) + _0x1c15ba + _0x398c92(637) + _0x586bf9 + _0x54c36a + "\n" + _0x1774b1 + _0x3174ca + "\n\nTASK TO COMPLETE:\n" + _0x5dea16 + "\n\n" + (_0x33b944 || _0x398c92(408)) + "\n\nActions already taken (most recent last):\n" + (_0x55a95f[_0x398c92(_0x337db0._0x505cc6)] ? _0x55a95f[_0x398c92(_0x337db0._0x14e139)]((_0x29046f, _0x41309d) => _0x41309d + 1 + ". " + _0x29046f)[_0x316d49(_0x337db0._0x24ea2b)]("\n") : _0x316d49(3155)) + "\n\nGROUNDING RULES (critical — previous versions failed by tapping empty space):\n1. READ the exact text label printed under/beside the target icon or button, and put that text in \"targetLabel\". Its centre pixel must be the coordinate you return.\n2. When looking for an app icon / button / link, first enumerate every plausible candidate in \"candidates\": [{\"label\":\"exact visible text\",\"x\":..,\"y\":..,\"conf\":0-1}], then set x,y to the BEST candidate.\n3. **Folder vs app icon (CRITICAL)**: on the home screen, some icons are FOLDERS (文件夹) that contain multiple apps inside. Folder icons often have a \"folder\" visual style, show multiple small icons peeking out, or have a generic label like \"Tools\"/\"工具\"/\"实用工具\"/\"工具箱\". Browsers (Chrome, Chrome wheel, 网络浏览器) are INDIVIDUAL app icons — a colourful spinning wheel or blue globe, NOT inside a folder. If you tap and the screen opens a folder, you chose the WRONG icon: go back and find the REAL app icon. Never label a folder as \"browser\" or \"浏览器\".\n4. Do NOT guess or tap from memory. If the target is not clearly VISIBLE and READABLE:\n   - on a home screen: swipe LEFT to check the next home page; swipe UP from the bottom half to open the app drawer;\n   - in the app drawer: tap the search box, use \"input\" to type the app name, then tap the result;\n   - if a page is loading: use \"wait\". Only return \"fail\" after trying these.\n5. Ambiguous targets: if several apps match a generic category (e.g. \"浏览器\"/browser and both \"网络浏览器\" and Chrome are visible), prefer the system-default vendor app (the colourful Chrome wheel for browser; green bubble for SMS; blue camera for camera). Quote both labels in \"thought\".\n6. **Dock vs home screen (CRITICAL)**: in a portrait phone, the bottom ~22% of the screen (y > " + _0x2eb53d + " in THIS image's " + (_0x179352 ? _0x316d49(1453) : "pixel") + _0x316d49(_0x337db0._0x3da1b1) + _0x2eb53d + _0x398c92(_0x337db0._0x33da1f) + _0x2825f0 + _0x398c92(2864) + _0x2eb53d + _0x398c92(1142) + _0x5ae584 + " " + (_0x179352 ? _0x398c92(1933) : _0x398c92(_0x337db0._0x5a8453)) + _0x316d49(_0x337db0._0x3ffa44) + _0x5ae584 + " from x; if to the LEFT, add ~" + _0x5ae584 + _0x398c92(922) + (_0x179352 ? _0x398c92(1565) : "pixel positions") + _0x316d49(_0x337db0._0x93295c) + (_0x179352 ? 700 : 378) + " and x=" + (_0x179352 ? 800 : 432) + " has centre x≈" + (_0x179352 ? 750 : 405) + _0x398c92(2871) + (_0x179352 ? 800 : 432) + _0x398c92(_0x337db0._0xc5a533) + (_0x179352 ? _0x316d49(_0x337db0._0x2dbe76) : _0x398c92(2700)) + _0x398c92(_0x337db0._0x1f86ae) + (_0x179352 ? _0x398c92(244) : "") + _0x316d49(_0x337db0._0x17c78e);
};
function atBiasKey() {
  const _0x417f6d = _0x54cfa6;
  return _0x417f6d(1390) + (state.slot || 1);
}
function atGetBias() {
  const _0x4b0ab2 = _0x54cfa6;
  const _0x3a5c88 = _0x54cfa6;
  try {
    const _0x4b0cda = JSON.parse(localStorage[_0x4b0ab2(2670)](atBiasKey()) || _0x4b0ab2(2630));
    if (_0x4b0cda && Number[_0x3a5c88(800)](_0x4b0cda.dx) && Number[_0x4b0ab2(800)](_0x4b0cda.dy)) {
      return _0x4b0cda;
    }
  } catch (_0x4ee9b4) {}
  return {
    dx: 0,
    dy: 0,
    n: 0
  };
}
function atSetBias(_0x1a6926) {
  const _0x52bcc3 = {
    _0x3a8422: 660
  };
  const _0x4c1f6e = _0x3ef6c5;
  try {
    localStorage[_0x4c1f6e(_0x52bcc3._0x3a8422)](atBiasKey(), JSON.stringify(_0x1a6926));
  } catch (_0x12e5a5) {}
}
function atBiasPromptLine(_0x340b75 = 1, _0x1751c4 = _0x340b75, _0x1146a0 = false) {
  const _0x5b1f75 = {
    _0x54e477: 3239,
    _0x4f29d1: 2312,
    _0x469f51: 393,
    _0x2ebe18: 2312,
    _0x481051: 1105,
    _0x51fae4: 3069,
    _0x4ddcbb: 1978,
    _0x386d22: 390,
    _0x4cbe44: 2312
  };
  const _0x19e483 = _0x54cfa6;
  const _0x57596b = _0x54cfa6;
  const _0x17d98d = atGetBias();
  if (!_0x17d98d.n || Math[_0x19e483(3239)](_0x17d98d.dx) < 6 && Math[_0x57596b(_0x5b1f75._0x54e477)](_0x17d98d.dy) < 6) {
    return "";
  }
  const _0x491b99 = Math[_0x19e483(2312)](_0x17d98d.dx * _0x340b75);
  const _0x315005 = Math[_0x57596b(_0x5b1f75._0x4f29d1)](_0x17d98d.dy * _0x1751c4);
  if (_0x1146a0) {
    return "\nMEASURED READING BIAS on this camera setup (from " + _0x17d98d.n + " calibration samples): your x readings average +" + Math[_0x19e483(_0x5b1f75._0x4f29d1)](_0x17d98d.dx) + _0x57596b(_0x5b1f75._0x469f51) + Math.round(_0x17d98d.dy) + " camera-pixels TOO FAR (540×960 camera space; about +" + Math[_0x19e483(2312)](_0x17d98d.dx / 540 * 1000) + _0x19e483(2665) + Math[_0x19e483(_0x5b1f75._0x2ebe18)](_0x17d98d.dy / 960 * 1000) + _0x57596b(_0x5b1f75._0x481051) + _0x491b99 + _0x19e483(_0x5b1f75._0x51fae4) + _0x315005 + _0x19e483(_0x5b1f75._0x4ddcbb);
  }
  return _0x19e483(_0x5b1f75._0x386d22) + _0x17d98d.n + _0x19e483(684) + Math[_0x19e483(_0x5b1f75._0x4cbe44)](_0x17d98d.dx) + _0x57596b(1598) + Math.round(_0x17d98d.dy) + "px TOO FAR (in 540×960 camera space). COMPENSATE: after reading any coordinate, SUBTRACT " + Math.round(_0x17d98d.dx) + " from x and SUBTRACT " + Math[_0x57596b(2312)](_0x17d98d.dy) + " from y (in camera space; = " + _0x491b99 + _0x57596b(588) + _0x315005 + _0x57596b(2309);
}
const AT_PERCEIVE_PROMPT = () => _0x3ef6c5(2257) + Math[_0x54cfa6(2312)](AT_UPSCALE * 540) + _0x54cfa6(383) + Math[_0x3ef6c5(2312)](AT_UPSCALE * 960) + " tall pixels; TOP labels are x (0-" + Math[_0x54cfa6(2312)](AT_UPSCALE * 540) + _0x3ef6c5(1591) + Math.round(AT_UPSCALE * 960) + "), 10 equal cells per side.\n" + atScreenBoundsLine(AT_UPSCALE) + atBiasPromptLine(AT_UPSCALE) + "\nList the VISIBLE TAPPABLE elements a user could touch: app icons (READ the exact label text printed under each), buttons, tabs, search bars, menu items, prominent text links. Ignore the status bar and the system nav bar at the very bottom. Return AT MOST 20 elements — the most important ones only (fewer = faster and better).\nHARD RULES against hallucination: report ONLY elements whose text label is ACTUALLY RENDERED on screen. The Google search widget's G logo / microphone / lens icons are NOT apps — never report them. Never invent apps (Gmail/YouTube/Photos/Music are forbidden unless their icon with its printed label is really visible). Never report two elements closer than 40px to each other. When unsure, OMIT — fewer accurate elements beat many wrong ones.\nFor each element read its centre pixel against the grid IN THIS IMAGE'S ACTUAL PIXEL SPACE. Return STRICT JSON only:\n{\n \"screen\": \"short description, e.g. home screen page 1 / app drawer / Settings list\",\n \"elements\": [\n   {\"label\":\"exact visible text (e.g. 网络浏览器, Chrome, 设置)\", \"type\":\"app|button|tab|input|menu|link\", \"x\":0, \"y\":0, \"conf\":0.0}\n ]\n}\nList EVERY app icon visible on a home screen, row by row, including the bottom dock. x,y MUST be the icon centre (not the label text).";
function atTimeout(_0x54e00e, _0x598647, _0x14fb23) {
  return new Promise((_0x47e691, _0x4cdb6e) => {
    const _0x123954 = _0xf086;
    const _0x142369 = _0xf086;
    const _0x35a2f0 = setTimeout(() => {
      _0x4cdb6e(new Error(_0x14fb23 + " timed out after " + _0x598647 + "ms"));
    }, _0x598647);
    _0x54e00e[_0x123954(250)](_0x2fd383 => {
      clearTimeout(_0x35a2f0);
      _0x47e691(_0x2fd383);
    })[_0x142369(977)](_0x2c0148 => {
      clearTimeout(_0x35a2f0);
      _0x4cdb6e(_0x2c0148);
    });
  });
}
async function atCallGemini(_0x56e2f1, _0x2d5363, _0x5582f8 = 2, _0x1b253c = 45000) {
  const _0x53efdb = {
    _0x546828: 2653,
    _0x2ab1a7: 2085,
    _0x325502: 2569,
    _0x591e42: 2990,
    _0x3eb083: 656
  };
  const _0x33185a = _0x54cfa6;
  const _0x404885 = _0x54cfa6;
  if (!_0x2d5363) {
    throw new Error(lang === "zh" ? "摄像头未开启/无画面" : _0x33185a(_0x53efdb._0x546828));
  }
  logLine("info", _0x33185a(_0x53efdb._0x2ab1a7) + _0x56e2f1[_0x33185a(792)](0, 400)[_0x404885(_0x53efdb._0x325502)](/\n/g, " "));
  let _0x492ee2 = null;
  for (let _0x2aa3b2 = 1; _0x2aa3b2 <= _0x5582f8; _0x2aa3b2++) {
    logLine(_0x33185a(1920), _0x33185a(_0x53efdb._0x591e42) + _0x2aa3b2 + "/" + _0x5582f8);
    try {
      const _0x4690c1 = await atTimeout(aiCallGeminiJson(_0x56e2f1, _0x2d5363), _0x1b253c, _0x33185a(2960) + _0x2aa3b2);
      logLine("info", "[AI-Task] ← Gemini returned OK");
      return _0x4690c1;
    } catch (_0x4f6818) {
      _0x492ee2 = _0x4f6818;
      logLine(_0x33185a(_0x53efdb._0x3eb083), _0x404885(2815) + _0x2aa3b2 + _0x404885(1408) + _0x4f6818[_0x404885(1665)]);
      if (_0x2aa3b2 < _0x5582f8) {
        await atSleep(600);
      }
    }
  }
  throw _0x492ee2;
}
async function atCallAction(_0x1ed147, _0x473f75, _0x1701c4, _0x42d317) {
  return atCallGemini(AT_SYS_PROMPT(_0x1ed147, _0x473f75, _0x42d317), _0x1701c4);
}
function atDescribeAction(_0x743282) {
  const _0x415952 = {
    _0x3cf65f: 1955,
    _0x3fda43: 1367,
    _0x461570: 2910,
    _0x228fe7: 883,
    _0x5cb7f7: 2194,
    _0xbbf879: 937,
    _0xd16e59: 372,
    _0x5c45df: 1967,
    _0x539a31: 261,
    _0x4d1dea: 312,
    _0xeb9f6c: 435,
    _0x7158a5: 1791,
    _0x3c2329: 1665,
    _0x45596c: 2633
  };
  const _0x29c55f = _0x3ef6c5;
  const _0x100823 = _0x3ef6c5;
  const _0x89dcf4 = lang === "zh";
  switch (_0x743282[_0x29c55f(2123)]) {
    case _0x29c55f(_0x415952._0x3cf65f):
      if (_0x89dcf4) {
        return _0x29c55f(2958) + _0x743282.x + ", " + _0x743282.y + ")";
      } else {
        return _0x29c55f(_0x415952._0x3fda43) + _0x743282.x + ", " + _0x743282.y + ")";
      }
    case "longPress":
      if (_0x89dcf4) {
        return _0x100823(2386) + _0x743282.x + ", " + _0x743282.y + ") " + _0x743282.ms + "ms";
      } else {
        return _0x100823(_0x415952._0x461570) + _0x743282.x + ", " + _0x743282.y + ") " + _0x743282.ms + "ms";
      }
    case _0x29c55f(_0x415952._0x228fe7):
      if (_0x89dcf4) {
        return _0x100823(_0x415952._0x5cb7f7) + _0x743282.x + "," + _0x743282.y + ")→(" + _0x743282.x2 + "," + _0x743282.y2 + ")";
      } else {
        return _0x29c55f(1516) + _0x743282.x + "," + _0x743282.y + _0x29c55f(_0x415952._0xbbf879) + _0x743282.x2 + "," + _0x743282.y2 + ")";
      }
    case _0x29c55f(_0x415952._0xd16e59):
      if (_0x89dcf4) {
        return "输入 \"" + _0x743282.text + "\"";
      } else {
        return _0x29c55f(_0x415952._0x5c45df) + _0x743282.text + "\"";
      }
    case _0x100823(1387):
      if (_0x89dcf4) {
        return _0x29c55f(821) + _0x743282[_0x100823(_0x415952._0x539a31)];
      } else {
        return _0x100823(_0x415952._0x4d1dea) + _0x743282[_0x29c55f(261)];
      }
    case _0x100823(2077):
      if (_0x89dcf4) {
        return "等待 " + _0x743282.ms + "ms";
      } else {
        return _0x100823(_0x415952._0xeb9f6c) + _0x743282.ms + "ms";
      }
    case _0x100823(1339):
      if (_0x89dcf4) {
        return _0x100823(_0x415952._0x7158a5) + (_0x743282[_0x29c55f(_0x415952._0x3c2329)] || "");
      } else {
        return _0x29c55f(_0x415952._0x45596c) + (_0x743282[_0x29c55f(1665)] || "");
      }
    case _0x29c55f(1353):
      if (_0x89dcf4) {
        return _0x100823(3076) + (_0x743282[_0x100823(_0x415952._0x3c2329)] || "");
      } else {
        return _0x100823(885) + (_0x743282[_0x29c55f(_0x415952._0x3c2329)] || "");
      }
    default:
      return _0x743282[_0x29c55f(2123)];
  }
}
async function atRunGoal(_0x44255b) {
  const _0x36f702 = {
    _0x2e2fcd: 1920,
    _0x1f5ee3: 522,
    _0x27c4cf: 240,
    _0x22feb3: 1601,
    _0x1af776: 1483,
    _0x3ff591: 1665,
    _0x5aa6f6: 1171,
    _0x59b2cc: 1002,
    _0x1f8e69: 3141,
    _0x2c785c: 654,
    _0x3fc5e3: 314,
    _0x2510be: 634,
    _0x927ab: 1057,
    _0x86eb9d: 1665,
    _0x2ba521: 419,
    _0x2d8e80: 1884,
    _0x5c9b4d: 544,
    _0x12baa4: 2344,
    _0x256c77: 521,
    _0x3709c1: 441,
    _0x5eb03f: 2768,
    _0x22fe4e: 1920,
    _0x5415c7: 521,
    _0x1c8747: 1710,
    _0x4211f8: 625,
    _0x5da592: 3230,
    _0x5f9b1d: 419,
    _0x320e69: 408,
    _0x1174f3: 2793,
    _0x229013: 834,
    _0x3328a5: 2005,
    _0x1b5115: 2005,
    _0xff280c: 2005,
    _0x23d2a3: 812,
    _0x3f3f3a: 690,
    _0x3f39af: 2180,
    _0x4601b1: 372,
    _0x346516: 1975,
    _0x5ac6b2: 1495,
    _0x1c0f03: 1027,
    _0x3b35fe: 2077,
    _0x583459: 1202,
    _0x27e172: 2861,
    _0x458013: 1221,
    _0x4c459c: 759,
    _0x2c1124: 408,
    _0x933fac: 521,
    _0xd9ba73: 673,
    _0x592c03: 1601,
    _0x184ed5: 860,
    _0x4f0a0b: 1920,
    _0x44b478: 521,
    _0x200c60: 1579,
    _0x4a789a: 1106,
    _0x4f6772: 3115,
    _0x4a6350: 792,
    _0x2072a9: 2123,
    _0x43de96: 2123,
    _0x3850a7: 2123,
    _0x34c214: 1955,
    _0x38cb46: 1851,
    _0x126fc4: 800,
    _0x3917cc: 1947,
    _0x3a4c7e: 2814,
    _0xc28402: 1993,
    _0x12c7c3: 2123,
    _0x412e71: 1353,
    _0x3f755a: 521,
    _0x56ce19: 792,
    _0x370dd9: 625,
    _0x57c4f7: 1339,
    _0x5bc5b6: 2729,
    _0x31d8e0: 1697,
    _0xcf4821: 1665,
    _0x211709: 1531,
    _0x4308e2: 1353,
    _0x55cf8b: 1353,
    _0xd6a05e: 883,
    _0x4029ec: 752,
    _0x6b4623: 1851,
    _0x4f4185: 625,
    _0x1f60f1: 1851,
    _0x419194: 2923,
    _0x74bbcb: 2220,
    _0x43bff5: 625,
    _0x277509: 1851,
    _0x12b702: 1920,
    _0x1b542c: 2322,
    _0xb27a1: 1982,
    _0x284d13: 1749,
    _0x3bb0a0: 1920,
    _0xcaceda: 382,
    _0x11fc6c: 2532,
    _0x45f50a: 2931,
    _0x3ca195: 884,
    _0x339527: 1892,
    _0x16f971: 2870,
    _0x26e332: 379,
    _0x598f38: 3194,
    _0x4d2f67: 2123,
    _0x147f1d: 1955,
    _0x154ab8: 2793,
    _0x1596ab: 1353,
    _0x3469f3: 1025,
    _0x3524c1: 2190,
    _0x3a60d1: 752,
    _0x43371d: 246,
    _0x13faa2: 911,
    _0xf85680: 2271,
    _0x7c8cfc: 3240,
    _0x535062: 683,
    _0x5112ca: 2936,
    _0x1e0385: 1456,
    _0x40c3cb: 1002,
    _0x89eb69: 1258,
    _0x1a0cd5: 1221,
    _0x3be708: 521,
    _0x58bd09: 461,
    _0x1bf99d: 656,
    _0x3976dc: 1113,
    _0x420f85: 1437,
    _0x1ed5ce: 3197,
    _0x2dd67e: 1993,
    _0x2acd41: 1912,
    _0xa62f59: 2312,
    _0x3cbc0a: 3101,
    _0x53c2f3: 1712,
    _0x43c030: 1996,
    _0x1229bd: 1329,
    _0x366389: 1945,
    _0x2b45e7: 636,
    _0x2cb3d1: 789,
    _0x2aecdf: 2743,
    _0x2a7462: 1682,
    _0x129959: 2820,
    _0x461640: 723,
    _0x2daebc: 1429,
    _0x23adc4: 3237,
    _0x42531c: 2190,
    _0x5b4016: 1437,
    _0x4cd71a: 656,
    _0x4abe72: 1275,
    _0x4c3a05: 1561,
    _0x2bddee: 283,
    _0x20c6b5: 547,
    _0x2d2292: 731,
    _0x5eb9ea: 731,
    _0x1e4a36: 2559,
    _0x1c4a4d: 928,
    _0x1fadf7: 3064,
    _0xcd5cb7: 2254,
    _0x1b030a: 2045,
    _0x52df77: 731,
    _0x39f1c5: 1662,
    _0x5b100e: 1662,
    _0xcdaf5d: 521,
    _0x3f7d12: 1662,
    _0x231b6c: 1662,
    _0x2854cd: 521,
    _0x77181c: 856,
    _0x4d64b5: 2311,
    _0x285921: 1223,
    _0x45c9b4: 1638,
    _0x1bbea0: 911,
    _0x2b7dad: 1955,
    _0x39ec76: 330,
    _0x4f9886: 1920,
    _0x42d9eb: 2966,
    _0x4c705d: 1920,
    _0x580086: 2998,
    _0x28ab12: 2211,
    _0x338427: 731,
    _0x464760: 1340,
    _0xbf642d: 1230,
    _0x1a2bd7: 379,
    _0x18f8a8: 656,
    _0x8a9236: 2407,
    _0x1b1ad6: 3218,
    _0x10d973: 3230,
    _0x53d3bd: 2559,
    _0x27350: 246,
    _0x6e501b: 2083,
    _0x426550: 2661,
    _0x2631e1: 2218,
    _0x11fdec: 731,
    _0x23a2a6: 2481,
    _0x53ef77: 1282,
    _0x3b157b: 1123,
    _0x4fb625: 862,
    _0x1fead3: 2687,
    _0x2a3aab: 731,
    _0x5d36f4: 1363,
    _0x1230e3: 2312,
    _0x595cb1: 2190,
    _0x436317: 1340,
    _0x163800: 2765,
    _0x50769f: 656,
    _0x12a04e: 2355,
    _0x38271b: 1955,
    _0x27d5d2: 2878,
    _0x23c1ed: 1025,
    _0x3dc8cf: 1176,
    _0x277346: 1601,
    _0x3248f9: 2955,
    _0x5ba4b6: 286,
    _0x52ddc2: 1203,
    _0x2198f0: 2751,
    _0x3966c9: 2959,
    _0x13ab87: 1749,
    _0x3f0d9b: 2355,
    _0x30c2c6: 419,
    _0x3a1232: 1750,
    _0x4ac5d0: 625,
    _0x2ecba1: 2663,
    _0xa731d1: 419,
    _0x2ef3f8: 1808,
    _0xc4f856: 2841,
    _0x479c40: 245,
    _0x3e06d5: 261,
    _0x537654: 2939,
    _0x2f5d80: 2456,
    _0x1e8e00: 1238,
    _0x11b1e0: 3057,
    _0x36157f: 261,
    _0x4b35c5: 2768,
    _0x3ef6c0: 1920,
    _0x26312d: 935,
    _0x492868: 1662,
    _0x424953: 2456,
    _0x2694f4: 261,
    _0x3825e2: 2123,
    _0x4e648f: 3097,
    _0x11b9f7: 1956,
    _0x181d1a: 1203,
    _0x5a3e63: 2751,
    _0x3eb839: 1604,
    _0x1a183d: 975,
    _0x3e9472: 419,
    _0x56956b: 1480,
    _0x561df1: 1353,
    _0x262a1a: 2841,
    _0x216c92: 1387,
    _0x6745b2: 2288,
    _0x936e84: 2912,
    _0x29ea88: 3091,
    _0x426a5f: 1334,
    _0x5981fe: 290,
    _0x46393e: 1353
  };
  const _0x5c7ab6 = {
    _0x2bc758: 2270
  };
  const _0x88bb64 = {
    _0x54e9cb: 1920,
    _0x50a6cd: 2312,
    _0x2ca405: 2312
  };
  const _0x5442ad = _0x3ef6c5;
  const _0x14c1f3 = _0x3ef6c5;
  const _0x5e1df1 = [];
  let _0x6db9af = null;
  let _0x18b00f = "";
  let _0x4509a9 = null;
  let _0xecf88d = "";
  let _0x2046b9 = 0;
  let _0x277a89 = 0;
  let _0x8bd67c = 0;
  let _0x301f6c = 0;
  let _0x477575 = 0;
  let _0x3c24fe = "";
  const _0x35c1cc = [];
  logLine("info", "[AI-Task] runGoal: goal=\"" + _0x44255b + "\"");
  try {
    logLine(_0x5442ad(_0x36f702._0x2e2fcd), _0x5442ad(_0x36f702._0x1f5ee3));
    const _0x56e9e7 = await run("centre");
    logLine(_0x5442ad(1920), _0x14c1f3(_0x36f702._0x27c4cf) + JSON.stringify(_0x56e9e7));
  } catch (_0x5e921c) {
    logLine(_0x5442ad(_0x36f702._0x22feb3), _0x14c1f3(_0x36f702._0x1af776) + (_0x5e921c && _0x5e921c[_0x14c1f3(_0x36f702._0x3ff591)]) + "\n" + (_0x5e921c && _0x5e921c[_0x5442ad(2912)]));
    return "error";
  }
  state[_0x5442ad(1002)] = null;
  state.at[_0x5442ad(2936)] = 0;
  try {
    await atSleep(600);
    const _0x5e17d0 = await atWaitStable();
    if (_0x5e17d0) {
      logLine("info", _0x14c1f3(_0x36f702._0x5aa6f6));
      const _0x347c72 = await atBuildInspectTable(_0x5e17d0);
      state[_0x5442ad(_0x36f702._0x59b2cc)] = _0x5e17d0;
      state.atMarkers = _0x347c72.elements.map((_0x5f52cf, _0x2d5ee6) => ({
        n: _0x2d5ee6 + 1,
        x: atClamp(_0x5f52cf.x, state.resW),
        y: atClamp(_0x5f52cf.y, state[_0x5442ad(1749)]),
        label: _0x5f52cf[_0x5442ad(3197)] || "",
        unverified: !!_0x5f52cf[_0x5442ad(3112)],
        until: Date[_0x5442ad(2878)]() + 120000
      }));
      _0x347c72.elements[_0x5442ad(_0x36f702._0x1f8e69)]((_0x51cf07, _0x5ab14a) => {
        const _0xc4fd8 = _0x14c1f3;
        const _0x1d60a3 = _0x14c1f3;
        logLine(_0xc4fd8(_0x88bb64._0x54e9cb), _0xc4fd8(1131) + (_0x5ab14a + 1) + " label=\"" + (_0x51cf07[_0xc4fd8(3197)] || "?") + "\" type=" + (_0x51cf07[_0xc4fd8(699)] || "?") + _0x1d60a3(1092) + Math[_0xc4fd8(_0x88bb64._0x50a6cd)](_0x51cf07.x) + "," + Math[_0xc4fd8(_0x88bb64._0x2ca405)](_0x51cf07.y) + _0xc4fd8(2556) + (_0x51cf07[_0xc4fd8(2945)] ?? "?"));
      });
      logLine("ok", _0x5442ad(_0x36f702._0x2c785c) + (_0x347c72[_0x14c1f3(_0x36f702._0x3fc5e3)] || "") + " — " + _0x347c72.elements[_0x5442ad(625)] + _0x14c1f3(461));
      atChatAdd(_0x5442ad(1169), lang === "zh" ? "已识别当前画面 " + _0x347c72.elements.length + _0x5442ad(_0x36f702._0x2510be) : _0x14c1f3(2269) + _0x347c72.elements[_0x5442ad(625)] + " tappable elements (with per-row refine). AI will tap by name from the table.");
    }
  } catch (_0x57792e) {
    logLine(_0x5442ad(656), _0x14c1f3(_0x36f702._0x927ab) + _0x57792e[_0x5442ad(_0x36f702._0x86eb9d)]);
  }
  const _0x3f1518 = Number(state.atMaxIter) > 0 ? Number(state[_0x14c1f3(1997)]) : AT_MAX_ITERS;
  for (let _0x459dc9 = 0; _0x459dc9 < _0x3f1518; _0x459dc9++) {
    if (state.at[_0x5442ad(_0x36f702._0x2ba521)]) {
      return _0x14c1f3(_0x36f702._0x2d8e80);
    }
    if (state[_0x5442ad(_0x36f702._0x5c9b4d)] && state[_0x5442ad(544)]()) {
      return _0x5442ad(_0x36f702._0x2d8e80);
    }
    state.at[_0x5442ad(813)] = _0x459dc9 + 1;
    $(_0x5442ad(_0x36f702._0x12baa4))[_0x5442ad(3089)] = (lang === "zh" ? "轮次：" : "Round: ") + (_0x459dc9 + 1);
    if (_0x477575 >= 3) {
      logLine(_0x14c1f3(656), _0x5442ad(_0x36f702._0x256c77) + (_0x459dc9 + 1) + " 已连续 " + _0x477575 + _0x14c1f3(869));
      atChatAdd("ai", lang === "zh" ? _0x5442ad(1294) + _0x477575 + " 轮所有提议都被拒绝或原地等待，系统强制按 Home 键回到主屏，请重新在主屏上找目标。" : _0x477575 + _0x5442ad(_0x36f702._0x3709c1), _0x14c1f3(246));
      const _0x26d8aa = navMap[_0x5442ad(_0x36f702._0x5eb03f)];
      if (_0x26d8aa) {
        try {
          const _0x546864 = await run(_0x5442ad(1387), {
            field: _0x26d8aa
          });
          logLine(_0x5442ad(_0x36f702._0x22fe4e), _0x5442ad(_0x36f702._0x5415c7) + (_0x459dc9 + 1) + " 强制 home result=" + JSON[_0x14c1f3(_0x36f702._0x1c8747)](_0x546864));
        } catch (_0x2ba57c) {
          logLine(_0x14c1f3(656), _0x14c1f3(_0x36f702._0x5415c7) + (_0x459dc9 + 1) + " 强制 home 失败: " + _0x2ba57c[_0x14c1f3(1665)]);
        }
      }
      _0x35c1cc[_0x14c1f3(_0x36f702._0x4211f8)] = 0;
      state.at[_0x5442ad(1662)] = 0;
      state.at[_0x5442ad(_0x36f702._0x5da592)] = 0;
      _0x301f6c = 0;
      _0x477575 = 0;
      _0x18b00f = "";
      _0x4509a9 = null;
      _0x3c24fe = _0x14c1f3(427);
      _0x5e1df1.push(_0x5442ad(1550));
      await atSleep(1200);
      continue;
    }
    logLine("info", _0x5442ad(521) + (_0x459dc9 + 1) + _0x5442ad(549));
    const _0x2542da = await atWaitStable();
    if (state.at[_0x14c1f3(_0x36f702._0x5f9b1d)]) {
      return _0x14c1f3(_0x36f702._0x2d8e80);
    }
    if (!_0x2542da) {
      logLine(_0x5442ad(_0x36f702._0x22feb3), "[AI-Task] r" + (_0x459dc9 + 1) + _0x14c1f3(1139));
      return _0x5442ad(1601);
    }
    logLine("info", "[AI-Task] r" + (_0x459dc9 + 1) + " stable frame " + _0x2542da[_0x14c1f3(1906)] + "x" + _0x2542da[_0x14c1f3(757)]);
    let _0x5478e9 = _0x5442ad(_0x36f702._0x320e69);
    if (_0x6db9af && _0x18b00f) {
      const _0x5b2878 = atFrameDiff(_0x6db9af, _0x2542da);
      if (_0x5b2878 >= 2.5) {
        _0x277a89 = 0;
        _0x2046b9 = 0;
        const _0x4bc576 = _0x18b00f === "tap" || _0x18b00f === _0x14c1f3(_0x36f702._0x1174f3);
        let _0x471d2c = false;
        if (_0x4bc576 && _0x4509a9 && state.at[_0x14c1f3(2005)]) {
          _0x471d2c = Math[_0x14c1f3(_0x36f702._0x229013)](_0x4509a9.x - state.at[_0x14c1f3(_0x36f702._0x3328a5)].x, _0x4509a9.y - state.at[_0x5442ad(_0x36f702._0x1b5115)].y) < 30;
        }
        if (_0x4bc576 && _0x4509a9) {
          state.at[_0x14c1f3(_0x36f702._0x3328a5)] = {
            x: _0x4509a9.x,
            y: _0x4509a9.y
          };
        } else if (!_0x4bc576) {
          state.at[_0x5442ad(_0x36f702._0xff280c)] = null;
        }
        if (_0x471d2c) {
          _0x8bd67c++;
        } else {
          _0x8bd67c = 0;
        }
        _0x5478e9 = "SYSTEM FEEDBACK: your previous " + _0x18b00f + _0x5442ad(1648) + (_0x4509a9 ? _0x4509a9.x : "?") + _0x5442ad(_0x36f702._0x23d2a3) + (_0x4509a9 ? _0x4509a9.y : "?") + _0x5442ad(_0x36f702._0x3f3f3a) + _0x5b2878.toFixed(1) + _0x14c1f3(2983) + (_0x4bc576 ? _0x14c1f3(_0x36f702._0x3f39af) + (_0x8bd67c >= 1 ? _0x5442ad(2813) + _0x4509a9.x + _0x14c1f3(812) + _0x4509a9.y + ") " + (_0x8bd67c + 1) + " time(s) in a row and each time it opened a DIFFERENT app than your goal. You are NOT following rule 8 (self-correction). Re-read rule 8 now: identify which wrong icon you actually hit, work out its position relative to your TRUE target on the home screen, and CORRECT the coordinate. Remember: x is HORIZONTAL (left-right), y is VERTICAL (up-down). If the wrong icon is to the RIGHT of your target, DECREASE x by ~80. If to the LEFT, INCREASE x by ~80. If above/below, adjust y by ~80 instead. Do NOT tap (x=" + _0x4509a9.x + _0x5442ad(_0x36f702._0x23d2a3) + _0x4509a9.y + _0x5442ad(287) : _0x5442ad(2390)) : _0x5442ad(1289));
      } else if (_0x18b00f === _0x14c1f3(_0x36f702._0x4601b1)) {
        _0x2046b9++;
        if (_0x2046b9 >= 1) {
          _0x5478e9 = _0x14c1f3(1168) + _0xecf88d + _0x5442ad(_0x36f702._0x346516) + _0x5b2878.toFixed(1) + "%). **The text \"" + _0xecf88d + _0x14c1f3(301) + _0xecf88d + _0x5442ad(_0x36f702._0x5ac6b2) + _0xecf88d + "\"? If yes, return action=\"done\" with message=\"text already present\". If no, the input method may have rejected it — try a different approach (e.g. tap the keyboard keys individually, or press Enter/Search if the text is already correct).";
        } else {
          _0x5478e9 = _0x5442ad(1168) + _0xecf88d + _0x14c1f3(2567) + _0x5b2878[_0x14c1f3(379)](1) + _0x14c1f3(727) + _0xecf88d + _0x14c1f3(2969);
        }
      } else if (_0x18b00f === _0x14c1f3(1387)) {
        _0x5478e9 = _0x14c1f3(2948) + _0x5b2878.toFixed(1) + _0x5442ad(_0x36f702._0x1c0f03);
      } else if (_0x18b00f === _0x14c1f3(_0x36f702._0x3b35fe)) {
        _0x5478e9 = "SYSTEM FEEDBACK: after waiting, the screen still shows the same content. Proceed with your intended action — do NOT wait again.";
      } else {
        if (_0x18b00f === "tap" || _0x18b00f === "longPress") {
          _0x277a89++;
        }
        _0x8bd67c = 0;
        state.at._lastTapPos = null;
        _0x5478e9 = "SYSTEM FEEDBACK: your previous " + _0x18b00f + _0x5442ad(_0x36f702._0x583459) + (_0x4509a9 ? _0x4509a9.x + "," + _0x4509a9.y : "?") + _0x5442ad(824) + _0x5b2878[_0x14c1f3(379)](1) + "%) — you missed the target. Do NOT tap the same coordinate again. Re-read the label, choose a DIFFERENT candidate, or swipe / search instead.";
      }
      logLine(_0x5442ad(1920), _0x5442ad(521) + (_0x459dc9 + 1) + " frameDiff=" + _0x5b2878.toFixed(1) + _0x5442ad(2950) + _0x18b00f + _0x5442ad(1384) + _0x277a89 + _0x5442ad(_0x36f702._0x27e172) + _0x8bd67c);
    }
    if (_0x3c24fe) {
      _0x5478e9 = _0x3c24fe + "\n" + _0x5478e9;
      _0x3c24fe = "";
    }
    const _0x43f50c = atFrameToDataUrl(_0x2542da);
    _0x6db9af = _0x2542da;
    if (_0x35c1cc[_0x14c1f3(625)] > 0) {
      let _0xdfd35a;
      if (aiNormCoords()) {
        const _0x5ec4b8 = _0x35c1cc[_0x14c1f3(_0x36f702._0x458013)]((_0x494024, _0x44fade) => "#" + (_0x44fade + 1) + _0x14c1f3(2168) + Math[_0x14c1f3(2312)](_0x494024.x / 540 * 1000) + ", y=" + Math.round(_0x494024.y / 960 * 1000) + ")").join("; ");
        _0xdfd35a = "\n\n**WRONG-TAP MEMORY (do NOT repeat these — they opened the WRONG app):** You previously tapped " + _0x5ec4b8 + _0x5442ad(1602);
      } else {
        const _0x1d04ae = _0x35c1cc[_0x14c1f3(1221)]((_0x53a095, _0x5cc170) => "#" + (_0x5cc170 + 1) + _0x14c1f3(2168) + _0x53a095.x + _0x5442ad(812) + _0x53a095.y + ")")[_0x14c1f3(1579)]("; ");
        _0xdfd35a = "\n\n**WRONG-TAP MEMORY (do NOT repeat these — they opened the WRONG app):** You previously tapped " + _0x1d04ae + _0x5442ad(_0x36f702._0x4c459c);
      }
      _0x5478e9 = (_0x5478e9 || "") + _0xdfd35a;
    }
    if (_0x5478e9 && _0x5478e9 !== _0x14c1f3(_0x36f702._0x2c1124)) {
      logLine(_0x5442ad(_0x36f702._0x22fe4e), _0x14c1f3(_0x36f702._0x933fac) + (_0x459dc9 + 1) + " FEEDBACK: " + _0x5478e9[_0x14c1f3(792)](0, 300));
    }
    let _0x8622f2;
    try {
      _0x8622f2 = await atCallAction(_0x44255b, _0x5e1df1, _0x43f50c, _0x5478e9);
    } catch (_0x536037) {
      atChatAdd("ai", (lang === "zh" ? _0x5442ad(_0x36f702._0xd9ba73) : _0x14c1f3(2598)) + _0x536037.message, _0x14c1f3(1353));
      logLine(_0x5442ad(_0x36f702._0x592c03), _0x14c1f3(_0x36f702._0x184ed5) + _0x536037[_0x5442ad(_0x36f702._0x86eb9d)]);
      return _0x5442ad(_0x36f702._0x22feb3);
    }
    if (aiNormCoords() && _0x43f50c) {
      await atQdbg("action_r" + (_0x459dc9 + 1), _0x43f50c, null);
    }
    _0x8622f2 = _0x8622f2 || {};
    atQwenActionToCam(_0x8622f2);
    logLine(_0x14c1f3(_0x36f702._0x4f0a0b), _0x5442ad(_0x36f702._0x44b478) + (_0x459dc9 + 1) + " raw JSON keys=[" + Object[_0x5442ad(2930)](_0x8622f2)[_0x14c1f3(_0x36f702._0x200c60)](",") + "] action=\"" + (_0x8622f2[_0x5442ad(2123)] || "") + "\" x=" + _0x8622f2.x + _0x5442ad(_0x36f702._0x4a789a) + _0x8622f2.y + _0x14c1f3(_0x36f702._0x4f6772) + (_0x8622f2[_0x14c1f3(2729)] || "")[_0x5442ad(_0x36f702._0x4a6350)](0, 200));
    try {
      const _0x4190bc = String(_0x8622f2[_0x5442ad(_0x36f702._0x2072a9)] || "").toLowerCase();
      _0x8622f2[_0x14c1f3(_0x36f702._0x43de96)] = _0x4190bc;
      const _0x5bdccf = !_0x8622f2[_0x14c1f3(_0x36f702._0x3850a7)] || [_0x5442ad(_0x36f702._0x34c214), _0x5442ad(626), "swipe", "input", _0x5442ad(2841), _0x5442ad(_0x36f702._0x3b35fe), _0x5442ad(1339), _0x5442ad(1353)][_0x14c1f3(2270)](_0x8622f2[_0x5442ad(2123)]) === -1;
      if (_0x5bdccf && Array.isArray(_0x8622f2[_0x14c1f3(1851)]) && _0x8622f2[_0x5442ad(_0x36f702._0x38cb46)].length) {
        const _0x64b872 = _0x8622f2.candidates[0];
        if (Number[_0x14c1f3(_0x36f702._0x126fc4)](+_0x64b872.x) && Number.isFinite(+_0x64b872.y)) {
          logLine(_0x5442ad(656), _0x5442ad(521) + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x3917cc) + (_0x8622f2[_0x5442ad(_0x36f702._0x2072a9)] || _0x5442ad(_0x36f702._0x3a4c7e)) + _0x14c1f3(3036) + (_0x64b872[_0x5442ad(3197)] || "?") + _0x5442ad(_0x36f702._0xc28402) + _0x64b872.x + "," + _0x64b872.y + ") 补成 tap");
          _0x8622f2[_0x5442ad(_0x36f702._0x12c7c3)] = _0x5442ad(_0x36f702._0x34c214);
          _0x8622f2.x = +_0x64b872.x;
          _0x8622f2.y = +_0x64b872.y;
          if (!_0x8622f2[_0x14c1f3(731)]) {
            _0x8622f2[_0x5442ad(731)] = String(_0x64b872[_0x5442ad(3197)] || "");
          }
        }
      }
      if (!_0x8622f2.action || [_0x14c1f3(1955), _0x5442ad(626), _0x5442ad(883), _0x5442ad(372), _0x14c1f3(2841), _0x5442ad(2077), "done", _0x5442ad(_0x36f702._0x412e71)][_0x14c1f3(2270)](_0x8622f2.action) === -1) {
        logLine("warn", _0x5442ad(_0x36f702._0x3f755a) + (_0x459dc9 + 1) + " 无法判定动作，要求模型重答：原始JSON=" + JSON[_0x14c1f3(1710)](_0x8622f2)[_0x14c1f3(792)](0, 200));
        _0x3c24fe = "SYSTEM FEEDBACK: your reply did NOT include a valid \"action\" field — please reply again with a strict JSON including action=tap/longPress/swipe/input/navKey/wait/done/fail. Make ONE physical decision. Your previous candidates were: " + JSON[_0x5442ad(_0x36f702._0x1c8747)](_0x8622f2[_0x14c1f3(1851)] || [])[_0x14c1f3(_0x36f702._0x56ce19)](0, 300);
        if (_0x5e1df1[_0x14c1f3(_0x36f702._0x370dd9)] > 0) {
          _0x5e1df1[_0x14c1f3(659)]();
        }
        await atSleep(400);
        continue;
      }
      if (_0x8622f2[_0x14c1f3(_0x36f702._0x43de96)] === _0x5442ad(_0x36f702._0x57c4f7)) {
        atChatAdd("ai", _0x8622f2[_0x5442ad(_0x36f702._0x5bc5b6)] || (lang === "zh" ? _0x5442ad(_0x36f702._0x31d8e0) : "Task completed."), _0x5442ad(1339));
        if (_0x8622f2[_0x5442ad(1665)]) {
          atChatAdd("ai", _0x8622f2.message, _0x5442ad(_0x36f702._0x57c4f7));
        }
        logLine("ok", "[AI-Task] done: " + (_0x8622f2[_0x5442ad(_0x36f702._0xcf4821)] || ""));
        return _0x5442ad(1339);
      }
      if (_0x8622f2[_0x5442ad(2123)] === _0x5442ad(_0x36f702._0x412e71)) {
        atChatAdd("ai", (_0x8622f2[_0x5442ad(_0x36f702._0x5bc5b6)] ? _0x8622f2[_0x14c1f3(2729)] + "\n" : "") + (_0x8622f2[_0x5442ad(1665)] || (lang === "zh" ? _0x5442ad(_0x36f702._0x211709) : _0x5442ad(457))), _0x5442ad(_0x36f702._0x4308e2));
        logLine("warn", "[AI-Task] fail: " + (_0x8622f2.message || ""));
        return _0x14c1f3(_0x36f702._0x55cf8b);
      }
      if (_0x8622f2[_0x14c1f3(2729)]) {
        atChatAdd("ai", _0x8622f2[_0x5442ad(_0x36f702._0x5bc5b6)], null);
      }
      if ([_0x14c1f3(1955), _0x14c1f3(626), _0x5442ad(_0x36f702._0xd6a05e)][_0x5442ad(2270)](_0x8622f2.action) !== -1 && Array[_0x5442ad(_0x36f702._0x4029ec)](_0x8622f2[_0x14c1f3(_0x36f702._0x6b4623)]) && _0x8622f2[_0x14c1f3(1851)][_0x5442ad(_0x36f702._0x4f4185)] >= 1) {
        const _0x2815b8 = _0x8622f2[_0x14c1f3(_0x36f702._0x1f60f1)][_0x5442ad(_0x36f702._0x419194)]((_0x21fe2d, _0xd54321) => Math[_0x14c1f3(1203)](_0x21fe2d, +_0xd54321.x || 0), 0);
        const _0x1c7eda = _0x2815b8 > state[_0x14c1f3(_0x36f702._0x74bbcb)] * 1.2;
        const _0x25b978 = _0x1c7eda ? Math[_0x14c1f3(2312)](1123.2) : Math[_0x14c1f3(2312)](state.resH * 0.78);
        const _0x324987 = String(_0x8622f2[_0x14c1f3(731)] || "")[_0x5442ad(2334)]();
        const _0x377be0 = atKbBounds();
        const _0x24bf6d = (_0x1d56b2, _0x34bd64) => {
          if (!_0x377be0) {
            return false;
          }
          const _0xf38e1b = _0x1c7eda ? AT_UPSCALE : 1;
          const _0xdf53d3 = _0x1d56b2 / _0xf38e1b;
          const _0x1c026b = _0x34bd64 / _0xf38e1b;
          return _0xdf53d3 >= _0x377be0.x1 - 15 && _0xdf53d3 <= _0x377be0.x2 + 15 && _0x1c026b >= _0x377be0.y1 - 10 && _0x1c026b <= _0x377be0.y2 + 10;
        };
        let _0x14ec22 = _0x8622f2.candidates[_0x14c1f3(1113)](_0x531bc1 => {
          const _0x15aeb9 = _0x5442ad;
          const _0x3160ac = _0x5442ad;
          const _0x13fafa = String(_0x531bc1[_0x15aeb9(3197)] || "")[_0x15aeb9(2334)]();
          return _0x13fafa && (_0x13fafa === _0x324987 || _0x324987 && _0x13fafa[_0x3160ac(_0x5c7ab6._0x2bc758)](_0x324987) >= 0);
        });
        if (_0x14ec22[_0x5442ad(_0x36f702._0x43bff5)] === 0) {
          _0x14ec22 = _0x8622f2[_0x14c1f3(_0x36f702._0x277509)][_0x14c1f3(_0x36f702._0x4a6350)]();
        }
        _0x14ec22[_0x5442ad(2280)]((_0x262df6, _0x3277a9) => {
          const _0x4222f4 = _0x14c1f3;
          const _0x330394 = _0x14c1f3;
          const _0x4f9c7c = +_0x262df6.y >= _0x25b978 && !_0x24bf6d(+_0x262df6.x, +_0x262df6.y) ? 1 : 0;
          const _0x31faab = +_0x3277a9.y >= _0x25b978 && !_0x24bf6d(+_0x3277a9.x, +_0x3277a9.y) ? 1 : 0;
          if (_0x4f9c7c !== _0x31faab) {
            return _0x4f9c7c - _0x31faab;
          }
          const _0x47f283 = Number(_0x262df6[_0x4222f4(2945)] ?? 0);
          const _0x21c3ab = Number(_0x3277a9[_0x330394(2945)] ?? 0);
          if (Math[_0x330394(3239)](_0x47f283 - _0x21c3ab) > 0.05) {
            return _0x21c3ab - _0x47f283;
          }
          return +_0x262df6.y - +_0x3277a9.y;
        });
        const _0x430b26 = _0x14ec22[0];
        const _0x2e3853 = _0x38e0b9 => Math.hypot((+_0x38e0b9.x || 0) - (+_0x8622f2.x || 0), (+_0x38e0b9.y || 0) - (+_0x8622f2.y || 0));
        const _0xabdb98 = _0x14ec22.reduce((_0x820c96, _0x20c6ab) => _0x2e3853(_0x20c6ab) < _0x2e3853(_0x820c96) ? _0x20c6ab : _0x820c96, _0x430b26);
        const _0xdef56c = _0xabdb98 && +_0xabdb98.y >= _0x25b978 && !_0x24bf6d(+_0xabdb98.x, +_0xabdb98.y);
        const _0xe02333 = _0x24bf6d(+_0x8622f2.x, +_0x8622f2.y);
        const _0x4a369d = _0x24bf6d(+_0x430b26.x, +_0x430b26.y);
        const _0x2afd01 = _0xe02333 && !_0x4a369d || _0xabdb98 && _0x2e3853(_0xabdb98) <= 70 && !_0xdef56c;
        if (_0x430b26 && _0x2afd01 && (+_0x430b26.x !== +_0x8622f2.x || +_0x430b26.y !== +_0x8622f2.y)) {
          logLine(_0x14c1f3(1920), _0x14c1f3(_0x36f702._0x256c77) + (_0x459dc9 + 1) + " 候选选优：保留模型显式选择 (" + _0x8622f2.x + "," + _0x8622f2.y + ")" + (_0xe02333 ? " [键盘键]" : "") + _0x5442ad(1964) + (_0x430b26.label || "?") + "\" (" + _0x430b26.x + "," + _0x430b26.y + ")");
        } else if (_0x430b26 && (+_0x430b26.x !== +_0x8622f2.x || +_0x430b26.y !== +_0x8622f2.y)) {
          logLine(_0x5442ad(_0x36f702._0x12b702), "[AI-Task] r" + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x1b542c) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(2963) + (_0x430b26.label || "?") + _0x14c1f3(1993) + _0x430b26.x + "," + _0x430b26.y + _0x14c1f3(2682) + _0x25b978 + (_0x24bf6d(+_0x430b26.x, +_0x430b26.y) ? _0x5442ad(_0x36f702._0xb27a1) : ""));
          _0x8622f2.x = +_0x430b26.x;
          _0x8622f2.y = +_0x430b26.y;
          _0x8622f2[_0x5442ad(946)] = +_0x430b26.x;
          _0x8622f2[_0x5442ad(2931)] = +_0x430b26.y;
        }
      }
      const _0x343f23 = atNormalizePts(_0x8622f2);
      if (_0x8622f2[_0x5442ad(731)]) {
        const [_0x28394f, _0x306123] = px2mmLocal(atClamp(_0x8622f2.x, state[_0x14c1f3(2220)]), atClamp(_0x8622f2.y, state[_0x5442ad(_0x36f702._0x284d13)]));
        logLine(_0x5442ad(_0x36f702._0x3bb0a0), _0x5442ad(521) + (_0x459dc9 + 1) + _0x14c1f3(_0x36f702._0xcaceda) + _0x8622f2.targetLabel + _0x5442ad(_0x36f702._0x11fc6c) + _0x8622f2.rawX + "," + _0x8622f2[_0x5442ad(_0x36f702._0x45f50a)] + _0x14c1f3(482) + (_0x343f23[_0x5442ad(_0x36f702._0x3ca195)] ? _0x14c1f3(884) : _0x343f23.up ? _0x14c1f3(_0x36f702._0x339527) : "540x960") + _0x14c1f3(1092) + atClamp(_0x8622f2.x, state[_0x5442ad(_0x36f702._0x74bbcb)]) + "," + atClamp(_0x8622f2.y, state[_0x14c1f3(_0x36f702._0x284d13)]) + _0x5442ad(_0x36f702._0x16f971) + _0x28394f[_0x5442ad(_0x36f702._0x26e332)](1) + "," + _0x306123.toFixed(1) + ")");
      }
      let _0xc95bdd = true;
      let _0x1ffdb3 = 900;
      let _0x31fa30 = false;
      const _0x26e778 = {
        back: "back键坐标___",
        home: _0x5442ad(1360),
        menu: _0x14c1f3(_0x36f702._0x598f38)
      };
      if (_0x8622f2[_0x14c1f3(_0x36f702._0x4d2f67)] === _0x5442ad(_0x36f702._0x147f1d) || _0x8622f2[_0x14c1f3(_0x36f702._0x12c7c3)] === _0x5442ad(_0x36f702._0x154ab8)) {
        _0x8622f2.x = atClamp(_0x8622f2.x, state.resW);
        _0x8622f2.y = atClamp(_0x8622f2.y, state.resH);
        if (_0x277a89 >= 2 && _0x4509a9 && Math[_0x5442ad(834)](_0x8622f2.x - _0x4509a9.x, _0x8622f2.y - _0x4509a9.y) < 25) {
          atChatAdd("ai", lang === "zh" ? _0x5442ad(1342) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(1417) : _0x5442ad(2692) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(1626), _0x14c1f3(1353));
          return _0x14c1f3(_0x36f702._0x1596ab);
        }
        const _0x463b38 = state[_0x14c1f3(_0x36f702._0x3469f3)] && state[_0x5442ad(_0x36f702._0x3469f3)][_0x14c1f3(_0x36f702._0x3524c1)];
        if (Array[_0x14c1f3(_0x36f702._0x3a60d1)](_0x463b38) && _0x463b38[_0x5442ad(625)] === 4 && (_0x8622f2.x < _0x463b38[0] - 8 || _0x8622f2.x > _0x463b38[2] + 8 || _0x8622f2.y < _0x463b38[1] - 8 || _0x8622f2.y > _0x463b38[3] + 8)) {
          atChatAdd("ai", lang === "zh" ? _0x5442ad(789) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(2523) : "(" + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(670), _0x5442ad(_0x36f702._0x43371d));
          _0x5e1df1[_0x5442ad(2456)](_0x5442ad(2083) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(1076) + _0x463b38[0] + "," + _0x463b38[1] + "," + _0x463b38[2] + "," + _0x463b38[3] + "]");
          _0x3c24fe = _0x5442ad(_0x36f702._0x13faa2) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(_0x36f702._0xf85680);
          _0x18b00f = "";
          await atSleep(400);
          continue;
        }
        const _0xf58147 = String(_0x8622f2.targetLabel || "")[_0x14c1f3(2334)]();
        if (_0xf58147) {
          if (state[_0x14c1f3(1002)] && _0x2542da && atFrameDiff(state[_0x5442ad(_0x36f702._0x59b2cc)], _0x2542da) > 4) {
            logLine(_0x14c1f3(1920), _0x14c1f3(521) + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x7c8cfc));
            state.atMarkers = [];
            state[_0x14c1f3(1002)] = null;
          }
          if ((!state[_0x5442ad(_0x36f702._0x535062)] || !state[_0x14c1f3(_0x36f702._0x535062)][_0x5442ad(625)]) && (state.at[_0x5442ad(2936)] || 0) < 2) {
            state.at[_0x5442ad(2936)] = (state.at[_0x5442ad(_0x36f702._0x5112ca)] || 0) + 1;
            atChatAdd(_0x14c1f3(1169), lang === "zh" ? _0x5442ad(_0x36f702._0x1e0385) : "— rebuilding element table… —");
            try {
              const _0x598934 = await atBuildInspectTable(_0x2542da);
              state[_0x5442ad(_0x36f702._0x40c3cb)] = _0x2542da;
              state.atMarkers = _0x598934[_0x14c1f3(_0x36f702._0x89eb69)][_0x5442ad(_0x36f702._0x1a0cd5)]((_0x1fb769, _0xa57c50) => ({
                n: _0xa57c50 + 1,
                x: atClamp(_0x1fb769.x, state[_0x5442ad(2220)]),
                y: atClamp(_0x1fb769.y, state[_0x5442ad(1749)]),
                label: _0x1fb769[_0x14c1f3(3197)] || "",
                unverified: !!_0x1fb769[_0x5442ad(3112)],
                until: Date[_0x5442ad(2878)]() + 120000
              }));
              logLine("ok", _0x5442ad(_0x36f702._0x3be708) + (_0x459dc9 + 1) + _0x14c1f3(1701) + _0x598934.elements[_0x5442ad(625)] + _0x5442ad(_0x36f702._0x58bd09));
            } catch (_0x21d291) {
              logLine(_0x14c1f3(_0x36f702._0x1bf99d), _0x5442ad(_0x36f702._0x3be708) + (_0x459dc9 + 1) + _0x5442ad(1615) + _0x21d291[_0x5442ad(1665)]);
            }
          }
          const _0x3d25b5 = (state.atMarkers || [])[_0x5442ad(_0x36f702._0x3976dc)](_0x3be068 => _0x3be068[_0x5442ad(3197)] && (_0x3be068[_0x5442ad(3197)] === _0xf58147 || _0xf58147[_0x14c1f3(625)] >= 2 && _0x3be068[_0x5442ad(3197)][_0x5442ad(340)](_0xf58147) || _0x3be068.label[_0x14c1f3(625)] >= 2 && _0xf58147[_0x5442ad(340)](_0x3be068.label)));
          const _0xbfb7a9 = [..._0x3d25b5][_0x14c1f3(2280)]((_0x3c15f9, _0x572453) => (_0x3c15f9.unverified ? 1 : 0) - (_0x572453.unverified ? 1 : 0));
          const _0x1c3b0f = _0xbfb7a9[_0x14c1f3(_0x36f702._0x420f85)](_0x9056db => !_0x35c1cc[_0x5442ad(1820)](_0x459761 => Math.abs(_0x459761.x - _0x9056db.x) < 15 && Math[_0x14c1f3(3239)](_0x459761.y - _0x9056db.y) < 15));
          if (_0x1c3b0f) {
            logLine(_0x5442ad(_0x36f702._0x3bb0a0), _0x5442ad(_0x36f702._0x44b478) + (_0x459dc9 + 1) + " 查表命中: \"" + _0xf58147 + _0x5442ad(2275) + _0x1c3b0f.n + " \"" + _0x1c3b0f[_0x5442ad(_0x36f702._0x1ed5ce)] + _0x5442ad(_0x36f702._0x2dd67e) + _0x1c3b0f.x + "," + _0x1c3b0f.y + ")" + (_0x1c3b0f[_0x5442ad(3112)] ? _0x14c1f3(3185) : "") + _0x5442ad(_0x36f702._0x2acd41) + _0x8622f2.x + "," + _0x8622f2.y + ")]");
            _0x8622f2.x = Math[_0x5442ad(_0x36f702._0xa62f59)](_0x1c3b0f.x);
            _0x8622f2.y = Math[_0x14c1f3(2312)](_0x1c3b0f.y);
            _0x8622f2[_0x14c1f3(_0x36f702._0x3cbc0a)] = true;
          } else if (_0x3d25b5.length) {
            logLine(_0x5442ad(1920), _0x5442ad(521) + (_0x459dc9 + 1) + " \"" + _0xf58147 + _0x14c1f3(_0x36f702._0x53c2f3) + _0x8622f2.x + "," + _0x8622f2.y + ")");
          } else {
            logLine(_0x14c1f3(_0x36f702._0x22fe4e), "[AI-Task] r" + (_0x459dc9 + 1) + " 查表未命中 \"" + _0xf58147 + _0x14c1f3(_0x36f702._0x43c030) + (state.atMarkers ? state[_0x5442ad(683)].length : 0) + _0x14c1f3(_0x36f702._0x1229bd) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(653));
          }
        }
        const _0x26e3b3 = atKbBounds();
        if (_0x26e3b3) {
          logLine(_0x5442ad(1920), _0x14c1f3(_0x36f702._0x366389) + _0x8622f2.x + "," + _0x8622f2.y + ") kb=" + JSON[_0x14c1f3(_0x36f702._0x1c8747)](_0x26e3b3));
          if (_0x8622f2.y >= _0x26e3b3.y1 - 10 && _0x8622f2.y <= _0x26e3b3.y2 + 10) {
            if (_0x8622f2.x < _0x26e3b3.x1 - 15 || _0x8622f2.x > _0x26e3b3.x2 + 15) {
              logLine(_0x14c1f3(656), _0x14c1f3(521) + (_0x459dc9 + 1) + _0x14c1f3(2616) + _0x8622f2.y + " 在键盘 y[" + _0x26e3b3.y1 + ".." + _0x26e3b3.y2 + _0x14c1f3(1004) + _0x8622f2.x + _0x5442ad(_0x36f702._0x2b45e7) + _0x26e3b3.x1 + ".." + _0x26e3b3.x2 + "]");
              atChatAdd("ai", lang === "zh" ? _0x14c1f3(_0x36f702._0x2cb3d1) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(_0x36f702._0x2aecdf) + _0x26e3b3.x1 + ".." + _0x26e3b3.x2 + _0x5442ad(1593) : _0x14c1f3(_0x36f702._0x2a7462) + _0x8622f2.y + _0x5442ad(_0x36f702._0x129959) + _0x8622f2.x + _0x5442ad(_0x36f702._0x461640) + _0x26e3b3.x1 + ".." + _0x26e3b3.x2 + _0x14c1f3(2370), _0x14c1f3(246));
              _0x5e1df1.push(_0x5442ad(2083) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(434) + _0x26e3b3.x1 + ".." + _0x26e3b3.x2 + "]");
              _0x3c24fe = _0x5442ad(_0x36f702._0x2daebc) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(_0x36f702._0x23adc4) + _0x26e3b3.y1 + ".." + _0x26e3b3.y2 + _0x14c1f3(2644) + _0x8622f2.x + " is OUTSIDE the keyboard x-range [" + _0x26e3b3.x1 + ".." + _0x26e3b3.x2 + "]. That point is NOT on a keyboard key. Re-read the grid: keyboard keys are inside the ORANGE DASHED RECTANGLE. Better yet, use the \"input\" action with the full text string instead of tapping individual keys.";
              _0x18b00f = "";
              await atSleep(400);
              continue;
            }
          }
        }
        const _0x3aef4e = state.cfg && state.cfg[_0x5442ad(_0x36f702._0x42531c)];
        if (Array.isArray(_0x3aef4e) && _0x3aef4e[_0x5442ad(625)] === 4 && (_0x8622f2[_0x14c1f3(_0x36f702._0x3850a7)] === "tap" || _0x8622f2[_0x14c1f3(_0x36f702._0x2072a9)] === _0x5442ad(_0x36f702._0x154ab8) || _0x8622f2.action === _0x14c1f3(883))) {
          const _0x491c71 = 10;
          const _0x517fdf = _0x8622f2[_0x5442ad(2123)] === _0x5442ad(_0x36f702._0xd6a05e) ? [[_0x8622f2.x, _0x8622f2.y], [_0x8622f2.x2, _0x8622f2.y2]] : [[_0x8622f2.x, _0x8622f2.y]];
          const _0x5a3dd6 = _0x517fdf[_0x14c1f3(_0x36f702._0x5b4016)](([_0x4bcad6, _0x159143]) => !(_0x4bcad6 >= _0x3aef4e[0] - _0x491c71) || !(_0x4bcad6 <= _0x3aef4e[2] + _0x491c71) || !(_0x159143 >= _0x3aef4e[1] - _0x491c71) || !(_0x159143 <= _0x3aef4e[3] + _0x491c71));
          if (_0x5a3dd6) {
            logLine(_0x14c1f3(_0x36f702._0x4cd71a), _0x5442ad(521) + (_0x459dc9 + 1) + _0x5442ad(854) + _0x5a3dd6[0] + "," + _0x5a3dd6[1] + ") 超出玻璃 [" + _0x3aef4e[0] + "," + _0x3aef4e[1] + "]-[" + _0x3aef4e[2] + "," + _0x3aef4e[3] + "]");
            atChatAdd("ai", lang === "zh" ? "坐标 (" + _0x5a3dd6[0] + "," + _0x5a3dd6[1] + _0x14c1f3(2302) + _0x3aef4e[0] + "," + _0x3aef4e[1] + "]-[" + _0x3aef4e[2] + "," + _0x3aef4e[3] + "] 之外——那是边框不是屏幕。你的读数向右/下漂移了，请以绿色虚线框为屏幕边界重新读坐标。" : "(" + _0x5a3dd6[0] + "," + _0x5a3dd6[1] + ") is OUTSIDE the phone glass [" + _0x3aef4e[0] + "," + _0x3aef4e[1] + _0x14c1f3(1501) + _0x3aef4e[2] + "," + _0x3aef4e[3] + _0x14c1f3(465), "failact");
            _0x5e1df1.push("tap@(" + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(_0x36f702._0x4abe72));
            _0x3c24fe = _0x14c1f3(_0x36f702._0x4c3a05) + _0x5a3dd6[0] + "," + _0x5a3dd6[1] + ") in camera pixels is OUTSIDE the phone glass x[" + _0x3aef4e[0] + ".." + _0x3aef4e[2] + _0x5442ad(2376) + _0x3aef4e[1] + ".." + _0x3aef4e[3] + _0x14c1f3(_0x36f702._0x2bddee) + (_0x3aef4e[2] - _0x3aef4e[0]) + _0x14c1f3(1606);
            _0x18b00f = "";
            await atSleep(400);
            continue;
          }
        }
        const _0x5a9b03 = Math[_0x14c1f3(_0x36f702._0xa62f59)](state[_0x14c1f3(_0x36f702._0x284d13)] * 0.78);
        const _0xa7b3c9 = _0x44255b && /\bdock\b|底部栏|dock栏|固定栏/i[_0x5442ad(_0x36f702._0x20c6b5)](_0x44255b);
        const _0x5900e9 = atKbBounds();
        const _0x13af4a = _0x5900e9 && _0x8622f2.x >= _0x5900e9.x1 - 15 && _0x8622f2.x <= _0x5900e9.x2 + 15 && _0x8622f2.y >= _0x5900e9.y1 - 10 && _0x8622f2.y <= _0x5900e9.y2 + 10;
        if (!_0x8622f2[_0x14c1f3(3101)] && !_0xa7b3c9 && !_0x13af4a && _0x8622f2.y >= _0x5a9b03) {
          atChatAdd("ai", lang === "zh" ? _0x14c1f3(_0x36f702._0x2cb3d1) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(2331) + (_0x8622f2[_0x5442ad(_0x36f702._0x2d2292)] || "目标") + "\"但它大概率在主屏区。请往上看主屏页面重新选。" : "(" + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(308) + (_0x8622f2[_0x14c1f3(_0x36f702._0x5eb9ea)] || _0x14c1f3(_0x36f702._0x1e4a36)) + "\" but it's probably on the main home screen higher up. Re-scan.", "failact");
          _0x5e1df1[_0x14c1f3(2456)]("tap@(" + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(_0x36f702._0x1c4a4d) + _0x5a9b03 + _0x5442ad(_0x36f702._0x1fadf7));
          _0x3c24fe = _0x5442ad(_0x36f702._0xcd5cb7) + _0x8622f2.x + "," + _0x8622f2.y + ") is in the bottom dock zone (y >= " + _0x5a9b03 + _0x5442ad(3201) + (_0x8622f2.targetLabel || "") + _0x5442ad(_0x36f702._0x1b030a) + (_0x8622f2[_0x14c1f3(_0x36f702._0x52df77)] || _0x5442ad(2559)) + _0x14c1f3(1533);
          _0x18b00f = "";
          _0x477575++;
          await atSleep(400);
          continue;
        }
        const _0x23a4b4 = _0x35c1cc.find(_0x3fc798 => Math[_0x5442ad(3239)](_0x8622f2.x - _0x3fc798.x) < 15 && Math[_0x14c1f3(3239)](_0x8622f2.y - _0x3fc798.y) < 15);
        if (_0x23a4b4) {
          state.at[_0x14c1f3(_0x36f702._0x39f1c5)] = (state.at[_0x14c1f3(_0x36f702._0x5b100e)] || 0) + 1;
          if (state.at[_0x14c1f3(_0x36f702._0x39f1c5)] >= 3) {
            logLine("warn", _0x14c1f3(_0x36f702._0xcdaf5d) + (_0x459dc9 + 1) + _0x5442ad(2256) + state.at[_0x5442ad(_0x36f702._0x3f7d12)] + " 次，降级直接执行 (" + _0x8622f2.x + "," + _0x8622f2.y + ")");
            state.at[_0x14c1f3(_0x36f702._0x231b6c)] = 0;
          } else {
            logLine("warn", _0x5442ad(_0x36f702._0x2854cd) + (_0x459dc9 + 1) + " 错误坐标拦截: AI 又点了 (" + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(_0x36f702._0x77181c) + _0x23a4b4.x + "," + _0x23a4b4.y + _0x14c1f3(1957) + state.at._wrongTapBlockStreak + "次)");
            atChatAdd("ai", lang === "zh" ? "坐标 (" + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(_0x36f702._0x4d64b5) + _0x23a4b4.x + "," + _0x23a4b4.y + _0x14c1f3(_0x36f702._0x285921) : "(" + _0x8622f2.x + "," + _0x8622f2.y + ") is almost identical to your previous wrong tap (" + _0x23a4b4.x + "," + _0x23a4b4.y + _0x5442ad(_0x36f702._0x45c9b4), "failact");
            _0x5e1df1[_0x5442ad(2456)]("tap@(" + _0x8622f2.x + "," + _0x8622f2.y + ") REJECTED: same as previous wrong tap (" + _0x23a4b4.x + "," + _0x23a4b4.y + ")");
            _0x3c24fe = _0x5442ad(_0x36f702._0x1bbea0) + _0x8622f2.x + "," + _0x8622f2.y + ") is almost identical to your PREVIOUS WRONG tap (" + _0x23a4b4.x + "," + _0x23a4b4.y + ") which opened the wrong app. This was NOT executed. Choose a DIFFERENT coordinate. Look at the home screen carefully: is the icon you want to the LEFT, RIGHT, ABOVE, or BELOW the one you mistakenly tapped? Adjust accordingly.";
            _0x18b00f = "";
            _0x477575++;
            await atSleep(400);
            continue;
          }
        } else {
          state.at[_0x5442ad(1662)] = 0;
        }
        const _0x4fceb0 = /地址|address|网址|url\b|搜索框|search bar|输入框|text ?field|编辑框/i;
        const _0x41a4c6 = _0x4fceb0[_0x14c1f3(_0x36f702._0x20c6b5)](String(_0x8622f2[_0x5442ad(731)] || ""));
        if (_0x41a4c6) {
          logLine(_0x5442ad(_0x36f702._0x12b702), "[AI-Task] r" + (_0x459dc9 + 1) + " \"" + _0x8622f2[_0x14c1f3(_0x36f702._0x5eb9ea)] + "\" 为横长控件 → 跳过二次精修，直接用 AI 坐标 (" + _0x8622f2.x + "," + _0x8622f2.y + ")");
        }
        if ((_0x8622f2.action === _0x14c1f3(_0x36f702._0x2b7dad) || _0x8622f2.action === "longPress") && !_0x8622f2._fromTable && !_0x41a4c6) {
          if (state.at[_0x5442ad(_0x36f702._0x39ec76)] && Math[_0x14c1f3(834)](_0x8622f2.x - state.at._lastRefineRejectPos.x, _0x8622f2.y - state.at._lastRefineRejectPos.y) > 100) {
            logLine(_0x14c1f3(_0x36f702._0x4f9886), _0x14c1f3(521) + (_0x459dc9 + 1) + _0x5442ad(2484) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(730) + state.at[_0x5442ad(330)].x + "," + state.at._lastRefineRejectPos.y + _0x5442ad(_0x36f702._0x42d9eb));
            state.at[_0x14c1f3(_0x36f702._0x5da592)] = 0;
            state.at._lastRefineRejectPos = null;
          }
          if (state.at[_0x14c1f3(3230)] >= 2) {
            const _0x11af30 = String(_0x8622f2[_0x14c1f3(731)] || "")[_0x14c1f3(2334)]();
            const _0x7b5220 = (state.atMarkers || [])[_0x14c1f3(1113)](_0x148c18 => Date[_0x14c1f3(2878)]() <= _0x148c18[_0x14c1f3(548)]);
            const _0x461041 = _0x11af30 ? _0x7b5220.find(_0x322de0 => _0x322de0[_0x14c1f3(3197)] === _0x11af30 || _0x11af30 && _0x322de0.label && _0x322de0[_0x14c1f3(3197)].indexOf(_0x11af30) >= 0) : null;
            if (_0x461041) {
              logLine(_0x14c1f3(_0x36f702._0x4c705d), _0x14c1f3(521) + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x580086) + _0x461041.n + " \"" + _0x461041[_0x14c1f3(_0x36f702._0x1ed5ce)] + _0x14c1f3(1993) + _0x461041.x + "," + _0x461041.y + _0x14c1f3(_0x36f702._0x28ab12) + _0x8622f2.x + "," + _0x8622f2.y + ")");
              _0x8622f2.x = _0x461041.x;
              _0x8622f2.y = _0x461041.y;
              state.at[_0x5442ad(3230)] = 0;
              try {
                const _0x44ad73 = await atRefineTap(_0x2542da, _0x8622f2.x, _0x8622f2.y, _0x8622f2[_0x14c1f3(_0x36f702._0x338427)]);
                if (_0x44ad73 && _0x44ad73[_0x14c1f3(_0x36f702._0x464760)] && (Math[_0x5442ad(3239)](_0x44ad73.dx) > 2 || Math[_0x14c1f3(3239)](_0x44ad73.dy) > 2)) {
                  const _0x5d19b1 = atApplyRefineDelta(_0x8622f2.x, _0x8622f2.y, _0x44ad73.dx, _0x44ad73.dy, "r" + (_0x459dc9 + 1) + _0x5442ad(1268));
                  if (_0x5d19b1.applied) {
                    logLine("info", _0x5442ad(_0x36f702._0x44b478) + (_0x459dc9 + 1) + " inspect替换后精修修正 dx=" + _0x44ad73.dx[_0x5442ad(379)](0) + _0x5442ad(_0x36f702._0xbf642d) + _0x44ad73.dy[_0x14c1f3(_0x36f702._0x1a2bd7)](0) + _0x5442ad(3136) + _0x5d19b1.x + "," + _0x5d19b1.y + ")");
                    _0x8622f2.x = _0x5d19b1.x;
                    _0x8622f2.y = _0x5d19b1.y;
                  }
                }
              } catch (_0x188e46) {
                logLine(_0x14c1f3(_0x36f702._0x18f8a8), "[AI-Task] r" + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x8a9236) + _0x188e46[_0x5442ad(1665)]);
              }
            } else {
              logLine("warn", "[AI-Task] r" + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x1b1ad6) + state.at[_0x5442ad(_0x36f702._0x10d973)] + _0x5442ad(3009));
              atChatAdd("ai", lang === "zh" ? "精修连续 2 次拒绝你的坐标 (" + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(2656) + (_0x8622f2.targetLabel || "目标") + _0x5442ad(1048) + _0x8622f2.x + _0x5442ad(2092) + (_0x8622f2.x + 150) + "~" + (_0x8622f2.x + 250) + _0x14c1f3(3188) + _0x8622f2.y + _0x14c1f3(1549) + (_0x8622f2.y + 150) + "~" + (_0x8622f2.y + 300) + _0x5442ad(428) : _0x5442ad(1502) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(2128) + (_0x8622f2[_0x5442ad(731)] || _0x14c1f3(_0x36f702._0x53d3bd)) + _0x5442ad(236), _0x5442ad(_0x36f702._0x27350));
              _0x5e1df1.push(_0x5442ad(_0x36f702._0x6e501b) + _0x8622f2.x + "," + _0x8622f2.y + ") REJECTED: refine x2 — no inspect data to recover");
              _0x477575++;
              _0x3c24fe = _0x5442ad(1561) + _0x8622f2.x + "," + _0x8622f2.y + ") for \"" + (_0x8622f2[_0x14c1f3(731)] || "") + "\" was REJECTED twice by the zoom check. There is NO element matching \"" + (_0x8622f2[_0x14c1f3(731)] || "") + _0x5442ad(_0x36f702._0x426550) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(769) + _0x8622f2.x + "," + _0x8622f2.y + ") — that will be rejected again.";
              state.at[_0x14c1f3(3230)] = 0;
              _0x18b00f = "";
              await atSleep(400);
              continue;
            }
          } else {
            try {
              const _0x3965c0 = await atRefineTap(_0x2542da, _0x8622f2.x, _0x8622f2.y, _0x8622f2[_0x14c1f3(731)]);
              if (_0x3965c0 && !_0x3965c0[_0x14c1f3(1340)]) {
                state.at[_0x14c1f3(3230)] = (state.at._refineFailStreak || 0) + 1;
                state.at._lastRefineRejectPos = {
                  x: _0x8622f2.x,
                  y: _0x8622f2.y
                };
                logLine(_0x5442ad(656), "[AI-Task] r" + (_0x459dc9 + 1) + _0x14c1f3(_0x36f702._0x2631e1) + (_0x8622f2[_0x14c1f3(_0x36f702._0x11fdec)] || "?") + _0x5442ad(2843) + _0x8622f2.x + "," + _0x8622f2.y + ") 附近的裁剪区内 → 拒绝执行 (连续第" + state.at[_0x14c1f3(3230)] + "次)");
                atChatAdd("ai", lang === "zh" ? _0x14c1f3(_0x36f702._0x23a2a6) + _0x8622f2.x + "," + _0x8622f2.y + _0x14c1f3(1817) + (_0x8622f2[_0x5442ad(731)] || "目标") + _0x14c1f3(905) : _0x5442ad(1185) + (_0x8622f2.targetLabel || _0x14c1f3(2559)) + _0x5442ad(_0x36f702._0x53ef77) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(952), _0x5442ad(246));
                _0x5e1df1[_0x5442ad(2456)](_0x5442ad(2083) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(_0x36f702._0x3b157b));
                _0x477575++;
                _0x3c24fe = _0x14c1f3(_0x36f702._0x4fb625) + _0x8622f2.x + "," + _0x8622f2.y + ") does NOT contain \"" + (_0x8622f2[_0x5442ad(731)] || "") + _0x5442ad(_0x36f702._0x1fead3) + (_0x8622f2[_0x5442ad(_0x36f702._0x2a3aab)] || "") + _0x14c1f3(_0x36f702._0x5d36f4) + Math[_0x5442ad(_0x36f702._0x1230e3)]((state[_0x5442ad(1025)]?.[_0x14c1f3(2190)] || [0, 48, 0, 914])[1]) + ".." + Math[_0x14c1f3(2312)]((state.cfg?.[_0x14c1f3(_0x36f702._0x595cb1)] || [0, 48, 0, 914])[3]) + _0x14c1f3(1786);
                _0x18b00f = "";
                await atSleep(400);
                continue;
              }
              if (_0x3965c0 && _0x3965c0[_0x14c1f3(_0x36f702._0x436317)]) {
                state.at[_0x14c1f3(3230)] = 0;
              }
              if (_0x3965c0 && (Math[_0x14c1f3(3239)](_0x3965c0.dx) > 2 || Math.abs(_0x3965c0.dy) > 2)) {
                const _0x23fbda = atApplyRefineDelta(_0x8622f2.x, _0x8622f2.y, _0x3965c0.dx, _0x3965c0.dy, "r" + (_0x459dc9 + 1));
                if (_0x23fbda[_0x5442ad(_0x36f702._0x163800)]) {
                  logLine("info", _0x14c1f3(521) + (_0x459dc9 + 1) + " 精修: \"" + (_0x8622f2[_0x5442ad(731)] || "?") + _0x14c1f3(_0x36f702._0xc28402) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(2766) + _0x3965c0.dx[_0x14c1f3(379)](0) + _0x14c1f3(1230) + _0x3965c0.dy.toFixed(0) + _0x14c1f3(3136) + _0x23fbda.x + "," + _0x23fbda.y + ")");
                  _0x8622f2.x = _0x23fbda.x;
                  _0x8622f2.y = _0x23fbda.y;
                }
              }
            } catch (_0x2d74f5) {
              logLine(_0x14c1f3(_0x36f702._0x50769f), "[AI-Task] r" + (_0x459dc9 + 1) + " 精修失败（忽略，按粗定位执行）: " + _0x2d74f5[_0x14c1f3(_0x36f702._0x3ff591)]);
            }
          }
        }
        const _0x54a4fd = atDescribeAction(_0x8622f2);
        atChatAdd("ai", "", _0x54a4fd);
        state[_0x14c1f3(_0x36f702._0x12a04e)] = {
          kind: _0x5442ad(_0x36f702._0x38271b),
          x: _0x8622f2.x,
          y: _0x8622f2.y,
          until: Date[_0x5442ad(_0x36f702._0x27d5d2)]() + 8000
        };
        await atSleep(800);
        if (state.at[_0x5442ad(419)]) {
          break;
        }
        if (_0x8622f2.action === _0x14c1f3(1955)) {
          let _0x1ed083 = [NaN, NaN];
          try {
            _0x1ed083 = px2mmLocal(_0x8622f2.x, _0x8622f2.y);
          } catch (_0x24d9c4) {}
          const _0x29ea66 = state[_0x14c1f3(_0x36f702._0x23c1ed)] || {};
          logLine(_0x14c1f3(1920), "[DIAG-R] r" + (_0x459dc9 + 1) + _0x14c1f3(_0x36f702._0x3dc8cf) + _0x8622f2.x + "," + _0x8622f2.y + ") → px2mmLocal=(" + _0x1ed083[0]?.toFixed(1) + "," + _0x1ed083[1]?.[_0x5442ad(379)](1) + ") imgPx=[" + _0x29ea66[_0x14c1f3(1146)] + _0x5442ad(2435) + _0x29ea66.触控笔中心 + "] ruler=[" + _0x29ea66[_0x5442ad(2784)] + "]");
          const _0x1d201f = await run(_0x14c1f3(1955), {
            px: _0x8622f2.x,
            py: _0x8622f2.y
          });
          logLine(_0x1d201f === false ? "warn" : _0x1d201f === null ? _0x5442ad(_0x36f702._0x277346) : "ok", _0x5442ad(_0x36f702._0x3f755a) + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x3248f9) + _0x8622f2.x + "," + _0x8622f2.y + ") → " + (_0x1d201f === true ? _0x5442ad(410) : _0x1d201f === false ? _0x5442ad(740) : _0x14c1f3(_0x36f702._0x5ba4b6) + _0x1d201f));
          if (_0x1d201f === null || _0x1d201f === false) {
            _0xc95bdd = false;
          }
        } else {
          _0x8622f2.ms = Math[_0x5442ad(_0x36f702._0x52ddc2)](400, Math[_0x5442ad(_0x36f702._0x2198f0)](3000, Number(_0x8622f2.ms) || 800));
          const _0x432d83 = await run(_0x14c1f3(_0x36f702._0x3966c9), {
            px: _0x8622f2.x,
            py: _0x8622f2.y,
            ms: _0x8622f2.ms
          });
          if (_0x432d83 === null || _0x432d83 === false) {
            _0xc95bdd = false;
          }
        }
        _0x5e1df1.push(_0x8622f2[_0x14c1f3(2123)] + "@(" + _0x8622f2.x + "," + _0x8622f2.y + ")");
        _0x31fa30 = true;
      } else if (_0x8622f2[_0x5442ad(2123)] === _0x14c1f3(_0x36f702._0xd6a05e)) {
        _0x8622f2.x = atClamp(_0x8622f2.x, state.resW);
        _0x8622f2.y = atClamp(_0x8622f2.y, state[_0x14c1f3(_0x36f702._0x13ab87)]);
        _0x8622f2.x2 = atClamp(_0x8622f2.x2, state.resW);
        _0x8622f2.y2 = atClamp(_0x8622f2.y2, state[_0x14c1f3(1749)]);
        atChatAdd("ai", "", atDescribeAction(_0x8622f2));
        state[_0x5442ad(_0x36f702._0x3f0d9b)] = {
          kind: _0x14c1f3(883),
          x: _0x8622f2.x,
          y: _0x8622f2.y,
          x2: _0x8622f2.x2,
          y2: _0x8622f2.y2,
          until: Date[_0x14c1f3(_0x36f702._0x27d5d2)]() + 8000
        };
        await atSleep(800);
        if (state.at[_0x5442ad(_0x36f702._0x30c2c6)]) {
          break;
        }
        const _0x6879e3 = await run("swipePx", {
          sx: _0x8622f2.x,
          sy: _0x8622f2.y,
          ex: _0x8622f2.x2,
          ey: _0x8622f2.y2
        });
        if (_0x6879e3 === null || _0x6879e3 === false) {
          _0xc95bdd = false;
        }
        _0x5e1df1[_0x5442ad(2456)](_0x14c1f3(_0x36f702._0x3a1232) + _0x8622f2.x + "," + _0x8622f2.y + _0x5442ad(937) + _0x8622f2.x2 + "," + _0x8622f2.y2 + ")");
        _0x31fa30 = true;
      } else if (_0x8622f2[_0x5442ad(2123)] === "input") {
        const _0x12a3dc = String(_0x8622f2.text || "");
        if (!_0x12a3dc) {
          _0xc95bdd = false;
          atChatAdd("ai", lang === "zh" ? _0x14c1f3(903) : _0x14c1f3(761), _0x14c1f3(246));
        } else {
          atChatAdd("ai", "", atDescribeAction(_0x8622f2));
          const _0x96de1f = /^[\x20-\x7e]+$/[_0x5442ad(547)](_0x12a3dc);
          let _0x3d2c91 = false;
          if (_0x96de1f) {
            try {
              _0x3d2c91 = await atEnsureImeMode("en");
            } catch (_0x301ae0) {
              logLine(_0x14c1f3(656), _0x5442ad(786) + _0x301ae0[_0x14c1f3(_0x36f702._0x86eb9d)]);
            }
          }
          if (!_0x96de1f) {
            try {
              await atEnsureImeMode("zh");
            } catch (_0x5c5151) {
              logLine("warn", "[AI-Task] IME 中文模式确保失败: " + _0x5c5151.message);
            }
          }
          if (_0x96de1f && _0x3d2c91 && /[./]/[_0x5442ad(547)](_0x12a3dc)) {
            const _0x4db394 = atSplitAsciiForInput(_0x12a3dc);
            logLine(_0x5442ad(1920), _0x5442ad(_0x36f702._0x5415c7) + (_0x459dc9 + 1) + " 分段输入 " + _0x4db394[_0x5442ad(_0x36f702._0x4ac5d0)] + _0x5442ad(_0x36f702._0x2ecba1) + _0x4db394[_0x5442ad(1221)](_0x18972a => _0x18972a.t === _0x14c1f3(1670) ? "[" + _0x18972a.v + "]" : _0x18972a.v).join("|"));
            for (const _0x5aa9ce of _0x4db394) {
              if (state.at[_0x5442ad(_0x36f702._0xa731d1)]) {
                break;
              }
              if (_0x5aa9ce.t === "sym") {
                const _0x216fdf = await atTypeSymbol(_0x5aa9ce.v);
                if (!_0x216fdf) {
                  _0xc95bdd = false;
                }
              } else {
                const _0x5c5cd7 = await run(_0x5442ad(_0x36f702._0x2ef3f8), {
                  text: _0x5aa9ce.v,
                  switchNum: true,
                  skipToggle: true
                });
                if (_0x5c5cd7 === null || _0x5c5cd7 === false) {
                  _0xc95bdd = false;
                }
              }
            }
          } else {
            const _0x480454 = await run("inputText", {
              text: _0x12a3dc,
              switchNum: true,
              skipToggle: _0x96de1f && _0x3d2c91
            });
            if (_0x480454 === null || _0x480454 === false) {
              _0xc95bdd = false;
            }
          }
          _0x1ffdb3 = 1300;
          _0x5e1df1[_0x5442ad(2456)](_0x5442ad(2374) + _0x12a3dc[_0x5442ad(792)](0, 20) + "\"");
          _0xecf88d = _0x12a3dc;
          _0x31fa30 = true;
        }
      } else if (_0x8622f2[_0x5442ad(_0x36f702._0x12c7c3)] === _0x5442ad(_0x36f702._0xc4f856)) {
        const _0x2c7363 = _0x26e778[String(_0x8622f2[_0x5442ad(261)] || "")[_0x14c1f3(_0x36f702._0x479c40)]()];
        if (!_0x2c7363) {
          _0xc95bdd = false;
        } else {
          if ((_0x8622f2[_0x14c1f3(_0x36f702._0x3e06d5)] === _0x14c1f3(_0x36f702._0x537654) || _0x8622f2.key === _0x5442ad(_0x36f702._0x5eb03f)) && (_0x18b00f === _0x14c1f3(1955) || _0x18b00f === "longPress") && _0x4509a9) {
            _0x35c1cc[_0x14c1f3(_0x36f702._0x2f5d80)]({
              x: _0x4509a9.x,
              y: _0x4509a9.y
            });
            logLine(_0x5442ad(1920), _0x5442ad(521) + (_0x459dc9 + 1) + _0x14c1f3(_0x36f702._0x1e8e00) + _0x4509a9.x + "," + _0x4509a9.y + _0x14c1f3(_0x36f702._0x11b1e0));
          }
          if (_0x8622f2[_0x5442ad(_0x36f702._0x36157f)] === _0x5442ad(_0x36f702._0x4b35c5)) {
            if (_0x35c1cc[_0x14c1f3(_0x36f702._0x370dd9)] > 0) {
              logLine(_0x14c1f3(_0x36f702._0x3ef6c0), "[AI-Task] r" + (_0x459dc9 + 1) + _0x5442ad(2228) + _0x35c1cc[_0x14c1f3(625)] + _0x14c1f3(_0x36f702._0x26312d));
              _0x35c1cc[_0x5442ad(625)] = 0;
            }
            state.at[_0x5442ad(_0x36f702._0x492868)] = 0;
          }
          atChatAdd("ai", "", atDescribeAction(_0x8622f2));
          const _0x3f3466 = await run("navKey", {
            field: _0x2c7363
          });
          if (_0x3f3466 === null || _0x3f3466 === false) {
            _0xc95bdd = false;
          }
          _0x1ffdb3 = 1100;
          _0x5e1df1[_0x5442ad(_0x36f702._0x424953)]("navKey:" + _0x8622f2[_0x5442ad(_0x36f702._0x2694f4)]);
          _0x31fa30 = true;
        }
      } else if (_0x8622f2[_0x5442ad(_0x36f702._0x3825e2)] === _0x5442ad(2077)) {
        _0x301f6c++;
        if (_0x301f6c >= 2) {
          logLine(_0x14c1f3(_0x36f702._0x18f8a8), _0x14c1f3(_0x36f702._0x3f755a) + (_0x459dc9 + 1) + _0x14c1f3(_0x36f702._0x4e648f) + _0x301f6c + " 次，建议按 navKey=home 回到主屏");
          atChatAdd("ai", lang === "zh" ? _0x5442ad(2996) : _0x14c1f3(_0x36f702._0x11b9f7), _0x14c1f3(_0x36f702._0x27350));
          _0x3c24fe = "SYSTEM FEEDBACK: you've been waiting " + _0x301f6c + " times. STOP waiting. You may be stuck inside a WRONG APP (not the browser). Press navKey=\"home\" to return to the phone's home screen, then look for the browser icon again. If the home screen shows a browser icon, tap it.";
          _0x301f6c = 0;
          _0x477575++;
          _0x18b00f = "";
          await atSleep(400);
          continue;
        }
        _0x8622f2.ms = Math[_0x5442ad(_0x36f702._0x181d1a)](200, Math[_0x14c1f3(_0x36f702._0x5a3e63)](5000, Number(_0x8622f2.ms) || 1000));
        atChatAdd("ai", "", atDescribeAction(_0x8622f2));
        _0x1ffdb3 = _0x8622f2.ms + 300;
        _0x5e1df1.push(_0x5442ad(435) + _0x8622f2.ms + "ms");
        _0x477575++;
      } else {
        atChatAdd("ai", lang === "zh" ? _0x5442ad(822) + _0x8622f2.action + _0x5442ad(_0x36f702._0x3eb839) : _0x14c1f3(2431) + _0x8622f2.action + _0x14c1f3(_0x36f702._0x1a183d), _0x5442ad(246));
        await atSleep(500);
        continue;
      }
      if (!_0xc95bdd) {
        if (state.at[_0x14c1f3(_0x36f702._0x3e9472)]) {
          return "aborted";
        }
        atChatAdd("ai", lang === "zh" ? "动作被中止或未标定，停止本任务。" : _0x5442ad(_0x36f702._0x56956b), _0x14c1f3(_0x36f702._0x1596ab));
        return _0x5442ad(_0x36f702._0x561df1);
      }
      logLine(_0x14c1f3(_0x36f702._0x4f9886), _0x14c1f3(521) + (_0x459dc9 + 1) + " " + _0x5e1df1[_0x5e1df1[_0x5442ad(_0x36f702._0x4ac5d0)] - 1]);
      _0x477575 = 0;
      _0x4509a9 = _0x8622f2[_0x14c1f3(2123)] === _0x5442ad(1955) || _0x8622f2.action === _0x5442ad(_0x36f702._0x154ab8) ? {
        x: _0x8622f2.x,
        y: _0x8622f2.y
      } : null;
      _0x18b00f = _0x8622f2[_0x14c1f3(2123)] === _0x5442ad(_0x36f702._0x262a1a) ? _0x5442ad(_0x36f702._0x216c92) : _0x8622f2[_0x14c1f3(2123)];
      if (_0x31fa30 && !state.at[_0x14c1f3(419)]) {
        await run(_0x5442ad(949));
      }
      await atSleep(_0x1ffdb3);
    } catch (_0x1961a8) {
      logLine(_0x14c1f3(1601), _0x14c1f3(521) + (_0x459dc9 + 1) + _0x5442ad(_0x36f702._0x6745b2) + (_0x1961a8 && _0x1961a8[_0x14c1f3(_0x36f702._0xcf4821)]) + "\n" + (_0x1961a8 && _0x1961a8[_0x14c1f3(_0x36f702._0x936e84)]));
      atChatAdd("ai", lang === "zh" ? _0x14c1f3(3139) + (_0x1961a8 && _0x1961a8[_0x5442ad(1665)]) + "\n已记录日志，正在重答。" : _0x14c1f3(2246) + (_0x1961a8 && _0x1961a8.message) + _0x5442ad(2716), _0x5442ad(246));
      _0x3c24fe = _0x14c1f3(667) + (_0x1961a8 && _0x1961a8[_0x14c1f3(_0x36f702._0xcf4821)]) + "). Please re-examine the image and answer with a simpler, physically safe action.";
      await atSleep(500);
      continue;
    }
  }
  atChatAdd("ai", lang === "zh" ? _0x5442ad(478) + AT_MAX_ITERS + _0x14c1f3(_0x36f702._0x29ea88) : _0x5442ad(_0x36f702._0x426a5f) + AT_MAX_ITERS + _0x14c1f3(_0x36f702._0x5981fe), _0x5442ad(_0x36f702._0x46393e));
  return "maxiter";
}
function atPreflight() {
  const _0x5f435b = {
    _0x1bbdbc: 1025,
    _0xc6f45: 387,
    _0x2992c6: 512,
    _0x576133: 2649,
    _0x49676a: 473
  };
  const _0x63152d = _0x54cfa6;
  const _0x10df92 = _0x54cfa6;
  if (!aiCur()[_0x63152d(1881)]) {
    toast(lang === "zh" ? "请先在 AI 配置页选择供应商并填写 API Key" : _0x10df92(2494), "warn", 4000);
    return false;
  }
  if (!requireConnected()) {
    return false;
  }
  if (!state[_0x63152d(_0x5f435b._0x1bbdbc)]) {
    toast(lang === "zh" ? _0x10df92(_0x5f435b._0xc6f45) : _0x63152d(_0x5f435b._0x2992c6), _0x10df92(656));
    return false;
  }
  if (!state[_0x10df92(1952)]) {
    toast(lang === "zh" ? _0x10df92(_0x5f435b._0x576133) : _0x10df92(_0x5f435b._0x49676a), "warn");
    return false;
  }
  return true;
}
async function atStart(_0x5339a4) {
  const _0x3d2957 = {
    _0x11e18c: 476,
    _0x41835a: 419,
    _0x1beef8: 683,
    _0x50b348: 2355
  };
  const _0x37859f = _0x54cfa6;
  const _0x28a719 = _0x54cfa6;
  if (state.at[_0x37859f(_0x3d2957._0x11e18c)]) {
    return;
  }
  if (!atPreflight()) {
    return;
  }
  state.at[_0x28a719(_0x3d2957._0x41835a)] = false;
  state[_0x28a719(_0x3d2957._0x1beef8)] = [];
  atSetUi(true);
  try {
    await _0x5339a4();
  } finally {
    state[_0x28a719(_0x3d2957._0x50b348)] = null;
    atSetUi(false);
    renderAtSlots();
  }
}
$(_0x3ef6c5(874))[_0x54cfa6(2875)]("click", () => {
  const _0x5adfbe = {
    _0x20eed6: 700,
    _0x2119a5: 1988
  };
  const _0xf4b5a6 = {
    _0x5a3813: 1169
  };
  const _0x4a43b7 = _0x3ef6c5;
  const _0xbed121 = _0x3ef6c5;
  const _0x23e218 = $(_0x4a43b7(_0x5adfbe._0x20eed6));
  const _0x1b6ba7 = _0x23e218[_0x4a43b7(_0x5adfbe._0x2119a5)][_0xbed121(2334)]();
  if (!_0x1b6ba7) {
    return;
  }
  atStart(async () => {
    const _0x5a217a = _0x4a43b7;
    const _0x324110 = _0x4a43b7;
    atChatAdd(_0x5a217a(1009), _0x1b6ba7);
    _0x23e218[_0x5a217a(1988)] = "";
    const _0x2e01b1 = await atRunGoal(_0x1b6ba7);
    if (_0x2e01b1 === "aborted") {
      atChatAdd(_0x5a217a(_0xf4b5a6._0x5a3813), lang === "zh" ? _0x324110(882) : "— stopped —");
    }
  });
});
$(_0x3ef6c5(700))[_0x54cfa6(2875)](_0x54cfa6(3229), _0x214acb => {
  const _0x330e98 = {
    _0x50f5e9: 261,
    _0x547716: 1600,
    _0x446584: 982
  };
  const _0x6f5db2 = _0x3ef6c5;
  const _0x790fc9 = _0x3ef6c5;
  if (_0x214acb[_0x6f5db2(_0x330e98._0x50f5e9)] === _0x6f5db2(1773) && !_0x214acb[_0x6f5db2(_0x330e98._0x547716)]) {
    _0x214acb[_0x6f5db2(_0x330e98._0x446584)]();
    $(_0x790fc9(874))[_0x6f5db2(844)]();
  }
});
$(_0x54cfa6(770))[_0x3ef6c5(2875)](_0x54cfa6(844), () => {
  const _0x336014 = {
    _0x14ed47: 419,
    _0xac2d55: 2058
  };
  const _0x3f1f99 = _0x54cfa6;
  const _0xaba2ca = _0x54cfa6;
  state.at[_0x3f1f99(_0x336014._0x14ed47)] = true;
  run(_0xaba2ca(_0x336014._0xac2d55));
});
$(_0x3ef6c5(409)).addEventListener("click", () => {
  const _0x2ab31d = {
    _0x4cacaa: 1113,
    _0x3d4940: 656
  };
  const _0x320071 = {
    _0xbbc5ea: 1169,
    _0x1cb632: 625,
    _0x33e2b8: 2196,
    _0x29b2f5: 2195,
    _0x44aead: 419,
    _0x15fc05: 2334,
    _0x21bbbc: 1009,
    _0x12bbe9: 2735,
    _0x514650: 1339,
    _0x1bda85: 1415,
    _0x5a4e99: 1884,
    _0x3ac6c0: 2154,
    _0x48974d: 796,
    _0x17fa9d: 2103
  };
  const _0x43e9eb = _0x54cfa6;
  const _0x128148 = _0x54cfa6;
  const _0x495e45 = state.at[_0x43e9eb(1878)][_0x43e9eb(_0x2ab31d._0x4cacaa)](_0x3b10bc => (_0x3b10bc[_0x128148(2916)] || "")[_0x128148(2334)]());
  if (!_0x495e45[_0x128148(625)]) {
    toast(lang === "zh" ? "请先添加至少一个步骤" : _0x43e9eb(3116), _0x128148(_0x2ab31d._0x3d4940));
    return;
  }
  atStart(async () => {
    const _0x506533 = _0x43e9eb;
    const _0x4915c1 = _0x43e9eb;
    atChatAdd(_0x506533(_0x320071._0xbbc5ea), lang === "zh" ? "— 开始执行 " + _0x495e45[_0x506533(_0x320071._0x1cb632)] + " 个步骤 —" : _0x4915c1(_0x320071._0x33e2b8) + _0x495e45.length + _0x506533(_0x320071._0x29b2f5));
    let _0x4e272b = 0;
    for (const _0x286b2b of state.at[_0x4915c1(1878)]) {
      if (state.at[_0x4915c1(_0x320071._0x44aead)]) {
        break;
      }
      const _0x4990ff = (_0x286b2b.text || "")[_0x4915c1(_0x320071._0x15fc05)]();
      if (!_0x4990ff) {
        continue;
      }
      _0x4e272b++;
      setStepStatus(_0x286b2b.el, _0x506533(476));
      _0x286b2b.el[_0x4915c1(2339)]({
        block: "nearest",
        behavior: _0x4915c1(1300)
      });
      atChatAdd(_0x4915c1(_0x320071._0x21bbbc), "【" + (lang === "zh" ? "步骤" : _0x4915c1(_0x320071._0x12bbe9)) + " " + _0x4e272b + "】" + _0x4990ff);
      const _0x2b5783 = await atRunGoal(_0x4990ff);
      _0x286b2b.status = _0x2b5783 === _0x506533(_0x320071._0x514650) ? _0x506533(_0x320071._0x514650) : "fail";
      setStepStatus(_0x286b2b.el, _0x286b2b[_0x4915c1(_0x320071._0x1bda85)]);
      if (_0x2b5783 === _0x4915c1(_0x320071._0x5a4e99)) {
        break;
      }
      if (_0x2b5783 !== "done") {
        atChatAdd(_0x4915c1(1169), lang === "zh" ? _0x506533(1810) + _0x4e272b + _0x506533(_0x320071._0x3ac6c0) + _0x2b5783 + _0x506533(1081) : _0x506533(1181) + _0x4e272b + _0x506533(910) + _0x2b5783 + _0x506533(_0x320071._0x48974d));
        break;
      }
      await atSleep(600);
    }
    atChatAdd(_0x4915c1(1169), state.at[_0x506533(_0x320071._0x44aead)] ? lang === "zh" ? _0x506533(882) : "— stopped —" : lang === "zh" ? _0x506533(_0x320071._0x17fa9d) : "— all steps finished —");
  });
});
$("#btnAtAbortAll").addEventListener(_0x3ef6c5(844), () => {
  const _0x5c91d4 = {
    _0xa0ea4b: 419
  };
  const _0x3e15b4 = _0x54cfa6;
  const _0x2998c = _0x54cfa6;
  state.at[_0x3e15b4(_0x5c91d4._0xa0ea4b)] = true;
  run(_0x3e15b4(2058));
});
async function atSweepScanBands(_0x33d858) {
  const _0x178b76 = {
    _0xd6336d: 1203,
    _0x90ac61: 2751,
    _0x2866aa: 1156,
    _0x43e57e: 421,
    _0x1b29aa: 3141,
    _0x49b7bb: 1920,
    _0x7378b: 1579,
    _0x57f516: 625,
    _0x3421d6: 916
  };
  const _0x3e979f = {
    _0xa538b5: 1437,
    _0x54a008: 2312,
    _0x11b6e6: 2945,
    _0x3af174: 2751,
    _0x2d0fa3: 2945
  };
  const _0x5ad837 = {
    _0xb91810: 2312,
    _0x324d93: 1811,
    _0x5e2169: 2094,
    _0x468ae3: 1113,
    _0x4bf836: 1885,
    _0xbf3296: 625,
    _0x478308: 401,
    _0x421931: 2042,
    _0x4ac1e8: 751,
    _0x34c938: 2293,
    _0x53fe72: 2320,
    _0x93968f: 2551,
    _0xfc79d2: 752,
    _0x30a058: 1096,
    _0x136e2f: 249,
    _0x173f75: 1113,
    _0x4e97d4: 3141,
    _0x5cbebd: 656,
    _0x18e5bc: 792,
    _0x1fc952: 314,
    _0x4272f8: 973
  };
  const _0x2f1ca3 = _0x3ef6c5;
  const _0x1778c4 = _0x3ef6c5;
  const _0x2a7a3c = state[_0x2f1ca3(2220)];
  const _0x27d827 = state[_0x1778c4(1749)];
  const _0x369159 = 1.5;
  const _0x4a8b30 = 540;
  const _0xa1302f = [{
    y0: 0,
    y1: Math.min(_0x27d827, _0x4a8b30)
  }, {
    y0: Math[_0x1778c4(_0x178b76._0xd6336d)](0, Math[_0x1778c4(_0x178b76._0x90ac61)](210, _0x27d827 - _0x4a8b30)),
    y1: Math[_0x1778c4(_0x178b76._0x90ac61)](_0x27d827, 210 + _0x4a8b30)
  }, {
    y0: Math[_0x2f1ca3(_0x178b76._0xd6336d)](0, _0x27d827 - _0x4a8b30),
    y1: _0x27d827
  }];
  const _0x2644f5 = document[_0x2f1ca3(_0x178b76._0x2866aa)](_0x1778c4(2359));
  _0x2644f5.width = _0x33d858[_0x1778c4(1906)];
  _0x2644f5.height = _0x33d858[_0x2f1ca3(757)];
  _0x2644f5[_0x2f1ca3(1509)]("2d")[_0x2f1ca3(676)](atSharpen(_0x33d858), 0, 0);
  const _0x11ef28 = async (_0x2f568e, _0x255c7e) => {
    const _0x2dc40a = _0x2f1ca3;
    const _0x19f921 = _0x2f1ca3;
    const _0x3f722d = Math[_0x2dc40a(_0x5ad837._0xb91810)](_0x2a7a3c * _0x369159);
    const _0xa1bed2 = Math[_0x19f921(2312)]((_0x2f568e.y1 - _0x2f568e.y0) * _0x369159);
    const _0x1fda95 = document[_0x2dc40a(1156)]("canvas");
    _0x1fda95[_0x19f921(1906)] = _0x3f722d;
    _0x1fda95.height = _0xa1bed2;
    const _0x39d8b0 = _0x1fda95.getContext("2d");
    _0x39d8b0[_0x2dc40a(_0x5ad837._0x324d93)] = true;
    _0x39d8b0[_0x2dc40a(_0x5ad837._0x5e2169)] = _0x2dc40a(1691);
    _0x39d8b0[_0x19f921(1113)] = _0x19f921(1256);
    _0x39d8b0[_0x2dc40a(1313)](_0x2644f5, 0, _0x2f568e.y0, _0x2a7a3c, _0x2f568e.y1 - _0x2f568e.y0, 0, 0, _0x3f722d, _0xa1bed2);
    _0x39d8b0[_0x19f921(_0x5ad837._0x468ae3)] = _0x19f921(_0x5ad837._0x4bf836);
    const _0x73764e = aiNormCoords();
    atDrawGrid(_0x39d8b0, _0x3f722d, _0xa1bed2, _0x73764e);
    const _0x23997c = _0x255c7e === 0 ? _0x2dc40a(520) : _0x255c7e === _0xa1302f[_0x2dc40a(_0x5ad837._0xbf3296)] - 1 ? _0x19f921(2669) : "";
    const _0x593fcc = _0x73764e ? _0x2dc40a(_0x5ad837._0x478308) : _0x2dc40a(_0x5ad837._0x421931) + _0x3f722d + _0x2dc40a(_0x5ad837._0x4ac1e8) + _0xa1bed2 + _0x2dc40a(504);
    const _0x5d7295 = _0x73764e ? _0x2dc40a(_0x5ad837._0x34c938) : _0x2dc40a(_0x5ad837._0x53fe72);
    const _0xcc5cca = _0x73764e ? "" : _0x2dc40a(830);
    const _0x3f192e = _0x19f921(1789) + _0x3f722d + "×" + _0xa1bed2 + _0x2dc40a(352) + _0x593fcc + _0x2dc40a(2241) + _0x23997c + "\nANTI-HALLUCINATION RULES (violating any of these makes the result useless):\n1. A band may contain ZERO app icons (wallpaper / clock widget / search bar only). In that case return \"elements\":[] — an empty array is a CORRECT answer. NEVER invent app names that are not printed on screen.\n2. Only report an icon if you can read its printed text label. No readable label = do not report it.\n" + _0xcc5cca + _0x5d7295 + _0x2dc40a(_0x5ad837._0x93968f);
    try {
      const _0x35be11 = _0x1fda95[_0x2dc40a(2068)]("image/jpeg", 0.85);
      const _0x3b82ae = await atCallGemini(_0x3f192e, _0x35be11, 1, 60000);
      const _0x2fb5d7 = Array[_0x19f921(_0x5ad837._0xfc79d2)](_0x3b82ae && _0x3b82ae[_0x2dc40a(1258)]) ? _0x3b82ae.elements : [];
      logLine("info", _0x2dc40a(_0x5ad837._0x30a058) + (_0x255c7e + 1) + _0x19f921(536) + _0x2f568e.y0 + "-" + _0x2f568e.y1 + _0x19f921(2125) + _0x2fb5d7.length + _0x19f921(916));
      if (_0x73764e) {
        await atQdbg(_0x2dc40a(_0x5ad837._0x136e2f) + (_0x255c7e + 1) + "_y" + _0x2f568e.y0 + "-" + _0x2f568e.y1, _0x35be11, {
          raw: _0x2fb5d7
        });
      }
      let _0x43a0b2 = _0x2fb5d7[_0x19f921(1113)](_0x1c2e8b => _0x1c2e8b && _0x1c2e8b[_0x19f921(3197)]).map(_0xe37259 => ({
        label: String(_0xe37259[_0x19f921(3197)]),
        type: _0xe37259[_0x19f921(699)] || _0x2dc40a(2420),
        conf: +(_0xe37259[_0x2dc40a(2945)] || 1) || 1,
        x: _0x73764e ? aiMpx(+_0xe37259.x, _0x2a7a3c) : (+_0xe37259.x || 0) / _0x369159,
        y: _0x73764e ? _0x2f568e.y0 + aiMpx(+_0xe37259.y, _0x2f568e.y1 - _0x2f568e.y0) : _0x2f568e.y0 + (+_0xe37259.y || 0) / _0x369159
      }));
      if (_0x73764e) {
        const _0x1a23e0 = _0x2f568e.y1 - _0x2f568e.y0;
        _0x43a0b2 = _0x43a0b2[_0x19f921(_0x5ad837._0x173f75)](_0x3f5fd4 => _0x3f5fd4.x >= 0 && _0x3f5fd4.x <= _0x2a7a3c + 8 && _0x3f5fd4.y >= _0x2f568e.y0 - 8 && _0x3f5fd4.y <= _0x2f568e.y0 + _0x1a23e0 + 8);
        _0x43a0b2.sort((_0x4cdb36, _0x4e2313) => _0x4e2313[_0x2dc40a(2945)] - _0x4cdb36[_0x19f921(2945)]);
        const _0x406ed2 = [];
        _0x43a0b2[_0x2dc40a(_0x5ad837._0x4e97d4)](_0x2f5fbf => {
          const _0xa573b3 = _0x2dc40a;
          const _0x22b42f = _0x2dc40a;
          if (_0x406ed2[_0xa573b3(1820)](_0xca950c => Math[_0x22b42f(834)](_0xca950c.x - _0x2f5fbf.x, _0xca950c.y - _0x2f5fbf.y) < 26)) {
            return;
          }
          _0x406ed2[_0xa573b3(2456)](_0x2f5fbf);
        });
        if (_0x406ed2[_0x19f921(625)] > 25) {
          logLine(_0x2dc40a(_0x5ad837._0x5cbebd), _0x2dc40a(1096) + (_0x255c7e + 1) + " 千问返回 " + _0x406ed2[_0x19f921(625)] + " 个元素（疑似幻觉），封顶 25");
        }
        _0x43a0b2 = _0x406ed2[_0x19f921(_0x5ad837._0x18e5bc)](0, 25);
        await atQdbg(_0x2dc40a(_0x5ad837._0x136e2f) + (_0x255c7e + 1) + "_mapped", null, {
          band: [_0x2f568e.y0, _0x2f568e.y1],
          pts: _0x43a0b2[_0x19f921(1221)](_0x520ca9 => _0x520ca9.label + "@" + Math[_0x19f921(2312)](_0x520ca9.x) + "," + Math[_0x2dc40a(2312)](_0x520ca9.y))
        });
      }
      return {
        screen: _0x3b82ae && _0x3b82ae[_0x19f921(_0x5ad837._0x1fc952)] || "",
        pts: _0x43a0b2
      };
    } catch (_0x28ed7d) {
      logLine(_0x19f921(656), _0x19f921(1096) + (_0x255c7e + 1) + _0x2dc40a(_0x5ad837._0x4272f8) + _0x28ed7d.message);
      return {
        screen: "",
        pts: []
      };
    }
  };
  const _0x361451 = await Promise[_0x2f1ca3(3171)](_0xa1302f.map(_0x11ef28));
  const _0x5c5295 = [];
  _0x361451[_0x2f1ca3(_0x178b76._0x43e57e)](_0x1024ed => _0x1024ed[_0x1778c4(2152)])[_0x1778c4(_0x178b76._0x1b29aa)](_0x94c6eb => {
    const _0x316500 = _0x2f1ca3;
    const _0x542a6c = _0x2f1ca3;
    const _0x1bf2f8 = _0x5c5295[_0x316500(_0x3e979f._0xa538b5)](_0x2d33ff => (_0x2d33ff[_0x542a6c(3197)] === _0x94c6eb[_0x542a6c(3197)] || _0x2d33ff[_0x542a6c(3197)][_0x542a6c(340)](_0x94c6eb.label) || _0x94c6eb[_0x316500(3197)][_0x542a6c(340)](_0x2d33ff[_0x316500(3197)])) && Math[_0x316500(834)](_0x2d33ff.x - _0x94c6eb.x, _0x2d33ff.y - _0x94c6eb.y) < 80);
    if (!_0x1bf2f8) {
      _0x5c5295.push(_0x94c6eb);
      return;
    }
    _0x1bf2f8.x = Math.round((_0x1bf2f8.x + _0x94c6eb.x) / 2);
    _0x1bf2f8.y = Math[_0x316500(_0x3e979f._0x54a008)]((_0x1bf2f8.y + _0x94c6eb.y) / 2);
    _0x1bf2f8[_0x316500(_0x3e979f._0x11b6e6)] = Math[_0x316500(_0x3e979f._0x3af174)](_0x1bf2f8[_0x542a6c(_0x3e979f._0x2d0fa3)], _0x94c6eb[_0x316500(_0x3e979f._0x2d0fa3)]);
  });
  logLine(_0x2f1ca3(_0x178b76._0x49b7bb), "[AI-Task] 条带扫描合并: " + _0x361451[_0x1778c4(1221)](_0x3ca361 => _0x3ca361.pts[_0x2f1ca3(625)])[_0x2f1ca3(_0x178b76._0x7378b)]("+") + _0x2f1ca3(1633) + _0x5c5295[_0x1778c4(_0x178b76._0x57f516)] + _0x1778c4(_0x178b76._0x3421d6));
  return {
    screen: _0x361451[0][_0x1778c4(314)] || _0x361451[1] && _0x361451[1][_0x2f1ca3(314)] || "",
    elements: _0x5c5295
  };
}
async function atBuildInspectTable(_0x1df22f) {
  const _0x1bebcf = {
    _0x23582f: 314,
    _0x359477: 1025,
    _0x475dfb: 2190,
    _0x67f15a: 2456,
    _0x412cad: 547,
    _0xceacc2: 2741,
    _0x1f57f9: 3197,
    _0xeb4b5: 3197,
    _0x37e094: 1871,
    _0x19b960: 2312,
    _0x14e75b: 2312,
    _0x4864fc: 3197,
    _0x9d3fe5: 752,
    _0x20a48: 1113,
    _0x35882d: 625,
    _0x1b0c5d: 1579,
    _0x2bb7a8: 656,
    _0x176acd: 2713
  };
  const _0x15e90e = {
    _0x3fd37a: 752,
    _0x4ba708: 625,
    _0x21e315: 3197
  };
  const _0x430cf9 = _0x3ef6c5;
  const _0x524439 = _0x3ef6c5;
  const _0x287933 = await atSweepScanBands(_0x1df22f);
  const _0x22285e = {
    screen: _0x287933[_0x430cf9(_0x1bebcf._0x23582f)]
  };
  let _0x10b798 = _0x287933[_0x524439(1258)];
  const _0x44db10 = state[_0x430cf9(1025)] && state[_0x430cf9(_0x1bebcf._0x359477)][_0x524439(_0x1bebcf._0x475dfb)];
  let _0x39f578 = _0x10b798[_0x524439(1113)](_0xe4b88c => {
    const _0xde73db = _0x524439;
    const _0x529dbb = _0x524439;
    if (Array[_0xde73db(_0x15e90e._0x3fd37a)](_0x44db10) && _0x44db10[_0xde73db(_0x15e90e._0x4ba708)] === 4 && _0xe4b88c.y < _0x44db10[1] + 26) {
      return false;
    }
    if (/周[一二三四五六日天]|\d{1,2}月\d{1,2}日/[_0x529dbb(547)](_0xe4b88c[_0x529dbb(_0x15e90e._0x21e315)] || "")) {
      return false;
    }
    return true;
  });
  {
    const _0x52c05a = [];
    for (const _0x377bb4 of _0x39f578) {
      const _0x180f35 = _0x52c05a.find(_0x5f4691 => Math[_0x524439(834)](_0x5f4691.x - _0x377bb4.x, _0x5f4691.y - _0x377bb4.y) < 34);
      if (!_0x180f35) {
        _0x52c05a[_0x430cf9(_0x1bebcf._0x67f15a)](_0x377bb4);
        continue;
      }
      const _0x3974c5 = /^[a-zA-Z]$/[_0x430cf9(_0x1bebcf._0x412cad)](_0x180f35[_0x524439(3197)] || "") && !/^[a-zA-Z]$/[_0x524439(_0x1bebcf._0x412cad)](_0x377bb4[_0x524439(3197)] || "") || (+(_0x377bb4[_0x524439(2945)] || 0) || 0) > (+(_0x180f35.conf || 0) || 0) && !/^[a-zA-Z]$/[_0x430cf9(547)](_0x377bb4[_0x430cf9(3197)] || "");
      if (_0x3974c5) {
        _0x52c05a[_0x524439(_0x1bebcf._0xceacc2)](_0x52c05a.indexOf(_0x180f35), 1, _0x377bb4);
      }
      logLine(_0x524439(656), _0x524439(1430) + _0x377bb4[_0x430cf9(_0x1bebcf._0x1f57f9)] + "\" 与 \"" + _0x180f35[_0x524439(_0x1bebcf._0xeb4b5)] + _0x430cf9(_0x1bebcf._0x37e094) + Math[_0x524439(_0x1bebcf._0x19b960)](_0x377bb4.x) + "," + Math[_0x430cf9(_0x1bebcf._0x14e75b)](_0x377bb4.y) + _0x524439(2485) + (_0x3974c5 ? _0x180f35[_0x524439(_0x1bebcf._0x4864fc)] : _0x377bb4[_0x430cf9(_0x1bebcf._0xeb4b5)]) + "\"");
    }
    _0x39f578 = _0x52c05a;
  }
  if (_0x39f578[_0x430cf9(625)] >= 2) {
    _0x39f578 = await atRefineInspectRows(_0x1df22f, _0x39f578);
  }
  let _0x401601 = [];
  if (Array[_0x524439(_0x1bebcf._0x9d3fe5)](_0x44db10) && _0x44db10.length === 4 && _0x44db10[2] > _0x44db10[0] && _0x44db10[3] > _0x44db10[1]) {
    const _0x1ba497 = 45;
    const _0x10c468 = _0x39f578[_0x524439(_0x1bebcf._0x20a48)](_0xe57cfc => {
      const _0x39292b = _0xe57cfc.x >= _0x44db10[0] - _0x1ba497 && _0xe57cfc.x <= _0x44db10[2] + _0x1ba497 && _0xe57cfc.y >= _0x44db10[1] - _0x1ba497 && _0xe57cfc.y <= _0x44db10[3] + _0x1ba497;
      if (!_0x39292b) {
        _0x401601.push(_0xe57cfc);
      }
      return _0x39292b;
    });
    _0x39f578 = _0x10c468;
    if (_0x401601[_0x430cf9(_0x1bebcf._0x35882d)]) {
      const _0x35b32c = _0x401601[_0x430cf9(1221)](_0x5b2c4b => _0x5b2c4b[_0x524439(3197)] || "?")[_0x524439(_0x1bebcf._0x1b0c5d)]("、");
      logLine(_0x430cf9(_0x1bebcf._0x2bb7a8), _0x524439(1182) + _0x401601[_0x430cf9(625)] + _0x430cf9(_0x1bebcf._0x176acd) + _0x35b32c + _0x524439(2544));
    }
  }
  _0x39f578 = _0x39f578[_0x430cf9(1113)](_0x28823c => Number.isFinite(_0x28823c.x) && Number[_0x524439(800)](_0x28823c.y));
  if (aiNormCoords()) {
    await atQdbg(_0x430cf9(3073), null, {
      els: _0x39f578[_0x524439(1221)](_0x9af333 => (_0x9af333[_0x430cf9(3197)] || "?") + "@" + Math[_0x430cf9(2312)](_0x9af333.x) + "," + Math.round(_0x9af333.y) + (_0x9af333[_0x430cf9(3112)] ? "?" : ""))
    });
  }
  return {
    screen: _0x22285e && _0x22285e[_0x524439(314)] || "",
    elements: _0x39f578,
    oobCount: _0x401601[_0x430cf9(625)]
  };
}
async function atInspect() {
  const _0x4cf0d2 = {
    _0x2f92ee: 1383,
    _0x490556: 656,
    _0x938de2: 1952,
    _0x1b4bf1: 2649,
    _0x42b2c3: 473,
    _0x294052: 2308,
    _0x2a96e4: 3113,
    _0x2089b8: 2222,
    _0x35f2de: 1169,
    _0x304f08: 1283,
    _0x134b2d: 1258,
    _0x316368: 683,
    _0x1279ae: 1221,
    _0x403592: 314,
    _0x13dfa5: 245,
    _0x2c807b: 340,
    _0x545c3e: 2752,
    _0xf3c947: 484,
    _0x47c02b: 314,
    _0x3e1be9: 1579,
    _0x30ea63: 314,
    _0x47f6a4: 1660,
    _0x2b7f60: 274,
    _0x1e5f11: 1644,
    _0x39d067: 392,
    _0x44f168: 2817,
    _0x4abb6e: 1962,
    _0x1bc95f: 2724,
    _0x2d5ba1: 2308
  };
  const _0x53f58f = _0x54cfa6;
  const _0x60a4a2 = _0x54cfa6;
  if (state.at[_0x53f58f(476)]) {
    return;
  }
  if (!aiCur().apiKey) {
    toast(lang === "zh" ? _0x53f58f(_0x4cf0d2._0x2f92ee) : "Pick a provider and set its API key in AI Config", _0x53f58f(_0x4cf0d2._0x490556), 4000);
    return;
  }
  if (!state[_0x60a4a2(_0x4cf0d2._0x938de2)]) {
    toast(lang === "zh" ? _0x60a4a2(_0x4cf0d2._0x1b4bf1) : _0x53f58f(_0x4cf0d2._0x42b2c3), _0x60a4a2(_0x4cf0d2._0x490556));
    return;
  }
  const _0x2043e8 = $(_0x60a4a2(1020));
  _0x2043e8[_0x60a4a2(_0x4cf0d2._0x294052)] = true;
  try {
    atChatAdd(_0x60a4a2(1169), lang === "zh" ? _0x53f58f(_0x4cf0d2._0x2a96e4) : _0x53f58f(2129));
    const _0x384ca2 = await atWaitStable();
    if (!_0x384ca2) {
      atChatAdd("ai", lang === "zh" ? _0x53f58f(_0x4cf0d2._0x2089b8) : "no frame", "fail");
      return;
    }
    const _0x24e01a = await atBuildInspectTable(_0x384ca2);
    const _0x253ddd = mkGetFrameData();
    const _0x119c3d = _0x253ddd ? atFrameDiff(_0x384ca2, _0x253ddd) > 5 : false;
    if (_0x119c3d) {
      atChatAdd(_0x60a4a2(_0x4cf0d2._0x35f2de), lang === "zh" ? "⚠️ 识别期间画面发生了变化，以下元素坐标对应的是识别时的画面，可能与当前画面不匹配。" : _0x53f58f(_0x4cf0d2._0x304f08));
    }
    const _0x37fd16 = _0x24e01a[_0x53f58f(_0x4cf0d2._0x134b2d)];
    const _0x18f59e = {
      screen: _0x24e01a[_0x53f58f(314)]
    };
    state[_0x53f58f(_0x4cf0d2._0x316368)] = _0x37fd16[_0x53f58f(_0x4cf0d2._0x1279ae)]((_0x3bb18c, _0x2b89dc) => ({
      n: _0x2b89dc + 1,
      x: atClamp(_0x3bb18c.x, state[_0x60a4a2(2220)]),
      y: atClamp(_0x3bb18c.y, state[_0x53f58f(1749)]),
      label: _0x3bb18c.label || "",
      until: Date[_0x53f58f(2878)]() + 30000
    }));
    if (!_0x37fd16.length) {
      const _0x4f649a = (_0x18f59e && _0x18f59e[_0x53f58f(_0x4cf0d2._0x403592)] ? String(_0x18f59e[_0x53f58f(_0x4cf0d2._0x403592)]) : "")[_0x53f58f(_0x4cf0d2._0x13dfa5)]();
      if (_0x4f649a[_0x60a4a2(_0x4cf0d2._0x2c807b)](_0x60a4a2(1885)) || _0x4f649a.includes(_0x53f58f(1440)) || _0x4f649a[_0x53f58f(340)](_0x53f58f(_0x4cf0d2._0x545c3e)) || _0x4f649a[_0x60a4a2(340)]("off")) {
        atChatAdd("sys", lang === "zh" ? _0x60a4a2(_0x4cf0d2._0xf3c947) : _0x60a4a2(1231));
      } else {
        atChatAdd("ai", _0x18f59e && _0x18f59e[_0x60a4a2(_0x4cf0d2._0x403592)] ? _0x18f59e.screen : lang === "zh" ? "未识别到可点元素。" : _0x53f58f(2876), "fail");
      }
      return;
    }
    const _0xdb3cd9 = (_0x18f59e[_0x60a4a2(_0x4cf0d2._0x47c02b)] ? _0x18f59e.screen + "\n" : "") + _0x37fd16[_0x53f58f(1221)]((_0x484b04, _0x4953e4) => _0x4953e4 + 1 + ". " + (_0x484b04[_0x60a4a2(3197)] || "?") + " (" + (_0x484b04[_0x60a4a2(699)] || "") + ", " + Math[_0x53f58f(2312)](_0x484b04.x) + "," + Math[_0x60a4a2(2312)](_0x484b04.y) + (_0x484b04[_0x53f58f(2945)] != null ? ", " + Number(_0x484b04[_0x60a4a2(2945)]).toFixed(2) : "") + ")")[_0x53f58f(_0x4cf0d2._0x3e1be9)]("\n");
    atChatAdd("ai", _0xdb3cd9);
    logLine("ok", "[AI-Task] inspect: " + (_0x18f59e[_0x60a4a2(_0x4cf0d2._0x30ea63)] || "") + _0x60a4a2(_0x4cf0d2._0x47f6a4) + _0x37fd16.length + _0x53f58f(2522) + _0x24e01a[_0x53f58f(_0x4cf0d2._0x2b7f60)] + _0x60a4a2(_0x4cf0d2._0x1e5f11));
  } catch (_0x51bde7) {
    const _0x2a6c65 = /timed out/i[_0x53f58f(547)](_0x51bde7[_0x60a4a2(1665)] || "");
    atChatAdd("ai", (lang === "zh" ? _0x53f58f(_0x4cf0d2._0x39d067) : _0x53f58f(_0x4cf0d2._0x44f168)) + _0x51bde7.message + (_0x2a6c65 ? lang === "zh" ? _0x60a4a2(_0x4cf0d2._0x4abb6e) : _0x60a4a2(_0x4cf0d2._0x1bc95f) : ""), "fail");
  } finally {
    _0x2043e8[_0x60a4a2(_0x4cf0d2._0x2d5ba1)] = false;
  }
}
$(_0x54cfa6(1020))[_0x3ef6c5(2875)]("click", atInspect);
const atCanvasEl = $(_0x54cfa6(2719));
if (atCanvasEl) {
  const atEvt = _0x9f67ff => {
    const _0x2bc06f = {
      _0x58010f: 514,
      _0x3ae0b7: 1906,
      _0x4f9920: 1906,
      _0x33a1b6: 2312,
      _0x2539a1: 1301
    };
    const _0x4eedcd = _0x54cfa6;
    const _0x270e65 = _0x54cfa6;
    const _0x281023 = atCanvasEl.getBoundingClientRect();
    return {
      x: Math[_0x4eedcd(2312)]((_0x9f67ff[_0x270e65(_0x2bc06f._0x58010f)] - _0x281023[_0x4eedcd(2192)]) / _0x281023[_0x4eedcd(_0x2bc06f._0x3ae0b7)] * atCanvasEl[_0x4eedcd(_0x2bc06f._0x4f9920)]),
      y: Math[_0x270e65(_0x2bc06f._0x33a1b6)]((_0x9f67ff[_0x4eedcd(1785)] - _0x281023[_0x270e65(_0x2bc06f._0x2539a1)]) / _0x281023.height * atCanvasEl.height)
    };
  };
  const atSwpDist = 12;
  let atDown = null;
  atCanvasEl[_0x54cfa6(2875)]("pointermove", _0xac6b3d => {
    const _0x2c1caa = {
      _0x5a2a31: 3105,
      _0xb15775: 3089,
      _0xe76edf: 2880,
      _0x24e904: 834
    };
    const _0x87d433 = _0x3ef6c5;
    const _0x1e43be = _0x3ef6c5;
    const _0x1dedb4 = atEvt(_0xac6b3d);
    const _0x857774 = $(_0x87d433(_0x2c1caa._0x5a2a31));
    if (_0x857774) {
      _0x857774[_0x1e43be(_0x2c1caa._0xb15775)] = "PX: (" + _0x1dedb4.x + ", " + _0x1dedb4.y + ")";
    }
    if (atDown) {
      atDown.cur = _0x1dedb4;
      atDown[_0x87d433(2880)] = atDown[_0x1e43be(_0x2c1caa._0xe76edf)] || Math[_0x1e43be(_0x2c1caa._0x24e904)](_0x1dedb4.x - atDown.x, _0x1dedb4.y - atDown.y) > atSwpDist;
    }
  });
  atCanvasEl.addEventListener(_0x3ef6c5(2240), () => {
    const _0x258d43 = {
      _0x5b223f: 3105,
      _0x1f400d: 3089
    };
    const _0x4c2b65 = _0x54cfa6;
    const _0x2688b7 = _0x54cfa6;
    const _0x710ffe = $(_0x4c2b65(_0x258d43._0x5b223f));
    if (_0x710ffe) {
      _0x710ffe[_0x4c2b65(_0x258d43._0x1f400d)] = _0x4c2b65(3234);
    }
  });
  atCanvasEl.addEventListener(_0x3ef6c5(3029), _0x3ea9f4 => {
    const _0x57584a = {
      _0x3d248b: 1600,
      _0x3d3ed8: 1113,
      _0x20e846: 3141,
      _0x4ddad6: 1169,
      _0x4ebf3c: 230,
      _0x957cc3: 1204,
      _0x4056fc: 3197,
      _0x484d49: 1026,
      _0x2daeca: 2028,
      _0x1b571d: 2497,
      _0x407ba9: 2312,
      _0x1b08d8: 2185,
      _0x116da6: 339,
      _0x34f7f3: 379
    };
    const _0x155902 = {
      _0x2e5b1f: 834
    };
    const _0x5bb751 = _0x54cfa6;
    const _0x5ab436 = _0x54cfa6;
    if (_0x3ea9f4[_0x5bb751(2635)] !== 0) {
      return;
    }
    if (!requireConnected()) {
      return;
    }
    if (state.at[_0x5ab436(476)]) {
      toast(lang === "zh" ? _0x5ab436(2744) : "AI running — stop first", "warn");
      return;
    }
    const _0x23de51 = atEvt(_0x3ea9f4);
    if (_0x3ea9f4[_0x5bb751(_0x57584a._0x3d248b)]) {
      const _0xca7ad7 = (state.atMarkers || [])[_0x5bb751(_0x57584a._0x3d3ed8)](_0x5bac83 => Date[_0x5ab436(2878)]() <= _0x5bac83[_0x5ab436(548)]);
      let _0x5073c3 = null;
      let _0x28d274 = 60;
      _0xca7ad7[_0x5bb751(_0x57584a._0x20e846)](_0x1a673c => {
        const _0x396c03 = _0x5ab436;
        const _0x2ba0ea = Math[_0x396c03(_0x155902._0x2e5b1f)](_0x1a673c.x - _0x23de51.x, _0x1a673c.y - _0x23de51.y);
        if (_0x2ba0ea < _0x28d274) {
          _0x5073c3 = _0x1a673c;
          _0x28d274 = _0x2ba0ea;
        }
      });
      if (!_0x5073c3) {
        atChatAdd(_0x5ab436(_0x57584a._0x4ddad6), lang === "zh" ? _0x5bb751(_0x57584a._0x4ebf3c) : _0x5bb751(1207));
        return;
      }
      const _0x51c9d7 = atGetBias();
      const _0x48cc7d = _0x5073c3.x - _0x23de51.x;
      const _0x532879 = _0x5073c3.y - _0x23de51.y;
      const _0x1dd44f = (_0x51c9d7.n || 0) + 1;
      const _0x11bd59 = {
        dx: (_0x51c9d7.dx * (_0x1dd44f - 1) + _0x48cc7d) / _0x1dd44f,
        dy: (_0x51c9d7.dy * (_0x1dd44f - 1) + _0x532879) / _0x1dd44f,
        n: _0x1dd44f
      };
      atSetBias(_0x11bd59);
      atChatAdd(_0x5bb751(1169), lang === "zh" ? _0x5bb751(_0x57584a._0x957cc3) + _0x1dd44f + "：「" + (_0x5073c3[_0x5bb751(_0x57584a._0x4056fc)] || "#" + _0x5073c3.n) + _0x5ab436(_0x57584a._0x484d49) + (_0x48cc7d >= 0 ? "+" : "") + Math.round(_0x48cc7d) + ", " + (_0x532879 >= 0 ? "+" : "") + Math.round(_0x532879) + _0x5ab436(3226) + _0x11bd59.dx[_0x5ab436(379)](1) + ", " + _0x11bd59.dy[_0x5bb751(379)](1) + ")px，已注入 AI 提示词。" : _0x5bb751(_0x57584a._0x2daeca) + _0x1dd44f + _0x5ab436(_0x57584a._0x1b571d) + (_0x5073c3[_0x5ab436(3197)] || "#" + _0x5073c3.n) + "\" offset (" + Math[_0x5ab436(_0x57584a._0x407ba9)](_0x48cc7d) + "," + Math[_0x5bb751(2312)](_0x532879) + _0x5bb751(_0x57584a._0x1b08d8) + _0x11bd59.dx[_0x5bb751(379)](1) + "," + _0x11bd59.dy.toFixed(1) + _0x5bb751(2554));
      logLine(_0x5bb751(1920), "[AI-Task] bias sample #" + _0x1dd44f + _0x5ab436(_0x57584a._0x116da6) + _0x5073c3.x + "," + _0x5073c3.y + _0x5ab436(1499) + _0x23de51.x + "," + _0x23de51.y + ") → avg dx=" + _0x11bd59.dx[_0x5ab436(_0x57584a._0x34f7f3)](1) + _0x5ab436(1230) + _0x11bd59.dy[_0x5ab436(_0x57584a._0x34f7f3)](1));
      return;
    }
    atDown = {
      ..._0x23de51,
      ts: Date.now(),
      cur: _0x23de51,
      moved: false
    };
  });
  atCanvasEl.addEventListener(_0x3ef6c5(1265), async _0x5572bf => {
    const _0x9e173a = {
      _0x470fb2: 2429,
      _0x3e4009: 852,
      _0x3c23d5: 937,
      _0x3a546c: 2718,
      _0x5a0304: 1556,
      _0x32dff5: 1955,
      _0x366106: 1169,
      _0x520f56: 2909,
      _0x5ae2be: 379,
      _0xfab59e: 446,
      _0x13440a: 3175
    };
    const _0x27ef99 = _0x3ef6c5;
    const _0x118ced = _0x3ef6c5;
    const _0x41fa61 = atDown;
    atDown = null;
    if (!_0x41fa61 || _0x5572bf[_0x27ef99(2635)] !== 0) {
      return;
    }
    const _0x36c981 = atEvt(_0x5572bf);
    if (_0x41fa61.moved && Math[_0x118ced(834)](_0x36c981.x - _0x41fa61.x, _0x36c981.y - _0x41fa61.y) > atSwpDist) {
      const _0x2476ac = Math.max(200, Math.min(3000, Date[_0x118ced(2878)]() - _0x41fa61.ts));
      const _0x51aa5e = await run(_0x27ef99(2207), {
        sx: _0x41fa61.x,
        sy: _0x41fa61.y,
        ex: _0x36c981.x,
        ey: _0x36c981.y
      });
      atChatAdd("sys", (lang === "zh" ? _0x118ced(_0x9e173a._0x470fb2) : _0x27ef99(_0x9e173a._0x3e4009)) + " (" + _0x41fa61.x + "," + _0x41fa61.y + _0x118ced(_0x9e173a._0x3c23d5) + _0x36c981.x + "," + _0x36c981.y + ") " + _0x2476ac + _0x118ced(_0x9e173a._0x3a546c) + (_0x51aa5e === true ? "OK" : _0x51aa5e === false ? "BLOCKED" : _0x27ef99(_0x9e173a._0x5a0304)));
    } else {
      const _0x15bcc6 = await run(_0x27ef99(_0x9e173a._0x32dff5), {
        px: _0x41fa61.x,
        py: _0x41fa61.y
      });
      const [_0x48f4ff, _0x53dded] = px2mmLocal(_0x41fa61.x, _0x41fa61.y);
      atChatAdd(_0x27ef99(_0x9e173a._0x366106), (lang === "zh" ? _0x27ef99(_0x9e173a._0x520f56) : _0x118ced(2321)) + " (" + _0x41fa61.x + "," + _0x41fa61.y + _0x27ef99(3068) + _0x48f4ff[_0x118ced(_0x9e173a._0x5ae2be)](1) + "," + _0x53dded[_0x27ef99(379)](1) + ") → " + (_0x15bcc6 === true ? "OK" : _0x15bcc6 === false ? _0x27ef99(3108) : "FAIL"));
      logLine("info", _0x118ced(_0x9e173a._0xfab59e) + _0x41fa61.x + "," + _0x41fa61.y + ") mm=(" + _0x48f4ff.toFixed(1) + "," + _0x53dded[_0x27ef99(_0x9e173a._0x5ae2be)](1) + _0x27ef99(_0x9e173a._0x13440a) + (_0x15bcc6 === true ? "MOVED+touched" : _0x15bcc6 === false ? _0x27ef99(3108) : _0x27ef99(2124)));
    }
    await run(_0x27ef99(949), {});
  });
  atCanvasEl[_0x54cfa6(2875)](_0x3ef6c5(795), () => {
    atDown = null;
  });
}
(async function boot() {
  const _0x5b4e0a = {
    _0x345c66: 2276,
    _0x9ba41e: 656,
    _0x61625f: 953,
    _0x2131ee: 3093,
    _0x56f5ed: 943,
    _0x1b4ce0: 1665,
    _0x5b71ea: 1920
  };
  const _0x5e206a = _0x54cfa6;
  const _0x4bc5e7 = _0x54cfa6;
  try {
    await window[_0x5e206a(2818)][_0x5e206a(_0x5b4e0a._0x345c66)][_0x4bc5e7(1459)]("boot OK", "aitask");
  } catch (_0x3fc9aa) {
    console[_0x5e206a(_0x5b4e0a._0x9ba41e)](_0x5e206a(_0x5b4e0a._0x61625f), _0x3fc9aa.message);
  }
  applyI18n();
  bindConfirmModal();
  bindCh340Install();
  applyManualOrientation();
  applyRecordOrientation();
  updateCamControlBtns();
  aiLoadConfig();
  await refreshArms();
  await refreshService();
  refreshGlobalState();
  try {
    await refreshCameras();
    if (!state[_0x4bc5e7(_0x5b4e0a._0x2131ee)]) {
      state.camDeviceId = $(_0x5e206a(1987)).value || null;
    }
    await startCam();
  } catch (_0x429ee8) {
    logLine("warn", _0x5e206a(_0x5b4e0a._0x56f5ed) + _0x429ee8[_0x4bc5e7(_0x5b4e0a._0x1b4ce0)]);
  }
  logLine(_0x4bc5e7(_0x5b4e0a._0x5b71ea), "ArmPilot ready — lang=" + lang);
})();