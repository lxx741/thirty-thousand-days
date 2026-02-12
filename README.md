# 三万天 - 人生进度可视化小程序

> "人生不过三万天" - 一个帮助你思考和珍惜生命时间的小工具。

## 功能特点

- 📅 **输入简单**: 输入出生日期或滑动选择年龄
- 📊 **多种展示**: 支持进度条、方格矩阵、环形图、倒计时等多种可视化形式
- 🔄 **卡片滑动**: 左右滑动切换不同展示卡片
- 💾 **本地存储**: 数据保存在本地，保护隐私
- 📱 **跨平台**: 基于 uni-app，支持微信小程序、H5 等多端

## 项目结构

```
thirty-thousand-days/
├── pages/
│   ├── index/          # 首页（输入出生日期/年龄）
│   ├── display/        # 展示页（卡片滑动切换）
│   └── about/          # 关于页
├── components/
│   ├── CountdownCard/  # 倒计时卡片
│   ├── ProgressCard/   # 进度条卡片
│   ├── GridCard/       # 方格矩阵卡片
│   └── PieCard/        # 环形图卡片
├── utils/
│   ├── date.ts         # 日期计算工具
│   └── storage.ts      # 本地存储工具
├── static/
│   └── styles/         # 公共样式
├── App.vue
├── main.ts
├── pages.json
├── manifest.json
└── package.json
```

## 快速开始

### 安装依赖

```bash
cd thirty-thousand-days
npm install
```

### 运行项目

```bash
# H5
npm run dev:h5

# 微信小程序
npm run dev:mp-weixin
```

### 构建项目

```bash
# H5
npm run build:h5

# 微信小程序
npm run build:mp-weixin
```

## 技术栈

- **框架**: uni-app (Vue 3 + TypeScript)
- **UI库**: 原生组件 + Scss
- **图表**: 原生 SVG 实现
- **存储**: uni.setStorageSync

## 核心计算逻辑

假设人类平均寿命为 82 年，约 30,000 天：

```typescript
// 已度过天数 = 今天 - 出生日期
const passedDays = Math.floor((today - birthday) / (1000 * 60 * 60 * 24));

// 剩余天数 = 30000 - 已度过天数
const remainingDays = 30000 - passedDays;

// 进度百分比
const percentage = (passedDays / 30000) * 100;
```

## License

MIT
