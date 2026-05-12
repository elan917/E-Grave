# EchoRoom PRD

## 1. 产品概述

EchoRoom 是一款 AI 情感空间生成器，帮助用户将模糊的情绪转化为可视化的数字空间。用户输入一句话描述自己的感受，选择氛围类型，系统生成一个独特的个人情感房间。

目标用户是面临情感表达困难的现代年轻人。产品融合 Apple 极简主义和 A24 电影的情绪氛围，打造安静、艺术、诗意的数字体验。

## 2. 核心功能

### 2.1 页面结构

1. **首页 (Home)**
   - 全屏英雄区域
   - 动态雾/粒子背景动画
   - 主标题："How are you feeling tonight?"
   - 副标题："Turn a sentence into a quiet digital room."
   - 情绪输入框
   - CTA 按钮："Generate My Room"
   - 三张示例房间预览卡片
   - 导航：Home / Create / Universe / About

2. **创建页 (Create)**
   - 情绪句子输入
   - 情绪强度滑块 (1-5)
   - 氛围选择器：Fog / Ocean / Moon / Static / Dream
   - 体验选择器：Comfort / Reflection / Escape
   - 生成按钮

3. **生成的房间页 (Generated Room)**
   - 动态背景（基于选择的氛围）
   - 房间标题
   - AI 风格诗意段落
   - 3-5 个漂浮情绪关键词
   - 安慰信息
   - 环境声音标签
   - 操作按钮：Save Room / Regenerate / Share / Back to Create

4. **宇宙画廊页 (Universe)**
   - localStorage 保存的房间展示
   - 卡片或漂浮球体布局
   - 显示：标题、关键词、一行诗句、氛围、创建时间
   - 点击打开详情视图

5. **关于页 (About)**
   - 标题："Why EchoRoom exists"
   - 四个章节：问题、理念、设计、角色
   - 关键词标签

### 2.2 数据模型

```typescript
interface EmotionalRoom {
  id: string;
  originalEmotion: string;
  roomTitle: string;
  poeticParagraph: string;
  emotionalKeywords: string[];
  moodColor: string;
  atmosphereType: 'Fog' | 'Ocean' | 'Moon' | 'Static' | 'Dream';
  intensity: 1 | 2 | 3 | 4 | 5;
  experience: 'Comfort' | 'Reflection' | 'Escape';
  comfortMessage: string;
  ambientSoundLabel: string;
  createdAt: string;
}
```

## 3. 用户流程

```
[首页] --> 输入情绪 --> [创建页] --> 选择氛围/体验 --> [生成房间]
                                                                |
                                                                v
[宇宙画廊] <-- 保存房间 <-- [生成房间页] <-- 重新生成 <-- 分享/返回
```

## 4. 视觉设计

### 4.1 设计风格
- **美学方向**：Apple 极简主义 + A24 电影情绪氛围
- **色调**：雾灰色调、柔和黑色、迷雾灰、奶白色
- **技术**：玻璃态卡片、柔和模糊、缓慢呼吸动画、漂浮粒子

### 4.2 配色方案
```css
--color-bg-primary: #0a0a0b;      /* 深黑背景 */
--color-bg-secondary: #141415;    /* 次级背景 */
--color-fog: #2a2a2d;             /* 迷雾灰 */
--color-mist: #8a8a8d;            /* 薄雾色 */
--color-cream: #f5f5f0;           /* 奶白色 */
--color-glass: rgba(255,255,255,0.05); /* 玻璃态 */
```

### 4.3 字体
- **Display**: Cormorant Garamond (优雅衬线)
- **Body**: Space Grotesk (现代无衬线)

### 4.4 动效
- 背景粒子漂浮
- 呼吸式渐变动画
- 页面过渡渐入
- 卡片悬停微动效
- 按钮点击反馈

### 4.5 响应式断点
- Desktop: 1280px+
- Tablet: 768px - 1279px
- Mobile: < 768px

## 5. 技术架构

### 5.1 技术栈
- **框架**：React 18 + Vite
- **样式**：Tailwind CSS
- **动画**：Framer Motion
- **路由**：React Router DOM
- **存储**：localStorage

### 5.2 目录结构
```
src/
├── components/
│   ├── Background/
│   ├── Navigation/
│   ├── Cards/
│   ├── Inputs/
│   └── Buttons/
├── pages/
│   ├── Home.jsx
│   ├── Create.jsx
│   ├── Room.jsx
│   ├── Universe.jsx
│   └── About.jsx
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   └── roomGenerator.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

### 5.3 Mock 数据生成
系统使用规则驱动的 Mock 生成逻辑，根据用户输入动态组合：
- 标题模板池
- 诗意段落模板池
- 关键词组合
- 氛围颜色映射
- 环境声音标签
