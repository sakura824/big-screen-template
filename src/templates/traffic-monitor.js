/**
 * 交通监控模板
 * 适用场景: 城市交通、智慧交通、路况监测
 */

export default {
  project: {
    name: '城市交通监控',
    description: '实时监测城市道路交通状态',
  },

  regions: [
    { code: 'area1', name: '城区', color: '#0099FF' },
    { code: 'area2', name: '郊区', color: '#00D4AA' },
    { code: 'area3', name: '高速', color: '#FFC542' }
  ],

  monitorTypes: [
    {
      id: 'trafficFlow',
      name: '车流监测',
      icon: 'traffic-flow.png',
      color: '#0099FF',
      fields: ['flowRate', 'speed', 'congestionLevel']
    },
    {
      id: 'roadCondition',
      name: '路况监测',
      icon: 'road-condition.png',
      color: '#00D4AA',
      fields: ['status', 'incidents', 'updateTime']
    },
    {
      id: 'parkingLot',
      name: '停车场',
      icon: 'parking.png',
      color: '#FFC542',
      fields: ['available', 'total', 'occupancy']
    }
  ],

  map: {
    center: [116.4074, 39.9042],  // 北京
    zoom: 11,
    defaultBaseLayer: 'vec'
  },

  theme: {
    colors: {
      primary: '#0099FF',
      success: '#00D4AA',
      warning: '#FFC542',
      danger: '#FF6B9D'
    },
    riskLevels: {
      0: { color: '#67C23A', text: '畅通' },
      1: { color: '#0099FF', text: '缓行' },
      2: { color: '#FFC542', text: '拥堵' },
      3: { color: '#FF9F0A', text: '严重拥堵' },
      4: { color: '#C70101', text: '交通管制' }
    }
  },

  panels: {
    leftWidth: '380px',
    rightWidth: '380px'
  }
}
