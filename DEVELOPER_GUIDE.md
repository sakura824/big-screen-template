# 开发者指南

本文档面向下载此项目准备开发自己大屏系统的开发者，说明如何快速上手和自定义开发。

## 🎯 当前项目状态

**现有的两个模块（实时监控 & 历史回溯）：**
- ✅ 已完成，使用Mock数据
- ✅ 可直接运行，开箱即用
- ✅ 适合作为参考和学习

**如果你要基于此项目开发：**
- 建议：**新增自己的页面**，而不是修改现有页面
- 我们已经提供了完整的基础设施，让你可以快速开发新页面
- 参考 `src/views/ExamplePage.vue` 作为新页面模板

---

## 📚 文档索引

- **[README.md](./README.md)** - 项目概览和安装说明
- **[QUICKSTART.md](./QUICKSTART.md)** - 5分钟快速上手
- **[API.md](./API.md)** - 接口对接完整指南
- **[TIMELINE_GUIDE.md](./TIMELINE_GUIDE.md)** - 时间轴接入指南
- **[CONFIGURATION.md](./CONFIGURATION.md)** - 详细配置参考

---

## 🚀 快速开始（5步）

### 1. 安装依赖

```bash
npm install
```

### 2. 启动项目

```bash
npm run serve
```

访问：http://localhost:8080  
默认账号：admin / 123456

### 3. 修改标题和主题

打开 `.env` 文件：
```bash
VUE_APP_TITLE=我的数据大屏
```

打开 `src/config/theme.js`：
```javascript
colors: {
  primary: '#FF5722',  // 改为你的品牌色
}
```

### 4. 对接真实接口

打开 `.env.development`：
```bash
VUE_APP_USE_MOCK=false
VUE_APP_API_BASE_URL=http://192.168.1.100:8080
```

如果字段名不一致，打开 `src/api/adapters.config.js` 配置映射。

### 5. 新增页面

复制 `src/views/ExamplePage.vue` 作为模板，3行代码接入时间轴。

---

## 💡 核心特性

### ✅ 接口联调极其方便

#### Mock/真实接口一键切换

```bash
# .env.development
VUE_APP_USE_MOCK=true   # 使用Mock数据
VUE_APP_USE_MOCK=false  # 使用真实接口
```

**无需修改任何代码！**

#### 接口地址统一配置

所有接口路径在 `src/api/endpoints.js` 中配置：

```javascript
export const ENDPOINTS = {
  MONITOR_POINTS: '/api/monitor/points',
  ENVIRONMENT_STATIONS: '/api/environment/stations',
  // 改这里即可，所有引用自动更新
}
```

#### 后端字段自动适配

不同公司后端字段名不同？只需在 `src/api/adapters.config.js` 配置一次：

```javascript
export const adapters = {
  monitorPoint: {
    fieldMap: {
      id: 'stationId',        // 标准字段 -> 后端字段
      name: 'stationName',
      value: 'currentValue'
    },
    dataPath: 'data.records'  // 数据路径
  }
}
```

**组件代码零修改，自动适配！**

---

### ✅ 时间轴完全解耦

#### 新页面3行代码接入

```vue
<script>
import timelineMixin from '@/mixins/timelineMixin'  // 1. 引入

export default {
  mixins: [timelineMixin],  // 2. 混入
  
  methods: {
    onTimeChange(time) {    // 3. 实现回调
      this.loadData(time)
    }
  }
}
</script>
```

**完成！** 进度条拖动时自动触发 `onTimeChange`。

#### 组件独立响应

任何组件都可以独立接入时间轴：

```vue
<script>
import timelineMixin from '@/mixins/timelineMixin'

export default {
  name: 'MyChart',
  mixins: [timelineMixin],
  
  methods: {
    onTimeChange(time) {
      // 独立响应时间变化，更新图表
      this.updateChart(time)
    }
  }
}
</script>
```

---

## 📖 典型开发场景

### 场景1：修改现有页面

**需求：** 修改实时监控页面的面板标题

**步骤：**
1. 打开 `src/views/realTime/index.vue`
2. 修改 `panelGroups` 中的 `title` 字段
3. 保存，热更新自动生效

---

### 场景2：对接公司接口

**需求：** 对接公司的监测点接口

**后端接口返回：**
```json
{
  "status": 1,
  "msg": "ok",
  "payload": {
    "items": [
      {
        "point_id": "A001",
        "point_name": "监测点A",
        "data_value": 23.5
      }
    ]
  }
}
```

**步骤1：** 修改 `.env.development`
```bash
VUE_APP_USE_MOCK=false
VUE_APP_API_BASE_URL=http://192.168.1.100:8080
```

**步骤2：** 修改接口地址（如果路径不同）
打开 `src/api/endpoints.js`：
```javascript
MONITOR_POINTS: '/api/v2/monitor/points'
```

**步骤3：** 配置字段映射
打开 `src/api/adapters.config.js`：
```javascript
export const adapters = {
  monitorPoint: {
    fieldMap: {
      id: 'point_id',
      name: 'point_name',
      value: 'data_value'
    },
    dataPath: 'payload.items'
  }
}

export const responseAdapter = {
  isSuccess(res) {
    return res.status === 1  // 后端用status===1表示成功
  },
  getErrorMsg(res) {
    return res.msg
  }
}
```

**步骤4：** 重启服务
```bash
npm run serve
```

**完成！** 所有组件自动使用真实接口，字段自动适配。

---

### 场景3：新增页面

**需求：** 新增一个交通监控页面，支持时间轴控制

**步骤1：** 复制模板
```bash
cp src/views/ExamplePage.vue src/views/trafficMonitor/index.vue
```

**步骤2：** 创建自己的API文件
创建 `src/api/traffic.js`：
```javascript
import request from '@/utils/request'
import { ENDPOINTS } from './endpoints'

// Mock数据
function getTrafficDataMock() {
  return {
    code: 200,
    data: [
      { id: 'R001', name: '路口A', flow: 150, status: 1 }
    ]
  }
}

export const TrafficAPI = {
  async getTrafficData(params) {
    return request({
      url: ENDPOINTS.TRAFFIC_DATA,  // 在endpoints.js中添加
      method: 'get',
      params,
      mock: getTrafficDataMock  // Mock函数
    })
  }
}
```

**步骤3：** 修改页面内容
```vue
<template>
  <div class="traffic-monitor">
    <TimelineControl />
    
    <TrafficFlowPanel />
    <RoadStatusPanel />
  </div>
</template>

<script>
import timelineMixin from '@/mixins/timelineMixin'
import { TrafficAPI } from '@/api/traffic'

export default {
  mixins: [timelineMixin],
  
  methods: {
    async onTimeChange(time) {
      // 加载交通数据
      const data = await TrafficAPI.getTrafficData({ time })
      this.updateDisplay(data)
    }
  }
}
</script>
```

**步骤4：** 添加路由
打开 `src/router/index.js`：
```javascript
{
  path: 'traffic',
  component: () => import('@/views/trafficMonitor/index.vue')
}
```

**完成！** 新页面已自动接入时间轴功能。

---

### 场景4：新增API接口

**需求：** 新增获取告警列表的接口

**步骤1：** 添加端点
打开 `src/api/endpoints.js`：
```javascript
export const ENDPOINTS = {
  // ...现有端点
  ALERT_LIST: '/api/alert/list'
}
```

**步骤2：** 编写API函数
创建或打开 `src/api/alert.js`：
```javascript
import request from '@/utils/request'
import { ENDPOINTS } from './endpoints'

export const AlertAPI = {
  async getAlertList(params) {
    return request({
      url: ENDPOINTS.ALERT_LIST,
      method: 'get',
      params,
      mock: getAlertListMock  // Mock函数（可选）
    })
  }
}
```

**步骤3：** 使用
```javascript
import { AlertAPI } from '@/api/alert'

const alerts = await AlertAPI.getAlertList({ level: 3 })
```

**完成！** 自动支持Mock切换。

---

## 🎨 自定义主题

### 修改主色调

打开 `src/config/theme.js`：
```javascript
colors: {
  primary: '#FF5722',      // 主色
  secondary: '#4CAF50',    // 辅助色
  accent: '#FFC107'        // 强调色
}
```

### 修改风险等级

```javascript
riskLevels: {
  0: { color: '#67C23A', text: '优秀' },
  1: { color: '#188FFF', text: '良好' },
  2: { color: '#FDEA6B', text: '一般' },
  3: { color: '#FF9F0A', text: '较差' },
  4: { color: '#C70101', text: '极差' }
}
```

### 修改地图中心

打开 `src/config/project.js`：
```javascript
map: {
  center: [116.4074, 39.9042],  // [经度, 纬度]
  zoom: 12
}
```

**常用城市坐标：**
- 北京：[116.4074, 39.9042]
- 上海：[121.4737, 31.2304]
- 广州：[113.2644, 23.1291]
- 深圳：[114.0579, 22.5431]

---

## 📁 关键文件说明

### 必须了解的文件

| 文件 | 作用 | 修改频率 |
|------|------|----------|
| `.env.development` | 开发环境配置（Mock开关、API地址） | 高 |
| `src/api/endpoints.js` | 接口地址统一配置 | 高 |
| `src/api/adapters.config.js` | 字段映射配置 | 高 |
| `src/config/theme.js` | 主题配置 | 中 |
| `src/config/project.js` | 项目配置 | 中 |
| `src/mixins/timelineMixin.js` | 时间轴快速接入 | 低（引入即可） |

### 可选了解的文件

| 文件 | 作用 |
|------|------|
| `src/utils/request.js` | 统一请求封装 |
| `src/utils/adapter.js` | 数据适配器工具 |
| `src/store/modules/timeline.js` | 时间轴状态管理 |
| `src/components/TimelineControl` | 时间轴控制组件 |

---

## ⚡ 开发效率对比

### 传统做法 vs 本项目

| 任务 | 传统做法 | 本项目 |
|------|----------|--------|
| **Mock切换真实** | 逐个改API函数 | 改1个环境变量 ✅ |
| **修改接口地址** | 查找所有调用处 | 改1个配置文件 ✅ |
| **后端字段不同** | 改所有组件代码 | 改1个配置文件 ✅ |
| **新增页面** | 复制大量代码 | 3行代码接入 ✅ |
| **接入时间轴** | 手动传值、绑定 | 引入Mixin即可 ✅ |

---

## 🐛 常见问题

### Q: 修改配置后没生效？

A: 重启开发服务器（Ctrl+C 停止，然后 `npm run serve` 重新启动）

### Q: Mock数据和真实接口格式不一致？

A: Mock数据应该模拟真实接口格式。适配器会统一处理两者，确保经过适配后格式一致。

### Q: 如何调试接口？

A: 打开浏览器控制台，查看：
- `[API]` 开头的日志 - API调用信息
- `[Mock请求]` - Mock模式标识
- Network 面板 - 真实请求详情

### Q: 时间轴不响应？

A: 检查：
1. 是否引入了 timelineMixin
2. 是否实现了 onTimeChange 方法
3. 是否初始化了时间范围（initTimeRange）

### Q: 如何添加新的图表？

A: 参考 `src/views/realTime/components/` 下的现有组件，复制修改即可。

---

## 📞 获取帮助

- 查看示例页面：`src/views/ExamplePage.vue`
- 查看API示例：`src/api/map.js` 和 `src/api/monitor.js`
- 查看完整文档：
  - [API接口文档](./API.md)
  - [时间轴接入指南](./TIMELINE_GUIDE.md)
  - [配置说明](./CONFIGURATION.md)

---

## 🎯 总结

本项目的核心优势：

1. **接口联调方便**
   - Mock/真实一键切换
   - 接口地址统一配置
   - 字段自动适配

2. **时间轴完全解耦**
   - 新页面3行代码接入
   - 组件独立响应
   - 易于扩展

3. **配置驱动**
   - 主题、布局、数据源集中配置
   - 修改配置即可定制

4. **开箱即用**
   - 通用组件封装
   - 示例代码完整
   - 文档详细

**祝你开发顺利！** 🚀
