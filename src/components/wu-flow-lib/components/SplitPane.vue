<template>
  <div class="split-container">
    <div class="toolbar">
      <slot name="toolbar">默认工具栏</slot>
      <div class="right-panel-trigger" v-if="!state.rightPanelVisible" @click="showRightPanel">
        <span class="trigger-icon">⚙</span>
      </div>
    </div>
    <div class="content-container">
      <div class="left-panel" :style="{ width: state.leftPanelVisible ? state.leftPanelWidth + 'px' : '0' }">
        <slot name="left">左侧面板</slot>
      </div>
      <div class="divider left-divider" @mousedown="leftDragHandler.startDrag">
        <div class="toggle-button" @click.stop="toggleLeftPanel">
          <span class="arrow-icon">
            {{ state.leftPanelVisible ? '◀' : '▶' }}
          </span>
        </div>
      </div>
      <div class="center-panel">
        <slot name="center">中间面板</slot>
      </div>
      <div v-if="!state.rightPanelPopup" 
           class="divider right-divider" 
           @mousedown="rightDragHandler.startDrag">
        <div class="toggle-button" @click.stop="toggleRightPanel">
          <span class="arrow-icon">
            {{ state.rightPanelVisible ? '▶' : '◀' }}
          </span>
        </div>
      </div>
      <div v-if="state.rightPanelVisible"
           class="right-panel-container" 
           :class="{ 
             'popup-mode': state.rightPanelPopup,
             'docked-mode': !state.rightPanelPopup 
           }"
           :style="rightPanelStyle">
        <div class="right-panel-header" 
             @mousedown="handleDragStart"
             :class="{ 'draggable': state.rightPanelPopup }">
          <span class="panel-title">
            <slot name="right-title">设置</slot>
          </span>
          <div class="header-actions">
            <span class="mode-toggle" @click="toggleRightPanelMode">
              {{ state.rightPanelDocked ? '⇱' : '⇲' }}
            </span>
            <span class="close-button" @click="hideRightPanel">✕</span>
          </div>
        </div>
        <div class="right-panel-content">
          <slot name="right">右侧面板</slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, onUnmounted, computed } from 'vue'
import { useDragHandler } from '../utils/dragHandler'
import './SplitPane.css' // 引入 CSS 文件

const state = reactive({
  leftPanelWidth: 300,
  rightPanelWidth: 400,
  leftPanelVisible: true,
  rightPanelVisible: false, // 默认隐藏
  rightPanelPopup: false,
  rightPanelDocked: true,  // 新增：控制右侧面板是否吸附
  // 添加右侧面板位置信息
  rightPanelPosition: {
    x: 0,
    y: 0
  }
})

// 添加拖动相关的状态
const isDragging = ref(false)
const dragStartPosition = reactive({
  x: 0,
  y: 0,
  panelX: 0,
  panelY: 0
})

// 添加拖动处理函数
const handleDragStart = (e: MouseEvent) => {
  if (!state.rightPanelPopup) return
  
  isDragging.value = true
  dragStartPosition.x = e.clientX
  dragStartPosition.y = e.clientY
  dragStartPosition.panelX = state.rightPanelPosition.x
  dragStartPosition.panelY = state.rightPanelPosition.y
}

const handleDrag = (e: MouseEvent) => {
  if (!isDragging.value) return
  
  const deltaX = e.clientX - dragStartPosition.x
  const deltaY = e.clientY - dragStartPosition.y
  
  state.rightPanelPosition.x = dragStartPosition.panelX + deltaX
  state.rightPanelPosition.y = dragStartPosition.panelY + deltaY
}

const handleDragEnd = () => {
  isDragging.value = false
}

// 在组件卸载时移除全局事件监听
onMounted(() => {
  window.addEventListener('mousemove', handleDrag)
  window.addEventListener('mouseup', handleDragEnd)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleDrag)
  window.removeEventListener('mouseup', handleDragEnd)
})

const toggleLeftPanel = () => {
  state.leftPanelVisible = !state.leftPanelVisible
}

const toggleRightPanel = () => {
  state.rightPanelVisible = !state.rightPanelVisible
}

const toggleRightPanelMode = () => {
  state.rightPanelDocked = !state.rightPanelDocked
  state.rightPanelPopup = !state.rightPanelDocked
  if (!state.rightPanelDocked) {
    // 切换到弹出模式时重置位置
    state.rightPanelPosition.x = 0
    state.rightPanelPosition.y = 0
  }
}

const leftDragHandler = useDragHandler(state, 'left')
const rightDragHandler = useDragHandler(state, 'right')

/**
 * 显示右侧面板。
 * 此函数用于设置状态，使右侧面板弹出显示并且可见。
 */
const showRightPanel = () => {
  state.rightPanelVisible = true
  if (!state.rightPanelDocked) {
    state.rightPanelPopup = true
  }
}

/**
 * 隐藏右侧面板的函数。
 * 通过设置状态中的 rightPanelPopup 和 rightPanelVisible 为 false 来隐藏右侧面板。
 */
const hideRightPanel = () => {
  if (state.rightPanelPopup) {
    state.rightPanelPopup = false
    state.rightPanelVisible = false
  } else {
    state.rightPanelVisible = false
  }
}

// 添加计算属性用于设置右侧面板样式
const rightPanelStyle = computed(() => {
  if (!state.rightPanelPopup) return {}
  
  return {
    transform: `translate(${state.rightPanelPosition.x}px, ${state.rightPanelPosition.y}px)`
  }
})
</script>

<style scoped>
.split-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.toolbar {
  position: relative;
  height: 50px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  padding: 0 20px;
  z-index: 100;
}

.content-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.left-panel, .right-panel {
  background-color: #f5f7fa;
  overflow: hidden;
  transition: width 0.3s;
  min-width: 0;
}

.center-panel {
  flex: 1;
  background-color: #ffffff;
  min-width: 400px;
  overflow: auto;
}

.divider {
  width: 5px;
  cursor: ew-resize;
  background-color: #e4e7ed;
  transition: background-color 0.3s;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.divider:hover {
  background-color: #c0c4cc;
}

.toggle-button {
  position: absolute;
  width: 20px;
  height: 50px;
  background-color: #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1;
}

.left-divider .toggle-button {
  border-radius: 0 25px 25px 0;
  left: 0;
}

.right-divider .toggle-button {
  border-radius: 25px 0 0 25px;
  right: 0;
}

.toggle-button:hover {
  background-color: #c0c4cc;
}

.arrow-icon {
  color: #606266;
  transition: transform 0.3s;
}

.right-panel-container {
  display: flex;
  flex-direction: column;
}

.right-panel-container.docked-mode {
  width: v-bind('state.rightPanelWidth + "px"');
  border-left: 1px solid #e4e7ed;
}

.right-panel-container.popup-mode {
  position: fixed;
  right: 20px;
  top: 60px;
  z-index: 1000;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mode-toggle {
  cursor: pointer;
  padding: 4px;
  font-size: 16px;
  color: #909399;
}

.mode-toggle:hover {
  color: #606266;
}

.right-divider {
  width: 5px;
  background-color: #e4e7ed;
  cursor: ew-resize;
  position: relative;
}

.right-divider .toggle-button {
  position: absolute;
  width: 20px;
  height: 50px;
  background-color: #e4e7ed;
  border-radius: 25px 0 0 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  left: -20px;
  top: 50%;
  transform: translateY(-50%);
}

.right-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  border-bottom: 1px solid #e4e7ed;
}

.right-panel-content {
  flex: 1;
  overflow: auto;
  padding: 2px;
}

.right-panel-trigger {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
  transition: background-color 0.3s;
}

.right-panel-trigger:hover {
  background-color: #e4e7ed;
}

.trigger-icon {
  font-size: 20px;
  color: #606266;
}

.right-panel {
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}

.right-panel-header {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.panel-title {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.close-button {
  cursor: pointer;
  font-size: 16px;
  color: #909399;
  transition: color 0.3s;
}

.close-button:hover {
  color: #606266;
}
</style> 