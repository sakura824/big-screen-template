<template>
  <div class="detail-content">
    <div v-if="detailData.length > 0" class="info-section">
      <div class="info-grid">
        <div 
          v-for="(item, index) in detailData" 
          :key="index"
          class="info-item"
          :class="{ 'full-width': item.fullWidth }"
        >
          <span class="label">{{ item.label }}：</span>
          <span class="value">{{ item.value ?? '--' }}</span>
        </div>
      </div>
    </div>
    
    <!-- 动态图表挂载区 -->
    <div class="chart-section" v-if="pointData.point?.pointDialogData?.echartOptions">
      <Echart ref="chart" :options="chartOptions" />
    </div>
    
    <div v-if="$slots.custom" class="custom-section">
      <slot name="custom"></slot>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 基础详情展示弹窗
 * 改造说明：接收父级注入的 pointData 并通过配置驱动解析所需展示的字段；
 * 剥离了具体的业务图表处理逻辑，增强了通用性。
 */
import { processDetailData } from './config.js';
import Echart from '@/components/Echart/index.vue';
import _ from 'lodash';

export default {
  name: 'DetailDialog',
  components: { Echart },
  props: {
    pointData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      detailData: [],
      chartOptions: {}
    };
  },
  mounted() {
    this.handleDetailData();
  },
  methods: {
    handleDetailData() {
      // 1. 解析需要展示的基础文本字段
      this.detailData = processDetailData(this.pointData);
      
      // 2. 如果存在图表配置，则装配数据
      const dialogData = this.pointData.point?.pointDialogData;
      if (dialogData?.echartOptions) {
        this.chartOptions = _.cloneDeep(dialogData.echartOptions);
        
        // 提取数据组装图表
        if (dialogData.tableData && Array.isArray(dialogData.tableData)) {
          this.chartOptions.xAxis.data = dialogData.tableData.map(item => item.data?.xAxis || item.timeSlice);
          this.chartOptions.series.forEach((series, index) => {
             series.data = dialogData.tableData.map(item => {
               // 尝试获取匹配的值
               const matchKey = item.data?.matching ? item.data.matching[index] : 'value';
               return item.data ? item.data[matchKey] : 0;
             });
          });
        }
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.detail-content {
  max-height: 60vh;
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--border-color-base);
    border-radius: 3px;
  }
}

.chart-section {
  height: 300px;
  margin-top: 15px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

.info-section {
  margin-bottom: 24px;
  background: var(--bg-color-panel, rgba(7, 35, 61, 0.6));
  padding: 15px;
  border-radius: 4px;
  border: 1px solid var(--border-color-base);
  
  .info-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    
    .info-item {
      display: flex;
      align-items: flex-start;
      font-size: 14px;
      margin: 5px 0;
      
      &.full-width {
        grid-column: 1 / -1;
      }
      
      .label {
        color: var(--text-color-secondary, #D3E5FF);
        margin-right: 8px;
        flex-shrink: 0;
      }
      
      .value {
        color: var(--text-color-primary, #fff);
        word-break: break-all;
      }
    }
  }
}

.custom-section {
  margin-bottom: 24px;
}
</style>

