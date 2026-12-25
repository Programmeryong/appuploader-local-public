# 签匣（AppUploader Local）

> 本地隐私 iOS 证书与上架助手 · 免费、零环境依赖（**闭源免费分发 · 非 Apple Inc. 官方产品**）

- **官方网站**：[https://appPush.lixinyong.com](https://appPush.lixinyong.com)
- **微软应用商店**：[Microsoft Store（推荐，无 SmartScreen 警告）](https://apps.microsoft.com/detail/9p93d2zx6dpf)
- **下载最新版**：[GitHub Releases](https://github.com/Programmeryong/appuploader-local-public/releases/latest)
- **作者**：泳猿
- **联系邮箱**：[yongyuan261210@gmail.com](mailto:yongyuan261210@gmail.com)

---

## 核心特性

- **零环境依赖**：安装包内置完整运行环境，无需安装 Go / OpenSSL / Node.js / Mac 电脑即可完成证书与描述文件申请。
- **本地隐私优先**：API 密钥、`.p8` 私钥、`.p12` 密码、`.ipa` 安装包全程留在你的电脑本机，直连 Apple 官方 REST API 与预签名上传地址，零第三方服务器。
- **团队交接加密备份**：本地 JSON 存储（Windows 支持系统 `safeStorage` 静态保护），导出支持 `scrypt + AES-256-GCM` 口令加密包与导入前冲突预览。
- **全流程闭环**：
  - **API 密钥管理**：多账号切换、连通性测试、`links.next` 全量分页
  - **证书与描述文件**：纯本地生成 RSA-2048 CSR、导出兼容 Xcode / HBuilderX / uni-app / Flutter 的 Legacy 3DES `.p12`（可选附带 WWDR 中间证书链）、PEM 与 `.mobileprovision` 管理
  - **离线签名文件诊断与过期预警**：拖入 `.p12` / `.mobileprovision` 离线校验密码、SHA-1 指纹、公私钥匹配、Bundle ID 与设备 UDID；仪表盘 30 天过期预警看板
  - **测试设备管理**：`POST /v1/devices`、UDID 格式校验、局域网扫码免服务器获取 UDID
  - **TestFlight IPA 深度预检与直传**：拖入 `.ipa` 自动检查 Bundle ID 匹配、描述文件过期与签名类型、`PrivacyInfo.xcprivacy`、`AppIcon`、`MinimumOSVersion` 与线上构建号查重；分片 MD5 校验直传、重试、取消、系统通知与提交日志
  - **双语与教程**：中英文双语界面（`中 / EN` 热切换）、内置图文教程与友好状态/类型标签映射

## 适用场景与实操指南

适合 **Windows 免 Mac / 无 OpenSSL** 开发、打包与提测的个人与团队（如 **HBuilderX / uni-app / Flutter / React Native** 开发者）：

- [Windows 免 Mac 申请 iOS 证书 (`.p12`) 与描述文件 (`.mobileprovision`) 教程](https://appPush.lixinyong.com/guides/ios-certificate-p12-mobileprovision.html)
- [Windows 上传 IPA 到 TestFlight 完整指南（免 Mac / 免 Transporter）](https://appPush.lixinyong.com/guides/upload-ipa-testflight-windows.html)
- [隐私政策与用户协议（零第三方服务器说明）](https://appPush.lixinyong.com/privacy.html)

## English Summary

**AppUploader Local** is a free, zero-dependency, local-first Windows desktop utility for Apple developers (unofficial, not affiliated with Apple Inc.). Manage App Store Connect `.p8` API keys, generate RSA-2048 CSRs and Legacy 3DES `.p12` certificates without OpenSSL, inspect `.p12` / `.mobileprovision` files offline, retrieve iOS UDIDs over LAN, and upload `.ipa` packages directly to TestFlight with MD5 chunk verification and local pre-flight checks.

## 下载与校验

- **推荐方式（Microsoft Store）**：前往 [Microsoft Store 应用页面](https://apps.microsoft.com/detail/9p93d2zx6dpf) 一键安装（自带微软商店签名，自动更新，无「未知发布者」弹窗）。
- **直接下载（GitHub Releases）**：前往 [Releases 页面](https://github.com/Programmeryong/appuploader-local-public/releases/latest) 下载对应安装包，并使用本仓库的 [`SHA256SUMS.txt`](./SHA256SUMS.txt) 校验文件完整性：

```powershell
Get-FileHash ".\AppUploader Local-1.1.1-win-x64-setup.exe" -Algorithm SHA256
```

> **仅针对 GitHub 直下 `.exe`**：由于独立安装包暂未购买商业代码签名证书，首次运行时 Windows SmartScreen 可能提示「未知发布者」，核对上方 SHA-256 一致后点击「更多信息 → 仍要运行」即可。**Microsoft Store 商店版自带微软官方签名，不会出现该提示。**

## 许可与声明

本仓库仅用于软件公开分发、更新日志、校验值与官方网站托管（**不含源码**）。安装与使用本软件即代表同意 [`EULA.txt`](./EULA.txt) 中的全部条款。

文中涉及的 “Apple”、“App Store Connect”、“TestFlight”、“iOS”、“macOS” 均为 Apple Inc. 的注册商标。

