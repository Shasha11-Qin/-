# Drama Diary 移动端配置指南

## 📱 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 初始化 Capacitor

```bash
npx cap init
```

### 3. 添加平台

#### Android
```bash
npx cap add android
```

#### iOS (需要 Mac)
```bash
npx cap add ios
```

### 4. 构建和同步

```bash
npm run build
npx cap sync
```

### 5. 打开项目

#### Android
```bash
npm run cap:open:android
```

#### iOS
```bash
npm run cap:open:ios
```

## 🛠️ 开发命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run cap:sync` | 同步到移动平台 |
| `npm run cap:open:android` | 打开 Android Studio |
| `npm run cap:open:ios` | 打开 Xcode |
| `npm run cap:build:android` | 构建 Android APK |
| `npm run cap:build:ios` | 构建 iOS App |

## 📦 应用配置

### 修改应用名称

编辑 `capacitor.config.ts`:
```typescript
appName: '你的应用名称',
```

### 修改应用包名

编辑 `capacitor.config.ts`:
```typescript
appId: 'com.yourcompany.appname',
```

## 🎨 图标和启动画面

### 应用图标

将图标文件放在以下位置：
- Android: `android/app/src/main/res/mipmap-*/ic_launcher.png`
- iOS: 使用 Xcode 的 Assets.xcassets

### 启动画面

将启动画面放在以下位置：
- Android: `android/app/src/main/res/drawable/splash.png`
- iOS: 使用 Xcode 的 LaunchScreen.storyboard

## 🔧 常见问题

### 1. 构建失败

确保已安装:
- Android Studio (Android)
- Xcode (iOS, Mac only)

### 2. 热更新不生效

```bash
npm run build
npx cap sync
```

### 3. 真机调试

#### Android
1. 启用开发者选项
2. 开启 USB 调试
3. 连接设备
4. 在 Android Studio 中运行

#### iOS
1. 连接 iPhone 到 Mac
2. 在 Xcode 中选择设备
3. 点击运行

## 📱 发布应用

### Android

1. 在 Android Studio 中:
   - Build → Generate Signed Bundle/APK
   - 选择 APK 或 App Bundle
   - 上传到 Google Play Console

### iOS

1. 在 Xcode 中:
   - Product → Archive
   - 上传到 App Store Connect

## 🔗 相关资源

- [Capacitor 官方文档](https://capacitorjs.com/)
- [React Native 文档](https://reactnative.dev/)
- [Android Studio 下载](https://developer.android.com/studio)
- [Xcode 下载](https://developer.apple.com/xcode/)