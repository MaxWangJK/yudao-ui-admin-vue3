<script setup lang="ts">
import { Dialog } from '@/components/Dialog'
import { shallowRef, defineAsyncComponent, DefineComponent } from 'vue'
import { webSocketStore } from '@/store/modules/webSocketStore'

// 异步加载可能的对话框内容组件
const IMComponent = defineAsyncComponent(() => import('@/views/im/index.vue'))

const dialogVisible = shallowRef(false)
const currentComponent = shallowRef<DefineComponent | null>(null)

// 添加点击事件处理函数，显示对话框并加载 IM 组件
function openDialog() {
  dialogVisible.value = true
  currentComponent.value = IMComponent // 加载 IM 组件
}
// 登录成功后初始化 WebSocket 连接
const { status, data, initWebSocket } = webSocketStore()

/** 监听接收到的数据 */
const messageList = ref([] as { time: number; text: string }[]) // 消息列表

// ========== 初始化 =========
onMounted(() => {
  // 首次加载 websocket
  initWebSocket()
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
