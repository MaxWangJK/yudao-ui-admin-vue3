<template>
  <div class="flow-editor">
    <!-- 顶部区域：菜单和工具栏 -->
    <FlowHeader />
    
    <!-- 主内容区域：左中右布局 -->
    <div class="flow-content">
      <!-- 左侧：节点库和风格库 -->
      <div class="left-panel">
        <ShapeLibrary />
        <StyleLibrary />
      </div>
      
      <!-- 中间：画布 -->
      <div class="center-panel">
        <FlowCanvas />
      </div>
      
      <!-- 右侧：属性面板 -->
      <div class="right-panel">
        <PropertyPanel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FlowHeader from '../components/wu-flow-lib/components/FlowHeader.vue'
import FlowCanvas from '../components/wu-flow-lib/components/FlowCanvas.vue'
import ShapeLibrary from '../components/wu-flow-lib/components/ShapeLibrary.vue'
import StyleLibrary from '../components/wu-flow-lib/components/StyleLibrary.vue'
import PropertyPanel from '../components/wu-flow-lib/components/PropertyPanel.vue'
</script>

<style scoped>
.flow-editor {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.flow-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.left-panel {
  width: 280px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #dcdfe6;
  background: #fff;
}

.center-panel {
  flex: 1;
  position: relative;
  background: #f5f7fa;
}

.right-panel {
  width: 300px;
  border-left: 1px solid #dcdfe6;
  background: #fff;
}
</style> 