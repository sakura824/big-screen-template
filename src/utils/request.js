/**
 * 统一请求封装
 * 自动处理：token注入、错误拦截、Mock切换
 *
 * 配置说明：
 * - .env 中配置 VUE_APP_USE_MOCK=true 开启Mock模式
 * - .env 中配置 VUE_APP_API_BASE_URL 设置接口地址
 * - src/api/adapters.config.js 配置响应格式适配规则
 */

import axios from 'axios'
import { Message } from 'auto-element'
import store from '@/store'
import router from '@/router'

// 环境标识
const isProd = process.env.NODE_ENV === 'production'

/**
 * 错误消息处理
 * @param {String} message - 错误信息
 * @param {Number} duration - 显示时间
 */
const showError = (message, duration = 3000) => {
  Message.error({
    message,
    duration,
    showClose: true
  })
}

// 关闭窗口的函数
const closeCurrentWindow = () => {
  // 提示用户窗口将被关闭
  Message.error({
    message: 'Token已过期，窗口将在3秒后关闭',
    duration: 3000,
    showClose: true,
    onClose: () => {
      // 尝试多种关闭窗口的方法，兼容不同浏览器
      window.opener = null;
      window.open('', '_self');
      window.close();

      // 如果浏览器阻止关闭窗口，提示用户手动关闭
      setTimeout(() => {
        alert('请手动关闭当前窗口');
      }, 1000);
    }
  });
};

// 创建axios实例
const service = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || process.env.VUE_APP_BASE_API || '',
  timeout: Number(process.env.VUE_APP_API_TIMEOUT) || 1800000,
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  },
  withCredentials: true
})

// 是否正在退出登录
let isLoggingOut = false

// request拦截器
service.interceptors.request.use(
  config => {
    // 从store中获取token
    const token = sessionStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    // 请求开始时间(用于统计请求耗时)
    config.metadata = { startTime: Date.now() }
    return config
  },
  error => {
    showError('请求配置错误，请稍后再试')
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    
    // 二进制数据直接返回
    if (response.request.responseType === 'blob' || response.request.responseType === 'arraybuffer') {
      return response.data
    }
    
    // 处理不同状态码
    if (res.code === undefined) {
      return res
    }
    
    switch (res.code) {
      case 200:
        return res
      case 401:
        // 如果未在登出过程中，则执行登出
        if (!isLoggingOut) {
          isLoggingOut = true
          store.dispatch('login/logout').then(() => {
            // 关闭窗口而不是跳转到登录页
            closeCurrentWindow();
          }).finally(() => {
            setTimeout(() => {
              isLoggingOut = false
            }, 1000)
          })
        }
        return Promise.reject(new Error(res.message || '登录已过期'))
      case 403:
        showError(res.message || '权限不足')
        return Promise.reject(new Error(res.message || '权限不足'))
      case 500:
        showError(res.message || '服务器错误')
        // 仅500错误使用Promise.reject，控制台会显示错误
        return Promise.reject(new Error(res.message || '服务器错误'))
      default:
        showError(res.message || '未知错误')
        // 不使用Promise.reject避免控制台报错
        return Promise.reject(new Error(res.message || '未知错误'))
    }
  },
  error => {
    if (axios.isCancel(error)) {
      // 请求取消的错误，不显示错误提示
      return Promise.reject(error)
    }
    
    // HTTP错误状态处理
    if (error.response) {
      const status = error.response.status
      
      // 处理401和403错误
      if (status === 401) {
        // 如果未在登出过程中，则执行登出
        if (!isLoggingOut) {
          isLoggingOut = true
          store.dispatch('login/logout').then(() => {
            // 关闭窗口而不是跳转到登录页
            closeCurrentWindow();
          }).finally(() => {
            setTimeout(() => {
              isLoggingOut = false
            }, 1000)
          })
        }
        return Promise.reject(new Error(message))
      } else if (status === 403) {
        showError('没有权限访问该资源')
        return Promise.reject(new Error('没有权限访问该资源'))
      }
      
      // 其他HTTP错误处理
      const statusMessages = {
        400: '请求参数错误',
        404: '请求的资源不存在',
        408: '请求超时',
        500: '服务器内部错误',
        502: '网关错误',
        503: '服务不可用',
        504: '网关超时'
      }
      
      const message = statusMessages[status] || '请求失败'
      showError(message)
    } else if (error.message.includes('timeout')) {
      showError('请求超时，请稍后再试')
    } else if (error.message.includes('Network Error')) {
      showError('网络异常，请检查您的网络连接')
    } else {
      showError('请求失败')
    }
    
    return Promise.reject(error)
  }
)

/**
 * 统一请求方法（支持Mock自动切换）
 *
 * @param {Object} config - 请求配置
 * @param {String} config.url - 请求地址
 * @param {String} config.method - 请求方法
 * @param {Object} config.params - URL参数(GET)
 * @param {Object} config.data - 请求体(POST)
 * @param {Function} config.mock - Mock函数
 * @param {Boolean} config.forceMock - 强制使用Mock
 * @returns {Promise}
 *
 * @example
 * // 使用Mock
 * request({
 *   url: '/api/data',
 *   method: 'get',
 *   params: { id: 1 },
 *   mock: getMockData
 * })
 */
function request(config) {
  const useMock = config.forceMock || process.env.VUE_APP_USE_MOCK === 'true'

  // Mock模式
  if (useMock && typeof config.mock === 'function') {
    console.log(`[Mock请求] ${config.url}`, config.params || config.data)
    return mockRequest(config.mock, config.params || config.data)
  }

  // 真实请求
  return service.request(config)
}

/**
 * Mock请求模拟
 * @param {Function} mockFn - Mock函数
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
function mockRequest(mockFn, params) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockData = mockFn(params)
      // Mock数据返回其data字段（与真实接口响应拦截器保持一致）
      resolve(mockData.data || mockData)
    }, 200 + Math.random() * 300) // 随机延迟200-500ms，模拟真实网络
  })
}

// 便捷方法
request.get = function(url, params, config = {}) {
  return request({
    url,
    method: 'get',
    params,
    ...config
  })
}

request.post = function(url, data, config = {}) {
  return request({
    url,
    method: 'post',
    data,
    ...config
  })
}

request.put = function(url, data, config = {}) {
  return request({
    url,
    method: 'put',
    data,
    ...config
  })
}

request.delete = function(url, params, config = {}) {
  return request({
    url,
    method: 'delete',
    params,
    ...config
  })
}

// 导出原始service供特殊场景使用
export { service }

export default request
