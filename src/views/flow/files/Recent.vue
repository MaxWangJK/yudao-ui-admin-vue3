<template>
  <div class="recent">
    <div class="file-list">
      <div class="file-card" v-for="file in files" :key="file.id">
        <div class="file-preview">
          <img :src="file.preview" :alt="file.name">
        </div>
        <div class="file-info">
          <h3>{{ file.name }}</h3>
          <p>访问时间：{{ file.accessTime }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import businessProcess from '@/assets/examples/business-process.svg'
import mindMap from '@/assets/examples/mind-map.svg'

const files = [
  {
    id: 1,
    name: '项目流程图',
    preview: businessProcess,
    accessTime: '2024-03-15 14:30'
  },
  {
    id: 2,
    name: '系统架构图',
    preview: mindMap,
    accessTime: '2024-03-14 16:20'
  }
]
</script>

<style scoped>
.file-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

/* 复用 FileManager.vue 中的卡片样式 */
</style> 