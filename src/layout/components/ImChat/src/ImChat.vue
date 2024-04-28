<script setup lang="ts">
import { Dialog } from '@/components/Dialog'
import { ref } from 'vue'
import IM from '@/views/im/index.vue'
import { useRouter } from 'vue-router' // 导入 useRouter 方法

defineOptions({ name: 'ImChat' })

const dialogVisible = ref(false)
const router = useRouter() // 创建 router 实例

// 添加点击事件处理函数
function handleClick() {
  dialogVisible.value = !dialogVisible.value
  router.push('/im/conversation') // 设置路由为 /im/conversation
}
</script>

<template>
  <div class="custom-hover" v-bind="$attrs">
    <ElBadge>
      <Icon :size="18" class="cursor-pointer" icon="ep:chat-round" @click="handleClick" />
    </ElBadge>
  </div>
  <Dialog v-model="dialogVisible" width="90%" top="10vh">
    <IM />
  </Dialog>
</template>
