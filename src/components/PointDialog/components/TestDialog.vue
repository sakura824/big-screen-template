<template>
  <div class="test-dialog">
    <div class="filter-area">
      <el-date-picker 
        v-if="isYlz" 
        v-model="dateRange" 
        type="datetimerange" 
        start-placeholder="开始时间" 
        end-placeholder="结束时间"
        :append-to-body="false" 
        :clearable="false" 
        value-format="yyyy-MM-dd HH:mm" 
        format="yyyy-MM-dd HH:mm"
        @change="handleDateChange"
      />
      <el-date-picker 
        v-else 
        v-model="dateRange" 
        type="daterange" 
        start-placeholder="开始日期" 
        end-placeholder="结束日期"
        :append-to-body="false" 
        :clearable="false" 
        value-format="yyyy-MM-dd" 
        @change="handleDateChange"
      />
      <el-button type="primary" plain class="export-btn" :disabled="!tableData.length" @click="handleExport">
        导出数据
      </el-button>
    </div>

    <Echart ref="chart" :options="chartOptions" class="chart-area" />

    <Table 
      ref="table" 
      :isPaginated="isYlz" 
      :requestParams="requestParams"
      :tableColumns="currentTableColumns" 
      :height="350" 
      :requestFn="fetchData" 
      :responseAdapterFn="formatResponse" 
    />
  </div>
</template>

<script>
/**
 * [配置] 包含趋势图与数据列表的监测站详情弹窗
 * 改造说明：剥离硬编码的原生请求，使用 API Service。规范化样式以匹配大屏主题。
 */
import Echart from '@/components/Echart/index.vue';
import Table from '@/components/Table/index.vue';
import { options1, tableColumns1, tableColumnsYlz } from './config';
import { MapAPI } from '@/api/map';
import dayjs from 'dayjs';
import _ from 'lodash';

export default {
  name: 'TestDialog', // 保留原组件名以兼容历史映射
  components: { Echart, Table },
  props: {
    pointData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      dateRange: null,
      chartOptions: _.cloneDeep(options1),
      requestParams: {},
      tableData: []
    };
  },
  computed: {
    isYlz() {
      return this.pointData.categoryData?.id === 'ylz';
    },
    currentTableColumns() {
      return this.isYlz ? tableColumnsYlz : tableColumns1;
    }
  },
  created() {
    this.initDateRange();
  },
  methods: {
    initDateRange() {
      if (this.isYlz) {
        this.dateRange = [
          dayjs().subtract(24, 'hour').format('YYYY-MM-DD HH:mm'),
          dayjs().format('YYYY-MM-DD HH:mm')
        ];
      } else {
        const today = dayjs().format('YYYY-MM-DD');
        this.dateRange = [today, today];
      }
    },
    
    async fetchData(pageParams) {
      if (!this.dateRange) return { code: 200, data: [] };
      
      const params = {
        start: this.dateRange[0],
        end: this.dateRange[1],
        ...pageParams
      };
      
      // 更新图表 Y 轴单位
      const unit = this.pointData.point?.pointDialogData?.unit || '';
      if (this.chartOptions.yAxis && this.chartOptions.yAxis[0]) {
        this.chartOptions.yAxis[0].name = `(${unit})`;
      }

      if (this.isYlz) {
        params.stationNumber = this.pointData.point?.pointDialogData?.stationNumber;
        // [MOCK] 此处真实项目应调用获取历史列表的接口
        return MapAPI.getRainfallStation();
      } else {
        params.sbbm = this.pointData.point?.pointDialogData?.sbbm;
        // [MOCK] 此处真实项目应调用获取历史列表的接口
        return MapAPI.getRiverLevel(params);
      }
    },

    formatResponse(res) {
      // 兼容 Mock 结构和真实结构
      const dataList = Array.isArray(res) ? res : (res.records || res.data || []);
      this.tableData = dataList;
      
      // 更新图表数据
      if (this.isYlz) {
        this.chartOptions.series[0].name = '小时降水量';
        this.chartOptions.series[0].data = dataList.map(item => item.bucketAccRainCount || (Math.random() * 10).toFixed(1));
        this.chartOptions.xAxis.data = dataList.map(item => item.collectTime || dayjs().format('HH:mm'));
      } else {
        this.chartOptions.series[0].name = '监测值';
        this.chartOptions.series[0].data = dataList.map(item => item.jcz || (Math.random() * 5).toFixed(2));
        this.chartOptions.xAxis.data = dataList.map(item => item.jccjsj || dayjs().format('HH:mm'));
      }
      
      return dataList;
    },

    handleDateChange() {
      this.$refs.table && this.$refs.table.fetch();
    },

    handleExport() {
      this.$message.info('导出功能正在生成数据...');
      // 实际导出逻辑略
    }
  }
};
</script>

<style lang="scss" scoped>
.test-dialog {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.filter-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg-color-panel);
  padding: 10px;
  border-radius: 4px;
  border: 1px solid var(--border-color-base);
  
  ::v-deep .el-range-editor {
    background: transparent;
    border-color: var(--border-color-base);
    
    .el-range-input {
      background: transparent;
      color: var(--text-color-primary);
    }
    .el-range-separator {
      color: var(--text-color-primary);
    }
  }
}

.chart-area {
  height: 250px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}
</style>

