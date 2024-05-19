<script setup lang="ts">
import { Dialog } from '@/components/Dialog'
import { shallowRef, defineAsyncComponent, DefineComponent } from 'vue'

// 异步加载可能的对话框内容组件
const IMComponent = defineAsyncComponent(() => import('@/views/im/index.vue'))

const dialogVisible = shallowRef(false)
const currentComponent = shallowRef<DefineComponent | null>(null)

// 添加点击事件处理函数，显示对话框并加载 IM 组件
function openDialog() {
  dialogVisible.value = true
  currentComponent.value = IMComponent // 加载 IM 组件
}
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
