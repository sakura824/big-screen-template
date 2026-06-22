/**
 * 接口数据适配器配置
 *
 * 当后端接口字段和标准格式不一致时，在这里配置映射关系
 * 新开发者接入时，只需修改此文件即可完成数据适配
 *
 * 配置说明：
 * - fieldMap: 字段映射，标准字段名 -> 后端字段名
 * - valueTransform: 值转换函数，对特定字段进行处理
 * - dataPath: 数据在响应体中的路径（支持嵌套，如 'data.records'）
 */

export const adapters = {
  /**
   * 监测点数据适配
   */
  monitorPoint: {
    // 字段映射
    fieldMap: {
      id: 'id',                    // 标准: id -> 后端: id
      name: 'name',                // 标准: name -> 后端: name
      value: 'value',              // 标准: value -> 后端: value
      status: 'status',            // 标准: status -> 后端: status
      lng: 'lng',                  // 标准: lng -> 后端: lng
      lat: 'lat',                  // 标准: lat -> 后端: lat
      type: 'type',                // 标准: type -> 后端: type
      updateTime: 'updateTime'     // 标准: updateTime -> 后端: updateTime
    },

    // 值转换（可选）
    valueTransform: {
      // 示例：时间戳转日期字符串
      // updateTime: (val) => new Date(val).toLocaleString(),

      // 示例：状态等级映射
      // status: (val) => {
      //   const map = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 }
      //   return map[val] || 0
      // }
    },

    // 数据路径（后端数据在响应体的位置）
    dataPath: ''  // 空字符串表示数据就在根级别

    // 其他可能的配置示例：
    // dataPath: 'data.records'     // response.data.records
    // dataPath: 'result.list'      // response.result.list
    // dataPath: 'payload.items'    // response.payload.items
  },

  /**
   * 环境监测站数据适配
   */
  environmentStation: {
    fieldMap: {
      id: 'id',
      name: 'name',
      value: 'value',              // 后端字段名，根据实际修改
      status: 'status',
      lng: 'lng',
      lat: 'lat',
      type: 'type',
      updateTime: 'updateTime'
    },
    valueTransform: {},
    dataPath: ''
  },

  /**
   * 设备站点数据适配
   */
  deviceStation: {
    fieldMap: {
      id: 'id',
      name: 'name',
      value: 'value',
      status: 'status',
      lng: 'lng',
      lat: 'lat',
      type: 'type',
      updateTime: 'updateTime',
      workStatus: 'workStatus'     // 设备特有：工作状态
    },
    valueTransform: {},
    dataPath: ''
  },

  /**
   * 重点监测点数据适配
   */
  keyPoint: {
    fieldMap: {
      id: 'id',
      name: 'name',
      value: 'value',
      status: 'status',
      lng: 'lng',
      lat: 'lat',
      alertCount: 'alertCount'     // 重点监测点特有：告警次数
    },
    valueTransform: {},
    dataPath: ''
  }
}

/**
 * 响应格式适配器
 * 不同公司的接口成功/失败标识不同，在这里配置
 */
export const responseAdapter = {
  /**
   * 判断接口是否成功
   * @param {Object} response - 接口响应
   * @returns {Boolean}
   */
  isSuccess(response) {
    // 默认方案：code === 200 表示成功
    return response.code === 200

    // ========== 其他常见方案（根据实际情况修改） ==========

    // 方案2：success字段判断
    // return response.success === true

    // 方案3：status字段判断
    // return response.status === 'ok' || response.status === 1

    // 方案4：errno字段判断
    // return response.errno === 0

    // 方案5：没有错误字段表示成功
    // return !response.error && !response.errorCode
  },

  /**
   * 提取错误信息
   * @param {Object} response - 接口响应
   * @returns {String}
   */
  getErrorMsg(response) {
    // 尝试多个可能的错误信息字段
    return response.message
      || response.msg
      || response.error
      || response.errorMessage
      || response.errMsg
      || '请求失败'
  },

  /**
   * 提取数据
   * @param {Object} response - 接口响应
   * @returns {Any}
   */
  getData(response) {
    // 默认方案：data字段
    if (response.data !== undefined) {
      return response.data
    }

    // 其他方案
    if (response.result !== undefined) {
      return response.result
    }

    if (response.payload !== undefined) {
      return response.payload
    }

    // 如果没有包装，直接返回
    return response
  }
}

/**
 * ========== 使用示例 ==========
 *
 * 假设后端接口返回：
 * {
 *   "code": 200,
 *   "message": "success",
 *   "data": {
 *     "records": [
 *       {
 *         "stationId": "A001",
 *         "stationName": "监测点A",
 *         "currentValue": 23.5,
 *         "riskLevel": 2,
 *         "longitude": 116.4074,
 *         "latitude": 39.9042
 *       }
 *     ]
 *   }
 * }
 *
 * 配置适配器：
 * monitorPoint: {
 *   fieldMap: {
 *     id: 'stationId',           // 后端用 stationId
 *     name: 'stationName',       // 后端用 stationName
 *     value: 'currentValue',     // 后端用 currentValue
 *     status: 'riskLevel',       // 后端用 riskLevel
 *     lng: 'longitude',          // 后端用 longitude
 *     lat: 'latitude'            // 后端用 latitude
 *   },
 *   dataPath: 'data.records'     // 数据在 response.data.records
 * }
 *
 * 组件中使用：
 * import { adaptMonitorPoint } from '@/utils/adapter'
 * const data = await request({ url: ENDPOINTS.MONITOR_POINTS })
 * const standardData = adaptMonitorPoint(data)  // 自动转换为标准格式
 */

export default {
  adapters,
  responseAdapter
}
