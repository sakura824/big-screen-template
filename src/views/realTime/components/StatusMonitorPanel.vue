<template>
  <div class="business-panel">
    <!-- 1. 风险统计区 -->
    <StatisticsBox :statistics="riskStats" />

    <!-- 2. 趋势分析图表 -->
    <!-- <div class="chart-section">
      <Echart :options="chartOptions" ref="trendChart" />
    </div> -->

    <!-- 3. 实时列表区 -->
    <div class="table-section">
      <AutoRollTable
        height="300px"
        :columns="columns"
        :request-fn="fetchPoints"
      />
    </div>
  </div>
</template>

<script>
/**
 * [配置] 模拟图表刷新频率
 */
const CHART_REFRESH_RATE = 5000;

import StatisticsBox from "@/components/StatisticsBox/index.vue";
import AutoRollTable from "@/components/AutoRollTable/index.vue";
import Echart from "@/components/Echart/index.vue";
import { MonitorService } from "@/api/monitor";
import { getConfig } from "@/config";

export default {
  name: "StatusMonitorPanel",
  components: {
    StatisticsBox,
    AutoRollTable,
    Echart
  },
  props: {
    height: Number,
    searchValue: String,
    // 可选的字段映射配置
    fieldMapping: {
      type: Object,
      default: () => ({
        name: 'name',
        value: 'waterDepth',
        region: 'region'
      })
    }
  },
  data() {
    // 从配置读取风险等级
    const themeConfig = getConfig('theme');
    const riskLevels = themeConfig.riskLevels || {};

    return {
      riskStats: [
        { label: riskLevels[4]?.text || "极高风险", value: 0, unit: "个", color: riskLevels[4]?.color || "#C70101" },
        { label: riskLevels[3]?.text || "高风险", value: 0, unit: "个", color: riskLevels[3]?.color || "#FF9F0A" },
        { label: riskLevels[2]?.text || "中风险", value: 0, unit: "个", color: riskLevels[2]?.color || "#FDEA6B" },
        { label: riskLevels[1]?.text || "低风险", value: 0, unit: "个", color: riskLevels[1]?.color || "#188FFF" }
      ],
      chartOptions: {},
      columns: [
        { label: "点位名称", prop: this.fieldMapping.name, width: "120px" },
        { label: "数值", prop: this.fieldMapping.value, width: "100px" },
        { label: "区域", prop: this.fieldMapping.region }
      ],
      currentData: null
    };
  },
  methods: {
    /**
     * 【标准化接口】由父组件在数据推送时调用
     */
    updateData(data) {
      this.currentData = data;
      this.refreshUI();
    },

    /**
     * 刷新界面显示：包括统计、图表
     */
    refreshUI() {
      if (!this.currentData) return;

      // 1. 更新统计数值 (模拟计算)
      const stats = this.currentData.stats || {};
      this.riskStats[0].value = stats.extremeCount || 0;
      this.riskStats[1].value = stats.highCount || 0;
      this.riskStats[2].value = stats.mediumCount || 0;
      this.riskStats[3].value = stats.lowCount || 0;

      // 2. 更新图表配置 (简单趋势示例)
      this.chartOptions = {
        title: { text: "XX园区 实时数据趋势", textStyle: { color: "#fff", fontSize: 14 } },
        grid: { top: 40, bottom: 20, left: 40, right: 20 },
        xAxis: { type: 'category', data: ['10min', '20min', '30min', '40min', '50min'], axisLabel: { color: '#D3E5FF' } },
        yAxis: { type: 'value', axisLabel: { color: '#D3E5FF' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
        series: [{
          data: [Math.random()*20, Math.random()*30, Math.random()*25, Math.random()*40, Math.random()*35],
          type: 'line',
          smooth: true,
          areaStyle: { color: 'rgba(0, 153, 255, 0.3)' },
          itemStyle: { color: '#0099FF' }
        }]
      };
    },

    /**
     * 供 AutoRollTable 调用
     */
    async fetchPoints(params) {
      console.log('[MOCK] 子面板请求列表数据, 关键词:', this.searchValue);
      const res = await MonitorService.getWaterloggingPoints(params);
      return res;
    }
  }
};
</script>

<style lang="scss" scoped>
.business-panel {
  display: flex;
  flex-direction: column;
  gap: 15px;
  height: 100%;
}
.chart-section {
  flex: 1;
  min-height: 0;
  width: 100%;
  border-radius: 4px;
}
.table-section {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
</style>

