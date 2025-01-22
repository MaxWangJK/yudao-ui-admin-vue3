<template>
  <div class="trash">
    <div class="trash-header">
      <h2>回收站</h2>
      <button class="btn-clear" @click="clearTrash">清空回收站</button>
    </div>

    <div class="file-list">
      <div class="file-card" v-for="file in deletedFiles" :key="file.id">
        <div class="file-preview">
          <img :src="file.preview" :alt="file.name">
        </div>
        <div class="file-info">
          <h3>{{ file.name }}</h3>
          <p>删除时间：{{ file.deleteTime }}</p>
          <div class="file-actions">
            <button class="btn-restore" @click="restoreFile(file.id)">还原</button>
            <button class="btn-delete" @click="deleteFile(file.id)">删除</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import businessProcess from '@/assets/examples/business-process.svg'

const deletedFiles = [
  {
    id: 1,
    name: '旧版流程图',
    preview: businessProcess,
    deleteTime: '2024-03-10'
  }
]

const restoreFile = (id: number) => {
  // 还原文件逻辑
}

const deleteFile = (id: number) => {
  // 永久删除文件逻辑
}

const clearTrash = () => {
  // 清空回收站逻辑
}
</script>

<style scoped>
@import '@/assets/styles/file-list.css';

.trash-header {
  padding: 0 20px;
  margin-bottom: 24px;
}

.file-actions {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}
</style> 