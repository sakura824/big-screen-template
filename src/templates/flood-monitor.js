/**
 * 防汛监测模板
 * 适用场景: 城市防汛、水利监测、涝情预警
 */

export default {
  project: {
    name: '城市防汛大屏',
    description: '实时监测城市防汛态势',
  },

  regions: [
    { code: '001', name: '区域A', color: '#0099FF' },
    { code: '002', name: '区域B', color: '#00D4AA' }
  ],

  monitorTypes: [
    {
      id: 'waterLevel',
      name: '水位监测',
      icon: 'water-level.png',
      color: '#0099FF',
      fields: ['waterLevel', 'status', 'updateTime']
    },
    {
      id: 'rainfall',
      name: '雨量监测',
      icon: 'rainfall.png',
      color: '#00D4AA',
      fields: ['rainfall', 'intensity', 'updateTime']
    },
    {
      id: 'floodPoint',
      name: '积淹点',
      icon: 'flood-point.png',
      color: '#FF9F0A',
      fields: ['waterDepth', 'riskLevel', 'updateTime']
    }
  ],

  map: {
    center: [119.4179, 32.3912],
    zoom: 12,
    defaultBaseLayer: 'vec'
  },

  panels: {
    leftWidth: '420px',
    rightWidth: '420px'
  }
}
