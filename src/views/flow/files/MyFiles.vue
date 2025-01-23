<template>
  <div class="my-files">
    <div class="file-list">
      <div class="file-card" v-for="file in files" :key="file.id">
        <div class="file-preview">
          <img :src="file.preview" :alt="file.name"/>
        </div>
        <div class="file-info">
          <h3>{{ file.name }}</h3>
          <p>最后修改：{{ file.modifiedDate }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import businessProcess from '@/assets/examples/business-process.svg'
import mindMap from '@/assets/examples/mind-map.svg'
import umlDiagram from '@/assets/examples/uml.svg'

const files = [
  {
    id: 1,
    name: '业务流程图',
    preview: businessProcess,
    modifiedDate: '2024-01-20'
  },
  {
    id: 2,
    name: '思维导图',
    preview: mindMap,
    modifiedDate: '2024-01-18'
  },
  {
    id: 3,
    name: 'UML类图',
    preview: umlDiagram,
    modifiedDate: '2024-01-15'
  }
]
</script>

<style scoped>
@import '@/assets/styles/file-list.css';

.my-files {
  padding: 20px;
}
</style> 