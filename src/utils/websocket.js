import { WebSocketClient, WebSocketManager, MessageType, wsManager } from './basicWebsocket'

export function WebSocket(url) {
  // 创建WebSocket客户端
  const ws = new WebSocketClient({
    url,
    debug: true, // 开启调试模式
    autoReconnect: true, // 自动重连
    heartbeatInterval: 3, // 30秒心跳
    reconnectInterval: 3000, // 3秒重连间隔
    maxReconnectAttempts: 5, // 最大重连5次
    protocols: [sessionStorage.getItem('token')]
  })

  // 监听连接事件
  ws.on(MessageType.CONNECT, (event) => {
    // console.log('WebSocket连接成功')
  })

  // 监听消息事件
  ws.on(MessageType.MESSAGE, (data) => {
    // console.log('收到消息:', data)
  })

  // 监听断开连接事件
  ws.on(MessageType.DISCONNECT, (event) => {
    // console.log('WebSocket断开连接')
  })

  // 监听重连事件
  ws.on(MessageType.RECONNECT, () => {
    // console.log('WebSocket重连成功')
  })

  // 监听错误事件
  ws.on(MessageType.ERROR, (error) => {
    // console.error('WebSocket错误:', error)
  })

  // 连接WebSocket
  ws.connect()
    .then(() => {
      // console.log('连接成功')
      // 发送消息
      // ws.send({ type: 'hello', message: 'Hello Server!' })
    })
    .catch((error) => {
      // console.error('连接失败:', error)
    })

  return ws
}