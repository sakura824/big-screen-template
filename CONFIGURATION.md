# 配置指南

本文档详细说明如何通过配置系统定制大屏应用。

## 目录

- [配置文件结构](#配置文件结构)
- [主题配置](#主题配置)
- [项目配置](#项目配置)
- [布局配置](#布局配置)
- [数据源配置](#数据源配置)
- [配置导入导出](#配置导入导出)
- [最佳实践](#最佳实践)

## 配置文件结构

所有配置文件位于 `src/config/` 目录：

```
src/config/
├── index.js         # 配置管理器（核心）
├── theme.js         # 主题配置
├── project.js       # 项目配置
├── layout.js        # 布局配置
└── dataSource.js    # 数据源配置
```

## 主题配置

### 文件位置
`src/config/theme.js`

### 配置项说明

#### 1. 颜色配置 (colors)

```javascript
colors: {
  // 主色调
  primary: '#0099FF',       // 主色 - 用于按钮、链接等主要交互元素
  secondary: '#00D4AA',     // 辅助色 - 用于次要交互元素
  accent: '#FF9F0A',        // 强调色 - 用于警告、提示等需要强调的内容
  accentCyan: '#11FEFF',    // 青色强调色 - 用于特殊标记
  
  // 状态颜色
  success: '#67C23A',       // 成功状态
  warning: '#E6A23C',       // 警告状态
  danger: '#F56C6C',        // 危险状态
  info: '#909399',          // 信息状态
  
  // 文字颜色
  textPrimary: '#333333',   // 主文字 - 标题、重要内容
  textSecondary: '#666666', // 次要文字 - 说明文字
  textPlaceholder: '#999999', // 占位符文字
  textInverse: '#FFFFFF',   // 反色文字 - 深色背景上的文字
  
  // 背景颜色
  bgPrimary: '#FFFFFF',     // 主背景
  bgSecondary: '#F5F7FA',   // 次要背景
  bgDark: '#1A1A1A',        // 深色背景
  bgPanel: 'rgba(255, 255, 255, 0.95)', // 面板背景
  
  // 边框颜色
  border: '#EBEEF5',        // 主边框
  borderLight: '#F2F6FC',   // 浅色边框
  borderDark: '#DCDFE6'     // 深色边框
}
```

**CSS变量映射：**
配置会自动映射为CSS变量，可直接在样式中使用：

```css
.my-element {
  color: var(--text-color-primary);
  background: var(--bg-color-main);
  border: 1px solid var(--border-color-base);
}
```

#### 2. 图表配色 (chartColors)

```javascript
chartColors: [
  '#0099FF',  // 蓝色
  '#00D4AA',  // 青色
  '#FFC542',  // 黄色
  '#FF6B9D',  // 粉色
  '#9D50BB',  // 紫色
  '#6236FF',  // 深紫
  '#FF9F0A',  // 橙色
  '#00C9C9'   // 青绿
]
```

**使用方式：**
```javascript
import { getConfig } from '@/config'

const themeConfig = getConfig('theme')
const chartOptions = {
  color: themeConfig.chartColors,
  // ... 其他配置
}
```

#### 3. 风险等级配色 (riskLevels)

```javascript
riskLevels: {
  0: { color: '#67C23A', text: '无风险' },
  1: { color: '#188FFF', text: '低风险' },
  2: { color: '#FDEA6B', text: '中等风险' },
  3: { color: '#FF9F0A', text: '高风险' },
  4: { color: '#C70101', text: '极高风险' }
}
```

**使用示例：**
```javascript
import { getConfig } from '@/config'

const themeConfig = getConfig('theme')
const riskLevel = 3
const { color, text } = themeConfig.riskLevels[riskLevel]

// 显示为: 颜色 #FF9F0A, 文字 "高风险"
```

#### 4. 字体配置 (typography)

```javascript
typography: {
  // 字体族
  fontFamily: {
    base: '"Helvetica Neue", Arial, sans-serif',  // 基础字体
    title: '"DM Serif Display", serif',           // 标题字体
    code: '"Source Code Pro", monospace'          // 代码字体
  },
  
  // 字体大小
  fontSize: {
    xs: '12px',
    sm: '13px',
    base: '14px',
    lg: '16px',
    xl: '18px',
    '2xl': '20px',
    '3xl': '24px',
    '4xl': '32px'
  },
  
  // 字重
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },
  
  // 行高
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8
  }
}
```

#### 5. 动画配置 (animation)

```javascript
animation: {
  // 动画时长
  duration: {
    fast: '150ms',    // 快速动画 - 小元素的hover效果
    base: '300ms',    // 基础动画 - 常规过渡
    slow: '500ms'     // 慢速动画 - 大面积变化
  },
  
  // 缓动函数
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    linear: 'linear'
  }
}
```

**CSS变量：**
```css
.animated-element {
  transition: all var(--transition-speed-base) var(--ease-in-out);
}
```

## 项目配置

### 文件位置
`src/config/project.js`

### 基本信息

```javascript
project: {
  name: '数据监控大屏',
  description: '基于Vue的通用数据可视化平台',
  version: '1.0.0'
}
```

### 区域配置 (regions)

```javascript
regions: [
  { 
    code: '001',           // 区域编码
    name: '区域A',         // 区域名称
    color: '#0099FF',      // 区域主题色
    center: [116.4, 39.9], // 地图中心点 [经度, 纬度]
    zoom: 12               // 默认缩放级别
  },
  { 
    code: '002', 
    name: '区域B', 
    color: '#00D4AA',
    center: [121.5, 31.2],
    zoom: 13
  }
]
```

### 监控类型配置 (monitorTypes)

```javascript
monitorTypes: [
  {
    id: 'type1',              // 类型ID
    name: '类型一',           // 类型名称
    icon: 'marker-1.png',     // 图标文件名
    color: '#0099FF',         // 标记颜色
    
    // 字段定义
    fields: [
      { 
        key: 'name',          // 字段key
        label: '名称',        // 显示标签
        type: 'string',       // 数据类型: string | number | boolean
        required: true        // 是否必填
      },
      { 
        key: 'value', 
        label: '数值', 
        type: 'number',
        unit: 'mm',           // 单位
        decimals: 2           // 小数位数
      },
      { 
        key: 'status', 
        label: '状态', 
        type: 'string',
        enum: ['正常', '预警', '超警'] // 枚举值
      }
    ]
  }
]
```

### 地图配置 (map)

```javascript
map: {
  // 默认中心点
  center: [116.4074, 39.9042],
  
  // 默认缩放级别
  zoom: 12,
  
  // 最小/最大缩放
  minZoom: 3,
  maxZoom: 18,
  
  // 天地图配置
  tianditu: {
    key: 'your-tianditu-key',
    layers: ['vec', 'img', 'ter'] // 矢量、影像、地形
  },
  
  // 图层配置
  layers: [
    {
      id: 'layer1',
      name: '图层一',
      type: 'geojson',        // geojson | marker | heatmap
      url: '/api/layer1.json',
      visible: true,
      style: {
        color: '#0099FF',
        weight: 2,
        fillOpacity: 0.2
      }
    }
  ]
}
```

## 布局配置

### 文件位置
`src/config/layout.js`

```javascript
export default {
  // 面板布局
  panels: {
    left: {
      width: '600px',         // 左侧面板宽度
      minWidth: '400px',
      maxWidth: '800px'
    },
    right: {
      width: '600px',
      minWidth: '400px',
      maxWidth: '800px'
    }
  },
  
  // 头部配置
  header: {
    height: '60px',
    fixed: true
  },
  
  // 底部时间轴
  timeline: {
    height: '100px',
    position: 'bottom'
  }
}
```

## 数据源配置

### 文件位置
`src/config/dataSource.js`

### 更新模式

```javascript
export default {
  // 更新模式: 'polling' | 'websocket' | 'sse'
  updateMode: 'polling',
  
  // 轮询配置
  polling: {
    interval: 5000,  // 轮询间隔(毫秒)
    
    // API端点
    endpoints: {
      realtime: '/api/monitor/realtime',
      history: '/api/monitor/history',
      stats: '/api/monitor/stats'
    }
  },
  
  // WebSocket配置
  websocket: {
    url: 'ws://localhost:8080/ws',
    reconnect: true,
    reconnectInterval: 3000
  },
  
  // SSE配置
  sse: {
    url: '/api/events',
    withCredentials: true
  }
}
```

## 配置导入导出

### 在代码中使用

```javascript
import { 
  getConfig,           // 获取配置
  exportConfig,        // 导出配置
  importConfig,        // 导入配置
  downloadConfig,      // 下载配置文件
  readConfigFromFile,  // 从文件读取配置
  applyTheme           // 应用主题
} from '@/config'

// 获取主题配置
const themeConfig = getConfig('theme')

// 获取所有配置
const allConfig = getConfig()

// 导出配置为JSON字符串
const jsonString = exportConfig()

// 导入配置
const newConfig = importConfig(jsonString)

// 下载配置文件
downloadConfig('my-config.json')

// 从文件读取并应用
async function loadConfigFromFile(file) {
  const config = await readConfigFromFile(file)
  applyTheme(config.theme)
}
```

### 在界面中使用

创建一个配置管理界面：

```vue
<template>
  <div class="config-manager">
    <el-button @click="handleExport">导出配置</el-button>
    <el-upload 
      :before-upload="handleImport"
      :show-file-list="false"
    >
      <el-button>导入配置</el-button>
    </el-upload>
  </div>
</template>

<script>
import { downloadConfig, readConfigFromFile, applyTheme } from '@/config'

export default {
  methods: {
    handleExport() {
      downloadConfig('big-screen-config.json')
      this.$message.success('配置已导出')
    },
    
    async handleImport(file) {
      try {
        const config = await readConfigFromFile(file)
        applyTheme(config.theme)
        this.$message.success('配置已导入并应用')
      } catch (error) {
        this.$message.error('配置导入失败')
      }
      return false // 阻止自动上传
    }
  }
}
</script>
```

## 最佳实践

### 1. 主题定制

**场景：将系统改为深色主题**

```javascript
// src/config/theme.js
export default {
  colors: {
    primary: '#0099FF',
    textPrimary: '#FFFFFF',      // 白色文字
    textSecondary: '#CCCCCC',
    bgPrimary: '#1A1A1A',        // 深色背景
    bgSecondary: '#2A2A2A',
    bgPanel: 'rgba(42, 42, 42, 0.95)',
    border: '#3A3A3A'
  }
}
```

### 2. 多租户配置

为不同客户创建不同配置文件：

```javascript
// src/config/tenants/client-a.js
export default {
  theme: {
    colors: {
      primary: '#FF5722',  // 客户A的品牌色
      // ...
    }
  },
  project: {
    name: '客户A数据大屏',
    // ...
  }
}
```

使用时：
```javascript
import clientAConfig from '@/config/tenants/client-a'
import { applyTheme } from '@/config'

applyTheme(clientAConfig.theme)
```

### 3. 环境配置

根据环境使用不同配置：

```javascript
// src/config/dataSource.js
const isDev = process.env.NODE_ENV === 'development'

export default {
  updateMode: isDev ? 'polling' : 'websocket',
  polling: {
    interval: isDev ? 10000 : 5000,
    endpoints: {
      realtime: isDev 
        ? 'http://localhost:3000/api/realtime'
        : '/api/realtime'
    }
  }
}
```

### 4. 配置验证

在应用配置前进行验证：

```javascript
function validateConfig(config) {
  // 验证必填项
  if (!config.theme || !config.theme.colors) {
    throw new Error('缺少主题配置')
  }
  
  // 验证颜色格式
  const colorRegex = /^#[0-9A-Fa-f]{6}$/
  if (!colorRegex.test(config.theme.colors.primary)) {
    throw new Error('主色格式错误')
  }
  
  return true
}

// 使用
try {
  validateConfig(customConfig)
  applyTheme(customConfig.theme)
} catch (error) {
  console.error('配置验证失败:', error)
}
```

### 5. 配置合并

合并用户自定义配置和默认配置：

```javascript
import { mergeConfig } from '@/config'

const customConfig = {
  theme: {
    colors: {
      primary: '#FF0000'  // 只修改主色
    }
  }
}

// 合并后的配置会保留其他默认值
const finalConfig = mergeConfig(customConfig)
```

## 常见问题

### Q: 修改配置后样式没有生效？

A: 确保调用了 `applyTheme()` 函数来应用配置。可以在 `main.js` 中查看是否已调用。

### Q: 如何在运行时动态切换主题？

A: 使用 `applyTheme()` 函数：

```javascript
import { applyTheme } from '@/config'

// 切换到深色主题
applyTheme({
  colors: {
    bgPrimary: '#1A1A1A',
    textPrimary: '#FFFFFF'
  }
})
```

### Q: 配置文件太大怎么办？

A: 可以将配置拆分成多个小文件：

```javascript
// src/config/theme/colors.js
export default { /* 颜色配置 */ }

// src/config/theme/typography.js
export default { /* 字体配置 */ }

// src/config/theme/index.js
import colors from './colors'
import typography from './typography'

export default {
  colors,
  typography
}
```

## 参考资源

- [Vue 2 文档](https://v2.vuejs.org/)
- [Element UI 文档](https://element.eleme.io/)
- [ECharts 配置手册](https://echarts.apache.org/zh/option.html)
- [Leaflet 文档](https://leafletjs.com/)
