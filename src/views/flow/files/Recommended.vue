<template>
  <div class="recommended">
    <div class="template-categories">
      <h3>热门模板</h3>
      <div class="template-grid">
        <div class="template-card" v-for="template in templates" :key="template.id">
          <div class="template-preview">
            <img :src="template.preview" :alt="template.name">
          </div>
          <div class="template-info">
            <h4>{{ template.name }}</h4>
            <p>{{ template.description }}</p>
            <button class="btn-use">使用模板</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import businessProcess from '@/assets/examples/business-process.svg'
import orgChart from '@/assets/examples/org-chart.svg'

const templates = [
  {
    id: 1,
    name: '项目管理流程',
    description: '适用于项目规划和任务管理',
    preview: businessProcess
  },
  {
    id: 2,
    name: '组织架构图',
    description: '快速创建公司组织结构图',
    preview: orgChart
  }
]
</script>

<style scoped>
.template-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 20px;
}

.template-card {
  width: 280px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
}

.template-preview {
  width: 100%;
  height: 160px;
}

.template-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.template-info {
  padding: 12px;
}

.btn-use {
  margin-top: 12px;
}
</style> 