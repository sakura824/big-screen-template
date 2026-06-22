# API 接口文档

本文档说明项目中所有API接口的使用方法、参数说明和返回格式。

## 📋 目录

- [快速开始](#快速开始)
- [接口配置](#接口配置)
- [数据适配](#数据适配)
- [接口列表](#接口列表)

---

## 🚀 快速开始

### Mock模式 vs 真实接口

**开发初期（使用Mock数据）：**

```bash
# .env.development
VUE_APP_USE_MOCK=true
```

**联调阶段（对接真实接口）：**

```bash
# .env.development
VUE_APP_USE_MOCK=false
VUE_APP_API_BASE_URL=http://192.168.1.100:8080
```

**一键切换，无需修改代码！**

---

## ⚙️ 接口配置

### 1. 修改接口地址

打开 `src/api/endpoints.js`：

```javascript
export const ENDPOINTS = {
  MONITOR_POINTS: '/api/monitor/points',  // 改成你的接口路径
  // ...
}
```

### 2. 配置字段映射

如果后端字段和标准格式不一致，打开 `src/api/adapters.config.js`：

```javascript
export const adapters = {
  monitorPoint: {
    fieldMap: {
      id: 'stationId',        // 标准字段 -> 后端字段
      name: 'stationName',
      value: 'currentValue',
      // ...
    },
    dataPath: 'data.records'  // 数据在响应体中的路径
  }
}
```

### 3. 配置响应格式

如果后端成功/失败标识不同，在 `src/api/adapters.config.js` 中修改：

```javascript
export const responseAdapter = {
  isSuccess(response) {
    return response.code === 200  // 改成你的成功判断
  },
  getErrorMsg(response) {
    return response.message       // 改成你的错误信息字段
  }
}
```

---

## 🔄 数据适配

### 标准数据格式

所有监测点数据统一使用以下格式：

```javascript
{
  id: '',           // 站点ID
  name: '',         // 站点名称
  value: 0,         // 监测数值
  status: 0,        // 状态等级 0-4
  lng: 0,           // 经度
  lat: 0,           // 纬度
  type: '',         // 类型
  updateTime: ''    // 更新时间
}
```

### 自动适配示例

假设后端返回：

```json
{
  "code": 200,
  "data": {
    "records": [
      {
        "stationId": "A001",
        "stationName": "监测点A",
        "currentValue": 23.5
      }
    ]
  }
}
```

配置适配器后，自动转换为：

```json
{
  "id": "A001",
  "name": "监测点A",
  "value": 23.5
}
```

**组件无需关心后端字段差异！**

---

## 📡 接口列表

### 地图相关 (MapAPI)

#### 1. 获取监测点数据

```javascript
import { MapAPI } from '@/api/map'

// 调用
const data = await MapAPI.getRiverLevel({
  regionCode: '001'
})

// 返回格式（标准格式）
[
  {
    id: 'A001',
    name: '监测点A',
    value: 23.5,
    status: 2,
    lng: 116.4074,
    lat: 39.9042,
    type: 'water-level',
    updateTime: '2026-06-22 10:30:00'
  }
]
```

**参数说明：**
- `regionCode` (可选): 区域编码

**原接口路径：** `/psxtJcSsjcLatest/queryLatestJoinInfo`
**新接口路径：** 在 `endpoints.js` 中配置 `MONITOR_POINTS`

---

#### 2. 获取环境监测站数据

```javascript
const data = await MapAPI.getRainfallStation()

// 返回标准格式（同监测点）
```

**原接口路径：** `/spongeCityRainfallStation/latest/list`
**新接口路径：** `ENVIRONMENT_STATIONS`

---

#### 3. 获取重点监测点数据

```javascript
const data = await MapAPI.getFloodPronePoints({
  page: 1,
  pageSize: 20
})

// 返回标准格式（同监测点）
```

**原接口路径：** `/psxtJsYld/page`
**新接口路径：** `KEY_POINTS`

---

#### 4. 获取设备站点数据

```javascript
const data = await MapAPI.getPumpStations({
  status: 1  // 1-运行中 0-停止
})

// 返回格式
[
  {
    id: 'D001',
    name: '1号设备',
    value: 75,        // 负荷百分比
    status: 1,
    lng: 116.4074,
    lat: 39.9042,
    workStatus: 1     // 设备特有：工作状态
  }
]
```

**原接口路径：** `/psxtJsCz/pageWithSub`
**新接口路径：** `DEVICE_STATIONS`

---

### 监测服务 (MonitorService)

#### 1. 获取实时监测数据

```javascript
import { MonitorService } from '@/api/monitor'

const data = await MonitorService.getWaterloggingPoints({
  time: '2026-06-22 10:00:00'
})
```

**原接口路径：** `/api/realTimeMonitorNextTwoHours`
**新接口路径：** `MONITOR_LATEST`

---

#### 2. 获取时间序列数据

```javascript
const data = await MonitorService.getTimeSeriesData({
  deviceId: 'A001',
  startTime: '2026-06-22 00:00:00',
  endTime: '2026-06-22 23:59:59'
})

// 返回格式
{
  times: ['2026-06-22 00:00', '2026-06-22 01:00', ...],
  values: [12.5, 13.2, 14.1, ...]
}
```

**原接口路径：** `/floodForecastBasinRainfall/queryWithAreaDetails`
**新接口路径：** `MONITOR_TREND`

---

#### 3. 获取历史事件列表

```javascript
const data = await MonitorService.getHistoryEvents({
  page: 1,
  pageSize: 10
})

// 返回格式
{
  records: [
    {
      eventId: 'E001',
      eventName: '2026年6月强降雨',
      startTime: '2026-06-20 08:00',
      endTime: '2026-06-22 18:00',
      level: 3
    }
  ],
  total: 50
}
```

**新接口路径：** `HISTORY_EVENTS`

---

#### 4. 获取历史时间序列

```javascript
const data = await MonitorService.getHistoryTimeSeries('E001')

// 返回时间序列数据（同上）
```

**新接口路径：** `HISTORY_DATA`

---

## 🔧 高级用法

### 强制使用Mock

即使 `.env` 中设置了 `VUE_APP_USE_MOCK=false`，也可以单独强制某个接口使用Mock：

```javascript
const data = await request({
  url: ENDPOINTS.MONITOR_POINTS,
  method: 'get',
  params: { id: 1 },
  mock: getMockData,
  forceMock: true  // 强制使用Mock
})
```

### 反向适配（提交数据）

将标准格式转换为后端格式：

```javascript
import { reverseAdapt } from '@/utils/adapter'

const standardData = {
  id: 'A001',
  name: '监测点A',
  value: 23.5
}

const backendData = reverseAdapt(standardData, 'monitorPoint')
// => { stationId: 'A001', stationName: '监测点A', currentValue: 23.5 }
```

---

## 📝 新增接口

### 步骤1：添加端点

在 `src/api/endpoints.js` 中添加：

```javascript
export const ENDPOINTS = {
  // ... 现有端点
  MY_NEW_API: '/api/my/new/path'
}
```

### 步骤2：编写API函数

在对应的API文件中添加：

```javascript
async getMyData(params) {
  const rawData = await request({
    url: ENDPOINTS.MY_NEW_API,
    method: 'get',
    params,
    mock: getMyDataMock  // Mock函数（可选）
  })

  // 如果需要适配，调用适配器
  return adaptData(rawData, 'myDataType')
}
```

### 步骤3：配置适配器（如果需要）

在 `src/api/adapters.config.js` 中添加：

```javascript
export const adapters = {
  // ... 现有适配器
  myDataType: {
    fieldMap: {
      id: 'myId',
      name: 'myName'
    },
    dataPath: 'data'
  }
}
```

---

## ❓ 常见问题

### Q: Mock数据和真实接口返回格式不一致怎么办？

A: Mock数据应该模拟真实接口的返回格式。适配器会统一处理Mock和真实数据，确保两者经过适配后格式一致。

### Q: 后端接口地址经常变化怎么办？

A: 只需修改 `src/api/endpoints.js` 文件，所有接口自动更新。

### Q: 如何调试接口？

A: 
1. 打开浏览器控制台，查看 `[API]` 开头的日志
2. 查看 Network 面板的请求详情
3. Mock模式下会显示 `[Mock请求]` 标识

### Q: 如何处理接口错误？

A: 所有错误已在 `request.js` 中统一处理，会自动显示错误提示。特殊错误需要自行处理：

```javascript
try {
  const data = await MapAPI.getRiverLevel()
} catch (error) {
  // 自定义错误处理
  console.error('获取数据失败', error)
}
```

---

## 📚 相关文档

- [快速上手指南](./QUICKSTART.md)
- [配置说明](./CONFIGURATION.md)
- [时间轴接入指南](./TIMELINE_GUIDE.md)
