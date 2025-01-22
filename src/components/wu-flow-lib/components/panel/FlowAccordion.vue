<template>
  <el-tabs v-model="activeTab" class="flow-tabs" type="card">
    <el-tab-pane label="图形库" name="shapes">
      <ShapeLibrary />
    </el-tab-pane>
    <el-tab-pane label="风格" name="styles">
      <StyleLibrary />
    </el-tab-pane>
  </el-tabs>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ShapeLibrary from '../node/ShapeLibrary.vue';
import StyleLibrary from '../property/StyleLibrary.vue';

const activeTab = ref('shapes');
</script>

<style scoped>
.flow-tabs {
  margin: 3px;
  background: #fff;
  height: 100%;
}
</style> 