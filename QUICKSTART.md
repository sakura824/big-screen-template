# 快速上手指南

## 🚀 5分钟快速开始

### 1. 安装依赖（1分钟）

```bash
npm install
```

### 2. 启动项目（1分钟）

```bash
npm run serve
```

默认访问地址：http://localhost:8080

**默认登录账号：**
- 用户名：`admin`
- 密码：`123456`

### 3. 修改标题和主题色（3分钟）

**修改项目名称：**

打开 `.env` 文件（如果没有就创建），添加：
```bash
VUE_APP_TITLE=我的数据大屏
```

**修改主题色：**

打开 `src/config/theme.js`，修改：
```javascript
colors: {
  primary: '#FF5722',      // 改为你的品牌色
  secondary: '#00D4AA',
  accent: '#FF9F0A'
}
```

保存后重启开发服务器，刷新页面即可看到效果！

---

## 📝 典型使用场景

### 场景1：制作交通监控大屏

**步骤：**

1. 修改 `src/config/project.js`：
```javascript
project: {
  name: '城市交通监控大屏'
},
regions: [
  { code: '001', name: '东城区', color: '#0099FF' },
  { code: '002', name: '西城区', color: '#00D4AA' }
],
monitorTypes: [
  {
    id: 'traffic-flow',
    name: '车流量监测',
    icon: 'traffic.png',
    fields: [
      { key: 'name', label: '路口名称', type: 'string' },
      { key: 'flow', label: '车流量(辆/小时)', type: 'number' }
    ]
  }
]
```

2. 修改面板标题 `src/views/realTime/index.vue`：
```javascript
panelGroups: [
  {
    id: "group-1",
    panels: [
      { title: "路口分布", component: "DrainagePipelinePanel" },
      { title: "车流监测", component: "WaterloggingStatusPanel" }
    ]
  }
]
```

3. 替换 Mock 数据（可选）：修改 `src/mock/` 目录下的数据

### 场景2：制作环境监测大屏

只需修改配置，步骤类似场景1：

```javascript
monitorTypes: [
  {
    id: 'air-quality',
    name: 'PM2.5监测',
    fields: [
      { key: 'name', label: '站点名称', type: 'string' },
      { key: 'pm25', label: 'PM2.5(μg/m³)', type: 'number' },
      { key: 'aqi', label: 'AQI指数', type: 'number' }
    ]
  }
]
```

---

## 🎨 常用自定义

### 修改风险等级

打开 `src/config/theme.js`：

```javascript
riskLevels: {
  0: { color: '#67C23A', text: '优秀' },    // 改为你的等级名称
  1: { color: '#188FFF', text: '良好' },
  2: { color: '#FDEA6B', text: '一般' },
  3: { color: '#FF9F0A', text: '较差' },
  4: { color: '#C70101', text: '极差' }
}
```

### 修改地图中心点

打开 `src/config/project.js`：

```javascript
map: {
  center: [116.4074, 39.9042],  // [经度, 纬度]，改为你的城市坐标
  zoom: 12
}
```

**常用城市坐标：**
- 北京：[116.4074, 39.9042]
- 上海：[121.4737, 31.2304]
- 广州：[113.2644, 23.1291]
- 深圳：[114.0579, 22.5431]

### 修改数据更新方式

打开 `src/config/dataSource.js`：

```javascript
export default {
  updateMode: 'websocket',  // 改为 'polling'(轮询) 或 'websocket'(实时)
  polling: {
    interval: 3000  // 轮询间隔（毫秒）
  }
}
```

---

## 🔌 接入真实数据

### 一键切换Mock/真实接口

**开发初期（使用Mock数据）：**

打开 `.env.development`：
```bash
VUE_APP_USE_MOCK=true
```

**联调阶段（对接真实接口）：**

打开 `.env.development`：
```bash
VUE_APP_USE_MOCK=false
VUE_APP_API_BASE_URL=http://192.168.1.100:8080
```

重启服务即可，**无需修改任何代码！**

---

### 配置接口地址

如果后端接口路径不同，修改 `src/api/endpoints.js`：

```javascript
export const ENDPOINTS = {
  MONITOR_POINTS: '/api/monitor/points',  // 改成你的接口路径
  ENVIRONMENT_STATIONS: '/api/environment/stations',
  // ...
}
```

---

### 配置字段映射

如果后端字段名和标准格式不一致，修改 `src/api/adapters.config.js`：

```javascript
export const adapters = {
  monitorPoint: {
    fieldMap: {
      id: 'stationId',        // 标准字段 -> 后端字段名
      name: 'stationName',
      value: 'currentValue',
      status: 'riskLevel',
      lng: 'longitude',
      lat: 'latitude'
    },
    dataPath: 'data.records'  // 数据在响应体中的路径
  }
}
```

**只需改这一个文件，所有组件自动适配！**

详细说明见 [API接口文档](./API.md)

---

### 配置响应格式

如果后端成功/失败标识不同，在 `src/api/adapters.config.js` 中修改：

```javascript
export const responseAdapter = {
  isSuccess(response) {
    // 方式1：code === 200
    return response.code === 200
    
    // 方式2：success === true
    // return response.success === true
    
    // 方式3：status === 'ok'
    // return response.status === 'ok'
  }
}
```

---

## 📦 内置模板

项目提供4个预设模板，可直接使用：

### 1. 通用监控模板 (generic-monitor)
- 适用场景：万能模板，适合任何监控场景
- 特点：简洁、通用

### 2. 洪涝监测模板 (flood-monitor)
- 适用场景：水利、防汛
- 特点：水位、降雨相关配置

### 3. 交通监控模板 (traffic-monitor)
- 适用场景：道路、车流监控
- 特点：车流、拥堵配置

### 4. 环境监测模板 (environment-monitor)
- 适用场景：空气质量、环保
- 特点：PM2.5、AQI配置

**使用模板：**

```javascript
import { applyTemplate } from '@/templates'

// 在 main.js 中应用
applyTemplate('generic-monitor')  // 使用通用模板
```

---

## 🎯 项目结构说明

```
src/
├── api/              # 接口定义（修改这里对接真实API）
├── assets/           # 图片、图标
├── components/       # 通用组件（一般不需要改）
├── config/          # ⭐ 配置文件（主要修改这里）
│   ├── theme.js     # 主题配置：颜色、字体、风险等级
│   ├── project.js   # 项目配置：名称、区域、监测类型
│   ├── layout.js    # 布局配置：面板宽度
│   └── dataSource.js # 数据源配置：轮询/WebSocket
├── mock/            # Mock数据（开发时用，可选修改）
├── store/           # 状态管理（一般不需要改）
├── templates/       # 场景模板（可选择使用）
├── views/           # 页面视图（需要修改面板标题时改这里）
│   ├── realTime/    # 实时监控页面
│   └── history/     # 历史回溯页面
└── main.js          # 入口文件
```

**新手只需关注：**
1. `src/config/` - 修改配置
2. `src/views/realTime/index.vue` - 修改面板标题
3. `src/api/` - 对接真实接口

---

## ❓ 常见问题

### Q: 修改配置后没生效？

A: 重启开发服务器（Ctrl+C 停止，然后 `npm run serve` 重新启动）

### Q: 地图不显示？

A: 检查 `src/config/project.js` 中的 `map.center` 坐标是否正确

### Q: 想修改左侧面板内容？

A: 修改 `src/views/realTime/index.vue` 中的 `panelGroups` 配置

### Q: 如何添加新的图表？

A: 参考 `src/views/realTime/components/` 目录下的现有组件，复制一个修改即可

### Q: 如何修改登录账号？

A: 修改 `src/mock/auth.js` 中的 `loginMock` 函数

---

## 📞 需要帮助？

- 查看详细文档：[CONFIGURATION.md](./CONFIGURATION.md)
- 查看README：[README.md](./README.md)
- 提交问题：https://github.com/your-repo/issues
