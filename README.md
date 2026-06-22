# 通用大屏数据可视化模板

一个基于 Vue 2 的通用大屏数据可视化模板，支持地图联动、数据面板、实时监控、历史回溯等功能。通过配置驱动的方式，可快速定制适用于不同业务场景的大屏应用。

## 特性

- 🎨 **主题配置** - 通过配置文件快速定制颜色、字体、间距等主题样式
- 🗺️ **地图集成** - 内置 Leaflet 地图引擎，支持天地图、多图层切换
- 📊 **数据可视化** - 集成 ECharts，支持多种图表类型
- 🔄 **实时监控** - 支持 WebSocket/轮询等多种数据更新方式
- ⏱️ **历史回溯** - 时间轴控制，支持历史数据回放
- 📦 **组件化** - 通用组件封装，开箱即用
- 🎯 **模板系统** - 内置多个场景模板，可快速切换
- 🔌 **接口解耦** - Mock/真实接口一键切换，字段自动适配
- ⚡ **时间轴解耦** - 新页面3行代码接入进度条功能

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run serve
```

访问地址：http://localhost:8080

**默认登录账号：**
- 用户名：`admin`
- 密码：`123456`

### 当前项目状态

**✅ 现有功能（开箱即用）：**
- 实时监控页面 - 使用Mock数据
- 历史回溯页面 - 使用Mock数据
- 登录/登出功能
- 地图交互
- 数据可视化

**💡 如果你要基于此开发：**
- 建议：**新增自己的页面**（参考 `src/views/ExamplePage.vue`）
- 我们提供了完整的基础设施：
  - 统一请求封装 (`src/utils/request.js`)
  - 接口配置管理 (`src/api/endpoints.js`)
  - 数据适配系统 (`src/utils/adapter.js`)
  - 时间轴快速接入 (`src/mixins/timelineMixin.js`)

### 快速定制

查看 [QUICKSTART.md](./QUICKSTART.md) 了解如何快速定制你的大屏：
- 修改项目名称和主题色
- 切换应用模板
- 定制面板标题和内容
- **一键切换Mock/真实接口**
- **配置后端字段映射**

### 接口联调

查看 [API.md](./API.md) 了解接口对接：
- Mock/真实接口一键切换
- 接口地址统一配置
- 后端字段自动适配
- 零侵入接入真实数据

### 时间轴功能

查看 [TIMELINE_GUIDE.md](./TIMELINE_GUIDE.md) 了解时间轴接入：
- 新页面3行代码接入进度条
- 组件独立响应时间变化
- 完全解耦，易于扩展

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
src/
├── api/              # API 接口
│   ├── endpoints.js     # ⭐ 接口地址统一配置
│   ├── adapters.config.js # ⭐ 字段映射配置
│   ├── map.js          # 地图相关接口
│   └── monitor.js      # 监测相关接口
├── assets/           # 静态资源
├── components/       # 通用组件
│   ├── Echart/      # 图表组件
│   ├── PanelBox/    # 面板容器
│   ├── TimelineControl/ # ⭐ 时间轴控制组件
│   └── ...
├── config/          # 配置文件 ⭐
│   ├── index.js     # 配置管理器
│   ├── theme.js     # 主题配置
│   ├── project.js   # 项目配置
│   ├── layout.js    # 布局配置
│   └── dataSource.js # 数据源配置
├── core/            # 核心逻辑
├── mixins/          # 混入
│   └── timelineMixin.js # ⭐ 时间轴快速接入
├── store/           # Vuex 状态管理
│   └── modules/
│       └── timeline.js  # ⭐ 时间轴状态管理
├── templates/       # 场景模板
├── utils/           # 工具函数
│   ├── request.js   # ⭐ 统一请求封装
│   └── adapter.js   # ⭐ 数据适配器
├── views/           # 页面视图
│   ├── Dashboard.vue  # 主容器
│   ├── realTime/     # 实时监控
│   └── history/      # 历史回溯
└── main.js          # 入口文件
```

## 配置说明

### 主题配置 (`src/config/theme.js`)

通过修改主题配置快速定制大屏外观：

```javascript
export default {
  colors: {
    primary: '#0099FF',       // 主色
    secondary: '#00D4AA',     // 辅助色
    accent: '#FF9F0A',        // 强调色
    textPrimary: '#333333',   // 主文字色
    bgPrimary: '#FFFFFF',     // 主背景色
    // ... 更多配置
  },
  
  riskLevels: {
    0: { color: '#67C23A', text: '无风险' },
    1: { color: '#188FFF', text: '低风险' },
    2: { color: '#FDEA6B', text: '中等风险' },
    3: { color: '#FF9F0A', text: '高风险' },
    4: { color: '#C70101', text: '极高风险' }
  },
  
  chartColors: ['#0099FF', '#00D4AA', '#FFC542', ...],
  
  typography: { /* 字体配置 */ },
  spacing: { /* 间距配置 */ },
  animation: { /* 动画配置 */ }
}
```

### 项目配置 (`src/config/project.js`)

配置项目基本信息和业务数据：

```javascript
export default {
  project: {
    name: '数据监控大屏',
    description: '通用数据可视化平台'
  },
  
  regions: [
    { code: '001', name: '区域A', color: '#0099FF' },
    { code: '002', name: '区域B', color: '#00D4AA' }
  ],
  
  monitorTypes: [
    { 
      id: 'type1', 
      name: '类型一', 
      icon: 'marker-1.png',
      fields: [
        { key: 'name', label: '名称', type: 'string' },
        { key: 'value', label: '数值', type: 'number' }
      ]
    }
  ],
  
  map: {
    center: [116.4074, 39.9042],
    zoom: 12,
    layers: [ /* 图层配置 */ ]
  }
}
```

### 数据源配置 (`src/config/dataSource.js`)

配置数据更新方式：

```javascript
export default {
  updateMode: 'polling',  // 'polling' | 'websocket' | 'sse'
  polling: {
    interval: 5000,
    endpoints: { /* API 端点 */ }
  }
}
```

## 使用模板

项目内置了多个场景模板，可通过模板系统快速切换：

```javascript
import { applyTemplate } from '@/templates'

// 应用洪涝监测模板
applyTemplate('flood-monitor')

// 应用交通监控模板
applyTemplate('traffic-monitor')

// 应用环境监测模板
applyTemplate('environment-monitor')
```

### 创建自定义模板

在 `src/templates/` 目录下创建新模板文件：

```javascript
// src/templates/my-template.js
export default {
  id: 'my-template',
  name: '我的模板',
  description: '自定义场景模板',
  config: {
    theme: { /* 主题配置 */ },
    project: { /* 项目配置 */ }
  }
}
```

## 组件使用

### 数据面板组件

```vue
<template>
  <StatusMonitorPanel 
    :search-value="keyword"
    @update="handleUpdate"
  />
</template>
```

### 图表组件

```vue
<template>
  <Echart 
    :options="chartOptions"
    :use-theme-colors="true"
  />
</template>

<script>
export default {
  data() {
    return {
      chartOptions: {
        title: { text: '数据趋势' },
        xAxis: { type: 'category', data: ['A', 'B', 'C'] },
        yAxis: { type: 'value' },
        series: [{ type: 'line', data: [10, 20, 30] }]
      }
    }
  }
}
</script>
```

### 自动滚动表格

```vue
<template>
  <AutoRollTable
    :columns="columns"
    :request-fn="fetchData"
    height="400px"
  />
</template>

<script>
export default {
  data() {
    return {
      columns: [
        { label: '名称', prop: 'name', width: '120px' },
        { label: '数值', prop: 'value' }
      ]
    }
  },
  methods: {
    async fetchData(params) {
      // 返回格式: { code: 200, data: { records: [], total: 0 } }
      return await api.getData(params)
    }
  }
}
</script>
```

## 配置导入导出

### 导出配置

```javascript
import { downloadConfig } from '@/config'

// 下载当前配置为 JSON 文件
downloadConfig('my-config.json')
```

### 导入配置

```javascript
import { readConfigFromFile, applyTheme } from '@/config'

// 从文件读取配置
const file = event.target.files[0]
const config = await readConfigFromFile(file)

// 应用主题
applyTheme(config.theme)
```

## CSS 变量

项目使用 CSS 变量系统，所有主题配置会自动应用为 CSS 变量：

```css
.my-component {
  background: var(--bg-color-main);
  color: var(--text-color-primary);
  border: 1px solid var(--border-color);
  transition: all var(--transition-speed-base);
}
```

可用的 CSS 变量：

- 颜色: `--primary-blue`, `--accent-cyan`, `--text-color-primary` 等
- 间距: `--spacing-sm`, `--spacing-md`, `--spacing-lg` 等
- 动画: `--transition-speed-fast`, `--ease-in-out` 等

## 开发指南

### 添加新的业务面板

1. 在 `src/views/realTime/components/` 创建组件
2. 实现 `updateData(data)` 方法接收数据推送
3. 在父页面注册并配置面板

```vue
<script>
import MyPanel from './components/MyPanel.vue'

export default {
  components: { MyPanel },
  data() {
    return {
      panelGroups: [
        {
          id: 'group-1',
          panels: [
            { 
              title: '我的面板', 
              component: 'MyPanel',
              height: 400
            }
          ]
        }
      ]
    }
  }
}
</script>
```

### 自定义主题色

修改 `src/config/theme.js` 中的颜色配置，系统会自动应用：

```javascript
colors: {
  primary: '#FF5722',      // 改为橙色主题
  textPrimary: '#FFFFFF',  // 白色文字
  bgPrimary: '#1A1A1A'     // 深色背景
}
```

## 技术栈

- Vue 2.x
- Vuex 4.x
- Vue Router 3.x
- Element UI
- Leaflet (地图)
- ECharts (图表)
- Axios (HTTP)
- Sass (样式)

## 浏览器支持

- Chrome >= 60
- Firefox >= 60
- Safari >= 12
- Edge >= 79

## 许可证

MIT License
