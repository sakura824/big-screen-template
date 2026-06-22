<template>
  <div class="timeline-control">
    <!-- 播放控制 -->
    <div class="play-controls">
      <el-button
        :icon="isPlaying ? 'el-icon-video-pause' : 'el-icon-video-play'"
        @click="handleTogglePlay"
        circle
        size="small"
        type="primary"
      />

      <el-select
        v-model="currentSpeed"
        @change="handleSpeedChange"
        size="small"
        style="width: 80px; margin-left: 10px;"
      >
        <el-option label="0.5x" :value="0.5" />
        <el-option label="1x" :value="1" />
        <el-option label="2x" :value="2" />
        <el-option label="4x" :value="4" />
      </el-select>
    </div>

    <!-- 时间轴 -->
    <div class="timeline-slider">
      <el-slider
        v-model="currentTimeIndex"
        :min="0"
        :max="timePoints.length - 1"
        :format-tooltip="formatTooltip"
        @change="handleSliderChange"
      />
    </div>

    <!-- 时间显示 -->
    <div class="time-display">
      {{ currentTimeDisplay }}
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'TimelineControl',

  props: {
    // 时间间隔（毫秒）
    timeStep: {
      type: Number,
      default: 5 * 60 * 1000  // 默认5分钟
    }
  },

  data() {
    return {
      currentTimeIndex: 0,
      playTimer: null,
      currentSpeed: 1
    }
  },

  computed: {
    ...mapGetters('timeline', ['currentTime', 'isPlaying', 'timeRange', 'playSpeed']),

    // 生成时间点数组
    timePoints() {
      if (!this.timeRange.start || !this.timeRange.end) {
        return []
      }

      const points = []
      const start = new Date(this.timeRange.start).getTime()
      const end = new Date(this.timeRange.end).getTime()

      for (let time = start; time <= end; time += this.timeStep) {
        points.push(new Date(time).toISOString())
      }

      return points
    },

    currentTimeDisplay() {
      if (!this.currentTime) {
        return '--'
      }

      return new Date(this.currentTime).toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      })
    }
  },

  watch: {
    isPlaying(val) {
      if (val) {
        this.startPlay()
      } else {
        this.stopPlay()
      }
    },

    playSpeed(val) {
      this.currentSpeed = val
      // 如果正在播放，重启播放以应用新速度
      if (this.isPlaying) {
        this.stopPlay()
        this.startPlay()
      }
    },

    currentTime(val) {
      // 同步滑块位置
      if (val) {
        const index = this.timePoints.findIndex(t => t === val)
        if (index !== -1 && index !== this.currentTimeIndex) {
          this.currentTimeIndex = index
        }
      }
    }
  },

  methods: {
    ...mapActions('timeline', ['updateTime', 'togglePlay', 'setPlaySpeed']),

    // 滑块变化
    handleSliderChange(index) {
      const time = this.timePoints[index]
      if (time) {
        this.updateTime(time)
      }
    },

    // 播放/暂停
    handleTogglePlay() {
      this.togglePlay()
    },

    // 改变速度
    handleSpeedChange(speed) {
      this.setPlaySpeed(speed)
    },

    // 开始播放
    startPlay() {
      this.stopPlay() // 先清除旧定时器

      const interval = 1000 / this.currentSpeed

      this.playTimer = setInterval(() => {
        if (this.currentTimeIndex >= this.timePoints.length - 1) {
          // 播放完毕
          this.currentTimeIndex = 0
          this.handleSliderChange(0)
          this.togglePlay()
        } else {
          this.currentTimeIndex++
          this.handleSliderChange(this.currentTimeIndex)
        }
      }, interval)
    },

    // 停止播放
    stopPlay() {
      if (this.playTimer) {
        clearInterval(this.playTimer)
        this.playTimer = null
      }
    },

    formatTooltip(index) {
      const time = this.timePoints[index]
      if (!time) return ''

      return new Date(time).toLocaleString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    }
  },

  beforeDestroy() {
    this.stopPlay()
  }
}
</script>

<style lang="scss" scoped>
.timeline-control {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px 20px;
  background: rgba(0, 21, 51, 0.8);
  border-radius: 8px;
  backdrop-filter: blur(10px);

  .play-controls {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .timeline-slider {
    flex: 1;
    padding: 0 20px;

    ::v-deep .el-slider__runway {
      background: rgba(255, 255, 255, 0.1);
    }

    ::v-deep .el-slider__bar {
      background: var(--primary-blue, #0099FF);
    }

    ::v-deep .el-slider__button {
      border-color: var(--primary-blue, #0099FF);
    }
  }

  .time-display {
    flex-shrink: 0;
    font-size: 14px;
    color: var(--primary-blue, #0099FF);
    font-weight: bold;
    min-width: 180px;
    text-align: right;
  }
}
</style>
