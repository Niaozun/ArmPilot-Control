/**
 * preload.js — contextIsolation bridge. Exposes a minimal, promise-based API.
 */
'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  // 应用信息（版本号）
  app: {
    info: () => ipcRenderer.invoke('app:info'),
  },

  // window controls (frameless title bar)
  win: {
    min: () => ipcRenderer.send('win:min'),
    max: () => ipcRenderer.send('win:max'),
    close: () => ipcRenderer.send('win:close'),
    // 新建连接：另开一个应用窗口（可独立连接第二台机械臂）
    new: () => ipcRenderer.invoke('win:new'),
  },

  // config storage
  config: {
    getRoot: () => ipcRenderer.invoke('config:getRoot'),
    chooseRoot: () => ipcRenderer.invoke('config:setRoot'),
  },

  // devices / service
  arms: {
    list: () => ipcRenderer.invoke('arms:list'),
  },
  service: {
    status: () => ipcRenderer.invoke('service:status'),
    install: () => ipcRenderer.invoke('service:install'),
    restart: () => ipcRenderer.invoke('service:restart'),
  },
  // CH340 串口驱动 / VC++ 运行库 / 附件目录（输入法 APK）
  driver: {
    install: () => ipcRenderer.invoke('driver:install'),
    installVC: () => ipcRenderer.invoke('driver:installVC'),
  },
  vendor: {
    open: (key) => ipcRenderer.invoke('vendor:open', key),
  },

  // 多模态大模型（主进程发起请求，绕过渲染进程 CORS：火山/通义不允许浏览器跨域直连）
  ai: {
    chat: (payload) => ipcRenderer.invoke('ai:chat', payload),
    models: (payload) => ipcRenderer.invoke('ai:models', payload),
  },

  // phone profiles
  phones: {
    list: (uniqueId) => ipcRenderer.invoke('phones:list', uniqueId),
    read: (uniqueId, slot) => ipcRenderer.invoke('phone:read', { uniqueId, slot }),
    write: (uniqueId, slot, data) => ipcRenderer.invoke('phone:write', { uniqueId, slot, data }),
    delete: (uniqueId, slot) => ipcRenderer.invoke('phone:delete', { uniqueId, slot }),
    reload: (uniqueId, slot) => ipcRenderer.invoke('phone:reload', { uniqueId, slot }),
    batchGenerate: (uniqueId, text) =>
      ipcRenderer.invoke('phones:batchGenerate', { uniqueId, text }),
  },

  // recorded tap scripts
  scripts: {
    list: (uniqueId) => ipcRenderer.invoke('scripts:list', { uniqueId }),
    read: (uniqueId, id) => ipcRenderer.invoke('script:read', { uniqueId, id }),
    write: (uniqueId, data) => ipcRenderer.invoke('script:write', { uniqueId, data }),
    rename: (uniqueId, id, name) => ipcRenderer.invoke('script:rename', { uniqueId, id, name }),
    remove: (uniqueId, id) => ipcRenderer.invoke('script:delete', { uniqueId, id }),
  },

  // arm meta (name/com/camera binding)
  armMeta: {
    read: (uniqueId) => ipcRenderer.invoke('armmeta:read', { uniqueId }),
  },

  // camera bind / unbind / rebind onto arms
  cameras: {
    bind: (uniqueId, name) => ipcRenderer.invoke('camera:bind', { uniqueId, name }),
    unbind: (uniqueId) => ipcRenderer.invoke('camera:unbind', { uniqueId }),
    swap: (uniqueId, name) => ipcRenderer.invoke('camera:swap', { uniqueId, name }),
  },

  // pen travel limit applied across all slots
  limits: {
    applyAll: (uniqueId, x, y) =>
      ipcRenderer.invoke('limits:applyAll', { uniqueId, x, y }),
  },

  // rig-level global calibration (envelope + ruler + px/mm anchor pair)
  globalCal: {
    read: (uniqueId) => ipcRenderer.invoke('global:read', { uniqueId }),
    apply: (uniqueId, g) => ipcRenderer.invoke('global:apply', { uniqueId, g }),
  },

  // snapshots
  shot: {
    save: (uniqueId, dataUrl, fileName, silent) =>
      ipcRenderer.invoke('shot:save', { uniqueId, dataUrl, fileName, silent }),
  },

  // arm connection + generic action dispatcher
  arm: {
    connect: (armMeta, slot) => ipcRenderer.invoke('arm:connect', { armMeta, slot }),
    disconnect: () => ipcRenderer.invoke('arm:disconnect'),
    call: (action, params) => ipcRenderer.invoke('arm:action', { action, params }),
  },

  // script maker OCR (tesseract.js in main process)
  ocr: {
    recognize: (imageDataUrl) => ipcRenderer.invoke('ocr:recognize', { imageDataUrl }),
  },

  app: {
    info: () => ipcRenderer.invoke('app:info'),
    // 打开帮助/反馈页的外链（主进程有域名白名单）
    openExternal: (url) => ipcRenderer.invoke('app:openExternal', url),
  },

  // debug logging → main process file
  log: {
    write: (line, tag) => ipcRenderer.invoke('log:write', { line, tag }),
  },

  // 语言编辑器：导出覆盖层 JSON（保存对话框）
  lang: {
    export: (payload) => ipcRenderer.invoke('lang:export', payload),
  },

  // engine events (log / pos)
  onArmEvent: (cb) => {
    ipcRenderer.on('arm:event', (e, payload) => cb(payload));
  },
});
