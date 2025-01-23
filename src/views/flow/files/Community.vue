<template>
  <div class="community">
    <div class="community-header">
      <h2>社区作品</h2>
      <div class="filter-options">
        <select v-model="currentCategory">
          <option value="all">全部分类</option>
          <option value="business">商业图表</option>
          <option value="tech">技术架构</option>
          <option value="edu">教育培训</option>
        </select>
      </div>
    </div>

    <div class="community-grid">
      <div class="community-card" v-for="item in communityItems" :key="item.id">
        <div class="work-preview">
          <img :src="item.preview" :alt="item.title">
        </div>
        <div class="work-info">
          <h3>{{ item.title }}</h3>
          <div class="author-info">
            <img :src="item.authorAvatar" :alt="item.author" class="avatar">
            <span>{{ item.author }}</span>
          </div>
          <div class="work-stats">
            <span>👍 {{ item.likes }}</span>
            <span>💬 {{ item.comments }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import businessProcess from '@/assets/examples/business-process.svg'
import defaultAvatar from '@/assets/avatars/default-avatar.svg'

const currentCategory = ref('all')

const communityItems = [
  {
    id: 1,
    title: '电商系统架构图',
    preview: businessProcess,
    author: '张三',
    authorAvatar: defaultAvatar,
    likes: 128,
    comments: 32
  }
]
</script>

<style scoped>
@import '@/assets/styles/file-list.css';

.community-header {
  padding: 0 20px;
  margin-bottom: 24px;
}

.community-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 0 20px;
}

.community-card {
  width: 280px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
}

.work-preview {
  width: 100%;
  height: 160px;
}

.work-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.work-info {
  padding: 12px;
}

.avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
}
</style> 