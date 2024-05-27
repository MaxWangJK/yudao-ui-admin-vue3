import { defineStore } from 'pinia'
import { useWebSocket, WebSocketStatus } from '@vueuse/core'
import { getAccessToken } from '@/utils/auth'
import { imMessageStore, ImMessageWebSocket } from './imMessageStore'

// 从 imMessageStore 中导入 addMessage 方法
const { addMessage } = imMessageStore()
export const webSocketStore = defineStore({
  id: 'websocket',
  state: () => ({
    data: ref(null) as any,
    status: ref<WebSocketStatus> as any,
    close: null as ((code?: number | undefined, reason?: string | undefined) => void) | null,
    open: null as (() => void) | null,
    send: null as
      | ((data: string | ArrayBuffer | Blob, useBuffer?: boolean | undefined) => boolean)
      | null,
    pingInterval: null as NodeJS.Timeout | null
  }),
  actions: {
    initWebSocket() {
      const server =
          (import.meta.env.VITE_BASE_URL + '/infra/ws').replace('http', 'ws') +
          '?token=' +
          getAccessToken(),
        { data, status, close, open, send } = useWebSocket(server, {
          autoReconnect: true,
          heartbeat: true,
          onMessage(ws, event) {
            // ws 状态不是 open 时不处理
            if (ws.readyState !== WebSocket.OPEN) return
            try {
              // 1. 收到心跳
              if (data.value === 'pong') {
                console.log('websocket 收到心跳包')
                return
              }
              console.log('websocket 收到消息', event.data)
              // 2.1 解析 type 消息类型
              const jsonMessage = JSON.parse(data.value)
              const type = jsonMessage.type
              const content = JSON.parse(jsonMessage.content)
              if (!type) {
                // message.error('未知的消息类型：' + data.value)
                return
              }
              // 2.2 消息类型：demo-message-receive
              if (type === 'im-message-receive') {
                const message: ImMessageWebSocket = {
                  id: content.id,
                  conversationType: content.conversationType,
                  senderId: content.senderId,
                  senderNickname: content.senderNickname,
                  senderAvatar: content.senderAvatar,
                  receiverId: content.receiverId,
                  contentType: content.contentType,
                  content: content.content,
                  sendTime: content.sendTime,
                  sequence: content.sequence
                }

                // 保存到 pina imMessageStore
                addMessage(message)

                return
              }
            } catch (error) {
              console.error(error)
            }
          }
        })
      this.status = status
      this.data = data
      this.send = send
      this.close = close
      this.open = open

      console.log('websocket 初始化成功')
    }
  }
})
