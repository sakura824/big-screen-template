/**
 * 配置管理器
 * 统一导出所有配置,提供配置合并、导入导出功能
 */

import theme from './theme'
import project from './project'
import layout from './layout'
import dataSource from './dataSource'

/**
 * 默认配置
 */
let runtimeConfig = {
  theme,
  project,
  layout,
  dataSource
}

/**
 * 从localStorage加载运行时配置
 */
function loadRuntimeConfig() {
  try {
    const savedProject = localStorage.getItem('projectConfig')
    const savedTheme = localStorage.getItem('themeConfig')

    if (savedProject) {
      const parsedProject = JSON.parse(savedProject)
      runtimeConfig.project = deepMerge(runtimeConfig.project, parsedProject)
    }

    if (savedTheme) {
      const parsedTheme = JSON.parse(savedTheme)
      runtimeConfig.theme = deepMerge(runtimeConfig.theme, parsedTheme)
    }
  } catch (error) {
    console.error('[配置管理器] 加载运行时配置失败:', error)
  }
}

// 初始化时加载配置
loadRuntimeConfig()

export const defaultConfig = runtimeConfig

/**
 * 获取配置
 * @param {String} key - 配置键名 (theme/project/layout/dataSource)
 * @returns {Object} 配置对象
 */
export function getConfig(key) {
  if (key) {
    return runtimeConfig[key] || {}
  }
  return runtimeConfig
}

/**
 * 设置运行时配置
 * @param {String} key - 配置键名
 * @param {Object} value - 配置值
 */
export function setConfig(key, value) {
  if (key && value) {
    runtimeConfig[key] = deepMerge(runtimeConfig[key] || {}, value)

    // 保存到localStorage
    try {
      localStorage.setItem(`${key}Config`, JSON.stringify(runtimeConfig[key]))
    } catch (error) {
      console.error('[配置管理器] 保存配置失败:', error)
    }
  }
}

/**
 * 深度合并配置
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @returns {Object} 合并后的对象
 */
function deepMerge(target, source) {
  const result = { ...target }

  Object.keys(source).forEach(key => {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key])
    } else {
      result[key] = source[key]
    }
  })

  return result
}

/**
 * 设置自定义配置
 * @param {Object} customConfig - 自定义配置
 * @returns {Object} 合并后的配置
 */
export function mergeConfig(customConfig) {
  return deepMerge(defaultConfig, customConfig)
}

/**
 * 导出配置为JSON
 * @param {Object} config - 配置对象
 * @returns {String} JSON字符串
 */
export function exportConfig(config = defaultConfig) {
  return JSON.stringify(config, null, 2)
}

/**
 * 从JSON导入配置
 * @param {String} jsonStr - JSON字符串
 * @returns {Object} 配置对象
 */
export function importConfig(jsonStr) {
  try {
    const config = JSON.parse(jsonStr)
    return mergeConfig(config)
  } catch (error) {
    console.error('配置导入失败:', error)
    return defaultConfig
  }
}

/**
 * 下载配置文件
 * @param {String} filename - 文件名
 */
export function downloadConfig(filename = 'big-screen-config.json') {
  const dataStr = exportConfig()
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(dataBlob)

  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()

  URL.revokeObjectURL(url)
}

/**
 * 从文件读取配置
 * @param {File} file - 配置文件
 * @returns {Promise<Object>} 配置对象
 */
export function readConfigFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const config = importConfig(e.target.result)
        resolve(config)
      } catch (error) {
        reject(error)
      }
    }

    reader.onerror = reject
    reader.readAsText(file)
  })
}

/**
 * 应用主题配置到CSS变量
 * @param {Object} themeConfig - 主题配置
 */
export function applyTheme(themeConfig = theme) {
  const root = document.documentElement

  // 应用颜色变量
  if (themeConfig.colors) {
    Object.keys(themeConfig.colors).forEach(key => {
      const cssVarName = `--color-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`
      root.style.setProperty(cssVarName, themeConfig.colors[key])
    })

    // 添加常用的别名变量,兼容旧CSS
    const aliasMap = {
      'bgPrimary': '--bg-color-main',
      'bgSecondary': '--bg-color-secondary',
      'bgDark': '--bg-color-dark',
      'bgPanel': '--bg-color-panel',
      'textPrimary': '--text-color-primary',
      'textSecondary': '--text-color-secondary',
      'textPlaceholder': '--text-color-placeholder',
      'textInverse': '--text-color-inverse',
      'primary': '--primary-blue',
      'accentCyan': '--accent-cyan',
      'border': '--border-color',
      'borderLight': '--border-color-light',
      'borderDark': '--border-color-dark'
    }

    // 同时添加 border-color-base 作为 border 的别名
    Object.keys(aliasMap).forEach(configKey => {
      if (themeConfig.colors[configKey]) {
        root.style.setProperty(aliasMap[configKey], themeConfig.colors[configKey])

        // 特殊处理: border 也设置为 border-color-base
        if (configKey === 'border') {
          root.style.setProperty('--border-color-base', themeConfig.colors[configKey])
        }
      }
    })
  }

  // 应用字体变量
  if (themeConfig.typography) {
    if (themeConfig.typography.fontFamily) {
      Object.keys(themeConfig.typography.fontFamily).forEach(key => {
        const cssVarName = `--font-family-${key}`
        root.style.setProperty(cssVarName, themeConfig.typography.fontFamily[key])
      })
    }

    if (themeConfig.typography.fontSize) {
      Object.keys(themeConfig.typography.fontSize).forEach(key => {
        const cssVarName = `--font-size-${key}`
        root.style.setProperty(cssVarName, themeConfig.typography.fontSize[key])
      })
    }
  }

  // 应用间距变量
  if (themeConfig.spacing) {
    Object.keys(themeConfig.spacing).forEach(key => {
      const cssVarName = `--spacing-${key}`
      root.style.setProperty(cssVarName, themeConfig.spacing[key])
    })
  }

  // 应用圆角变量
  if (themeConfig.borderRadius) {
    Object.keys(themeConfig.borderRadius).forEach(key => {
      const cssVarName = `--border-radius-${key}`
      root.style.setProperty(cssVarName, themeConfig.borderRadius[key])
    })
  }

  // 应用动画变量
  if (themeConfig.animation) {
    if (themeConfig.animation.duration) {
      Object.keys(themeConfig.animation.duration).forEach(key => {
        const cssVarName = `--transition-speed-${key}`
        root.style.setProperty(cssVarName, themeConfig.animation.duration[key])
      })
    }

    if (themeConfig.animation.easing) {
      Object.keys(themeConfig.animation.easing).forEach(key => {
        const cssVarName = `--ease-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`
        root.style.setProperty(cssVarName, themeConfig.animation.easing[key])
      })
    }
  }

  console.log('[配置管理器] 主题已应用')
}

export default {
  getConfig,
  setConfig,
  mergeConfig,
  exportConfig,
  importConfig,
  downloadConfig,
  readConfigFromFile,
  applyTheme
}
