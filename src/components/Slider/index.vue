<template>
  <div class="slider-wrapper" v-if="value !== null">
    <div
      class="play-icon"
      :style="{
        background: `url(${require(`@/assets/images/slider_${
          isPlaying ? 'pause' : 'play'
        }.png`)})`,
        'background-size': '100% 100%',
      }"
      @click="togglePlay"
    ></div>
    <div class="slider-main">
      <vue-slider
        tooltip="always"
        v-model="currentTimeIndex"
        :min="0"
        :max="sliderMaxValue"
        :lazy="true"
        :process-style="processStyle"
        :rail-style="railStyle"
        :stepStyle="stepStyle"
        :tooltip-formatter="formatTooltip"
        @drag-start="onDragStart"
        @drag-end="onDragEnd"
        :marks="sliderMarks"
        @change="onTimelineChange"
        :zoom="scale"
      >
      </vue-slider>
    </div>
  </div>
</template>

<script>
/**
 * [独立组件] 纯时间轴滑块 (TimeSlider)
 * 逻辑重构：恢复了原版的 `emitFromStartToIndex` 按序加载逻辑，并抽离了 Vuex 强依赖。
 * 将原本写死的 Vuex 状态（如 scale, isLoading）转为 props 传入，实现真正的独立可用。
 */
import VueSlider from 'vue-slider-component'
import 'vue-slider-component/theme/antd.css'

const INTERVAL_DURATION = 2000

export default {
  name: 'TimeSlider',
  components: {
    VueSlider
  },
  props: {
    value: {
      type: Number,
      default: 0,
      required: true
    },
    intervalDuration: {
      type: Number,
      default: 5000,
    },
    timeList: {
      type: Array,
      default: () => []
    },
    autoPlay: {
      type: Boolean,
      default: false
    },
    showAllTime: {
      type: Boolean,
      default: false
    },
    // 将原本强绑定的 vuex scale 提取为 prop，方便独立使用
    scale: {
      type: Number,
      default: 1
    },
    // 将原本强绑定的 vuex loading 提取为 prop
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isPlaying: false,
      intervalTimer: null,
      interval_duration: this.intervalDuration || INTERVAL_DURATION,
      processStyle: { backgroundColor: '#409EFF', height: '8px' },
      railStyle: { backgroundColor: '#E4E7ED', height: '8px' },
      stepStyle: { height: '8px', width: '8px' },
      isFirstLoad: true
    }
  },
  watch: {
    timeList: {
      handler() {
        this.$nextTick(() => {
          this.updateStepColors()
        })
      },
      deep: true
    },
    value: {
      handler(newVal, oldVal) {
        if (this.isFirstLoad) {
          this.currentTimeIndex = Math.max(0, Math.min(newVal, this.timeList.length - 1));
          this.emitFromStartToIndex(newVal);
          this.isFirstLoad = false;
        } else {
          if (newVal !== oldVal) {
            this.currentTimeIndex = newVal;
          }
        }
      },
      immediate: true
    }
  },
  computed: {
    currentTimeIndex: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    sliderMaxValue() {
      return this.timeList.length ? this.timeList.length - 1 : 0
    },
    sliderMarks() {
      if (!this.timeList.length) return {}
      if(this.showAllTime) {
        const res = {}
        this.timeList.forEach((item, index) => {
          res[index] = {
            label: item.time,
            style: { display: 'block' },
            stepStyle: { backgroundColor: item.color || '#008AFF' }
          }
        })
        return res
      }
      
      let totalPoints = this.timeList.length
      const startTime = new Date(this.timeList[0].time)
      const endTime = new Date(this.timeList[totalPoints - 1].time)
      const hoursDiff = (endTime - startTime) / (1000 * 60 * 60)
      
      let interval = 1
      if(hoursDiff <= 2) {
        interval = Math.ceil(totalPoints / 4)
      } else if(hoursDiff <= 6) {
        interval = Math.ceil(totalPoints / 6)
      } else {
        interval = Math.ceil(totalPoints / 8)
      }
      interval = Math.max(1, interval)
      const res = {}
      this.timeList.forEach((item, index) => {
        const isKeyPoint = index === 0 || index === totalPoints - 1 || index % interval === 0
        res[index] = {
          label: isKeyPoint ? (item.time || item.timeSlice || '') : '', 
          style: { display: isKeyPoint ? 'block' : 'none' },
          stepStyle: { backgroundColor: item.color || '#008AFF' } 
        }
      })
      return res
    }
  },
  methods: {
    updateStepColors() {
      const steps = this.$el.querySelectorAll('.vue-slider-mark-step')
      if (!steps.length) return
      this.timeList.forEach((item, index) => {
        if (item.color && steps[index]) {
          steps[index].style.backgroundColor = item.color
        }
      })
    },
    formatTooltip(val) {
      const timeData = this.timeList[val]
      if (!timeData) return ''
      return `${timeData.time || timeData.timeSlice || ''} ${timeData.text || ''}`
    },
    onPause() {
      this.isPlaying = false
      clearInterval(this.intervalTimer)
    },
    onPlay() {
      this.isPlaying = true
      this.startPlayInterval()
    },
    startPlayInterval() {
      clearInterval(this.intervalTimer)
      this.intervalTimer = setInterval(() => {
        if(this.isLoading) return
        this.next(true)
      }, this.interval_duration)
    },
    togglePlay() {
      this.isPlaying ? this.onPause() : this.onPlay()
    },
    next(verifyLoad = false) {
      const nextIndex = this.currentTimeIndex + 1
      if (nextIndex >= this.timeList.length) {
        this.onPause()
        return
      }
      this.currentTimeIndex = nextIndex
      this.$emit('change', this.timeList[nextIndex])
      
      if (verifyLoad) {
        this.handlePlayVerification()
      }
    },
    handlePlayVerification() {
      clearInterval(this.intervalTimer)
      setTimeout(() => {
        if (this.isPlaying) {
          this.startPlayInterval()
        }
      }, 500)
    },
    onTimelineChange(index) {
      if (this.isPlaying) {
        this.onPause()
      }
      this.$emit('change', this.timeList[index])
    },
    emitFromStartToIndex(targetIndex) {
      const maxIndex = Math.min(targetIndex, this.timeList.length - 1)
      if (maxIndex === 0) {
        this.$emit("change", this.timeList[0])
        return
      }
      for (let i = 0; i <= maxIndex; i++) {
        setTimeout(() => {
          this.$emit("change", this.timeList[i])
        }, i * 100)
      }
    },
    onDragStart() {
      if (this.isPlaying) {
        this.onPause()
      }
    },
    onDragEnd() {
      if (this.isPlaying) {
        this.onPlay()
      }
    },
    reset() {
      this.currentTimeIndex = 0
      if (this.isPlaying) {
        this.onPause()
      }
      this.$emit('reset', this.timeList[0])
      this.$emit('change', this.timeList[0])
    },
    handleTooltipClick(event) {
      this.$emit('tooltipClick', this.timeList[this.value])
    }
  },
  mounted() {
    if (this.autoPlay) {
      this.$nextTick(() => {
        this.onPlay()
      })
    }
    this.$nextTick(() => {
      this.updateStepColors()
    })
    this.$nextTick(() => {
      const tooltips = this.$el.querySelectorAll('.vue-slider-dot-tooltip')
      if (tooltips.length > 0) {
        tooltips[0].addEventListener('click', this.handleTooltipClick)
      }
    })
  },
  beforeDestroy() {
    clearInterval(this.intervalTimer)
    const tooltips = this.$el.querySelectorAll('.vue-slider-dot-tooltip')
    if (tooltips.length > 0) {
      tooltips[0].removeEventListener('click', this.handleTooltipClick)
    }
  }
}
</script>

<style lang="scss" scoped>
.slider-wrapper {
  // 恢复原生的独立边距和背景样式
  margin-top: auto;
  margin-bottom: 20px;
  margin-left: 150px;
  pointer-events: auto;
  border: 1px solid #008AFF;
  background: linear-gradient( 1deg, #041941 0%, rgba(3,26,68,0.6) 96%), linear-gradient( 360deg, rgba(168,213,255,0.33) 0%, rgba(0,69,133,0) 100%);
  border-radius: 4px;
  padding: 20px;
  padding-right: 60px;
  z-index: 999;
  display: flex;
  align-items: center;
}

.play-icon {
  cursor: pointer;
  width: 25px;
  height: 25px;
  transition: all 0.2s ease;
  color: #6200ff;
  flex-shrink: 0;
}

.play-btn {
  font-size: 24px;
  &:hover {
    opacity: 0.8;
  }
}

.slider-main {
  flex: 1;
  margin-left: 20px;
}

::v-deep .vue-slider-mark-label {
  color: #000;
  font-size: 12px;
  top: 15px !important;
}

::v-deep .vue-slider-dot-tooltip-inner {
  color: #fff;
  background-color: #3498DB;
  border-color: #3498DB;
  padding: 2px 6px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background-color: #2980B9;
    transform: scale(1.05);
  }
}

::v-deep .vue-slider-mark-step  {
  width: 8px;
  height: 8px;
}
</style>