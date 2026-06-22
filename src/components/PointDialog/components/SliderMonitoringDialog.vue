<template>
  <div class="slider-monitoring-dialog">
    <div class="chart-section">
      <span class="time-label">时间范围：</span> {{ timeRange }}
    </div>
    
    <Echart 
      ref="chart" 
      :options="chartOptions" 
      class="chart-area"
    />
    
    <div class="export-area">
      <el-button 
        type="primary"
        plain
        class="export-btn" 
        :disabled="!tableData.length" 
        @click="handleExport"
      >
        导出数据
      </el-button>
    </div>
    
    <Table 
      ref="table"
      :isPaginated="false"
      :requestParams="requestParams"
      :tableColumns="tableColumns"
      :height="350"
      :requestFn="fetchData"
    />
  </div>
</template>

<script>
/**
 * [配置] 滑动时间轴数据监控详情弹窗
 * 改造说明：从原组件重构。取消对特定点位数据结构的强绑定，优化样式布局以匹配深色大屏主题。
 */
import Echart from '@/components/Echart/index.vue';
import Table from '@/components/Table/index.vue';
import _ from 'lodash';

export default {
  name: 'SliderMonitoringDialog',
  components: {
    Echart,
    Table
  },
  props: {
    pointData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      chartOptions: null,
      requestParams: {},
      tableData: [],
      tableColumns: [],
      timeRange: ''
    };
  },
  mounted() {
    this.initData();
  },
  methods: {
    initData() {
      const dialogData = this.pointData.point?.pointDialogData;
      if (!dialogData) return;

      const TABLE_DATA = dialogData.tableData || [];
      
      // 1. 初始化图表
      if (dialogData.echartOptions) {
        this.chartOptions = _.cloneDeep(dialogData.echartOptions);
        this.chartOptions.xAxis.data = TABLE_DATA.map(item => item.data?.xAxis || item.timeSlice);
        this.chartOptions.series.forEach((series, index) => {
          series.data = TABLE_DATA.map(item => {
            const matchKey = item.data?.matching ? item.data.matching[index] : 'value';
            return item.data ? item.data[matchKey] : 0;
          });
        });
      }

      // 2. 初始化表格
      this.tableColumns = this.pointData.categoryData?.columns || [];
      this.tableData = TABLE_DATA.map(item => item.data || item);

      // 3. 计算时间范围
      if (this.tableData.length > 0) {
        const firstTime = TABLE_DATA[0].timeSlice || TABLE_DATA[0].timeStr;
        const lastTime = TABLE_DATA[TABLE_DATA.length - 1].timeSlice || TABLE_DATA[TABLE_DATA.length - 1].timeStr;
        this.timeRange = `${firstTime} - ${lastTime}`;
      }
    },

    fetchData() {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            code: 200,
            data: {
              records: this.tableData,
              total: this.tableData.length
            }
          });
        }, 300); // 模拟延迟
      });
    },

    handleExport() {
      if (!this.tableData.length) {
        this.$message.warning('暂无数据可导出');
        return;
      }
      this.$message.info('导出功能正在生成数据...');
      // 实际导出逻辑略
    }
  }
};
</script>

<style lang="scss" scoped>
.slider-monitoring-dialog {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.chart-section {
  font-size: 16px;
  color: var(--text-color-primary, #fff);
  background: var(--bg-color-panel);
  padding: 10px;
  border-radius: 4px;
  border: 1px solid var(--border-color-base);

  .time-label {
    color: var(--primary-blue, #0099FF);
    font-weight: bold;
  }
}

.chart-area {
  height: 300px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

.export-area {
  text-align: right;
}
</style>

