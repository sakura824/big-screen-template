import { EventSourcePolyfill } from 'event-source-polyfill';
import { Message } from 'auto-element';
/**
 * SSE 请求封装工具
 * 支持 token 认证和自定义配置
 */
class SSERequest {
  constructor() {
    this.eventSource = null;
    this.timeout = null;
  }

  /**
   * 发起 SSE 请求
   * @param {Object} options 配置选项
   * @param {string} options.url 请求地址
   * @param {Object} options.params 查询参数
   * @param {number} options.timeout 超时时间（毫秒），默认 30000
   * @param {Object} options.headers 自定义请求头
   * @param {Function} options.onMessage 消息处理回调
   * @param {Function} options.onError 错误处理回调
   * @param {Function} options.onOpen 连接打开回调
   * @returns {Promise} 返回 Promise 对象
   */
  request(options = {}) {
    const {
      url,
      params = {},
      timeout = 30000,
      headers = {},
      onMessage,
      onError,
      onOpen
    } = options;

    return new Promise((resolve, reject) => {
      // 构建完整的 URL
      let fullUrl = url;
      const baseURL = process.env.VUE_APP_BASE_API || '/api';

      // 手动拼接，不用 new URL()
      if (!url.startsWith('http')) {
        fullUrl = baseURL + url;  // 不判断 url 是否已包含 baseURL
      }

      // 拼接 query
      if (params && Object.keys(params).length > 0) {
        const queryString = Object.entries(params)
          .filter(([k, v]) => v != null)
          .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
          .join('&');
        fullUrl += (fullUrl.includes('?') ? '&' : '?') + queryString;
      }

      // 获取 token
      const token = sessionStorage.getItem('token');
      
      // 设置请求头
      const requestHeaders = {
        'Accept': 'text/event-stream',
        'Cache-Control': 'no-cache',
        ...headers
      };

      // 如果有 token，添加到请求头
      if (token) {
        requestHeaders['Authorization'] = `Bearer ${token}`;
        // 或者根据后端要求使用其他格式，比如：
        // requestHeaders['token'] = token;
      }

      let receivedData = null;
      let hasCompleted = false;

      // 创建 EventSource 连接
      this.eventSource = new EventSourcePolyfill(fullUrl, {
        headers: requestHeaders,
        heartbeatTimeout: 24 * 60 * 60 * 1000, // 心跳超时  24小时
        connectionTimeout: 100000   // 连接超时  
      });

      // 监听连接打开
      this.eventSource.onopen = (event) => {
        Message.success('SSE 连接已建立');
        
        // 执行自定义连接打开回调
        // if (onOpen && typeof onOpen === 'function') {
        //   onOpen(event);
        // }
      };
      // 设置总体超时机制
      // if (timeout > 0) {
      //   this.timeout = setTimeout(() => {
      //     if (!hasCompleted) {
      //       this.close();
      //       reject(new Error(`SSE 请求超时 (${timeout}ms)`));
      //     }
      //   }, timeout);
      // }

      // 监听开始事件
      this.eventSource.addEventListener('start', (event) => {
        console.log('开始处理数据:', event.data);
        // 初始化数据结构
        receivedData = {
          meta: null,
          chunks: []
        };
      });

      // 监听元数据事件
      this.eventSource.addEventListener('meta', (event) => {
        try {
          const metaData = JSON.parse(event.data);
        //   console.log('收到元数据:', metaData);
          if (receivedData) {
            receivedData.meta = metaData;
          }
        } catch (error) {
          console.error('解析元数据失败:', error);
        }
      });

      // 监听数据块事件
      this.eventSource.addEventListener('batch', (event) => {
        try {
          const chunkData = JSON.parse(event.data);
        //   console.log('收到数据块:', chunkData);
          if (receivedData) {
            receivedData.chunks.push(chunkData);
          }
        } catch (error) {
          console.error('解析数据块失败:', error);
        }
      });

      // 监听完成事件
      this.eventSource.addEventListener('complete', (event) => {
        // console.log('处理完成:', event.data);
        Message.success(event.data);
        hasCompleted = true;
        this.close();
        resolve(receivedData);
      });

      // 监听错误
      this.eventSource.onerror = (error) => {
        // console.error('SSE 连接错误:', error);
        console.log('SSE readyState:', this.eventSource.readyState);
        // 如果已经完成，不调用外部 onError
        if (hasCompleted) return;
        // 如果是重连（readyState=0），也不认为是致命错误
        if (this.eventSource.readyState === 0) {
          console.warn('SSE 正在重连...');
          return;
        }
        // 对外暴露错误回调
        if (onError && typeof onError === 'function') {
          onError(error);
        }
        // 仍然可以 reject Promise
        this.close();
        reject(new Error('SSE 连接失败'));
      };

      // 监听特定事件类型（可选）
      this.eventSource.addEventListener('ping', (event) => {
        console.log('收到心跳包:', event.data);
      });
    });
  }

  /**
   * 关闭 SSE 连接
   */
  close() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }
  }

  /**
   * 检查连接状态
   * @returns {number} 连接状态
   */
  getReadyState() {
    return this.eventSource ? this.eventSource.readyState : EventSource.CLOSED;
  }
}

/**
 * 创建 SSE 请求实例
 * @returns {SSERequest} SSE 请求实例
 */
export function createSSERequest() {
  return new SSERequest();
}

/**
 * 简化的 SSE 请求方法
 * @param {string} url 请求地址
 * @param {Object} params 查询参数
 * @param {Object} options 其他配置选项
 * @returns {Promise} 返回 Promise 对象
 */
export function sseRequest(url, params = {}, options = {}) {
  const sseInstance = new SSERequest();
  return sseInstance.request({
    url,
    params,
    ...options
  });
}

export default {
  createSSERequest,
  sseRequest,
  SSERequest
};
