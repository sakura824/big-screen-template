<template>
  <div class="business-panel">
    <!-- 1. 重点设施状态概览 -->
    <div class="facility-overview">
      <div class="overview-item">
        <span class="label">监控站点总数</span>
        <span class="value text-risk-low">24</span>
      </div>
      <div class="overview-item">
        <span class="label">超阈值站点数</span>
        <span class="value text-risk-extreme">{{ alertCount }}</span>
      </div>
    </div>

    <!-- 2. 数据趋势图 -->
    <div class="chart-section">
      <Echart :options="chartOptions" ref="waterLevelChart" />
    </div>

    <!-- 3. 站点实时列表 -->
    <div class="table-section">
      <AutoRollTable
        :columns="columns"
        :request-fn="fetchStationData"
      />
    </div>
  </div>
</template>

<script>
import Echart from "@/components/Echart/index.vue";
import AutoRollTable from "@/components/AutoRollTable/index.vue";

export default {
  name: "KeyDataPanel",
  components: {
    Echart,
    AutoRollTable
  },
  props: {
    height: Number
  },
  data() {
    return {
      alertCount: 0,
      chartOptions: {},
      columns: [
        { label: "站点名称", prop: "deviceName", width: "140px", tooltip: true },
        { label: "实时数值", prop: "value" },
        { label: "状态", prop: "status" }
      ],
      currentData: null,
      tableDataMock: []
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
     * 渲染逻辑：更新统计与图表
     */
    refreshUI() {
      if (!this.currentData || !this.currentData.deviceDataList) return;

      const deviceList = this.currentData.deviceDataList;
      this.alertCount = Math.floor(Math.random() * 3); // 模拟超警数量

      // 构建模拟列表数据供 Table 使用
      this.tableDataMock = deviceList.map(item => ({
        ...item,
        status: parseFloat(item.value) > 4 ? '超警' : '正常'
      }));

      // 如果表格已经初始化，通知其刷新
      if (this.$refs.table) {
        this.$refs.table.fetch();
      }

      // 更新图表配置
      this.chartOptions = {
        tooltip: { trigger: 'axis' },
        grid: { top: 30, bottom: 20, left: 40, right: 20 },
        xAxis: { 
          type: 'category', 
          data: ['10:00', '10:30', '11:00', '11:30', '12:00'],
          axisLabel: { color: '#D3E5FF' }
        },
        yAxis: {
          type: 'value',
          name: '数值',
          nameTextStyle: { color: '#D3E5FF' },
          axisLabel: { color: '#D3E5FF' },
          splitLine: { lineStyle: { type: 'dashed', color: 'rgba(255,255,255,0.1)' } }
        },
        series: [
          {
            name: '平均数值',
            type: 'line',
            smooth: true,
            data: [2.1, 2.5, 3.2, 4.1, 3.8],
            itemStyle: { color: '#11FEFF' }, // [配置] 强调色
            areaStyle: {
              color: {
                type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                colorStops: [{ offset: 0, color: 'rgba(17,254,255,0.3)' }, { offset: 1, color: 'transparent' }]
              }
            }
          },
          {
            name: '阈值线',
            type: 'line',
            data: [4.0, 4.0, 4.0, 4.0, 4.0],
            itemStyle: { color: '#C70101' }, // [配置] 极高风险色
            lineStyle: { type: 'dashed' },
            symbol: 'none'
          }
        ]
      };
    },

    /**
     * 供 AutoRollTable 调用
     */
    async fetchStationData() {
      // 真实项目中调用 MonitorService.getStations()
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            code: 200,
            data: {
              records: this.tableDataMock.length ? this.tableDataMock : [
                { deviceName: "加载中...", value: "-", status: "-" }
              ],
              total: this.tableDataMock.length || 1
            }
          });
        }, 300);
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.business-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
}

.facility-overview {
  display: flex;
  justify-content: space-around;
  background: rgba(0, 153, 255, 0.05);
  border: 1px solid rgba(0, 153, 255, 0.2);
  border-radius: 4px;
  padding: 10px 0;

  .overview-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;

    .label {
      color: #D3E5FF;
      font-size: 14px;
    }
    .value {
      font-size: 24px;
      font-weight: bold;
      font-family: 'youshe';
    }
  }
}

.chart-section {
  width: 100%;
  flex: 1;
  min-height: 0;
}

.table-section {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
</style>

