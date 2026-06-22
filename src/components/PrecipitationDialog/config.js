// 表格列配置
export const tableColumns = [
  {
    label: '区域',
    prop: 'index',
    fixed: 'left'
  },
  {
    label: '降雨量(mm)',
    prop: 'forecastTime',
    tooltip: true,
  },
]

// API 接口配置
export const API_CONFIG = {
  // 降雨预报数据查询接口
  FORECAST_LIST: '/rainfall/forecast/page',
  // 降雨预报详情接口
  FORECAST_DETAIL: '/rainfall/forecast/detail'
}

// 时间选项配置
export const TIME_OPTIONS = [
  { value: 'custom', label: '自定义' },
  { value: '1h', label: '近1h', hours: 1 },
  { value: '2h', label: '近2h', hours: 2 },
  { value: '3h', label: '近3h', hours: 3 },
  { value: '6h', label: '近6h', hours: 6 },
  { value: '12h', label: '近12h', hours: 12 },
  { value: '24h', label: '近24h', hours: 24 },
  { value: '48h', label: '近48h', hours: 48 },
  { value: '72h', label: '近72h', hours: 72 }
]
