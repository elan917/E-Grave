# EchoRoom 技术架构

## 1. 架构概览

```
┌─────────────────────────────────────────┐
│              Frontend                    │
│  ┌─────────────────────────────────┐    │
│  │     React 18 + Vite             │    │
│  │  ┌───────────────────────────┐  │    │
│  │  │   Tailwind CSS           │  │    │
│  │  │   Framer Motion          │  │    │
│  │  │   React Router DOM       │  │    │
│  │  └───────────────────────────┘  │    │
│  └─────────────────────────────────┘    │
│                    │                    │
│                    ▼                    │
│  ┌─────────────────────────────────┐    │
│  │     LocalStorage                │    │
│  │   (Persistent Room Storage)     │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

## 2. 技术栈详情

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | UI 框架 |
| Vite | 5.x | 构建工具 |
| Tailwind CSS | 3.x | 样式框架 |
| Framer Motion | 11.x | 动画库 |
| React Router | 6.x | 路由管理 |

## 3. 路由定义

| 路径 | 页面 | 描述 |
|------|------|------|
| / | Home | 首页，英雄区域和情绪输入 |
| /create | Create | 创建房间表单页 |
| /room | Room | 生成的房间展示页 |
| /universe | Universe | 已保存房间画廊 |
| /about | About | 关于项目页 |

## 4. 组件结构

```
App
├── Background (动态粒子背景)
├── Navigation (导航栏)
└── Routes
    ├── Home
    │   ├── HeroSection
    │   └── PreviewCards
    ├── Create
    │   └── RoomForm
    ├── Room
    │   ├── RoomDisplay
    │   └── RoomActions
    ├── Universe
    │   └── RoomGallery
    └── About
        └── AboutContent
```

## 5. 数据模型

### 5.1 EmotionalRoom 接口

```typescript
interface EmotionalRoom {
  id: string;                    // UUID
  originalEmotion: string;       // 用户原始输入
  roomTitle: string;             // 生成的房间标题
  poeticParagraph: string;       // 诗意段落
  emotionalKeywords: string[];   // 3-5个情绪关键词
  moodColor: string;             // 情绪颜色 (hex)
  atmosphereType: AtmosphereType;
  intensity: 1 | 2 | 3 | 4 | 5;
  experience: ExperienceType;
  comfortMessage: string;        // 安慰信息
  ambientSoundLabel: string;     // 环境声音标签
  createdAt: string;             // ISO 时间戳
}

type AtmosphereType = 'Fog' | 'Ocean' | 'Moon' | 'Static' | 'Dream';
type ExperienceType = 'Comfort' | 'Reflection' | 'Escape';
```

## 6. 核心工具函数

### 6.1 roomGenerator.js

```javascript
// 生成逻辑
generateRoom(emotion, intensity, atmosphere, experience) → EmotionalRoom

// 标题生成
titleTemplates = [
  "The Quiet After Rain",
  "Whispers of [Emotion]",
  // ...
]

// 诗意段落生成
poeticTemplates = [
  "In the space between thoughts...",
  // ...
]

// 氛围颜色映射
atmosphereColors = {
  Fog: '#4a4a4d',
  Ocean: '#2a3a4a',
  Moon: '#3d3d4a',
  Static: '#2a2a2a',
  Dream: '#4a3d4a'
}

// 环境声音标签
ambientSounds = {
  Fog: 'Distant rain on glass',
  Ocean: 'Soft wave rhythm',
  // ...
}
```

## 7. 状态管理

使用 React Context + useReducer 管理全局状态：

```typescript
// RoomsContext
state: {
  rooms: EmotionalRoom[],
  currentRoom: EmotionalRoom | null
}

actions: {
  addRoom(room),
  removeRoom(id),
  setCurrentRoom(room)
}
```

## 8. 动画规格

| 动画 | 类型 | 时长 | 缓动 |
|------|------|------|------|
| 页面过渡 | fade + slide | 500ms | ease-out |
| 卡片悬停 | scale + glow | 300ms | ease-in-out |
| 粒子漂浮 | translate | 随机 10-20s | linear |
| 呼吸效果 | scale + opacity | 4s | ease-in-out |
| 按钮点击 | scale | 150ms | spring |

## 9. 响应式策略

- **Desktop (1280px+)**: 全功能布局，粒子动画
- **Tablet (768-1279px)**: 简化布局，保留核心动画
- **Mobile (<768px)**: 单列布局，减少粒子数量

## 10. 性能优化

- 使用 React.memo 缓存静态组件
- 粒子数量根据设备性能动态调整
- 图片使用懒加载
- CSS 动画优先于 JS 动画
