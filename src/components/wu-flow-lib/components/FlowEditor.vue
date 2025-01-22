<template>
  <div class="flow-editor">
    <!-- 顶部区域：菜单和工具栏 -->
    <FlowHeader />
    
    <!-- 主内容区域：左中右布局 -->
    <div class="flow-content">
      <!-- 左侧：节点库和风格库 -->
      <div class="left-panel" :style="{ width: isLeftPanelVisible ? leftPanelWidth + 'px' : '0' }">
        <div class="panel-content" v-show="isLeftPanelVisible">
          <FlowAccordion />
        </div>
        <div class="resize-handle left" @mousedown="startResize('left', $event)">
          <div class="panel-toggle" @click.stop="toggleLeftPanel">
            <el-icon :class="{ 'is-collapsed': !isLeftPanelVisible }">
              <CaretLeft />
            </el-icon>
          </div>
        </div>
      </div>
      
      <!-- 中间：画布 -->
      <div class="center-panel">
        <FlowCanvas />
      </div>
      
      <!-- 右侧：属性面板 -->
      <div class="right-panel" :style="{ width: isRightPanelVisible ? rightPanelWidth + 'px' : '0' }">
        <div class="resize-handle right" @mousedown="startResize('right', $event)">
          <div class="panel-toggle" @click.stop="toggleRightPanel">
            <el-icon :class="{ 'is-collapsed': !isRightPanelVisible }">
              <CaretRight />
            </el-icon>
          </div>
        </div>
        <div class="panel-content" v-show="isRightPanelVisible">
          <PropertyPanel />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import FlowAccordion from './panel/FlowAccordion.vue'
import FlowCanvas from './canvas/FlowCanvas.vue'
import PropertyPanel from './property/PropertyPanel.vue'
import { CaretLeft, CaretRight } from '@element-plus/icons-vue'

defineOptions({
  name: 'FlowEditor'
})

// 面板宽度状态
const leftPanelWidth = ref(280)
const rightPanelWidth = ref(300)
const minWidth = 200
const maxWidth = 500

// 拖拽状态
const isResizing = ref(false)
const currentPanel = ref<'left' | 'right' | null>(null)
const startX = ref(0)
const startWidth = ref(0)

// 面板显示状态
const isLeftPanelVisible = ref(true)
const isRightPanelVisible = ref(true)

// 切换面板显示/隐藏
const toggleLeftPanel = () => {
  isLeftPanelVisible.value = !isLeftPanelVisible.value
}

const toggleRightPanel = () => {
  isRightPanelVisible.value = !isRightPanelVisible.value
}

// 开始拖拽
const startResize = (panel: 'left' | 'right', event: MouseEvent) => {
  isResizing.value = true
  currentPanel.value = panel
  startX.value = event.clientX
  startWidth.value = panel === 'left' ? leftPanelWidth.value : rightPanelWidth.value
  
  document.addEventListener('mousemove', handleResize)
  document.addEventListener('mouseup', stopResize)
  document.body.style.cursor = 'col-resize'
  document.body.style.userSelect = 'none'
}

// 拖拽过程
const handleResize = (event: MouseEvent) => {
  if (!isResizing.value) return
  
  const diff = event.clientX - startX.value
  const newWidth = currentPanel.value === 'left'
    ? startWidth.value + diff
    : startWidth.value - diff
    
  // 限制最小和最大宽度
  const clampedWidth = Math.min(Math.max(newWidth, minWidth), maxWidth)
  
  if (currentPanel.value === 'left') {
    leftPanelWidth.value = clampedWidth
  } else {
    rightPanelWidth.value = clampedWidth
  }
}

// 结束拖拽
const stopResize = () => {
  isResizing.value = false
  currentPanel.value = null
  document.removeEventListener('mousemove', handleResize)
  document.removeEventListener('mouseup', stopResize)
  document.body.style.cursor = ''
  document.body.style.userSelect = ''
}

// 组件卸载时清理事件监听
onUnmounted(() => {
  document.removeEventListener('mousemove', handleResize)
  document.removeEventListener('mouseup', stopResize)
})
</script>

<style scoped>
.flow-editor {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.flow-content {
  flex: 1;
  display: flex;
  overflow: hidden;
  position: relative;
}

.left-panel {
  display: flex;
  flex-direction: column;
  position: relative;
  background: #fff;
  border-right: 1px solid #dcdfe6;
}

.right-panel {
  display: flex;
  flex-direction: column;
  position: relative;
  background: #fff;
  border-left: 1px solid #dcdfe6;
}

.center-panel {
  flex: 1;
  position: relative;
  background: #f5f7fa;
  overflow: hidden;
}

.resize-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 4px;
  cursor: col-resize;
  background: transparent;
  transition: background-color 0.2s;
  z-index: 9;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.resize-handle:hover {
  background: #e6e6e6;
}

.resize-handle.left {
  right: -2px;
  cursor: pointer;
}

.resize-handle.right {
  left: -2px;
  cursor: pointer;
}

/* 拖拽时的遮罩，防止选中其他内容 */
.flow-editor.resizing::after {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
}

.panel-toggle {
  width: 16px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: 1px solid #dcdfe6;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s;
}

.panel-toggle:hover {
  background: #f5f7fa;
}

.panel-toggle.left {
  border-radius: 0 4px 4px 0;
  border-left: none;
}

.panel-toggle.right {
  border-radius: 4px 0 0 4px;
  border-right: none;
}

.panel-content {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.is-collapsed {
  transform: rotate(180deg);
}

/* 修改过渡动画 */
.left-panel,
.right-panel {
  transition: all 0.3s ease;
  position: relative;
}

.el-icon {
  font-size: 12px;
}

.resize-handle {
  cursor: pointer;
}

.resize-handle[draggable="true"] {
  cursor: col-resize;
}

/* 当面板打开时才显示拖拽光标 */
.left-panel:not([style*="width: 0"]) .resize-handle,
.right-panel:not([style*="width: 0"]) .resize-handle {
  cursor: col-resize;
}
</style> 