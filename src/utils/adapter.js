/**
 * 通用数据适配器
 *
 * 根据配置将后端数据转换为标准格式
 * 组件只需使用标准格式，不关心后端字段差异
 */

import { adapters } from '@/api/adapters.config'

/**
 * 获取嵌套对象的值
 * @param {Object} obj - 对象
 * @param {String} path - 路径（支持点分隔，如 'user.info.name'）
 * @returns {Any}
 */
function getNestedValue(obj, path) {
  if (!path) return obj

  const keys = path.split('.')
  let value = obj

  for (const key of keys) {
    if (value === null || value === undefined) {
      return undefined
    }
    value = value[key]
  }

  return value
}

/**
 * 通用数据适配器
 *
 * @param {Object|Array} rawData - 后端原始数据
 * @param {String} adapterName - 适配器名称（在 adapters.config.js 中定义）
 * @returns {Object|Array} 标准格式数据
 *
 * @example
 * const rawData = { stationId: 'A001', stationName: '监测点A' }
 * const standardData = adaptData(rawData, 'monitorPoint')
 * // => { id: 'A001', name: '监测点A' }
 */
export function adaptData(rawData, adapterName) {
  const config = adapters[adapterName]

  if (!config) {
    console.warn(`[适配器] 未找到适配器配置: ${adapterName}，返回原始数据`)
    return rawData
  }

  // 1. 提取数据（根据dataPath）
  let data = rawData
  if (config.dataPath) {
    data = getNestedValue(rawData, config.dataPath)
  }

  if (!data) {
    console.warn(`[适配器] 数据路径错误: ${config.dataPath}，返回原始数据`)
    return rawData
  }

  // 2. 处理数组或单个对象
  const isArray = Array.isArray(data)
  const items = isArray ? data : [data]

  // 3. 字段映射和值转换
  const result = items.map(item => {
    if (!item || typeof item !== 'object') {
      return item
    }

    const mapped = {}

    // 遍历标准字段
    for (const [standardField, backendField] of Object.entries(config.fieldMap)) {
      // 获取后端字段值（支持嵌套，如 'pos.x'）
      let value = getNestedValue(item, backendField)

      // 如果有值转换函数，执行转换
      if (config.valueTransform && config.valueTransform[standardField]) {
        try {
          value = config.valueTransform[standardField](value)
        } catch (error) {
          console.error(`[适配器] 值转换失败: ${standardField}`, error)
        }
      }

      mapped[standardField] = value
    }

    return mapped
  })

  return isArray ? result : result[0]
}

/**
 * 快捷适配方法：监测点数据
 */
export function adaptMonitorPoint(rawData) {
  return adaptData(rawData, 'monitorPoint')
}

/**
 * 快捷适配方法：环境监测站数据
 */
export function adaptEnvironmentStation(rawData) {
  return adaptData(rawData, 'environmentStation')
}

/**
 * 快捷适配方法：设备站点数据
 */
export function adaptDeviceStation(rawData) {
  return adaptData(rawData, 'deviceStation')
}

/**
 * 快捷适配方法：重点监测点数据
 */
export function adaptKeyPoint(rawData) {
  return adaptData(rawData, 'keyPoint')
}

/**
 * 批量适配（用于列表数据）
 *
 * @param {Array} rawDataList - 后端原始数据列表
 * @param {String} adapterName - 适配器名称
 * @returns {Array} 标准格式数据列表
 *
 * @example
 * const rawList = [{ stationId: 'A001' }, { stationId: 'A002' }]
 * const standardList = adaptBatch(rawList, 'monitorPoint')
 */
export function adaptBatch(rawDataList, adapterName) {
  if (!Array.isArray(rawDataList)) {
    console.warn('[适配器] adaptBatch 需要数组参数')
    return []
  }

  return rawDataList.map(item => adaptData(item, adapterName))
}

/**
 * 反向适配：标准格式 -> 后端格式
 * 用于提交数据时
 *
 * @param {Object} standardData - 标准格式数据
 * @param {String} adapterName - 适配器名称
 * @returns {Object} 后端格式数据
 *
 * @example
 * const standardData = { id: 'A001', name: '监测点A' }
 * const backendData = reverseAdapt(standardData, 'monitorPoint')
 * // => { stationId: 'A001', stationName: '监测点A' }
 */
export function reverseAdapt(standardData, adapterName) {
  const config = adapters[adapterName]

  if (!config) {
    console.warn(`[适配器] 未找到适配器配置: ${adapterName}`)
    return standardData
  }

  const backendData = {}

  // 反向映射：标准字段 -> 后端字段
  for (const [standardField, backendField] of Object.entries(config.fieldMap)) {
    if (standardData[standardField] !== undefined) {
      backendData[backendField] = standardData[standardField]
    }
  }

  return backendData
}

export default {
  adaptData,
  adaptMonitorPoint,
  adaptEnvironmentStation,
  adaptDeviceStation,
  adaptKeyPoint,
  adaptBatch,
  reverseAdapt
}
