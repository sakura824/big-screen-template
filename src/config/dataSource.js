/**
 * 数据源配置
 * 用户可通过修改此文件自定义数据源
 */

export default {
  // API基础地址
  baseURL: process.env.VUE_APP_BASE_API || '/api',

  // 数据源列表
  dataSources: [
    {
      id: 'monitor-realtime',
      name: '实时监控数据',
      type: 'http',
      config: {
        url: '/api/monitor/realtime',
        method: 'GET',
        polling: true,
        interval: 5000,
        headers: {}
      },
      // 数据映射(可选)
      mapping: {
        'id': 'id',
        'name': 'name',
        'value': 'value',
        'status': 'status',
        'updateTime': 'updateTime'
      }
    },
    {
      id: 'monitor-history',
      name: '历史数据',
      type: 'http',
      config: {
        url: '/api/monitor/history',
        method: 'POST',
        polling: false
      }
    },
    {
      id: 'websocket-realtime',
      name: 'WebSocket实时推送',
      type: 'websocket',
      enabled: false,
      config: {
        url: 'ws://localhost:8080/ws',
        reconnect: true,
        reconnectInterval: 3000,
        heartbeat: true,
        heartbeatInterval: 30000
      }
    },
    {
      id: 'sse-stream',
      name: 'SSE流式推送',
      type: 'sse',
      enabled: false,
      config: {
        url: '/api/sse/stream',
        withCredentials: true
      }
    }
  ],

  // Mock数据配置
  mock: {
    // 是否启用Mock数据
    enabled: true,
    // Mock延迟(毫秒)
    delay: 300
  },

  // 请求配置
  request: {
    // 超时时间(毫秒)
    timeout: 60000,
    // 是否携带凭证
    withCredentials: true,
    // 重试次数
    retry: 3,
    // 重试延迟(毫秒)
    retryDelay: 1000
  }
}
