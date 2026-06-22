/**
 * 接口端点统一管理
 *
 * 所有接口路径集中在这里配置，方便统一修改
 * 当后端接口路径变化时，只需修改此文件即可
 *
 * 命名规范：全大写 + 下划线分隔
 */

export const ENDPOINTS = {
  // ========== 认证相关 ==========
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  USER_INFO: '/api/auth/userInfo',

  // ========== 监测点相关 ==========
  MONITOR_POINTS: '/api/monitor/points',              // 获取监测点列表
  MONITOR_DETAIL: '/api/monitor/detail',              // 获取监测点详情
  MONITOR_LATEST: '/api/monitor/latest',              // 获取最新监测数据
  MONITOR_HISTORY: '/api/monitor/history',            // 获取历史监测数据
  MONITOR_TREND: '/api/monitor/trend',                // 获取趋势数据

  // ========== 环境监测站 ==========
  ENVIRONMENT_STATIONS: '/api/environment/stations',   // 环境监测站列表
  ENVIRONMENT_LATEST: '/api/environment/latest',       // 最新环境数据
  ENVIRONMENT_HISTORY: '/api/environment/history',     // 历史环境数据

  // ========== 设备站点 ==========
  DEVICE_STATIONS: '/api/device/stations',             // 设备站点列表
  DEVICE_STATUS: '/api/device/status',                 // 设备状态
  DEVICE_CONTROL: '/api/device/control',               // 设备控制

  // ========== 重点监测点 ==========
  KEY_POINTS: '/api/keypoint/list',                    // 重点监测点列表
  KEY_POINTS_DATA: '/api/keypoint/data',               // 重点监测点数据

  // ========== 区域统计 ==========
  REGION_SUMMARY: '/api/region/summary',               // 区域概况
  REGION_DISTRIBUTION: '/api/region/distribution',     // 区域分布

  // ========== 告警相关 ==========
  ALERT_LIST: '/api/alert/list',                       // 告警列表
  ALERT_COUNT: '/api/alert/count',                     // 告警统计
  ALERT_HANDLE: '/api/alert/handle',                   // 处理告警

  // ========== 历史回溯 ==========
  HISTORY_EVENTS: '/api/history/events',               // 历史事件
  HISTORY_DATA: '/api/history/data',                   // 历史数据

  // ========== 地图相关 ==========
  MAP_LAYERS: '/api/map/layers',                       // 地图图层
  MAP_MARKERS: '/api/map/markers',                     // 地图标记

  // ========== 系统配置 ==========
  SYSTEM_CONFIG: '/api/system/config',                 // 系统配置
  DICT_DATA: '/api/system/dict',                       // 字典数据
}

/**
 * 根据参数构建URL
 * @param {String} endpoint - 端点路径
 * @param {Object} pathParams - 路径参数 {id: 1} => /api/user/:id => /api/user/1
 * @returns {String}
 *
 * @example
 * buildUrl('/api/user/:id', { id: 123 })
 * // => '/api/user/123'
 */
export function buildUrl(endpoint, pathParams = {}) {
  let url = endpoint

  for (const [key, value] of Object.entries(pathParams)) {
    url = url.replace(`:${key}`, value)
  }

  return url
}

export default ENDPOINTS
