import { Message } from 'auto-element'
import store from '@/store'

/**
 * WebSocket连接状态枚举
 */
export const WebSocketStatus = {
  CONNECTING: 0, // 连接中
  OPEN: 1,      // 已连接
  CLOSING: 2,   // 关闭中
  CLOSED: 3     // 已关闭
}

/**
 * WebSocket消息类型枚举
 */
export const MessageType = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  MESSAGE: 'message',
  ERROR: 'error',
  RECONNECT: 'reconnect'
}

/**
 * WebSocket配置选项
 */
export class WebSocketConfig {
  constructor(options = {}) {
    this.url = options.url || ''
    this.protocols = options.protocols || []
    this.reconnectInterval = options.reconnectInterval || 3000 // 重连间隔时间(ms)
    this.maxReconnectAttempts = options.maxReconnectAttempts || 5 // 最大重连次数
    this.heartbeatInterval = options.heartbeatInterval || 30000 // 心跳间隔时间(ms)
    this.heartbeatMessage = options.heartbeatMessage || 'ping'
    this.timeout = options.timeout || 10000 // 连接超时时间(ms)
    this.autoReconnect = options.autoReconnect !== false // 是否自动重连
    this.debug = options.debug || false // 是否开启调试模式
  }
}

/**
 * WebSocket消息事件
 */
export class WebSocketEvent {
  constructor(type, data, timestamp = Date.now()) {
    this.type = type
    this.data = data
    this.timestamp = timestamp
  }
}

/**
 * WebSocket连接封装类
 */
export class WebSocketClient {
  constructor(config = {}) {
    this.config = new WebSocketConfig(config)
    this.ws = null
    this.status = WebSocketStatus.CLOSED
    this.reconnectAttempts = 0
    this.heartbeatTimer = null
    this.reconnectTimer = null
    this.connectionTimer = null
    this.eventListeners = new Map()
    this.messageQueue = [] // 消息队列，用于断线重连后发送
    this.isManualClose = false // 是否为手动关闭
    
    // 绑定方法到实例
    this.handleOpen = this.handleOpen.bind(this)
    this.handleMessage = this.handleMessage.bind(this)
    this.handleError = this.handleError.bind(this)
    this.handleClose = this.handleClose.bind(this)
  }

  /**
   * 连接WebSocket
   * @param {string} url - WebSocket URL
   * @param {string|Array} protocols - WebSocket协议
   * @returns {Promise} 连接Promise
   */
  connect(url = null, protocols = null) {
    return new Promise((resolve, reject) => {
      if (this.status === WebSocketStatus.OPEN) {
        resolve(this)
        return
      }

      let wsUrl = url || this.config.url
      if (!wsUrl) {
        reject(new Error('WebSocket URL is required'))
        return
      }

      // 如果没有提供协议，则使用配置中的协议
      let wsProtocols = protocols || this.config.protocols

      this.isManualClose = false
      this.status = WebSocketStatus.CONNECTING

      try {
        // 创建WebSocket连接
        this.ws = new WebSocket(wsUrl, wsProtocols)
        this.ws.binaryType = 'arraybuffer'

        // 设置连接超时
        this.connectionTimer = setTimeout(() => {
          if (this.status === WebSocketStatus.CONNECTING) {
            this.ws.close()
            reject(new Error('Connection timeout'))
          }
        }, this.config.timeout)

        // 绑定事件处理器
        this.ws.onopen = (event) => {
          clearTimeout(this.connectionTimer)
          this.handleOpen(event)
          resolve(this)
        }

        this.ws.onmessage = this.handleMessage
        this.ws.onerror = (event) => {
          clearTimeout(this.connectionTimer)
          this.handleError(event)
          reject(new Error('WebSocket connection failed'))
        }
        this.ws.onclose = this.handleClose

      } catch (error) {
        clearTimeout(this.connectionTimer)
        this.status = WebSocketStatus.CLOSED
        reject(error)
      }
    })
  }

  /**
   * 处理连接打开事件
   * @param {Event} event - 连接事件
   */
  handleOpen(event) {
    this.status = WebSocketStatus.OPEN
    this.reconnectAttempts = 0
    // this.log('WebSocket connected successfully')

    // 发送队列中的消息
    this.sendQueuedMessages()

    // 启动心跳
    this.startHeartbeat()

    // 触发连接事件
    this.emit(MessageType.CONNECT, event)
  }

  /**
   * 处理消息接收事件
   * @param {MessageEvent} event - 消息事件
   */
  handleMessage(event) {
    try {
      let data = event.data

      // 尝试解析JSON数据
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch (e) {
          // 如果不是JSON格式，保持原始字符串
        }
      }

      // this.log('Received message:', data)

      // 处理心跳响应
      if (data === 'pong' || (typeof data === 'object' && data.type === 'pong')) {
        // this.log('Heartbeat response received')
        return
      }

      // 触发消息事件
      this.emit(MessageType.MESSAGE, data, event)

    } catch (error) {
      // this.log('Error parsing message:', error)
      this.emit(MessageType.ERROR, error)
    }
  }

  /**
   * 处理错误事件
   * @param {Event} event - 错误事件
   */
  handleError(event) {
    // this.log('WebSocket error:', event)
    this.emit(MessageType.ERROR, event)
  }

  /**
   * 处理连接关闭事件
   * @param {CloseEvent} event - 关闭事件
   */
  handleClose(event) {
    
    this.status = WebSocketStatus.CLOSED
    this.stopHeartbeat()
    clearTimeout(this.connectionTimer)

    // this.log('WebSocket closed:', {
    //   code: event.code,
    //   reason: event.reason,
    //   wasClean: event.wasClean
    // })

    // 触发断开连接事件
    this.emit(MessageType.DISCONNECT, event)

    // 如果不是手动关闭且启用了自动重连，则尝试重连
    if (!this.isManualClose && this.config.autoReconnect) {
      this.reconnect()
    }
  }

  /**
   * 发送消息
   * @param {any} data - 要发送的数据
   * @param {boolean} queueIfDisconnected - 断开连接时是否加入队列
   * @returns {boolean} 是否发送成功
   */
  send(data, queueIfDisconnected = true) {
    if (this.status === WebSocketStatus.OPEN && this.ws) {
      try {
        const message = typeof data === 'string' ? data : JSON.stringify(data)
        this.ws.send(message)
        // this.log('Sent message:', data)
        return true
      } catch (error) {
        // this.log('Error sending message:', error)
        this.emit(MessageType.ERROR, error)
        return false
      }
    } else {
      if (queueIfDisconnected) {
        this.messageQueue.push(data)
        // this.log('Message queued (connection not ready):', data)
      } else {
        // this.log('Message not sent (connection not ready):', data)
      }
      return false
    }
  }

  /**
   * 发送心跳消息
   */
  sendHeartbeat() {
    if (this.status === WebSocketStatus.OPEN) {
      this.send(this.config.heartbeatMessage)
    }
  }

  /**
   * 启动心跳机制
   */
  startHeartbeat() {
    if (this.config.heartbeatInterval > 0) {
      this.heartbeatTimer = setInterval(() => {
        // this.sendHeartbeat()
      }, this.config.heartbeatInterval)
    }
  }

  /**
   * 停止心跳机制
   */
  stopHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer)
      this.heartbeatTimer = null
    }
  }

  /**
   * 发送队列中的消息
   */
  sendQueuedMessages() {
    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift()
      this.send(message, false)
    }
  }

  /**
   * 重连机制
   */
  reconnect() {
    if (this.reconnectAttempts >= this.config.maxReconnectAttempts) {
      // this.log('Max reconnection attempts reached')
      this.emit(MessageType.ERROR, new Error('Max reconnection attempts reached'))
      return
    }

    this.reconnectAttempts++
    // this.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.config.maxReconnectAttempts})`)

    this.reconnectTimer = setTimeout(() => {
      this.connect()
        .then(() => {
          // this.log('Reconnection successful')
          this.emit(MessageType.RECONNECT)
        })
        .catch((error) => {
          // this.log('Reconnection failed:', error)
          this.reconnect()
        })
    }, this.config.reconnectInterval)
  }

  /**
   * 关闭连接
   * @param {number} code - 关闭代码
   * @param {string} reason - 关闭原因
   */
  close(code = 1000, reason = 'Normal closure') {
    this.isManualClose = true
    this.stopHeartbeat()
    
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }

    if (this.ws && this.status !== WebSocketStatus.CLOSED) {
      this.status = WebSocketStatus.CLOSING
      this.ws.close(code, reason)
    }
  }

  /**
   * 添加事件监听器
   * @param {string} event - 事件名称
   * @param {Function} callback - 回调函数
   */
  on(event, callback) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, [])
    }
    this.eventListeners.get(event).push(callback)
  }

  /**
   * 移除事件监听器
   * @param {string} event - 事件名称
   * @param {Function} callback - 回调函数
   */
  off(event, callback) {
    if (this.eventListeners.has(event)) {
      const listeners = this.eventListeners.get(event)
      const index = listeners.indexOf(callback)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }

  /**
   * 触发事件
   * @param {string} event - 事件名称
   * @param {...any} args - 事件参数
   */
  emit(event, ...args) {
    if (this.eventListeners.has(event)) {
      const listeners = this.eventListeners.get(event)
      listeners.forEach(callback => {
        try {
          callback(...args)
        } catch (error) {
          // this.log('Error in event listener:', error)
        }
      })
    }
  }

  /**
   * 获取连接状态
   * @returns {number} 连接状态
   */
  getStatus() {
    return this.status
  }

  /**
   * 检查是否已连接
   * @returns {boolean} 是否已连接
   */
  isConnected() {
    return this.status === WebSocketStatus.OPEN
  }

  /**
   * 获取重连次数
   * @returns {number} 重连次数
   */
  getReconnectAttempts() {
    return this.reconnectAttempts
  }

  /**
   * 清空消息队列
   */
  clearMessageQueue() {
    this.messageQueue = []
  }

  /**
   * 日志输出
   * @param {...any} args - 日志参数
   */
  log(...args) {
    if (this.config.debug) {
      console.log('[WebSocket]', ...args)
    }
  }
}

/**
 * 创建WebSocket客户端实例
 * @param {Object} config - 配置选项
 * @returns {WebSocketClient} WebSocket客户端实例
 */
export function createWebSocket(config = {}) {
  return new WebSocketClient(config)
}

/**
 * WebSocket管理器 - 用于管理多个WebSocket连接
 */
export class WebSocketManager {
  constructor() {
    this.connections = new Map()
  }

  /**
   * 创建并管理WebSocket连接
   * @param {string} name - 连接名称
   * @param {Object} config - 配置选项
   * @returns {WebSocketClient} WebSocket客户端实例
   */
  createConnection(name, config = {}) {
    if (this.connections.has(name)) {
      this.closeConnection(name)
    }

    const client = new WebSocketClient(config)
    this.connections.set(name, client)

    // 监听连接关闭事件，自动清理
    client.on(MessageType.DISCONNECT, () => {
      if (this.connections.get(name) === client) {
        this.connections.delete(name)
      }
    })

    return client
  }

  /**
   * 获取WebSocket连接
   * @param {string} name - 连接名称
   * @returns {WebSocketClient|null} WebSocket客户端实例
   */
  getConnection(name) {
    return this.connections.get(name) || null
  }

  /**
   * 关闭WebSocket连接
   * @param {string} name - 连接名称
   */
  closeConnection(name) {
    const client = this.connections.get(name)
    if (client) {
      client.close()
      this.connections.delete(name)
    }
  }

  /**
   * 关闭所有连接
   */
  closeAllConnections() {
    this.connections.forEach((client, name) => {
      client.close()
    })
    this.connections.clear()
  }

  /**
   * 获取所有连接名称
   * @returns {Array} 连接名称数组
   */
  getConnectionNames() {
    return Array.from(this.connections.keys())
  }

  /**
   * 获取连接数量
   * @returns {number} 连接数量
   */
  getConnectionCount() {
    return this.connections.size
  }
}

// 创建全局WebSocket管理器实例
export const wsManager = new WebSocketManager()

export default WebSocketClient 