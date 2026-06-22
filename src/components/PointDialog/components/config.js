/**
 * [配置] 弹窗图表与表格通用配置
 * 改造说明：规范化命名，剥离了与特定业务（如某地的特定表结构）耦合的硬编码逻辑。
 */

// 通用监测站数据列 (水位计/电子水尺等)
export const tableColumns1 = [
  { label: '序号', prop: 'index', align: 'center' },
  { label: '设备编码', prop: 'sbbm', align: 'center' },
  { label: '监测值', prop: 'jcz', align: 'center' },
  { label: '采集时间', prop: 'jccjsj', align: 'center' },
];

// 雨量站数据列
export const tableColumnsYlz = [
  { label: '序号', prop: 'index', align: 'center' },
  { label: '站点编码', prop: 'stationNumber', align: 'center' },
  { label: '采集时间', prop: 'collectTime', align: 'center' },
  { label: '小时降水量', prop: 'bucketAccRainCount', align: 'center' },
  { label: '3小时降水', prop: 'rain3H', align: 'center' },
  { label: '24小时降水', prop: 'rain24H', align: 'center' },
  { label: '温度', prop: 'temp', align: 'center' }
];

// 通用 ECharts 趋势图配置模板
export const options1 = {
  tooltip: { trigger: 'axis' },
  legend: {
    textStyle: { color: 'var(--text-color-primary, #fff)', fontSize: 14 },
    right: '10',
    icon: 'rect',
    itemWidth: 15,
    itemHeight: 2
  },
  grid: { left: '5%', right: '5%', bottom: '10%', containLabel: true },
  xAxis: {
    type: 'category',
    data: [],
    axisLine: { show: true, lineStyle: { color: 'var(--border-color-base)' } },
    axisLabel: { color: 'var(--text-color-primary, #fff)' },
    axisTick: { show: false }
  },
  yAxis: [
    {
      type: 'value',
      name: '(单位)',
      nameTextStyle: { color: 'var(--text-color-primary, #fff)', padding: [0, 0, 0, 30] },
      axisLine: { show: true, lineStyle: { color: 'var(--border-color-base)' } },
      axisLabel: { color: 'var(--text-color-primary, #fff)' },
      splitLine: { show: false }
    }
  ],
  series: [
    {
      name: '监测值',
      type: 'line',
      itemStyle: { color: 'var(--primary-blue, #0099FF)' },
      areaStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{ offset: 0, color: 'rgba(0,153,255,0.3)' }, { offset: 1, color: 'transparent' }]
        }
      },
      data: []
    }
  ]
};

// 属性提取适配器：从业务对象提取展示所需的 Label-Value 对
export function processDetailData(data) {
  const columns = data?.categoryData?.columns;
  if (!columns) return [];

  return columns
    .filter(col => col.prop !== 'index')
    .map(col => ({
      label: col.label,
      value: data.point?.pointDialogData[col.prop]
    }));
}

