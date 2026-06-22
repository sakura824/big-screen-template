# 📁 配置系统说明

## 概述

本项目采用模块化配置系统,所有可定制的内容都通过配置文件管理,无需修改源代码即可完成项目定制。

---

## 📂 配置文件结构

```
src/config/
├── index.js          # 配置管理器(导入导出、主题应用)
├── theme.js          # 主题配置(颜色、字体、间距等)
├── project.js        # 项目配置(名称、区域、监测类型等)
├── layout.js         # 布局配置(面板位置、路由等)
└── dataSource.js     # 数据源配置(API地址、轮询设置等)
```

---

## 🎨 theme.js - 主题配置

### 颜色配置

```javascript
colors: {
  primary: '#0099FF',       // 主色 - 按钮、链接
  secondary: '#00D4AA',     // 辅助色
  accent: '#FF9F0A',        // 强调色 - 重要信息
  // ... 更多颜色
}
```

**修改示例**: 将主色改为绿色
```javascript
primary: '#00D4AA'
```

### 图表配色

```javascript
chartColors: [
  '#0099FF',
  '#00D4AA',
  '#FFC542',
  // ... 最多8个颜色,循环使用
]
```

### 风险等级配色

```javascript
riskLevels: {
  0: { color: '#67C23A', text: '无风险' },
  1: { color: '#188FFF', text: '低风险' },
  // ... 自定义等级文本和颜色
}
```

### 字体配置

```javascript
typography: {
  fontSize: {
    base: '14px',     // 基础字体大小
    title: '18px',    // 标题字体大小
    // ...
  }
}
```

---

## 🏢 project.js - 项目配置

### 项目信息

```javascript
project: {
  name: '通用数据大屏',        // 显示在页面标题
  version: '1.0.0',
  logo: '/logo.png',           // Logo路径
}
```

### 区域配置

```javascript
regions: [
  { code: '001', name: '区域A', color: '#0099FF' },
  { code: '002', name: '区域B', color: '#00D4AA' }
]
```

**用途**: 用于区域筛选下拉框、地图区域标注等

### 监测点类型配置

```javascript
monitorTypes: [
  {
    id: 'type1',
    name: '类型一',
    icon: 'marker-1.png',      // 地图图标
    color: '#0099FF',          // 点位颜色
    fields: ['value', 'status', 'updateTime']  // 显示字段
  }
]
```

**用途**: 定义图例、地图点位类型

### 地图配置

```javascript
map: {
  center: [119.4179, 32.3912],  // 默认中心点 [经度, 纬度]
  zoom: 12,                      // 默认缩放级别
  defaultBaseLayer: 'vec',       // 默认底图(vec/img/default_vec)
}
```

**修改示例**: 更改为北京中心点
```javascript
center: [116.4074, 39.9042]
```

### 数据更新配置

```javascript
dataUpdate: {
  pollingInterval: 5000,        // 轮询间隔(毫秒)
  enableWebSocket: false,       // 是否启用WebSocket
  websocketUrl: 'ws://localhost:8080/ws'
}
```

---

## 📐 layout.js - 布局配置

### 布局类型

```javascript
layoutType: 'fixed'  // 'fixed' | 'grid' | 'free'
```

- **fixed**: 固定左中右三栏布局
- **grid**: 栅格布局(可拖拽)
- **free**: 自由定位布局

### 固定布局配置

```javascript
fixedLayout: {
  leftPanel: {
    show: true,
    width: '420px',
    panels: [
      {
        id: 'panel-1',
        component: 'StatusMonitorPanel',  // 组件名称
        title: '状态监控',
        height: 'auto',
        props: {}                         // 传递给组件的参数
      }
    ]
  }
}
```

### 路由配置

```javascript
routes: [
  {
    path: 'panel1',
    name: '实时监控',
    component: 'realTime',
    icon: 'realtime.png',
    enabled: true                // 是否启用此路由
  }
]
```

---

## 🔌 dataSource.js - 数据源配置

### API基础地址

```javascript
baseURL: process.env.VUE_APP_BASE_API || '/api'
```

### 数据源列表

```javascript
dataSources: [
  {
    id: 'monitor-realtime',
    name: '实时监控数据',
    type: 'http',              // http | websocket | sse
    config: {
      url: '/api/monitor/realtime',
      method: 'GET',
      polling: true,           // 是否轮询
      interval: 5000          // 轮询间隔
    },
    mapping: {                 // 字段映射(可选)
      'id': 'id',
      'name': 'name',
      'value': 'value'
    }
  }
]
```

**修改示例**: 更改API地址
```javascript
config: {
  url: 'https://api.example.com/data',
  method: 'POST'
}
```

### Mock数据配置

```javascript
mock: {
  enabled: true,    // 是否启用Mock(开发时为true,生产为false)
  delay: 300        // Mock延迟(毫秒)
}
```

---

## 🛠️ 配置管理器 API

### 导入配置

```javascript
import { getConfig, mergeConfig, applyTheme } from '@/config'

// 获取主题配置
const theme = getConfig('theme')

// 获取项目配置
const project = getConfig('project')

// 获取所有配置
const allConfig = getConfig()
```

### 应用主题

```javascript
import { applyTheme } from '@/config'

// 应用默认主题
applyTheme()

// 应用自定义主题
applyTheme({
  colors: {
    primary: '#FF0000'
  }
})
```

### 导出配置

```javascript
import { downloadConfig, exportConfig } from '@/config'

// 下载配置文件
downloadConfig('my-config.json')

// 导出为JSON字符串
const json = exportConfig()
console.log(json)
```

### 导入配置

```javascript
import { importConfig, readConfigFromFile } from '@/config'

// 从JSON字符串导入
const config = importConfig(jsonString)

// 从文件导入
const file = event.target.files[0]
readConfigFromFile(file).then(config => {
  console.log('配置已导入', config)
})
```

---

## 📝 使用示例

### 示例1: 修改主题颜色

**步骤1**: 打开 `src/config/theme.js`

**步骤2**: 修改主色
```javascript
colors: {
  primary: '#FF6B9D'  // 从蓝色改为粉色
}
```

**步骤3**: 重启开发服务器
```bash
npm run serve
```

### 示例2: 添加新的监测类型

**步骤1**: 打开 `src/config/project.js`

**步骤2**: 在 `monitorTypes` 中添加
```javascript
monitorTypes: [
  // ... 现有配置
  {
    id: 'temperature',
    name: '温度监测',
    icon: 'temperature.png',
    color: '#FF9F0A',
    fields: ['temperature', 'humidity', 'updateTime']
  }
]
```

**步骤3**: 更新地图图层注册表 `src/core/mapRegistry.js`

### 示例3: 更改地图中心点

**步骤1**: 打开 `src/config/project.js`

**步骤2**: 修改 `map.center`
```javascript
map: {
  center: [121.4737, 31.2304],  // 上海
  zoom: 11
}
```

### 示例4: 切换到真实API

**步骤1**: 打开 `src/config/dataSource.js`

**步骤2**: 关闭Mock
```javascript
mock: {
  enabled: false
}
```

**步骤3**: 配置真实API地址
```javascript
dataSources: [
  {
    id: 'monitor-realtime',
    config: {
      url: 'https://your-api.com/monitor/realtime'
    }
  }
]
```

---

## 🔐 环境变量

部分配置可通过环境变量覆盖:

**.env.development**
```
VUE_APP_TITLE=开发环境大屏
VUE_APP_BASE_API=/dev-api
VUE_APP_MAP_API=/map-api
```

**.env.production**
```
VUE_APP_TITLE=生产环境大屏
VUE_APP_BASE_API=https://api.example.com
VUE_APP_MAP_API=https://map.example.com
```

---

## ⚠️ 注意事项

1. **修改配置后需重启**: 配置文件修改后需要重启 `npm run serve`
2. **配置验证**: 修改配置前建议先导出备份
3. **主题变量**: 修改主题后,部分CSS变量会自动更新,无需手动修改样式文件
4. **Mock数据**: 生产环境务必将 `mock.enabled` 设为 `false`

---

## 📚 进阶用法

### 动态加载配置

```javascript
// main.js
import { applyTheme, getConfig } from '@/config'

// 应用主题
applyTheme()

// 将配置注入到Vue原型
Vue.prototype.$config = getConfig()

// 在组件中使用
export default {
  mounted() {
    console.log(this.$config.project.name)
  }
}
```

### 运行时切换主题

```javascript
methods: {
  changeTheme() {
    applyTheme({
      colors: {
        primary: this.selectedColor
      }
    })
  }
}
```

---

## 🆘 常见问题

**Q: 修改配置后没有生效?**  
A: 确保重启了开发服务器,并清除了浏览器缓存

**Q: 如何恢复默认配置?**  
A: 直接还原对应的配置文件,或从Git恢复

**Q: 可以在运行时修改配置吗?**  
A: 主题配置可以运行时修改,其他配置建议在启动前配置好

**Q: 配置文件支持热更新吗?**  
A: 不支持,修改后需要重启开发服务器
