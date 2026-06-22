/**
 * 环境监测模板
 * 适用场景: 空气质量监测、环保监测、污染源监控
 */

export default {
  project: {
    name: '环境质量监测',
    description: '实时监测环境质量指标',
  },

  regions: [
    { code: 'downtown', name: '市中心', color: '#0099FF' },
    { code: 'industrial', name: '工业区', color: '#FF9F0A' },
    { code: 'residential', name: '居民区', color: '#00D4AA' }
  ],

  monitorTypes: [
    {
      id: 'airQuality',
      name: '空气质量',
      icon: 'air-quality.png',
      color: '#0099FF',
      fields: ['aqi', 'pm25', 'pm10', 'updateTime']
    },
    {
      id: 'noiseLevel',
      name: '噪声监测',
      icon: 'noise.png',
      color: '#00D4AA',
      fields: ['decibel', 'status', 'updateTime']
    },
    {
      id: 'waterQuality',
      name: '水质监测',
      icon: 'water-quality.png',
      color: '#6236FF',
      fields: ['ph', 'turbidity', 'dissolvedOxygen']
    }
  ],

  map: {
    center: [121.4737, 31.2304],  // 上海
    zoom: 10,
    defaultBaseLayer: 'vec'
  },

  theme: {
    colors: {
      primary: '#6236FF',
      success: '#00D4AA',
      warning: '#FFC542',
      danger: '#FF6B9D'
    },
    riskLevels: {
      0: { color: '#67C23A', text: '优' },
      1: { color: '#0099FF', text: '良' },
      2: { color: '#FFC542', text: '轻度污染' },
      3: { color: '#FF9F0A', text: '中度污染' },
      4: { color: '#C70101', text: '重度污染' }
    },
    chartColors: [
      '#6236FF',
      '#00D4AA',
      '#0099FF',
      '#FFC542',
      '#FF9F0A',
      '#FF6B9D'
    ]
  },

  panels: {
    leftWidth: '400px',
    rightWidth: '400px'
  }
}
