<template>
  <div class="flow-toolbar">
    <!-- 导出组 -->
    <div class="toolbar-group">
      <button title="导出" @click="handleExport">
        <span class="icon" v-html="ToolbarIcons.export"></span>
      </button>
    </div>
    <div class="toolbar-separator"></div>

    <!-- 布局组 -->
    <div class="toolbar-group">
      <el-dropdown @command="handleLayoutChange" trigger="click">
        <button title="自动布局">
          <span class="icon" v-html="currentLayoutIcon"></span>
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item v-for="layout in layouts" :key="layout.type" :command="layout.type">
              <span class="layout-icon" v-html="layout.icon"></span>
              <span class="layout-label">{{ layout.label }}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <div class="toolbar-separator"></div>

    <!-- 线条样式组 -->
    <div class="toolbar-group">
      <button title="曲线" @click="handleEdgeStyle('curved')">
        <span class="icon" v-html="ToolbarIcons.curvedLine"></span>
      </button>
      <button title="折线" @click="handleEdgeStyle('orthogonal')">
        <span class="icon" v-html="ToolbarIcons.orthogonalLine"></span>
      </button>
      <button title="直线" @click="handleEdgeStyle('straight')">
        <span class="icon" v-html="ToolbarIcons.straightLine"></span>
      </button>
    </div>
    <div class="toolbar-separator"></div>

    <!-- 编辑组 -->
    <div class="toolbar-group">
      <button title="重做" @click="handleRedo">
        <span class="icon" v-html="ToolbarIcons.redo"></span>
      </button>
      <button title="撤销" @click="handleUndo">
        <span class="icon" v-html="ToolbarIcons.undo"></span>
      </button>
      <button title="删除" @click="handleDelete">
        <span class="icon" v-html="ToolbarIcons.delete"></span>
      </button>
    </div>
    <div class="toolbar-separator"></div>

    <!-- 视图组 -->
    <div class="toolbar-group">
      <button title="适应画布" @click="handleFit">
        <span class="icon" v-html="ToolbarIcons.fit"></span>
      </button>
      <button title="缩小" @click="handleZoom(0.8)">
        <span class="icon" v-html="ToolbarIcons.zoomOut"></span>
      </button>
      <button title="放大" @click="handleZoom(1.2)">
        <span class="icon" v-html="ToolbarIcons.zoomIn"></span>
      </button>
    </div>

    <!-- 返回按钮组，靠右对齐 -->
    <div class="toolbar-spacer"></div>
    <div class="toolbar-group">
      <router-link to="/" class="back-button" title="返回首页">
        <span class="icon" v-html="ToolbarIcons.back"></span>
      </router-link>
    </div>

    <!-- 添加背景颜色选择器 -->
    <div class="color-picker-wrapper">
      <button class="toolbar-btn" title="背景颜色" @click.stop="toggleColorPicker">
        <span class="icon" v-html="ToolbarIcons.backgroundColor"></span>
      </button>
      <!-- 颜色选择面板 -->
      <div v-if="showColorPicker" class="color-picker-panel" @click.stop>
        <div class="color-grid">
          <div
            v-for="color in colors"
            :key="color"
            class="color-item"
            :style="{ backgroundColor: color }"
            @click="selectColor(color)"
          >
            <span v-if="selectedColor === color" class="color-check">✓</span>
          </div>
        </div>
        <div class="custom-color">
          <input type="color" v-model="customColor" @change="selectColor(customColor)" />
          <span>自定义颜色</span>
        </div>
      </div>
    </div>

    <div class="toolbar-separator"></div>
    <div class="toolbar-group">
      <button
        class="toolbar-btn"
        :class="{ active: showGrid }"
        title="显示网格"
        @click="toggleGrid"
      >
        <span class="icon" v-html="ToolbarIcons.grid"></span>
      </button>
    </div>

    <!-- 字体设置组 -->
    <div class="toolbar-separator"></div>
    <div class="toolbar-group">
      <el-dropdown @command="handleFontChange" trigger="click">
        <button title="字体设置">
          <span class="icon">🔤</span>
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="font in fonts"
              :key="font.value"
              :command="font.value"
              :style="{ fontFamily: font.value }"
            >
              {{ font.label }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <div class="toolbar-separator"></div>
    <div class="toolbar-group" style="position: relative">
      <button class="toolbar-btn" title="节点颜色" @click.stop="toggleNodeColorPicker">
        <span class="icon" v-html="ToolbarIcons.nodeColor"></span>
      </button>
      <!-- 颜色选择面板 -->
      <div v-if="showNodeColorPicker" class="color-picker-panel" @click.stop>
        <div class="color-grid">
          <div
            v-for="color in nodeColors"
            :key="color"
            class="color-item"
            :style="{ backgroundColor: color }"
            @click.stop="setNodeColor(color)"
          >
          </div>
        </div>
        <div class="custom-color">
          <input
            type="color"
            v-model="customNodeColor"
            @change.stop="setNodeColor(customNodeColor)"
          />
          <span>自定义颜色</span>
        </div>
      </div>
    </div>

    <div class="toolbar-separator"></div>
    <div class="toolbar-group">
      <button
        class="toolbar-btn"
        title="样式刷"
        :class="{ active: isStyleBrushActive }"
        @click="toggleStyleBrush"
      >
        <span class="icon">🖌️</span>
      </button>
    </div>

    <el-tooltip content="插入图片" placement="bottom">
      <el-button @click="handleInsertImage">
        <span class="toolbar-icon" v-html="MenuIcons.image"></span>
      </el-button>
    </el-tooltip>

    <!-- 隐藏的文件输入框 -->
    <input
      type="file"
      ref="imageInput"
      accept="image/*"
      style="display: none"
      @change="onImageSelected"
    />

    <!-- 边框设置组 -->
    <div class="toolbar-separator"></div>
    <div class="toolbar-group">
      <!-- 边框颜色 -->
      <el-tooltip :content="hasSelectedNode ? '边框颜色' : '未选择节点'" placement="bottom">
        <el-button
          class="toolbar-btn"
          @click.stop="toggleBorderColorPicker"
          :disabled="!hasSelectedNode"
          :class="{ disabled: !hasSelectedNode }"
        >
          <span class="icon" v-html="ToolbarIcons.borderColor"></span>
        </el-button>
      </el-tooltip>

      <!-- 边框样式 -->
      <el-tooltip :content="hasSelectedNode ? '边框样式' : '未选择节点'" placement="bottom">
        <el-dropdown @command="handleBorderStyle" trigger="click">
          <button
            class="toolbar-btn"
            :disabled="!hasSelectedNode"
            :class="{ disabled: !hasSelectedNode }"
          >
            <span class="icon" v-html="ToolbarIcons.borderStyle"></span>
          </button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="solid">实线</el-dropdown-item>
              <el-dropdown-item command="dashed">虚线</el-dropdown-item>
              <el-dropdown-item command="dotted">点线</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-tooltip>

      <!-- 边框宽度 -->
      <el-tooltip :content="hasSelectedNode ? '边框宽度' : '未选择节点'" placement="bottom">
        <el-dropdown @command="handleBorderWidth" trigger="click">
          <button
            class="toolbar-btn"
            :disabled="!hasSelectedNode"
            :class="{ disabled: !hasSelectedNode }"
          >
            <span class="icon" v-html="ToolbarIcons.borderWidth"></span>
          </button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item v-for="width in borderWidths" :key="width" :command="width">
                {{ width }}px
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-tooltip>

      <!-- 边框颜色选择面板 -->
      <div v-if="showBorderColorPicker" class="color-picker-panel" @click.stop>
        <div class="color-grid">
          <div
            v-for="color in borderColors"
            :key="color"
            class="color-item"
            :style="{ backgroundColor: color }"
            @click="setBorderColor(color)"
          >
          </div>
        </div>
        <div class="custom-color">
          <input
            type="color"
            v-model="customBorderColor"
            @change="setBorderColor(customBorderColor)"
          />
          <span>自定义颜色</span>
        </div>
      </div>
    </div>

    <!-- 对齐工具组 -->
    <div class="toolbar-separator"></div>
    <div class="toolbar-group">
      <el-tooltip content="左对齐" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('left')">
          <span class="icon" v-html="ToolbarIcons.alignLeft"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="水平居中" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('center')">
          <span class="icon" v-html="ToolbarIcons.alignCenter"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="右对齐" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('right')">
          <span class="icon" v-html="ToolbarIcons.alignRight"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="顶部对齐" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('top')">
          <span class="icon" v-html="ToolbarIcons.alignTop"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="垂直居中" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('middle')">
          <span class="icon" v-html="ToolbarIcons.alignMiddle"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="底部对齐" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('bottom')">
          <span class="icon" v-html="ToolbarIcons.alignBottom"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="水平等距分布" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('distributeHorizontally')">
          <span class="icon" v-html="ToolbarIcons.distributeHorizontally"></span>
        </button>
      </el-tooltip>
      <el-tooltip content="垂直等距分布" placement="bottom">
        <button class="toolbar-btn" @click="handleAlign('distributeVertically')">
          <span class="icon" v-html="ToolbarIcons.distributeVertically"></span>
        </button>
      </el-tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, computed, onMounted, onUnmounted } from 'vue'
import { flowEventBus } from '../../events'
import { ElMessage } from 'element-plus'
import { FlowIcons, ToolbarIcons, MenuIcons } from '../../icons/index'

const handleZoom = (scale: number) => {
  flowEventBus.emit('zoom', scale)
}

const handleFit = () => {
  flowEventBus.emit('fit')
}

const handleDelete = () => {
  flowEventBus.emit('delete')
}

const handleUndo = () => {
  flowEventBus.emit('undo')
}

const handleRedo = () => {
  flowEventBus.emit('reDo')
}

const handleEdgeStyle = (style: string) => {
  flowEventBus.emit('edge-style', style)
}

const handleExport = () => {
  flowEventBus.emit('export')
  ElMessage({
    message: '导出成功',
    type: 'success',
    duration: 2000
  })
}

// 布局配置
const layouts = [
  {
    type: 'hierarchical',
    label: '层次布局',
    icon: '⚡' // 这里可以替换成实际的SVG图标
  },
  {
    type: 'circle',
    label: '圆形布局',
    icon: '⭕'
  },
  {
    type: 'organic',
    label: '有机布局',
    icon: '🌿'
  },
  {
    type: 'stack',
    label: '堆叠布局',
    icon: '📚'
  },
  {
    type: 'parallel',
    label: '平行边布局',
    icon: '⫴'
  },
  {
    type: 'partition',
    label: '分区布局',
    icon: '🔲'
  }
]

const currentLayout = ref('hierarchical')

const currentLayoutIcon = computed(() => {
  const layout = layouts.find((l) => l.type === currentLayout.value)
  return layout?.icon || layouts[0].icon
})

const handleLayoutChange = (type: string) => {
  currentLayout.value = type
  flowEventBus.emit('change-layout', type)
}

const showColorPicker = ref(false)
const selectedColor = ref('#ffffff')
const customColor = ref('#ffffff')

// 预定义的颜色列表
const colors = [
  '#ffffff',
  '#f0f0f0',
  '#e8f4f9',
  '#e3f3ff',
  '#f9f0ff',
  '#fff3e8',
  '#f5fff0',
  '#fff0f0'
]

const toggleColorPicker = (event: MouseEvent) => {
  event.stopPropagation()
  showColorPicker.value = !showColorPicker.value

  // 添加全局点击事件来关闭颜色选择器
  if (showColorPicker.value) {
    document.addEventListener('click', closeColorPicker)
  }
}

const closeColorPicker = () => {
  showColorPicker.value = false
  document.removeEventListener('click', closeColorPicker)
}

const selectColor = (color: string) => {
  selectedColor.value = color
  // 通过事件总线发送背景颜色变更事件
  flowEventBus.emit('change-background', color)
  showColorPicker.value = false
}

const showGrid = ref(true)

const toggleGrid = () => {
  showGrid.value = !showGrid.value
  flowEventBus.emit('toggle-grid', showGrid.value)
}

// 字体配置
const fonts = [
  { label: '默认字体', value: 'Arial' },
  { label: '微软雅黑', value: 'Microsoft YaHei' },
  { label: '宋体', value: 'SimSun' },
  { label: '黑体', value: 'SimHei' },
  { label: '楷体', value: 'KaiTi' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Helvetica', value: 'Helvetica' }
]

const handleFontChange = (fontFamily: string) => {
  flowEventBus.emit('change-font', fontFamily)
}

const showNodeColorPicker = ref(false)
const customNodeColor = ref('#ffffff')

const nodeColors = [
  '#67C23A',
  '#F56C6C',
  '#409EFF',
  '#E6A23C',
  '#909399',
  '#95A5A6',
  '#3498DB',
  '#9B59B6',
  '#F1C40F',
  '#34495E',
  '#1ABC9C',
  '#7F8C8D',
  '#D35400',
  '#27AE60',
  '#8E44AD'
]

const toggleNodeColorPicker = (event: MouseEvent) => {
  event.stopPropagation()
  showNodeColorPicker.value = !showNodeColorPicker.value
}

const setNodeColor = (color: string) => {
  flowEventBus.emit('change-node-color', color)
  showNodeColorPicker.value = false
}

// 点击其他地方关闭颜色选择器
onMounted(() => {
  const closeColorPicker = () => {
    showNodeColorPicker.value = false
  }
  document.addEventListener('click', closeColorPicker)
  onUnmounted(() => {
    document.removeEventListener('click', closeColorPicker)
  })

  // 监听节点选中状态变化
  flowEventBus.on('selection-changed', (cells: any[]) => {
    hasSelectedNode.value = cells?.some((cell) => cell.isVertex()) || false
  })
})

onUnmounted(() => {
  flowEventBus.off('selection-changed')
})

const isStyleBrushActive = ref(false)
let copiedStyle: any = null

const toggleStyleBrush = () => {
  if (!isStyleBrushActive.value) {
    // 获取当前选中节点的样式
    flowEventBus.emit('get-selected-style', (style: any) => {
      copiedStyle = style
      isStyleBrushActive.value = true
      flowEventBus.emit('activate-style-brush', style)
    })
  } else {
    isStyleBrushActive.value = false
    copiedStyle = null
    flowEventBus.emit('deactivate-style-brush')
  }
}

// 监听样式应用完成事件
flowEventBus.on('style-brush-applied', () => {
  isStyleBrushActive.value = false
  copiedStyle = null
})

const imageInput = ref<HTMLInputElement>()

const handleInsertImage = () => {
  imageInput.value?.click()
}

const onImageSelected = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string
      // 发送事件到 FlowCanvas 处理图片插入
      flowEventBus.emit('insert-image', imageUrl)
    }
    reader.readAsDataURL(file)
  }
  // 清空input，以便可以重复选择同一文件
  target.value = ''
}

// 边框相关数据
const borderWidths = [1, 2, 3, 4, 5, 6, 8, 10]
const borderColors = [
  '#000000',
  '#333333',
  '#666666',
  '#999999',
  '#409EFF',
  '#67C23A',
  '#E6A23C',
  '#F56C6C'
]
const showBorderColorPicker = ref(false)
const customBorderColor = ref('#000000')

// 边框相关方法
const handleBorderStyle = (style: string) => {
  flowEventBus.emit('change-border-style', style)
}

const handleBorderWidth = (width: number) => {
  flowEventBus.emit('change-border-width', width)
}

const toggleBorderColorPicker = (event: MouseEvent) => {
  event.stopPropagation()
  showBorderColorPicker.value = !showBorderColorPicker.value
}

const setBorderColor = (color: string) => {
  flowEventBus.emit('change-border-color', color)
  showBorderColorPicker.value = false
}

const hasSelectedNode = ref(false)

// 对齐处理函数
const handleAlign = (type: string) => {
  flowEventBus.emit('align-cells', type)
}
</script>

<style scoped>
.flow-toolbar {
  display: flex;
  align-items: center;
  padding: 8px 2px;
  background: #fff;
  justify-content: flex-start;
}

.toolbar-group {
  display: flex;
  gap: 8px;
}

.toolbar-separator {
  width: 1px;
  height: 20px;
  background: #dcdfe6;
  margin: 0 12px;
}

button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  padding: 0;
}

button:hover {
  background: #f5f7fa;
}

button:active {
  background: #e4e7ed;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #606266;
}

.icon :deep(svg) {
  width: 16px;
  height: 16px;
}

button:hover .icon {
  color: #409eff;
}

.toolbar-spacer {
  flex: 1;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  padding: 0;
  color: #606266;
  text-decoration: none;
}

.back-button:hover {
  background: #f5f7fa;
  color: #409eff;
}

.color-picker-wrapper {
  position: relative;
}

.color-picker-panel {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 4px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  padding: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}

.color-item {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid #e4e7ed;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.color-check {
  color: #409eff;
  font-size: 12px;
  font-weight: bold;
}

.custom-color {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #e4e7ed;
}

.custom-color input {
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  cursor: pointer;
}

.custom-color span {
  font-size: 12px;
  color: #606266;
}

.layout-icon {
  display: inline-block;
  width: 20px;
  margin-right: 8px;
}

.layout-label {
  font-size: 14px;
}

:deep(.el-dropdown-menu__item) {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  font-size: 14px;
}

:deep(.el-dropdown-menu__item:hover) {
  background-color: #f5f7fa;
}

.color-picker-panel {
  position: absolute;
  top: 100%;
  background: white;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 12px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}

.color-item {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  cursor: pointer;
  border: 1px solid #dcdfe6;
}

.color-item:hover {
  transform: scale(1.1);
}

.custom-color {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #dcdfe6;
}

.custom-color input {
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  cursor: pointer;
}

.custom-color span {
  font-size: 12px;
  color: #606266;
}

.toolbar-btn.active {
  background-color: #409eff;
  color: white;
}

.toolbar-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.toolbar-icon svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

/* 添加相对定位到按钮容器 */
.toolbar-btn {
  position: relative;
}

/* 确保颜色选择器的父容器也是相对定位 */
.toolbar-group {
  position: relative;
}

.toolbar-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  color: #909399;
}

.toolbar-btn.disabled:hover {
  background-color: transparent;
  color: #909399;
}

/* 禁用状态下的下拉菜单样式 */
.el-dropdown.is-disabled .toolbar-btn {
  opacity: 0.5;
  cursor: not-allowed;
  color: #909399;
}

.el-dropdown-menu__item {
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
}

.el-dropdown-menu__item:hover {
  background-color: #f5f7fa;
  color: #409eff;
}
</style>
