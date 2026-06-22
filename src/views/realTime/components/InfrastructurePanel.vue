<template>
  <div class="business-panel">
    <!-- 1. 基础统计 -->
    <StatisticsBox :statistics="pipelineStats" />

    <!-- 2. 分区运行状态图表 -->
    <div class="chart-section">
      <Echart :options="statusOptions" ref="statusChart" />
    </div>

    <!-- 3. 实时预警简报 -->
    <div class="alert-brief">
      <div class="brief-title">
        <i class="el-icon-warning-outline"></i>
        <span>实时运行简报 (区域A/B)</span>
      </div>
      <div class="brief-content">
        当前系统总负荷 {{ loadRate }}%，共检测到 {{ alertCount }} 处异常风险点。
      </div>
    </div>
  </div>
</template>

<script>
import StatisticsBox from "@/components/StatisticsBox/index.vue";
import Echart from "@/components/Echart/index.vue";

export default {
  name: "InfrastructurePanel",
  components: {
    StatisticsBox,
    Echart
  },
  props: {
    height: Number
  },
  data() {
    return {
      pipelineStats: [
        { label: "覆盖范围", value: 452.4, unit: "km", color: "#11FEFF" }, // [配置] 使用变量 $accent-cyan
        { label: "监测点位", value: 128, unit: "个", color: "#0099FF" }    // [配置] 使用变量 $primary-blue
      ],
      statusOptions: {},
      loadRate: 0,
      alertCount: 0,
      currentData: null
    };
  },
  methods: {
    /**
     * 【标准化接口】更新业务数据
     */
    updateData(data) {
      this.currentData = data;
      this.refreshUI();
    },

    /**
     * 渲染逻辑：解析推送数据并更新组件内部状态
     */
    refreshUI() {
      // 模拟业务逻辑计算
      this.loadRate = (Math.random() * 40 + 30).toFixed(1);
      this.alertCount = Math.floor(Math.random() * 5);

      this.statusOptions = {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { top: '15%', bottom: '15%', left: '10%', right: '5%' },
        xAxis: {
          type: 'category',
          data: ['区域A', '区域B', '区域C', '区域D'],
          axisLabel: { color: '#D3E5FF' }
        },
        yAxis: {
          type: 'value',
          name: '运行负荷 %',
          nameTextStyle: { color: '#D3E5FF' },
          axisLabel: { color: '#D3E5FF' },
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }
        },
        series: [
          {
            name: '当前负荷',
            type: 'bar',
            barWidth: '30%',
            itemStyle: {
              // [配置] 渐变色模拟业务风格
              color: {
                type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                colorStops: [{ offset: 0, color: '#11FEFF' }, { offset: 1, color: '#0099FF' }]
              }
            },
            data: [45, 62, 38, 75].map(v => (v + Math.random() * 10).toFixed(0))
          }
        ]
      };
    }
  }
};
</script>

<style lang="scss" scoped>
.business-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
}
.chart-section {
  width: 100%;
  flex: 1;
  min-height: 0;
}
.alert-brief {
  background: rgba(255, 159, 10, 0.1); // [配置] 基于高风险色的浅背景
  border-left: 4px solid #FF9F0A;      // [配置] $risk-high
  padding: 10px;
  border-radius: 4px;
  
  .brief-title {
    color: #FF9F0A;
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .brief-content {
    color: #2c7ef1;
    font-size: 13px;
    line-height: 1.5;
  }
}
</style>

