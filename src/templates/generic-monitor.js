/**
 * 通用监控模板
 * 适用场景: 通用数据监控、自定义业务场景
 */

export default {
  project: {
    name: '通用数据大屏',
    description: '可视化数据监控平台',
  },

  regions: [
    { code: 'region1', name: '区域1', color: '#0099FF' },
    { code: 'region2', name: '区域2', color: '#00D4AA' },
    { code: 'region3', name: '区域3', color: '#FFC542' }
  ],

  monitorTypes: [
    {
      id: 'type1',
      name: '监测类型1',
      icon: 'marker-1.png',
      color: '#0099FF',
      fields: ['value', 'status', 'updateTime']
    },
    {
      id: 'type2',
      name: '监测类型2',
      icon: 'marker-2.png',
      color: '#00D4AA',
      fields: ['value', 'status', 'updateTime']
    }
  ],

  map: {
    center: [116.4074, 39.9042],
    zoom: 12,
    defaultBaseLayer: 'vec'
  },

  theme: {
    colors: {
      primary: '#0099FF',
      secondary: '#00D4AA',
      accent: '#FF9F0A'
    },
    riskLevels: {
      0: { color: '#67C23A', text: '正常' },
      1: { color: '#188FFF', text: '关注' },
      2: { color: '#FDEA6B', text: '预警' },
      3: { color: '#FF9F0A', text: '告警' },
      4: { color: '#C70101', text: '紧急' }
    }
  },

  panels: {
    leftWidth: '420px',
    rightWidth: '420px'
  }
}
