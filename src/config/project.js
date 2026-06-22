/**
 * 项目配置
 * 用户可通过修改此文件自定义项目信息和业务配置
 */

export default {
  // 项目基本信息
  project: {
    name: '通用数据大屏',
    version: '1.0.0',
    description: '基于Vue2的通用数据可视化大屏模板',
    logo: '/logo.png',
    favicon: '/favicon.ico'
  },

  // 区域配置(可选)
  regions: [
    { code: '001', name: '区域A', color: '#0099FF' },
    { code: '002', name: '区域B', color: '#00D4AA' }
  ],

  // 监测点类型配置
  monitorTypes: [
    {
      id: 'type1',
      name: '类型一',
      icon: 'marker-1.png',
      color: '#0099FF',
      fields: ['value', 'status', 'updateTime']
    },
    {
      id: 'type2',
      name: '类型二',
      icon: 'marker-2.png',
      color: '#00D4AA',
      fields: ['value', 'status', 'updateTime']
    }
  ],

  // 地图配置
  map: {
    // 默认中心点
    center: [119.4179, 32.3912],
    // 默认缩放级别
    zoom: 12,
    // 最小缩放
    minZoom: 8,
    // 最大缩放
    maxZoom: 18,
    // 默认底图
    defaultBaseLayer: 'vec',
    // 可用底图
    baseLayers: [
      { id: 'vec', name: '矢量图', icon: 'map-vector.png' },
      { id: 'img', name: '影像图', icon: 'map-satellite.png' },
      { id: 'default_vec', name: '经典白', icon: 'map-classic.png' }
    ],
    // 天地图配置
    tianditu: {
      token: '1f3ba8696bffcb2500c9e7d67129f0a3',
      url: 'http://t0.tianditu.gov.cn'
    }
  },

  // 数据更新配置
  dataUpdate: {
    // 实时数据轮询间隔(毫秒)
    pollingInterval: 5000,
    // 是否启用WebSocket
    enableWebSocket: false,
    // WebSocket地址
    websocketUrl: 'ws://localhost:8080/ws',
    // 是否启用SSE
    enableSSE: false,
    // SSE地址
    sseUrl: '/api/sse'
  },

  // 时间轴配置
  timeline: {
    // 默认播放间隔(毫秒)
    playInterval: 2000,
    // 是否自动播放
    autoPlay: false,
    // 时间格式
    timeFormat: 'YYYY-MM-DD HH:mm'
  },

  // 面板配置
  panels: {
    // 左侧面板宽度
    leftWidth: '420px',
    // 右侧面板宽度
    rightWidth: '420px',
    // 面板最小高度
    minHeight: '300px',
    // 是否启用走马灯
    enableCarousel: true,
    // 走马灯切换间隔(毫秒)
    carouselInterval: 10000
  },

  // 告警配置
  alarm: {
    // 是否启用声音告警
    enableSound: true,
    // 告警声音文件
    soundFile: '/sounds/alarm.mp3',
    // 是否启用闪烁
    enableFlash: true,
    // 闪烁间隔(毫秒)
    flashInterval: 1000
  },

  // 导出配置
  export: {
    // 是否启用截图功能
    enableScreenshot: true,
    // 是否启用PDF导出
    enablePDF: true,
    // 是否启用Excel导出
    enableExcel: true,
    // 导出文件名前缀
    filePrefix: 'data-screen'
  }
}
