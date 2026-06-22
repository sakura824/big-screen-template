# 时间轴接入指南

本文档说明如何让新页面/组件快速接入时间轴（进度条）功能。

## 🎯 核心思想

**完全解耦：进度条 ↔️ Vuex ↔️ 业务组件**

- 进度条组件：修改 Vuex 状态
- 业务组件：监听 Vuex 状态
- 新页面：引入 Mixin，3行代码接入

---

## 🚀 快速接入（3步）

### 场景1：新增页面

创建 `src/views/myPage/index.vue`：

```vue
<template>
  <div class="my-page">
    <!-- 时间轴控制条 -->
    <TimelineControl />
    
    <!-- 你的业务面板 -->
    <div class="panels">
      <MyPanel1 />
      <MyPanel2 />
    </div>
  </div>
</template>

<script>
import TimelineControl from '@/components/TimelineControl'
import timelineMixin from '@/mixins/timelineMixin'  // 🔥 步骤1：引入

export default {
  components: { TimelineControl },
  mixins: [timelineMixin],  // 🔥 步骤2：混入
  
  mounted() {
    // 初始化时间范围
    this.initTimeRange({
      start: '2026-06-22 00:00:00',
      end: '2026-06-22 23:59:59'
    })
  },
  
  methods: {
    // 🔥 步骤3：实现回调
    onTimeChange(newTime, oldTime) {
      console.log('时间变化:', newTime)
      
      // 加载该时间点的数据
      this.loadMyData(newTime)
    }
  }
}
</script>
```

**完成！** 进度条拖动/播放时，`onTimeChange` 自动触发。

---

### 场景2：现有组件接入

任何组件都可以独立接入：

```vue
<script>
import timelineMixin from '@/mixins/timelineMixin'

export default {
  mixins: [timelineMixin],
  
  methods: {
    onTimeChange(newTime) {
      // 根据时间更新图表
      this.updateChart(newTime)
    }
  }
}
</script>
```

---

## 📚 可用状态和方法

### 可用状态（computed）

```javascript
this.currentTime      // 当前时间
this.isPlaying        // 是否播放中
this.playSpeed        // 播放速度 0.5/1/2/4
this.timeRange        // 时间范围 {start, end}
this.mode             // 模式 'realtime' | 'history'
this.isHistoryMode    // 是否历史模式
this.isRealtimeMode   // 是否实时模式
```

### 可用方法（methods）

```javascript
// 时间控制
this.updateTime(time)                    // 设置当前时间
this.togglePlay()                        // 播放/暂停切换
this.play()                              // 开始播放
this.pause()                             // 暂停播放
this.setPlaySpeed(speed)                 // 设置播放速度

// 模式切换
this.switchMode('history')               // 切换模式
this.switchToHistory({ start, end })     // 切换到历史模式
this.switchToRealtime()                  // 切换到实时模式

// 时间范围
this.initTimeRange({ start, end })       // 初始化时间范围

// 工具方法
this.loadDataByTime(time, apiFunc, params)  // 根据时间加载数据
this.formatTime(time, format)               // 格式化时间
```

---

## 🎨 实现回调方法

### 必须实现：onTimeChange

```javascript
methods: {
  /**
   * 时间变化回调（必须实现）
   * @param {String} newTime - 新时间
   * @param {String} oldTime - 旧时间
   */
  onTimeChange(newTime, oldTime) {
    console.log('时间从', oldTime, '变化到', newTime)
    
    // 加载该时间点的数据
    this.loadData(newTime)
  }
}
```

### 可选实现：onModeChange

```javascript
methods: {
  /**
   * 模式切换回调（可选）
   * @param {String} newMode - 'realtime' | 'history'
   */
  onModeChange(newMode, oldMode) {
    if (newMode === 'realtime') {
      // 切换到实时模式
      this.startPolling()
    } else {
      // 切换到历史模式
      this.stopPolling()
    }
  }
}
```

### 可选实现：onPlayStatusChange

```javascript
methods: {
  /**
   * 播放状态变化回调（可选）
   * @param {Boolean} isPlaying
   */
  onPlayStatusChange(isPlaying) {
    if (isPlaying) {
      console.log('开始播放')
    } else {
      console.log('暂停播放')
    }
  }
}
```

---

## 💡 使用工具方法

### loadDataByTime - 根据时间加载数据

```javascript
methods: {
  async onTimeChange(time) {
    // 使用工具方法加载数据
    const data = await this.loadDataByTime(
      time,
      MapAPI.getRiverLevel,  // API函数
      { regionCode: '001' }  // 额外参数
    )
    
    if (data) {
      this.updateDisplay(data)
    }
  }
}
```

### formatTime - 格式化时间

```javascript
computed: {
  displayTime() {
    return this.formatTime(this.currentTime, 'YYYY-MM-DD HH:mm:ss')
  }
}
```

---

## 🌟 完整示例

### 示例1：交通监控页面

```vue
<template>
  <div class="traffic-page">
    <TimelineControl />
    
    <div class="content">
      <!-- 左侧面板 -->
      <div class="left-panels">
        <TrafficFlowPanel ref="flowPanel" />
        <RoadStatusPanel ref="roadPanel" />
      </div>
      
      <!-- 地图 -->
      <MapView ref="map" />
      
      <!-- 右侧面板 -->
      <div class="right-panels">
        <AlertPanel ref="alertPanel" />
      </div>
    </div>
  </div>
</template>

<script>
import TimelineControl from '@/components/TimelineControl'
import timelineMixin from '@/mixins/timelineMixin'
import TrafficFlowPanel from './components/TrafficFlowPanel.vue'
import RoadStatusPanel from './components/RoadStatusPanel.vue'
import AlertPanel from './components/AlertPanel.vue'
import MapView from '@/components/MapView'

export default {
  name: 'TrafficPage',
  
  components: {
    TimelineControl,
    TrafficFlowPanel,
    RoadStatusPanel,
    AlertPanel,
    MapView
  },
  
  mixins: [timelineMixin],
  
  mounted() {
    // 初始化今天的时间范围
    const today = new Date()
    const start = new Date(today.setHours(0, 0, 0, 0)).toISOString()
    const end = new Date(today.setHours(23, 59, 59, 999)).toISOString()
    
    this.initTimeRange({ start, end })
  },
  
  methods: {
    // 时间变化时通知所有子组件
    onTimeChange(newTime) {
      console.log('交通页面时间变化:', newTime)
      
      // 方式1：直接调用子组件方法
      this.$refs.flowPanel?.loadData(newTime)
      this.$refs.roadPanel?.loadData(newTime)
      this.$refs.map?.updateMarkers(newTime)
      
      // 方式2：使用事件总线
      this.$eventBus.$emit('time-changed', newTime)
    },
    
    onModeChange(newMode) {
      if (newMode === 'realtime') {
        this.$message.info('已切换到实时模式')
        this.loadRealtimeData()
      } else {
        this.$message.info('已切换到历史回溯模式')
      }
    }
  }
}
</script>
```

---

### 示例2：面板组件独立响应

```vue
<template>
  <PanelBox title="车流监测">
    <div v-if="isHistoryMode" class="time-badge">
      历史时间：{{ formatTime(currentTime) }}
    </div>
    
    <Echart :options="chartOptions" />
  </PanelBox>
</template>

<script>
import timelineMixin from '@/mixins/timelineMixin'
import { getTrafficFlowAPI } from '@/api/traffic'

export default {
  mixins: [timelineMixin],
  
  data() {
    return {
      chartOptions: {}
    }
  },
  
  methods: {
    async onTimeChange(time) {
      // 使用Mixin提供的工具方法
      const data = await this.loadDataByTime(
        time,
        getTrafficFlowAPI,
        { roadId: 'R001' }
      )
      
      if (data) {
        this.updateChart(data)
      }
    },
    
    updateChart(data) {
      this.chartOptions = {
        xAxis: { data: data.times },
        series: [{
          type: 'line',
          data: data.values
        }]
      }
    }
  }
}
</script>
```

---

## 🔧 高级用法

### 父子组件协同

**父组件：**
```javascript
methods: {
  onTimeChange(time) {
    // 通知所有子组件
    this.$children.forEach(child => {
      if (typeof child.updateData === 'function') {
        child.updateData(time)
      }
    })
  }
}
```

**子组件：**
```javascript
methods: {
  updateData(time) {
    // 响应父组件通知
    this.loadData(time)
  }
}
```

---

### 条件响应

```javascript
methods: {
  onTimeChange(time) {
    // 只在历史模式下响应
    if (!this.isHistoryMode) return
    
    this.loadData(time)
  }
}
```

---

### 防抖处理

```javascript
import { debounce } from 'lodash-es'

export default {
  mixins: [timelineMixin],
  
  created() {
    // 防抖处理，避免快速拖动时频繁请求
    this.debouncedLoadData = debounce(this.loadData, 300)
  },
  
  methods: {
    onTimeChange(time) {
      this.debouncedLoadData(time)
    },
    
    async loadData(time) {
      const data = await this.loadDataByTime(time, getDataAPI)
      this.updateDisplay(data)
    }
  }
}
```

---

## ❓ 常见问题

### Q: 如何初始化时间范围？

A: 在页面 `mounted` 中调用：

```javascript
mounted() {
  this.initTimeRange({
    start: '2026-06-22 00:00:00',
    end: '2026-06-22 23:59:59'
  })
}
```

### Q: 如何获取当前时间？

A: 直接使用 `this.currentTime`：

```javascript
computed: {
  displayText() {
    return `当前时间：${this.currentTime}`
  }
}
```

### Q: 如何判断是否在播放？

A: 使用 `this.isPlaying`：

```javascript
watch: {
  isPlaying(val) {
    if (val) {
      console.log('正在播放')
    }
  }
}
```

### Q: 子组件如何接入？

A: 子组件同样引入 Mixin 即可独立响应时间变化。

### Q: 不想让某个组件响应时间变化怎么办？

A: 不引入 timelineMixin 即可，该组件不会收到时间变化通知。

### Q: 如何手动设置时间？

A: 调用 `this.updateTime(time)`：

```javascript
methods: {
  jumpToTime() {
    this.updateTime('2026-06-22 10:00:00')
  }
}
```

---

## 🎯 最佳实践

### 1. 页面级接入

页面负责：
- 初始化时间范围
- 分发时间变化到子组件

### 2. 组件级接入

组件负责：
- 独立响应时间变化
- 加载和显示数据

### 3. 性能优化

- 使用防抖避免频繁请求
- 缓存已加载的数据
- 只在需要时才加载数据

### 4. 错误处理

```javascript
methods: {
  async onTimeChange(time) {
    try {
      const data = await this.loadDataByTime(time, getDataAPI)
      this.updateDisplay(data)
    } catch (error) {
      console.error('加载数据失败', error)
      this.$message.error('数据加载失败，请稍后重试')
    }
  }
}
```

---

## 📚 相关文档

- [快速上手指南](./QUICKSTART.md)
- [API接口文档](./API.md)
- [配置说明](./CONFIGURATION.md)
