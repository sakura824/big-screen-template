export const formConfig = [
  [
    {
      type: 'text',
      label: '名称',
      key: 'fsdaCode',
      width: '260px',
    },
    {
      type: 'date',
      label: '时间',
      key: 'date',
      width: '260px',
      props: {
          type: 'daterange',
      },
    },
    {
      type: 'buttons',
      value: ['search', 'reset'],
    }
  ],
]

//雨情
export const tableColumns1 = [
    { label: '序号', prop: 'index', width: 80, },
    { label: '站点名称', prop: 'accessDate', tooltip: true },
    { label: '累积雨量(mm)', prop: 'describe', tooltip: true },
    { label: '区划', prop: 'describe', tooltip: true },
    { label: '时间', prop: 'describe', tooltip: true },
  ]

//水情
export const tableColumns2 = [
    { label: '序号', prop: 'index', width: 80, },
    { label: '站点名称', prop: 'accessDate', tooltip: true },
    { label: '水位(m)', prop: 'describe', tooltip: true },
    { label: '警戒水位(m)', prop: 'describe', tooltip: true },
    { label: '保证水位(m)', prop: 'describe', tooltip: true },
    { label: '区划', prop: 'describe', tooltip: true },
    { label: '时间', prop: 'describe', tooltip: true },
  ]

//涝情
export const tableColumns3 = [
    { label: '序号', prop: 'index', width: 80, },
    { label: '易涝点名称', prop: 'accessDate', tooltip: true },
    { label: '积淹水深(cm)', prop: 'describe', tooltip: true },
    { label: '积淹面积(m²)', prop: 'describe', tooltip: true },
    { label: '区划', prop: 'describe', tooltip: true },
    { label: '开始时间', prop: 'describe', tooltip: true },
    { label: '结束时间', prop: 'describe', tooltip: true },
]

//泵站
export const tableColumns4 = [
    { label: '序号', prop: 'index', width: 80, },
    { label: '泵站名称', prop: 'accessDate', tooltip: true },
    { label: '开机台数/装机台数', prop: 'describe', tooltip: true },
    { label: '开机流量/装机流量(m³/s)', prop: 'describe', tooltip: true },
    { label: '泵站类型', prop: 'describe', tooltip: true },
    { label: '区划', prop: 'describe', tooltip: true },
    { label: '时间', prop: 'describe', tooltip: true },
]

//闸站
export const tableColumns5 = [
    { label: '序号', prop: 'index', width: 80, },
    { label: '站点名称', prop: 'accessDate', tooltip: true },
    { label: '状态', prop: 'describe', tooltip: true },
    { label: '水位(m)', prop: 'describe', tooltip: true },
    { label: '警戒水位(m)', prop: 'describe', tooltip: true },
    { label: '区划', prop: 'describe', tooltip: true },
    { label: '时间', prop: 'describe', tooltip: true },
]

// 风险区域
export const tableColumns6 = [
    { label: '序号', prop: 'index', width: 80, },
    { label: '易涝点名称', prop: 'accessDate', tooltip: true },
    { label: '易涝点数量', prop: 'describe', tooltip: true },
    { label: '平均积淹水深(cm)', prop: 'accessDate', tooltip: true },
    { label: '积淹面积(m²)', prop: 'describe', tooltip: true },
    { label: '风险等级', prop: 'accessDate', tooltip: true },
    { label: '区划', prop: 'describe', tooltip: true },
    { label: '时间', prop: 'describe', tooltip: true },
]
