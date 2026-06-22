<template>
  <div class="example-page">
    <!-- 时间轴控制条（可选，如果需要历史回溯功能） -->
    <TimelineControl v-if="isHistoryMode" />

    <!-- 页面内容 -->
    <div class="page-content">
      <!-- 左侧面板 -->
      <div class="left-panels">
        <DataPanel1 />
        <DataPanel2 />
      </div>

      <!-- 中间地图 -->
      <div class="center-map">
        <MapView ref="map" />
      </div>

      <!-- 右侧面板 -->
      <div class="right-panels">
        <DataPanel3 />
        <DataPanel4 />
      </div>
    </div>
  </div>
</template>

<script>
/**
 * 新页面示例
 *
 * 功能：
 * - 展示如何快速接入时间轴
 * - 展示如何使用API和适配器
 * - 作为新页面开发的参考模板
 */

import TimelineControl from '@/components/TimelineControl'
import timelineMixin from '@/mixins/timelineMixin'
import MapView from '@/components/MapView'

export default {
  name: 'ExamplePage',

  components: {
    TimelineControl,
    MapView,
    // 引入你的面板组件
    // DataPanel1,
    // DataPanel2,
    // ...
  },

  // ========== 时间轴接入（3行代码） ==========
  mixins: [timelineMixin],  // 1. 混入时间轴Mixin

  data() {
    return {
      // 你的数据
      mapData: [],
      chartData: {}
    }
  },

  mounted() {
    // 初始化时间范围（如果需要历史回溯功能）
    const today = new Date()
    const start = new Date(today.setHours(0, 0, 0, 0)).toISOString()
    const end = new Date(today.setHours(23, 59, 59, 999)).toISOString()

    this.initTimeRange({ start, end })

    // 加载初始数据
    this.loadData()
  },

  methods: {
    // ========== 时间轴回调（必须实现） ==========
    // 2. 实现 onTimeChange 方法
    onTimeChange(newTime, oldTime) {
      console.log('时间变化:', newTime)

      // 根据时间加载数据
      this.loadData(newTime)
    },

    // ========== 可选：模式切换回调 ==========
    onModeChange(newMode, oldMode) {
      if (newMode === 'realtime') {
        this.$message.info('已切换到实时模式')
        this.startRealtimeUpdate()
      } else {
        this.$message.info('已切换到历史模式')
        this.stopRealtimeUpdate()
      }
    },

    // ========== 业务方法 ==========

    /**
     * 加载数据
     */
    async loadData(time) {
      try {
        // 方式1：直接调用API
        // import { MapAPI } from '@/api/map'
        // const data = await MapAPI.getRiverLevel({ time })

        // 方式2：使用Mixin提供的工具方法
        // const data = await this.loadDataByTime(
        //   time,
        //   MapAPI.getRiverLevel,
        //   { regionCode: '001' }
        // )

        // 更新地图和图表
        // this.updateMap(data)
        // this.updateCharts(data)

      } catch (error) {
        console.error('加载数据失败', error)
        this.$message.error('数据加载失败，请稍后重试')
      }
    },

    /**
     * 更新地图
     */
    updateMap(data) {
      if (this.$refs.map) {
        this.$refs.map.updateMarkers(data)
      }
    },

    /**
     * 更新图表
     */
    updateCharts(data) {
      this.chartData = {
        // 你的图表配置
      }
    },

    /**
     * 开始实时更新
     */
    startRealtimeUpdate() {
      this.timer = setInterval(() => {
        this.loadData()
      }, 5000)  // 每5秒更新一次
    },

    /**
     * 停止实时更新
     */
    stopRealtimeUpdate() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    }
  },

  beforeDestroy() {
    this.stopRealtimeUpdate()
  }
}
</script>

<style lang="scss" scoped>
.example-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #000;
}

.page-content {
  flex: 1;
  display: flex;
  gap: 20px;
  padding: 20px;
  overflow: hidden;
}

.left-panels,
.right-panels {
  width: 400px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.center-map {
  flex: 1;
  position: relative;
  background: rgba(0, 21, 51, 0.6);
  border-radius: 8px;
  overflow: hidden;
}
</style>
