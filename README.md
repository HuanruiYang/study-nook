# 手边书房 · Study Nook

读完一本书，常常还记得某句话，却想不起当时为什么划线。手边书房把 **原文、批注和阅读进度** 放在同一本书下，方便写作时找回思路。

[打开网页版](https://huanruiyang.github.io/study-nook/) · [Android 构建与下载](https://github.com/HuanruiYang/study-nook/actions/workflows/build-android-apk.yml) · [反馈问题](https://github.com/HuanruiYang/study-nook/issues)

**免注册体验**　选择「游客体验」→ 打开《悉达多》→ 点击「写想法」或「记书摘」。退出体验后，示例书架上的修改会清除。

![游客模式下的聚焦页，显示阅读进度、笔记入口和最近想法](docs/focus.png)

## 从摘录到写作

以准备一次读书分享为例，先导入 Kindle 书摘，再给重点段落补上自己的解释。整理发言稿时，按书回看原文与批注，或从时间视图追踪观点的变化。

## 适用场景

- **日常阅读管理**：整理想读、在读和读过的书，记录阅读进度与起止日期。
- **学习与主题阅读**：围绕一本书持续补充摘录、批注和阶段性理解，为复习、讨论或写作积累材料。
- **Kindle 书摘整理**：把设备中的摘录集中到对应书目，方便继续补充自己的思考。
- **随手记录灵感**：在手机上记下零散想法，通过标签或关联书籍进行整理。
- **阅读回顾**：按时间回看札记，查看书目、笔记条数和字数，了解自己的阅读与记录习惯。

项目以个人书目和笔记管理为核心，目前不提供电子书全文阅读、图书下载或多人协作功能。

## 主要功能

| 功能 | 说明 |
| --- | --- |
| 个人书架 | 添加和编辑书籍，管理阅读状态、页数进度、阅读日期和标签，按书名或作者搜索 |
| 阅读札记 | 围绕读前、读中、读后留下多条记录，保留不同阶段的理解 |
| 书摘与批注 | 手动录入摘录，记录页码，并补充自己的感想 |
| Kindle 导入 | 粘贴 `My Clippings.txt` 内容，预览解析结果，匹配或新建书目，跳过重复摘录 |
| 灵感碎片 | 独立记录想法，也可以关联某本书，并添加标签 |
| 时间与统计 | 按月回看札记、查看记录分布，以及各书目的笔记条数和字数 |
| 账号与同步 | 支持邮箱密码登录；配置 Supabase 后，同一账号可在多台设备间同步 |

## 网页与 App 版本

以下状态以当前仓库实现为准。

| 版本 | 当前状态 | 使用方式 |
| --- | --- | --- |
| 网页版 | 已实现，适配电脑和手机 | 在浏览器中打开网页地址 |
| PWA 主屏幕版 | 已加入应用清单、图标与缓存支持 | 从支持的手机浏览器添加到主屏幕或安装 |
| Android App | 已有 Capacitor 工程和自动打包流程 | 下载成功构建生成的调试版 APK，自行安装测试 |
| iOS 独立 App | 尚未实现 | 当前可通过 Safari 使用网页版或添加到主屏幕 |
| 微信小程序 | 尚未实现 | 需要另行适配，不能直接使用当前网页代码运行 |

PWA 与 Android App 复用同一套网页功能。跨端同步需要各版本连接同一个 Supabase 项目，并登录同一个账号。

### 安装到手机主屏幕

1. 在手机浏览器中打开[网页版](https://huanruiyang.github.io/study-nook/)。
2. iPhone / iPad：在 Safari 中打开分享菜单，选择“添加到主屏幕”。
3. Android：在支持安装的浏览器中选择“安装应用”或“添加到主屏幕”，具体名称以浏览器显示为准。
4. 之后可从主屏幕图标进入书房。

### Android APK

1. 打开仓库的 [Build Android APK](https://github.com/HuanruiYang/study-nook/actions/workflows/build-android-apk.yml) 工作流。
2. 选择一次成功的构建，在页面底部的 **Artifacts** 中下载 `study-nook-debug-apk`（可能需要登录 GitHub）。
3. 解压得到 `app-debug.apk`，传到 Android 手机上安装。
4. 系统提示时，允许当前安装来源安装应用。

当前 APK 为**调试版**，用于个人测试，尚不是应用商店正式发布版。项目最低 Android SDK 为 24（Android 7.0）。APK 内置网页资源，界面更新需要安装新构建；网页重新部署不会自动更新已安装 APK 的界面。

## 使用方法

### 1. 进入书房

想先看看？点击「游客体验 · 免注册」，就能用示例书架试写札记、编辑书摘。修改仅保留在当前标签页，刷新后仍可继续。结束体验或关闭标签页后，记录会清除，不会转入正式账号。

云端模式下，首次使用选择“注册”，输入邮箱和至少 6 位密码；已有账号直接登录。在其他设备上使用同一账号，即可同步该账号的记录。

如果页面显示“开发预览”，表示当前使用本地演示模式：输入格式有效的邮箱及任意至少 6 位密码即可进入，此时不进行真实账号验证，也不提供云端同步。

### 2. 建立书架并记录阅读

1. 在书架中添加书籍，填写书名、作者，选择“想读”“在读”或“读过”。
2. 打开书籍详情，补充阅读进度、日期等信息。
3. 写下阅读札记，或添加书摘及自己的批注。
4. 随时在灵感页记录想法；之后可通过书架搜索、时间视图和统计页回顾。

### 3. 导入 Kindle 书摘

1. 获取 Kindle 的 `My Clippings.txt` 文件，并复制其中的文本内容。
2. 打开“导入 Kindle 书摘”，粘贴文本，点击“解析”。
3. 检查解析结果，选择要导入的书目后确认导入。
4. 系统会尝试匹配已有书目，为未匹配的书目新建记录，并跳过重复摘录。

从单本书的详情页进入导入时，粘贴的摘录会全部归入当前书籍，请仅粘贴这本书的内容。当前解析主要针对中文 Kindle 导出格式，其他语言或格式的兼容性需要进一步验证。

### 4. 管理账号与同步

在“账号”页面可以查看登录邮箱、本机记录数量，并使用“立即同步”或“退出并切换账号”。云端模式会在登录、回到页面等时机检查更新，新增和修改的记录也会尝试写入云端。

## 数据保存说明

| 模式 | 启用条件 | 数据保存位置 | 跨设备同步 |
| --- | --- | --- | --- |
| 本地演示模式 | 未配置 Supabase，或 `VITE_DEV_MODE=true` | 当前浏览器或 App 的本地存储 | 不支持 |
| 云端模式 | 正确配置 Supabase，且 `VITE_DEV_MODE=false` | 本机缓存 + Supabase 数据库 | 支持，需要联网 |

- 本地模式适合体验、展示和开发；清除浏览器站点数据或卸载 App 可能丢失本地记录。
- 云端模式的本机缓存按账号隔离；数据保存在部署者配置的 Supabase 项目中。
- 当前同步机制仍较基础，离线修改、删除和多设备同时编辑的合并处理尚不完善，不保证所有冲突都能正确恢复。重要记录建议另存备份，并在切换设备前确认同步结果。
- PWA 缓存有助于再次打开应用，但不代表所有功能都能离线使用。
- 当前尚无完整的数据导出备份界面和自助密码重置流程。

## 本地运行

开发环境可使用 Node.js 24 与 npm，与 Android 构建工作流保持一致。

```bash
git clone https://github.com/HuanruiYang/study-nook.git
cd study-nook
npm ci
npm run dev
```

打开终端显示的地址，通常为 `http://localhost:5173`。未配置 Supabase 时会自动进入本地演示模式。

```bash
npm run build    # 类型检查并生成 dist
npm run preview  # 本地预览构建结果
npm run lint     # 代码检查
```

## 配置云端存档

1. 创建 Supabase 项目，在 SQL Editor 中执行 [`supabase/schema.sql`](supabase/schema.sql)，建立数据表与行级访问策略。
2. 启用邮箱密码登录。当前注册流程按关闭邮箱确认的方式配置，具体见[邮箱密码登录配置](docs/supabase-password-login.md)。
3. 将 `.env.example` 复制为 `.env.local`，填写实际配置：

```dotenv
VITE_SUPABASE_URL=你的 Supabase 项目地址
VITE_SUPABASE_ANON_KEY=你的 Supabase anon key
VITE_DEV_MODE=false
```

4. 重启开发服务；如用于部署或 APK，需要重新构建。
5. 注册账号，添加一条记录，再在另一设备登录同一账号，确认同步结果。

`VITE_` 变量会进入前端构建产物。这里只应使用面向客户端的 Supabase anon key，访问权限由数据库行级安全策略控制；不要填入 `service_role` 等服务端密钥。`.env.local` 不应提交到仓库。

## 部署与打包

### GitHub Pages

仓库已包含 [Pages 部署工作流](.github/workflows/deploy-pages.yml)。

1. 在仓库 **Settings → Pages** 中，将部署来源设为 **GitHub Actions**。
2. 如需云端模式，在仓库 **Settings → Secrets and variables → Actions** 中添加 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`。
3. 推送到 `main` 或 `master`，或手动运行工作流。
4. 构建与部署成功后，使用 Pages 提供的网址访问。

缺少 Supabase 配置时，构建出的应用会进入本地演示模式。

### Vercel

导入仓库，按当前 Vite 项目配置使用 `npm run build` 构建、`dist` 作为输出目录；如需云端模式，在构建环境中设置上述三个环境变量。

### Android 构建

仓库已包含 [Android 打包工作流](.github/workflows/build-android-apk.yml)，可手动运行；向 `main` 推送涉及源码、资源或 Android 工程等指定路径的修改时，也会自动触发。仅修改 README 不会触发 APK 构建。

云端登录所需的两个 Supabase Repository secrets 与 Pages 部署共用。本机已配置 JDK 21 和 Android SDK 时，可执行：

```bash
npm ci
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

输出文件为 `android/app/build/outputs/apk/debug/app-debug.apk`。正式发布仍需配置 release 构建与签名。

## 技术与项目结构

项目使用 **React + TypeScript + Vite** 构建，结合 Tailwind CSS、React Router、Supabase 和 Capacitor 实现界面、路由、账号存储与 Android 打包。

```text
src/pages/          页面：书架、书籍详情、灵感、统计、账号等
src/components/     通用组件与编辑、导入界面
src/lib/            本地存储、云同步、Kindle 解析等逻辑
public/             应用图标、PWA 清单与 Service Worker
supabase/           数据库建表与访问策略
android/            Capacitor Android 工程
.github/workflows/  网页部署与 APK 构建流程
docs/               登录配置与移动端发布说明
```

## 反馈与后续完善

欢迎通过 [Issues](https://github.com/HuanruiYang/study-nook/issues) 提交问题或建议。反馈时请说明使用的是网页版、PWA 还是 Android APK，并附上设备、浏览器及复现步骤。

后续可完善数据导出备份、同步冲突处理、自助密码重置与正式 Android 发布；iOS 独立 App 和微信小程序仍需另外开发。移动端相关思路见[发布路线文档](docs/mobile-release-plan.md)。

当前仓库尚未附带 `LICENSE` 文件。
