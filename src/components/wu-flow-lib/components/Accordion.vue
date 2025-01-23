<template>
  <div class="accordion">
    <div v-for="(item, index) in items" :key="index" class="accordion-item">
      <div class="accordion-header" @click="toggleItem(index)">
        <span class="accordion-title">{{ item.title }}</span>
        <span class="accordion-icon">{{ activeIndex === index ? '▼' : '▶' }}</span>
      </div>
      <div class="accordion-content" :class="{ 'active': activeIndex === index }">
        <template v-if="item.type === 'form'">
          <div v-for="(field, fieldIndex) in item.content" :key="fieldIndex" class="form-item">
            <label>{{ field.label }}</label>
            <input v-if="field.type === 'text'" type="text" v-model="field.value">
            <select v-else-if="field.type === 'select'" v-model="field.value">
              <option v-for="opt in field.options" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </div>
        </template>
        <template v-else>
          {{ item.content }}
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  items: Array<{
    title: string;
    type?: 'text' | 'form';
    content: any;
  }>
}>()

const activeIndex = ref(0)

const toggleItem = (index: number) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}
</script>

<style scoped>
.accordion {
  width: 100%;
}

.accordion-item {
  border-bottom: 1px solid #e4e7ed;
}

.accordion-header {
  padding: 12px 16px;
  background-color: #fff;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  user-select: none;
}

.accordion-header:hover {
  background-color: #f5f7fa;
}

.accordion-title {
  font-size: 14px;
  color: #303133;
}

.accordion-icon {
  font-size: 12px;
  color: #909399;
}

.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
  background-color: #fff;
}

.accordion-content.active {
  max-height: 500px;
  padding: 8px;
}

.form-item {
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-item label {
  min-width: 60px;
  color: #606266;
  font-size: 14px;
  margin-bottom: 0;
}

.form-item input,
.form-item select {
  flex: 1;
  padding: 4px 8px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  height: 28px;
}

.form-item input:focus,
.form-item select:focus {
  outline: none;
  border-color: #409eff;
}
</style> 