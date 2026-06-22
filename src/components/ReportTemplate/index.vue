<template>
  <div class="report-template" id="reportTemplate">
    <div class="report-body">
      <div class="report-title">
        <h1>{{ reportTitle || '数据分析报告' }}</h1>
        <div class="report-subtitle">信息快报</div>
        <div class="report-subtitle">{{ reportDate || currentDateTime }}</div>
        <div class="divider"></div>
      </div>

      <div class="report-section">
        <div class="content-title">一、环境情况</div>
        <div class="content-box">
          {{ reportContent.moments || '当前时刻' }}，区域数据预计达到：
          <span class="highlight">{{ reportContent.rainIntensity || 0 }}</span> 单位。
        </div>
      </div>

      <div class="report-section">
        <div class="content-title">二、监测站点信息</div>
        <div class="content-box font-bold">表1 重要监测站</div>
        <div class="content-box">
          <table class="table-box">
            <tr class="table-box-tr">
              <th v-for="col in columns" :key="col.prop" class="table-box-th">{{ col.label }}</th>
            </tr>
            <tr v-for="(row, index) in rows" :key="index" class="table-box-tr">
              <td v-for="col in columns" :key="col.prop" class="table-box-td">
                {{ row[col.prop] ?? row[col.altProp] ?? '--' }}
              </td>
            </tr>
          </table>
        </div>

        <div class="content-box font-bold mt-10">表2 重点监测点</div>
        <div class="content-box">
          <table class="table-box">
            <tr class="table-box-tr">
              <th v-for="col in columns2" :key="col.prop" class="table-box-th">{{ col.label }}</th>
            </tr>
            <tr v-for="(row, index) in rows2" :key="index" class="table-box-tr">
              <td v-for="col in columns2" :key="col.prop" class="table-box-td">
                {{ row[col.prop] ?? row[col.altProp] ?? '--' }}
              </td>
            </tr>
          </table>
        </div>
      </div>

      <div class="report-section">
        <div class="content-title">三、风险简报</div>
        <div class="content-box font-bold">3.1 监测点统计</div>
        <div class="content-box">
          监测点总数：<span class="highlight">{{ reportContent.jsdNum || 0 }}</span> 个。<br>
          其中，低风险 {{ reportContent.lowRiskCount || 0 }} 个，中风险 {{ reportContent.mediumRiskCount || 0 }} 个；<br>
          高风险 <span class="highlight-orange">{{ reportContent.highRiskCount || 0 }}</span> 个，
          极高风险 <span class="highlight-red">{{ reportContent.extremeHighRiskCount || 0 }}</span> 个。
        </div>
      </div>

      <div class="report-section" v-if="mapImage">
        <div class="content-box font-bold">3.2 区域热力图快照</div>
        <div class="map-container">
          <img :src="mapImage" alt="地图截图" class="map-image" />
        </div>
      </div>

      <div class="report-section">
        <div class="content-title">四、分析模型对比</div>
        <div class="content-box">
          水位站平均误差：{{ reportContent.deviceDataAverageErrorValue || '--' }} m；<br>
          易涝点积水深度平均误差：{{ reportContent.averageErrorValue || '--' }} cm。
        </div>
      </div>

      <!-- 图表挂载区 -->
      <div class="report-section chart-container">
        <div class="content-title">五、最大积水深度</div>
        <Echart style="height: 300px;" :options="reportContent.depthOptions || {}" />
      </div>

      <div class="report-section chart-container">
        <div class="content-title">六、退水时长排名</div>
        <Echart style="height: 300px;" :options="reportContent.timeOptions || {}" />
      </div>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 导出/打印用报告模板
 * 改造说明：优化了内部样式结构以更好地支持 print 媒体查询；
 * 剥离了具体业务变量，提高了容错能力。
 */
import Echart from '@/components/Echart/index.vue';
import dayjs from 'dayjs';

export default {
  name: 'ReportTemplate',
  components: { Echart },
  props: {
    reportTitle: { type: String, default: '内涝风险分析报告' },
    reportId: { type: String, default: '' },
    reportDate: { type: String, default: '' },
    reportContent: { type: Object, default: () => ({}) },
    mapImage: { type: String, default: '' },
    columns: {
      type: Array,
      default: () => [
        { label: '站点名称', prop: 'name' },
        { label: '站点编码', prop: 'code' },
        { label: '站点地址', prop: 'address' }
      ]
    },
    columns2: {
      type: Array,
      default: () => [
        { label: '站点名称', prop: 'name' },
        { label: '风险等级', prop: 'level' }
      ]
    },
    rows: { type: Array, default: () => [] },
    rows2: { type: Array, default: () => [] }
  },
  computed: {
    currentDateTime() {
      return dayjs().format('YYYY年MM月DD日 HH:mm');
    }
  }
};
</script>

<style lang="scss" scoped>
.report-template {
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
  padding: 30px;
  background: #fff;
  font-family: 'Microsoft YaHei', '微软雅黑', sans-serif;
  font-size: 14px;
  line-height: 1.8;
  color: #333;
  box-sizing: border-box;
  
  .highlight { color: var(--primary-blue, #0099FF); font-weight: bold; }
  .highlight-orange { color: var(--risk-high, #FF9F0A); font-weight: bold; }
  .highlight-red { color: var(--risk-extreme, #C70101); font-weight: bold; }
  .font-bold { font-weight: bold; }
  .mt-10 { margin-top: 10px; }

  .report-section {
    page-break-inside: avoid;
    margin-bottom: 25px;
  }
  
  .content-title {
    font-size: 18px;
    font-weight: bold;
    color: #000;
    margin-bottom: 12px;
    border-bottom: 2px solid var(--primary-blue, #0099FF);
    padding-bottom: 5px;
    display: inline-block;
  }
  
  .content-box {
    text-indent: 2em;
    margin-bottom: 10px;
  }
  
  .report-title {
    text-align: center;
    margin-bottom: 30px;
    
    h1 {
      font-size: 28px;
      color: #000;
      margin: 0 0 10px 0;
    }
    
    .report-subtitle {
      font-size: 14px;
      color: #666;
    }
  }
  
  .divider {
    height: 3px;
    background: var(--risk-extreme, #C70101);
    margin: 20px 0;
  }
  
  .table-box {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0;
    font-size: 12px;
    text-indent: 0;
    
    .table-box-th {
      padding: 8px;
      border: 1px solid #ddd;
      background: #f5f7fa;
      text-align: center;
    }
    .table-box-td {
      padding: 8px;
      border: 1px solid #ddd;
      text-align: center;
    }
  }

  .map-container {
    text-align: center;
    margin-top: 15px;
    
    .map-image {
      max-width: 100%;
      border: 1px solid #eee;
      border-radius: 4px;
    }
  }
}

@media print {
  .report-template {
    padding: 0;
  }
  .chart-container {
    // ECharts 在打印时可能需要特殊处理宽高等比例
    break-inside: avoid;
  }
}
</style>

