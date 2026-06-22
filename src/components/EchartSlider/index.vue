<template>
  <div class="echart-slider-wrapper" v-if="value !== null">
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
    <div class="echart-main" ref="chartContainer"></div>
  </div>
</template>

<script>
/**
 * [独立组件] 趋势图时间轴滑块 (EchartSlider)
 * 逻辑重构：
 * 1. 移除了 Vuex 强耦合，改为通过 props (如 isLoading) 和 emits (如 playStatusChange) 与外部通信。
 * 2. 恢复了原版的 `emitFromStartToIndex` 逐帧加载逻辑。
 * 3. 样式恢复了原始的渐变白底色，使其能在其他页面独立使用。
 */
import * as echarts from "echarts";

const INTERVAL_DURATION = 2000;

export default {
  name: "EchartSlider",
  props: {
    value: {
      type: Number,
      default: 0,
      required: true,
    },
    intervalDuration: {
      type: Number,
      default: 2000,
    },
    timeList: {
      type: Array,
      default: () => []
    },
    autoPlay: {
      type: Boolean,
      default: false,
    },
    immediatePlay: {
      type: Boolean,
      default: false,
    },
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      chart: null,
      isPlaying: false,
      intervalTimer: null,
      interval_duration: this.intervalDuration || INTERVAL_DURATION,
      currentIndex: 0,
      isFirstLoad: true, 
      observer: null, 
    };
  },
  watch: {
    value: {
      handler(newVal, oldVal) {
        if (this.isFirstLoad) {
          this.currentIndex = Math.max(
            0,
            Math.min(newVal, this.timeList.length - 1)
          );
          this.emitFromStartToIndex(newVal);
          this.isFirstLoad = false;
        } else {
          if (newVal !== oldVal) {
            this.currentIndex = Math.max(0, Math.min(newVal, this.timeList.length - 1));
            this.updateChartCursor();
          }
        }
      },
      immediate: true,
    },
    timeList: {
      handler() {
        this.initChart();
      },
      deep: true,
    },
    isPlaying: {
      handler(newVal) {
        this.$emit("playStatusChange", newVal);
      },
      immediate: true,
    },
  },
  methods: {
    getMarkLineOption() {
      const totalPoints = this.timeList.length;
      const isNearEnd = this.currentIndex > totalPoints * 0.7;
      return {
        silent: false,
        symbol: "none",
        animation: false,
        label: {
          show: true,
          position: "middle",
          formatter: () => {
            if (!this.timeList[this.currentIndex]) return "";
            const item = this.timeList[this.currentIndex];
            return `${item.time || item.timeSlice || ''}\n${item.text || ''}`;
          },
          color: "#000",
          padding: [6, 10],
          backgroundColor: "rgba(53,138,255,0.3)",
          borderRadius: 4,
          fontSize: 12,
          align: isNearEnd ? "right" : "center",
          verticalAlign: "bottom",
          rotate: 0,
          distance: 6,
          offset: isNearEnd ? [-10, 0] : [60, 20],
        },
        data: [
          {
            xAxis: this.timeList[this.currentIndex] ? (this.timeList[this.currentIndex].time || this.timeList[this.currentIndex].timeSlice || "") : "",
            onclick: () => {
              this.$emit("tooltipClick", this.timeList[this.currentIndex]);
            },
          },
        ],
        lineStyle: {
          color: "#0099FF",
          type: "solid",
          width: 2,
        },
      };
    },
    initChart() {
      if (!this.$refs.chartContainer) return;

      if (this.chart) {
        this.chart.dispose();
      }

      this.chart = echarts.init(this.$refs.chartContainer);

      const times = this.timeList.map((item) => item.time || item.timeSlice || '');
      const rainfallColor = "#3183FF"
      const waterloggingColor = "#F57900"
      
      let rainData = {
        type: "line",
        yAxisIndex: 1,
        name: "雨量",
        data: this.timeList.map((item) => ({
          value: parseFloat(item.avgForecastPrecipitation || item.rainfall || 0),
          itemStyle: {
            color: item.color || rainfallColor,
            borderWidth: 2,
            borderColor: rainfallColor,
          },
        })),
        smooth: true,
        showSymbol: true,
        symbol: "circle",
        symbolSize: 4,
        sampling: "average",
        animation: false,
        cursor: "pointer",
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 2,
            borderColor: rainfallColor,
          },
        },
        lineStyle: {
          color: rainfallColor,
          width: 2,
        },
      }
      let waterloggingData = {
        name: "水深",
        data: this.timeList.map((item) => ({
          value: parseFloat(item.historicalWaterloggingPointRiskLevels || item.waterDepth || 0),
          itemStyle: {
            color: item.color || waterloggingColor,
            borderWidth: 2,
            borderColor: waterloggingColor,
          },
        })),
        type: "line",
        yAxisIndex: 0,
        smooth: true,
        showSymbol: true,
        symbol: "circle",
        symbolSize: 4,
        sampling: "average",
        animation: false,
        cursor: "pointer",
        emphasis: {
          scale: true,
          itemStyle: {
            borderWidth: 2,
            borderColor: waterloggingColor,
          },
        },
        lineStyle: {
          color: waterloggingColor,
          width: 2,
        },
        markLine: this.getMarkLineOption(),
      }
      
      let legendData = [
        { name: '雨量', itemStyle: { color: rainfallColor } },
        { name: '水深', itemStyle: { color: waterloggingColor } },
      ]
      let seriesData = [ waterloggingData, rainData ]

      const option = {
        grid: {
          left: "3%",
          right: "3%",
          bottom: "1%",
          top: "30%",
          containLabel: true,
        },
        legend: {
          textStyle: { fontSize: 13 },
          right: "120",
          icon: "rect",
          itemWidth: 15,
          itemHeight: 3,
          data: legendData,
        },
        tooltip: { show: false },
        dataZoom: {
          show: true,
          start: 0,
          end: 100,
          type: "inside",
        },
        xAxis: {
          type: "category",
          data: times,
          axisLine: {
            show: true,
            lineStyle: { color: "rgba(0,138,255,0.3)" },
          },
          axisLabel: {
            show: true,
            color: "#000",
            fontSize: 12,
          },
          axisTick: {
            show: true,
            alignWithLabel: true,
            length: 6,
            lineStyle: { color: "rgba(0,138,255,0.3)" },
          },
        },
        yAxis: [
          {
            type: "value",
            name: "(cm)",
            axisLine: { show: true },
            splitLine: { show: false },
          },
          {
            type: "value",
            name: "(mm)",
            splitLine: { show: true },
            min: 0,
          },
        ],
        series: [
          ...seriesData,
          this.makeRiskLine(27, "中风险", "#FDEA6B", "中风险: 27"),
          this.makeRiskLine(40, "高风险", "#FF9F0A", "高风险: 40"),
          this.makeRiskLine(60, "极高风险", "#C70115", "极高风险: 60"),
        ],
      };

      this.chart.setOption(option);

      this.chart.getZr().on("click", (params) => {
        const pointInPixel = [params.offsetX, params.offsetY];
        const pointInGrid = this.chart.convertFromPixel(
          { seriesIndex: 0 },
          pointInPixel
        );

        if (pointInGrid) {
          let nearestIndex = 0;
          let minDistance = Infinity;

          this.timeList.forEach((item, idx) => {
            const distance = Math.abs(idx - pointInGrid[0]);
            if (distance < minDistance) {
              minDistance = distance;
              nearestIndex = idx;
            }
          });

          this.handleChartClick(nearestIndex);
        }
      });

      this.chart.getZr().on("mousedown", (params) => {
        const { target } = params;
        if (target && target.type && target.type === "ec-line") {
          this.$emit("tooltipClick", this.timeList[this.currentIndex]);
        }
      });
    },
    makeRiskLine(value, name, color, labelText) {
      return {
        name: name,
        type: "line",
        data: Array(this.timeList.length).fill(value), 
        itemStyle: { color: color },
        lineStyle: {
            type: 'dashed',
            color: color,
            width: 1,
        },
        symbol: "none",
      };
    },
    updateChartCursor() {
      if (!this.chart) return;
      const option = this.chart.getOption();
      option.series[0].markLine = this.getMarkLineOption();
      this.chart.setOption(option);
    },
    handleChartClick(index) {
      if (this.isLoading) return;
      if (this.isPlaying) {
        this.onPause();
      }

      this.currentIndex = index;
      this.$emit("input", index);
      this.$emit("change", this.timeList[index]);
      this.updateChartCursor();
    },
    onPause() {
      this.isPlaying = false;
      clearInterval(this.intervalTimer);
    },
    onPlay() {
      this.isPlaying = true;
      if (this.immediatePlay && !this.isLoading) {
        this.next();
        if (!this.isPlaying) return;
      }
      this.startPlayInterval();
    },
    startPlayInterval() {
      clearInterval(this.intervalTimer);
      this.intervalTimer = setInterval(() => {
        if(this.isLoading) return;
        this.next();
      }, this.interval_duration);
    },
    togglePlay() {
      this.isPlaying ? this.onPause() : this.onPlay();
    },
    next() {
      const nextIndex = this.currentIndex + 1;
      if (nextIndex >= this.timeList.length) {
        this.onPause();
        return;
      }
      this.currentIndex = nextIndex;
      this.$emit("input", nextIndex);
      this.$emit("change", this.timeList[nextIndex]);
      this.updateChartCursor();
    },
    emitFromStartToIndex(targetIndex) {
      const maxIndex = Math.min(targetIndex, this.timeList.length - 1);
      if (maxIndex === 0) {
        this.$emit("change", this.timeList[0]);
        return;
      }
      for (let i = 0; i <= maxIndex; i++) {
        setTimeout(() => {
          this.$emit("change", this.timeList[i]);
        }, i * 100); 
      }
    },
    reset() {
      if (this.isPlaying) {
        this.onPause();
      }
      this.currentIndex = 0;
      this.$emit("input", 0);
      this.$emit("change", this.timeList[0]);
      this.updateChartCursor();
    },
    resize() {
      if (this.chart) {
        this.chart.resize();
      }
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart();
      if (this.autoPlay) {
        this.onPlay();
      }
      window.addEventListener("resize", this.resize);
      if (typeof ResizeObserver !== 'undefined' && this.$refs.chartContainer) {
        this.observer = new ResizeObserver(() => {
          if (this.chart) {
            this.chart.resize();
          }
        });
        this.observer.observe(this.$refs.chartContainer);
      }
    });
  },
  beforeDestroy() {
    clearInterval(this.intervalTimer);
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
    window.removeEventListener("resize", this.resize);
    if (this.observer) this.observer.disconnect();
  },
};
</script>

<style lang="scss" scoped>
.echart-slider-wrapper {
  // 恢复原有的淡入渐变背景和特定的 border-image
  pointer-events: auto;
  background: linear-gradient(360deg, #edf6ff 1%, #ffffff 100%);
  box-shadow: inset 0px 0px 8px 0px rgba(0, 153, 255, 0.3);
  border-image: linear-gradient(
      108deg,
      rgba(255, 255, 255, 1),
      rgba(0, 153, 255, 1),
      rgba(255, 255, 255, 0)
    )
    1 1;
  border-radius: 6px;
  padding: 6px 20px;
  z-index: 999;
  display: flex;
  align-items: center;
}

.play-icon {
  cursor: pointer;
  width: 40px;
  height: 40px;
  transition: all 0.2s ease;
  color: #6200ff;
  flex-shrink: 0;
}

.play-btn {
  font-size: 20px;
  &:hover {
    opacity: 0.9;
  }
}

.echart-main {
  flex: 1;
  min-width: 0;
  height: 120px;
  cursor: pointer;

  &:hover {
    opacity: 0.95;
  }
}
</style>
