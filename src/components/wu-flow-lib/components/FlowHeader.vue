<template>
  <div class="flow-header">
    <FlowMenu />
    <FlowToolbar />
  </div>
</template>

<script setup lang="ts">
import FlowMenu from './menu/FlowMenu.vue'
import FlowToolbar from './menu/FlowToolbar.vue'

defineOptions({
  name: 'FlowHeader'
})
</script>

<style scoped>
.flow-header {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-bottom: 1px solid #dcdfe6;
  flex-shrink: 0;  /* 防止头部被压缩 */
}
</style> 