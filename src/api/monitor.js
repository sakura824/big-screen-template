/**
 * 监测相关API
 *
 * 当前模式：Mock数据（页面直接使用）
 * 如需对接真实接口，请参考 DEVELOPER_GUIDE.md
 */

import {
  getWaterloggingPointsMock,
  getFullTimeSeriesMock,
  getTyphoonMock,
  getHistoryEventsMock,
  getHistoryTimeSeriesMock,
  getDesignParametersMock
} from '@/mock/monitor'

/**
 * Mock请求延迟封装
 * 模拟真实网络环境下的异步响应
 */
const mockRequest = (mockFn) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockFn())
    }, 300)
  })
}

export const MonitorService = {
  /**
   * 获取实时监测数据
   * 原接口: /api/realTimeMonitorNextTwoHours
   */
  getWaterloggingPoints(params) {
    console.log('[API] 获取实时监测数据, 入参:', params)
    return mockRequest(getWaterloggingPointsMock)
  },

  /**
   * 获取时间轴全量预报与历史序列
   * 原接口: /floodForecastBasinRainfall/queryWithAreaDetails
   */
  getTimeSeriesData(params) {
    console.log('[API] 获取全量时间轴数据, 入参:', params)
    return mockRequest(getFullTimeSeriesMock)
  },

  /**
   * 获取台风路径模拟数据
   * 原接口: /pointGrid/typhoon
   */
  getTyphoonData() {
    console.log('[API] 获取台风模拟路径')
    return mockRequest(getTyphoonMock)
  },

  /**
   * 获取基础设备信息 (通用占位)
   */
  getBaseDeviceInfo() {
    return Promise.resolve({
      code: 200,
      data: {
        totalDevices: 120,
        activeDevices: 115,
        location: "XX园区"
      }
    })
  },

  /**
   * 获取历史事件列表
   */
  getHistoryEvents(params) {
    console.log('[API] 获取历史事件列表, 入参:', params)
    return mockRequest(getHistoryEventsMock)
  },

  /**
   * 获取设计参数列表
   */
  getDesignParameters(params) {
    console.log('[API] 获取设计参数列表, 入参:', params)
    return mockRequest(getDesignParametersMock)
  },

  /**
   * 获取指定历史事件的时间序列数据
   */
  getHistoryTimeSeries(eventId) {
    console.log('[API] 获取历史事件时间序列, eventId:', eventId)
    return mockRequest(() => getHistoryTimeSeriesMock(eventId))
  }
}
