/**
 * 地图相关API
 *
 * 当前模式：Mock数据（页面直接使用）
 * 如需对接真实接口，请参考 DEVELOPER_GUIDE.md
 */

import { getRiverLevelMock, getRainfallStationMock, getFloodPronePointsMock, getPumpStationsMock } from '@/mock/map'

/**
 * Mock请求延迟封装
 */
const mockRequest = (mockFn) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockFn())
    }, 200)
  })
}

export const MapAPI = {
  /**
   * 获取监测点数据
   * 原接口: /psxtJcSsjcLatest/queryLatestJoinInfo
   */
  getRiverLevel(params) {
    console.log('[API] 获取监测点数据, 入参:', params)
    return mockRequest(getRiverLevelMock)
  },

  /**
   * 获取环境监测站数据
   * 原接口: /spongeCityRainfallStation/latest/list
   */
  getRainfallStation() {
    console.log('[API] 获取环境监测站数据')
    return mockRequest(getRainfallStationMock)
  },

  /**
   * 获取重点监测点分页列表
   * 原接口: /psxtJsYld/page
   */
  getFloodPronePoints(params) {
    console.log('[API] 获取重点监测点数据, 入参:', params)
    return mockRequest(getFloodPronePointsMock)
  },

  /**
   * 获取设备站点数据
   * 原接口: /psxtJsCz/pageWithSub
   */
  getPumpStations(params) {
    console.log('[API] 获取设备站点数据, 入参:', params)
    return mockRequest(getPumpStationsMock)
  },

  /**
   * 获取业务图层 GeoJSON 数据
   */
  getBusinessLayerData(layerId) {
    console.log('[API] 获取业务图层数据:', layerId)
    return mockRequest(() => ({
      code: 200,
      data: {
        type: 'FeatureCollection',
        features: []
      }
    }))
  }
}
