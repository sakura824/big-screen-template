<template>
  <div :ref="'chart' + uid" class="echart-container"></div>
</template>

<script>
/**
 * [配置] 基础 ECharts 封装组件
 * 改造说明：
 * 1. 规范了 ResizeObserver 的使用，避免内存泄漏。
 * 2. 优化了”暂无数据”状态的判断逻辑。
 * 3. 增强了自动滚动机制（针对具备 dataZoom 的图表）。
 * 4. 支持从配置读取图表颜色。
 */
import * as echarts from "echarts";
import { getConfig } from "@/config";

export default {
  name: "BaseEchart",
  props: {
    options: {
      type: Object,
      required: true,
      default: () => ({})
    },
    // 是否开启自动滚动 (需配置 dataZoom)
    autoScroll: {
      type: Boolean,
      default: false
    },
    // 滚动间隔 (ms)
    scrollInterval: {
      type: Number,
      default: 2000
    },
    // 是否使用配置的图表颜色
    useThemeColors: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      chart: null,
      uid: this._uid,
      pollTimer: null,
      resizeObserver: null,
      isMouseOver: false,
      emptyTitleDef: {
        text: "暂无数据",
        left: "center",
        top: "center",
        textStyle: {
          color: "var(--text-color-secondary, #D3E5FF)",
          fontSize: 14,
          fontWeight: "normal"
        }
      }
    };
  },
  watch: {
    options: {
      deep: true,
      handler(newVal) {
        if (!this.chart) {
          this.initChart();
        } else {
          this.$nextTick(() => {
            this.updateChart();
            if (this.autoScroll && !this.isDataEmpty(newVal)) {
              this.startScrolling();
            }
          });
        }
      }
    }
  },
  mounted() {
    this.initChart();
    this.bindResizeObserver();
  },
  beforeDestroy() {
    this.unbindResizeObserver();
    this.stopScrolling();
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  },
  methods: {
    initChart() {
      this.$nextTick(() => {
        if (!this.$refs['chart' + this.uid]) return;
        
        if (!this.chart) {
          this.chart = echarts.init(this.$refs['chart' + this.uid]);
          
          // 绑定点击事件，向外透传
          this.chart.on("click", (params) => {
            this.$emit('click', params);
          });
          
          // 如果开启自动滚动，绑定鼠标悬停事件
          if (this.autoScroll) {
            this.chart.getZr().on("mousemove", () => { this.isMouseOver = true; });
            this.chart.getZr().on("mouseout", () => { this.isMouseOver = false; });
          }
        }
        
        this.updateChart();
        
        if (this.autoScroll && !this.isDataEmpty(this.options)) {
          this.startScrolling();
        }
      });
    },

    updateChart() {
      if (!this.chart) return;

      let renderOptions = { ...this.options };

      // 应用主题颜色
      if (this.useThemeColors) {
        const themeConfig = getConfig('theme');
        const chartColors = themeConfig.chartColors || [];

        if (chartColors.length > 0) {
          renderOptions.color = chartColors;
        }
      }

      if (this.isDataEmpty(renderOptions)) {
        renderOptions.title = this.emptyTitleDef;
      } else {
        // 如果原本配置了隐藏 title，则保持隐藏
        if (renderOptions.title && renderOptions.title.text === "暂无数据") {
           renderOptions.title = { show: false };
        }
      }

      this.chart.setOption(renderOptions); // 恢复为默认合并模式，更稳定
    },

    isDataEmpty(opts) {
      if (!opts || !opts.series || !Array.isArray(opts.series) || opts.series.length === 0) {
        return true;
      }
      return opts.series.every(s => !s.data || s.data.length === 0);
    },

    startScrolling() {
      this.stopScrolling();
      
      this.pollTimer = setInterval(() => {
        if (this.isMouseOver || !this.chart) return;
        
        const currentOption = this.chart.getOption();
        if (!currentOption || !currentOption.dataZoom || !currentOption.dataZoom.length) return;
        
        const dataZoom = currentOption.dataZoom[0];
        const totalLen = currentOption.xAxis && currentOption.xAxis.length 
          ? currentOption.xAxis[0].data.length 
          : (currentOption.series[0].data.length || 0);
          
        if (totalLen === 0) return;

        // 向右滚动一格
        dataZoom.startValue = (dataZoom.startValue || 0) + 1;
        dataZoom.endValue = (dataZoom.endValue || 0) + 1;

        // 如果滚到了尽头，回到起点
        if (dataZoom.endValue >= totalLen) {
           const span = dataZoom.endValue - dataZoom.startValue;
           dataZoom.startValue = 0;
           dataZoom.endValue = span;
        }

        this.chart.setOption(currentOption);
      }, this.scrollInterval);
    },

    stopScrolling() {
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
    },

    bindResizeObserver() {
      if (typeof ResizeObserver !== 'undefined' && this.$refs['chart' + this.uid]) {
        this.resizeObserver = new ResizeObserver(() => {
          if (this.chart) {
            // 防抖 resize
            clearTimeout(this._resizeTimer);
            this._resizeTimer = setTimeout(() => {
              this.chart.resize();
            }, 100);
          }
        });
        this.resizeObserver.observe(this.$refs['chart' + this.uid]);
      } else {
        window.addEventListener('resize', this.handleWindowResize);
      }
    },

    unbindResizeObserver() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      window.removeEventListener('resize', this.handleWindowResize);
    },

    handleWindowResize() {
      if (this.chart) {
        this.chart.resize();
      }
    },

    showLoading() {
      if (this.chart) {
        this.chart.showLoading({
          text: "加载中...",
          color: "var(--primary-blue, #0099FF)",
          textColor: "var(--text-color-primary, #fff)",
          maskColor: "rgba(7, 21, 51, 0.6)",
          zlevel: 0
        });
      }
    },

    hideLoading() {
      if (this.chart) {
        this.chart.hideLoading();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.echart-container {
  width: 100%;
  height: 100%;
  min-height: 50px;
}
</style>

