# 更新日志 (CHANGELOG)

## v1.0.0 (2026-12-23)

首个正式公开分发版本。

### 新增与亮点
- 全新 Electron 桌面架构，零 Go / OpenSSL / Node.js 环境依赖，支持 Windows x64 安装包与便携版。
- 明亮瓷白科技感 UI、自定义无边框窗口控制按钮、全新透明圆角品牌图标。
- 完整的 Apple 开发者资源管理：API 密钥、应用、Bundle ID、证书（本地 RSA-2048 CSR / `.p12` Legacy 3DES / PEM）、描述文件、测试设备（含 `POST /v1/devices` 与 UDID 格式校验）。
- 局域网直连扫码获取 iOS 设备 UDID（零第三方服务器，支持多网卡 IP 切换与一键填入添加设备）。
- TestFlight 发布闭环：本地预检（Bundle ID 匹配、内嵌描述文件过期、`get-task-allow` 调试标记）、分片 MD5 校验直传、失败指数退避重试、随时取消上传、Apple 状态查询与本地提交日志。
- 安全与团队交接：本机 `safeStorage` 静态保护、可选 `scrypt + AES-256-GCM` 加密导出备份、导入前冲突预览、`fsync` 原子写入与最多 5 份轮转备份。
- 全站中文状态/类型标签映射（悬停可查看 Apple 原始枚举值）。
- 内置离线图文使用教程（iOS `.p12`/`.mobileprovision` 申请与 API 密钥申请指南）。
- 安装程序内置《用户协议与免责声明》，需用户确认同意后方可安装。

