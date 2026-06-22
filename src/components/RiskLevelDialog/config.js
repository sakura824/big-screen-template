export const formConfig = [
  [
    {
      type: 'text',
      label: '方案名称',
      key: 'scenarioName',
      width: '260px',
    },
    {
      type: 'buttons',
      value: ['search', 'reset'],
    }
  ],
]

export const tableColumns = [
  { label: '序号', prop: 'index', width: 80 },
  { label: '名称', prop: 'name', tooltip: true, },
  { label: '区划', prop: 'region', tooltip: true, },
  { label: '积淹水深(cm)', prop: 'waterDepth', tooltip: true, },
  { label: '预计退水时长(min)', prop: 'waterRecedeTime', tooltip: true, },
  // { label: '风险等级', prop: 'riskLevel', tooltip: true, },
]
