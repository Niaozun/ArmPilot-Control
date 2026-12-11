# ArmPilot Control

> 用摄像头 + 视觉模型，让机械臂替你在真实手机上点、划、打字。
> PC-side control center for a robotic arm that operates a real Android phone — camera-driven calibration, scripted gestures and AI-agent tasks.

当前版本：**v2.1.15**　|　平台：Windows 10/11 x64　|　许可证：MIT

---

## 这是什么

ArmPilot Control 是一套运行在 Windows 上的机械臂上位机。它把「电脑摄像头看到的手机画面」和「机械臂的真实物理坐标」对齐起来，于是你可以：

- 在电脑上点击手机画面，机械臂立刻在对应位置落笔；
- 录制一段操作并无限次回放；
- 用可视化步骤或一句自然语言，让 AI 看着屏幕自己决定下一步点哪里。

适用于多机位测试、重复性 App 操作、自动化演示等场景。整机不需要 root、不需要 ADB、不需要在手机上安装任何被控端。

---

## 主要功能

| 模块 | 能力 |
|---|---|
| **设备接入** | USB 串口（CH340）连接机械臂；内置 Windows 服务一键安装；多台机械臂可各开窗口独立运行 |
| **机位标定** | 多机位增删改、图像中心 / 触控笔中心标定、可控区可视化、手机屏幕像素区框选；机位间按比例换算，一处标定处处可用 |
| **相机工作台** | 实时预览、十字线与九宫格、像素 ↔ 毫米双向换算、画面区域框选、方向切换 |
| **手动操作** | 点按、滑动（贝塞尔轨迹）、笔尖微调、坐标直达、快捷机位 |
| **键盘设置** | **支持任意手机输入法**：逐键绑定字符 / 特殊键 / 切页键，键盘区域跨机位等比换算，无需安装专用输入法（也兼容卡饭输入法） |
| **录制回放** | 录制触摸轨迹与文字输入，脚本编辑器支持增删行、调倍速、循环执行 |
| **可视化脚本（Maker）** | 12 类步骤：点击 / 滑动 / 输入 / 等待 / 条件 / 循环 / 找图 / OCR / AI 动作等，可单步调试 |
| **AI 任务** | 自然语言描述目标，视觉模型循环「截图 → 决策 → 执行」，支持多步骤任务编排 |
| **AI 供应商** | Google Gemini、阿里云百炼 Qwen-VL 双通道；API Key 仅保存在本机 |
| **OCR** | 内置 Tesseract（中 / 英），可框选区域取字用于判断与输入 |
| **其他** | 11 种界面语言、实时日志面板、配置 JSON 直编、AI 自动标定向导 |

---

## 技术栈

- **Electron 33**（main / preload / renderer 三段式，contextIsolation 开启）
- 渲染层为 `file://` 直载，无打包器：`boot.js` 按依赖顺序加载模块，统一挂在全局 `App` 命名空间
- **serialport 12** —— 串口通信与机械臂协议
- **tesseract.js 5** —— 离线 OCR
- 相机走 `getUserMedia` + Canvas 多画布渲染，坐标换算集中在一处，避免多页重复实现

```
electron-app/
├─ main.js                    # 主进程：窗口、串口、服务、AI 代理、文件读写
├─ preload.js                 # 安全桥接（window.api）
├─ src/
│  ├─ core/                   # 主进程侧：机械臂协议、贝塞尔、服务安装、配置存储
│  └─ renderer/
│     ├─ index.html           # 单页骨架（10 个页面 + 弹窗）
│     ├─ styles.css
│     └─ src/
│        ├─ boot.js           # 模块加载与启动
│        ├─ core/             # 相机 / 机位 / 键盘映射 / i18n / 日志 / AI 循环
│        └─ pages/            # dashboard manual kbconfig record maker aitask ai logs help dev
├─ build/                     # 打包与自动化验证脚本（verify-*.js）
└─ vendor/                    # 第三方运行资产（未随仓库分发，见下）
```

---

## 快速开始（源码运行）

环境：Node.js 18+、Windows 10/11 x64、一台 CH340 机械臂、一个摄像头。

```bash
git clone <your-repo-url>
cd electron-app
npm install
npm start
```

首次使用流程：

1. 插上机械臂 USB → 「设备」页刷新端口 → 连接；
2. 「相机」选择摄像头，调整角度直到能看到手机；
3. 框选手机屏幕区域 → 点按画面验证落点；
4. 保存机位；如需打字，到「键盘设置」页逐键绑定；
5. 需要自动化时，用「录制」「Maker」或「AI 任务」。

## 打包安装版

```bash
npm run dist
# 产物：dist/ArmPilot Control Setup <version>.exe
```

> 打包前请确保 `JxbService` 服务已停止、`dist/win-unpacked` 未被占用，否则会出现 `EPERM: unlink` 报错。

---

## 第三方运行资产

仓库包含 `vendor/` 下的 Windows 服务、CH340 驱动、VC++ 运行库及可选输入法 APK。它们用于安装底层服务、连接机械臂和提供可选输入法功能。

这些二进制文件由各自的第三方提供；使用和再分发时请遵循对应供应商的许可条款。本项目的 MIT 许可证不代表这些第三方文件也采用 MIT 许可证。

---

## 关于密钥与隐私

- 视觉模型的 API Key 由用户自行填写，仅保存在本机 `localStorage`，**不随安装包或仓库分发**，也不会回传到任何第三方服务器；
- 除用户配置的模型接口（`generativelanguage.googleapis.com` / `dashscope.aliyuncs.com`）外，程序不向任何外部地址发送数据；
- 机位配置、脚本、日志全部保存在本机。

---

## 免责声明

本项目仅供自有设备的自动化测试、研究与教学使用。请遵守所在地法律法规及目标平台的服务条款，不得用于刷量、欺诈、绕过风控等用途。因使用本软件产生的一切后果由使用者自行承担。

## License

MIT
