/**
 * 模板管理器
 * 用于加载和切换不同的预设模板
 */

import floodMonitor from './flood-monitor'
import genericMonitor from './generic-monitor'
import environmentMonitor from './environment-monitor'
import trafficMonitor from './traffic-monitor'
import { mergeConfig, applyTheme, setConfig } from '@/config'

/**
 * 可用模板列表
 */
export const templates = {
  'flood-monitor': {
    id: 'flood-monitor',
    name: '防汛监测',
    description: '城市防汛、水利监测、涝情预警',
    icon: 'flood-icon.png',
    config: floodMonitor
  },
  'traffic-monitor': {
    id: 'traffic-monitor',
    name: '交通监控',
    description: '城市交通、智慧交通、路况监测',
    icon: 'traffic-icon.png',
    config: trafficMonitor
  },
  'environment-monitor': {
    id: 'environment-monitor',
    name: '环境监测',
    description: '空气质量、环保监测、污染源监控',
    icon: 'environment-icon.png',
    config: environmentMonitor
  },
  'generic-monitor': {
    id: 'generic-monitor',
    name: '通用监控',
    description: '通用数据监控、自定义业务场景',
    icon: 'generic-icon.png',
    config: genericMonitor
  }
}

/**
 * 获取模板列表
 * @returns {Array} 模板列表
 */
export function getTemplateList() {
  return Object.values(templates)
}

/**
 * 获取指定模板
 * @param {String} templateId - 模板ID
 * @returns {Object} 模板对象
 */
export function getTemplate(templateId) {
  return templates[templateId] || null
}

/**
 * 应用模板
 * @param {String} templateId - 模板ID
 * @returns {Object} 合并后的配置
 */
export function applyTemplate(templateId) {
  const template = getTemplate(templateId)

  if (!template) {
    console.error(`模板 ${templateId} 不存在`)
    return null
  }

  console.log(`[模板管理器] 正在应用模板: ${template.name}`)

  // 合并模板配置到全局配置
  const mergedConfig = mergeConfig({
    project: template.config.project,
    theme: template.config.theme
  })

  // 保存配置到运行时
  if (template.config.project) {
    setConfig('project', template.config.project)
  }

  if (template.config.theme) {
    setConfig('theme', template.config.theme)
    applyTheme(template.config.theme)
  }

  // 保存当前模板ID
  localStorage.setItem('currentTemplate', templateId)

  console.log(`[模板管理器] 模板 ${template.name} 已应用`)

  return mergedConfig
}

/**
 * 获取当前使用的模板
 * @returns {String} 模板ID
 */
export function getCurrentTemplate() {
  return localStorage.getItem('currentTemplate') || 'generic-monitor'
}

/**
 * 导出模板为JSON
 * @param {String} templateId - 模板ID
 * @returns {String} JSON字符串
 */
export function exportTemplate(templateId) {
  const template = getTemplate(templateId)

  if (!template) {
    return null
  }

  return JSON.stringify(template.config, null, 2)
}

/**
 * 导入自定义模板
 * @param {Object} config - 模板配置
 * @param {String} name - 模板名称
 * @returns {Object} 新模板对象
 */
export function importCustomTemplate(config, name = '自定义模板') {
  const customId = `custom-${Date.now()}`

  templates[customId] = {
    id: customId,
    name: name,
    description: '用户自定义模板',
    icon: 'custom-icon.png',
    config: config
  }

  return templates[customId]
}

export default {
  templates,
  getTemplateList,
  getTemplate,
  applyTemplate,
  getCurrentTemplate,
  exportTemplate,
  importCustomTemplate
}
