<template>
    <div class="merge-slider-container">
        <div class="slider-switch" @click="toggleSliderType">
            <img 
                src="@/assets/images/slider_switch.png" 
                alt="切换"
                title="切换"
            />
            <span>切换</span>
        </div>
        <div class="slider-content">
            <keep-alive>
                <TimeSlider 
                    v-if="currentType === 'time'"
                    ref="timeSlider"
                    class="slider-item"
                    :class="{ 'slider-active': currentType === 'time', 'slider-hidden': currentType !== 'time' }"
                    :value="internalValue"
                    v-bind="sliderAttrs"
                    v-on="computedListeners"
                    />
                <EchartSlider 
                    v-if="currentType === 'echart'"
                    ref="echartSlider"
                    class="slider-item"
                    :class="{ 'slider-active': currentType === 'echart', 'slider-hidden': currentType !== 'echart' }"
                    :value="internalValue"
                    v-bind="sliderAttrs"
                    v-on="computedListeners"
                    />
            </keep-alive>
        </div>
    </div>
</template>
<script>
import TimeSlider from '@/components/Slider/index.vue'
import EchartSlider from '@/components/EchartSlider/index.vue'

export default {
    name: 'MergeSlider',
    components: {
        TimeSlider,
        EchartSlider
    },
    inheritAttrs: false,
    props: {
      value: {
        type: Number,
        default: 0,
        required: true,
      },
      intervalDuration: {
        type: Number,
        default: 10000,
      },
    },
    data() {
        return {
            currentType: 'echart', 
            internalValue: this.value,
        }
    },
    watch: {
        value: {
            handler(newVal) {
                this.internalValue = newVal;
                this.$nextTick(() => {
                    this.syncValueToComponents(newVal);
                });
            },
            immediate: true
        }
    },
    computed: {
        computedListeners() {
            return {
                ...this.$listeners,
                input: (value) => {
                    this.internalValue = value; 
                    this.$emit('input', value);
                }
            };
        },
        sliderAttrs() {
            const attrs = { ...this.$attrs };
            if (Object.prototype.hasOwnProperty.call(this.$options.propsData || {}, 'intervalDuration')) {
                attrs.intervalDuration = this.intervalDuration;
            }
            return attrs;
        }
    },
    methods: {
        toggleSliderType() {
            const previousType = this.currentType;
            const newType = this.currentType === 'time' ? 'echart' : 'time';
            this.currentType = newType;
            this.$nextTick(() => {
                this.syncValueToComponents(this.internalValue);
            });
            this.onPause();
            this.$emit('slider-type-change', {
                type: newType,
                previous: previousType
            });
        },
        reset() {
            const currentSlider = this.currentType === 'echart' 
                ? this.$refs.echartSlider 
                : this.$refs.timeSlider;
            if (currentSlider && typeof currentSlider.reset === 'function') {
                currentSlider.reset();
            }
        },
        togglePlay() {
            const currentSlider = this.currentType === 'echart' 
                ? this.$refs.echartSlider 
                : this.$refs.timeSlider;
            if (currentSlider && typeof currentSlider.togglePlay === 'function') {
                currentSlider.togglePlay();
            }
        },
        onPause() {
            const currentSlider = this.currentType === 'echart' 
            ? this.$refs.echartSlider 
            : this.$refs.timeSlider;
            if (currentSlider && typeof currentSlider.onPause === 'function') {
                currentSlider.onPause();
            }
        },
        onPlay() {
            const currentSlider = this.currentType === 'echart' 
                ? this.$refs.echartSlider 
                : this.$refs.timeSlider;
            if (currentSlider && typeof currentSlider.onPlay === 'function') {
                currentSlider.onPlay();
            }
        },
        getCurrentSliderType() {
            return this.currentType;
        },
        syncValueToComponents(value) {
            if (this.$refs.timeSlider && typeof this.$refs.timeSlider.$forceUpdate === 'function') {
                this.$refs.timeSlider.$forceUpdate();
            }
            if (this.$refs.echartSlider && typeof this.$refs.echartSlider.$forceUpdate === 'function') {
                this.$refs.echartSlider.$forceUpdate();
            }
        },
    }
}
</script>
<style lang="scss" scoped>
.merge-slider-container {
  position: relative;
  width: 100%;

  .slider-content {
    position: relative;
    width: 100%;
    z-index: 9;
    margin-bottom: 20px;
  }

  .slider-item {
    width: 100%;
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    
    &.slider-active {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
      z-index: 1;
    }
    
    &.slider-hidden {
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px) scale(0.98);
      position: absolute;
      top: 0;
      left: 0;
      z-index: 0;
      pointer-events: none;
    }
  }

  .slider-switch {
    position: absolute;
    right: 4px;
    top: 30px;
    cursor: pointer;
    z-index: 1001;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    backdrop-filter: blur(2px);
    pointer-events: auto;
    color: #2472DD;
    font-size: 12px;
    &:hover {
      transform: scale(1.05);
    }

    img {
      margin-right: 5px;
      width: 12px;
      height: 12px;
      transition: all 0.3s ease;

      &:hover {
        transform: scale(1.1);
      }
    }
  }

  // 这段样式负责强制覆盖内部两个组件的皮肤，使其看起来是浅色、有阴影的边框，这是原本代码中的特殊逻辑。
  :deep(.echart-slider-wrapper) {
    width: 100%;
    margin: 0;
    border: none;
    background: linear-gradient(360deg, #edf6ff 1%, #ffffff 100%);
    box-shadow: inset 0px 0px 8px 0px rgba(0, 153, 255, 0.3);
  }

  :deep(.slider-wrapper) {
    width: 100%;
    height: 100px;
    margin: 0;
    border: none;
    background: linear-gradient(360deg, #edf6ff 1%, #ffffff 100%);
    box-shadow: inset 0px 0px 8px 0px rgba(0, 153, 255, 0.3);
    border-radius: 6px;

    .slider-main {
      margin-left: 20px;
      margin-right: 40px;
    }

    .play-icon {
      margin-left: 10px;
    }
  }
}
</style>