<script setup lang="ts">
import { Dialog } from '@/components/Dialog'
import { shallowRef, defineAsyncComponent, DefineComponent } from 'vue'
import { getAccessToken } from '@/utils/auth'
import { useWebSocket } from '@vueuse/core'
import { chatStore, ImMessageWebSocket } from '@/store/modules/chatStore'
import * as MessageApi from '@/api/im/message'

// 从 imMessageStore 中导入 addMessage 方法
const { addMessage, setLocalMaxSeq, loadMessages } = chatStore()

// 异步加载可能的对话框内容组件
const IMComponent = defineAsyncComponent(() => import('@/views/im/index.vue'))

const dialogVisible = shallowRef(false)
const currentComponent = shallowRef<DefineComponent | null>(null)

// 添加点击事件处理函数，显示对话框并加载 IM 组件
function openDialog() {
  dialogVisible.value = true
  currentComponent.value = IMComponent // 加载 IM 组件
}

// 初始化 WebSocket 连接
function initWebSocket() {
  const server =
    (import.meta.env.VITE_BASE_URL + '/infra/ws').replace('http', 'ws') +
    '?token=' +
    getAccessToken()
  const { data } = useWebSocket(server, {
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
          setLocalMaxSeq(content.sequence)

          return
        }
      } catch (error) {
        console.error(error)
      }
    }
  })
  console.log('websocket 初始化成功')
}

// 初始化消息列表
const pullParams = reactive({
  sequence: 0, // 消息序列号
  size: 10
})
async function loadImMessages() {
  // 获取消息列表
  const list: ImMessageWebSocket[] = await MessageApi.pullMessageList(pullParams)
  loadMessages(list)
}

// ========== 初始化 =========
onMounted(() => {
  // 首次加载 websocket
  initWebSocket()
  // 加载loadMessages
  loadImMessages()
})
</script>

<template>
  <div class="custom-hover" v-bind="$attrs" @click="openDialog">
    <ElBadge>
      <Icon :size="18" class="cursor-pointer" icon="ep:chat-round" />
    </ElBadge>
  </div>
  <Dialog v-model="dialogVisible" width="90%" top="10vh">
    <component :is="currentComponent" />
    <!-- 使用动态组件 -->
  </Dialog>
</template>
