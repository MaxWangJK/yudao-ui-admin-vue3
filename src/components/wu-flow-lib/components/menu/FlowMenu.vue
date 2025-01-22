<template>
  <div class="flow-menu">
    <el-menu mode="horizontal" :ellipsis="false">
      <el-menu-item v-for="menu in menuConfig" :key="menu.key" :index="menu.key" @mouseenter="(e) => showSubmenu(menu.key, e)">
        {{ menu.label }}
      </el-menu-item>
    </el-menu>

    <!-- 子菜单浮层 -->
    <div v-if="activeSubmenu" class="submenu-popup" :style="submenuStyle" @mouseleave="hideSubmenu">
      <template v-for="item in activeSubmenuItems" :key="item.key">
        <el-divider v-if="item.type === 'divider'" />
        <div v-else class="submenu-item" @click="handleMenuClick(item)">
          <el-icon v-if="item.icon">
            <component :is="item.icon" />
          </el-icon>
          <span class="menu-label">{{ item.label }}</span>
          <span v-if="item.shortcut" class="shortcut">{{ item.shortcut }}</span>
          <el-checkbox v-if="item.type === 'checkbox'" v-model="item.checked" @click.stop />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { menuConfig } from './menuConfig'
import { flowEventBus } from '../../events'
import { ElMessageBox } from 'element-plus'

const activeSubmenu = ref(null)
const submenuPosition = ref({ x: 0, y: 0 })
const size = ref({ width: 1000, height: 800 })
const dialogVisible = ref(false)

const activeSubmenuItems = computed(() => {
  if (!activeSubmenu.value) return []
  return menuConfig.find(m => m.key === activeSubmenu.value)?.children || []
})

const submenuStyle = computed(() => ({
  left: submenuPosition.value.x + 'px',
  top: submenuPosition.value.y + 'px'
}))

const showSubmenu = (key: string, event: MouseEvent) => {
  const menuEl = event.target as HTMLElement
  const rect = menuEl.getBoundingClientRect()
  submenuPosition.value = {
    x: rect.left,
    y: rect.bottom
  }
  activeSubmenu.value = key
}

const hideSubmenu = () => {
  activeSubmenu.value = null
}

const handleMenuClick = (item) => {
  if (item.type === 'checkbox') {
    item.checked = !item.checked

    // 处理复选框状态变化
    switch (item.key) {
      case 'showGrid':
        flowEventBus.emit('toggle-grid', item.checked)
        break
      case 'showMinimap':
        flowEventBus.emit('toggle-minimap', item.checked)
        break
    }
    return
  }

  // 处理编辑菜单事件
  switch (item.key) {
    // 文件菜单
    case 'new':
      flowEventBus.emit('file-new')
      break
    case 'open':
      flowEventBus.emit('file-open')
      break
    case 'save':
      flowEventBus.emit('file-save')
      break
    case 'exportImage':
      flowEventBus.emit('file-export-image')
      break
    case 'exportJson':
      flowEventBus.emit('file-export-json')
      break

    // 编辑菜单
    case 'undo':
      flowEventBus.emit('undo')
      break
    case 'redo':
      flowEventBus.emit('redo')
      break
    case 'cut':
      flowEventBus.emit('cut')
      break
    case 'copy':
      flowEventBus.emit('copy')
      break
    case 'paste':
      flowEventBus.emit('paste')
      break
    case 'delete':
      flowEventBus.emit('delete')
      break
    case 'selectAll':
      flowEventBus.emit('select-all')
      break
    case 'invertSelect':
      flowEventBus.emit('invert-select')
      break
    case 'cancelSelect':
      flowEventBus.emit('cancel-select')
      break

    // 视图菜单
    case 'zoomIn':
      flowEventBus.emit('zoom-in')
      break
    case 'zoomOut':
      flowEventBus.emit('zoom-out')
      break
    case 'fit':
      flowEventBus.emit('fit')
      break

    // 画布菜单
    case 'backgroundColor':
      ElMessageBox.prompt('请输入背景颜色', '设置背景颜色', {
        inputPattern: /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/,
        inputErrorMessage: '请输入有效的十六进制颜色代码',
        inputValue: item.value
      }).then(({ value }) => {
        item.value = value;
        flowEventBus.emit('change-background-color', value);
      }).catch(() => { })
      break;

    case 'gridSize':
      ElMessageBox.prompt('请输入网格大小', '设置网格大小', {
        inputPattern: /^\d+$/,
        inputErrorMessage: '请输入有效的整数',
        inputValue: item.value
      }).then(({ value }) => {
        item.value = Number(value);
        flowEventBus.emit('change-grid-size', item.value);
      }).catch(() => { })
      break;

    case 'canvasSize':
      ElMessageBox.prompt('请输入画布大小 (宽x高)', '设置画布大小', {
        inputPattern: /^\d+x\d+$/,
        inputErrorMessage: '格式: 宽x高，例如: 1000x800',
        inputValue: `${size.value.width}x${size.value.height}`
      }).then(({ value }) => {
        const [width, height] = value.split('x').map(Number)
        size.value = { width, height }
        if (item.value) {
          item.value = size.value;
        }
        flowEventBus.emit('change-canvas-size', size.value);
      }).catch(() => { })
      break;

    // 排列菜单
    case 'hierarchicalLayout':
      flowEventBus.emit('hierarchical-layout');
      break;
    case 'circleLayout':
      flowEventBus.emit('circle-layout');
      break;
    case 'organicLayout':
      flowEventBus.emit('organic-layout');
      break;
    case 'bringToFront':
      flowEventBus.emit('bring-to-front');
      break;
    case 'sendToBack':
      flowEventBus.emit('send-to-back');
      break;
  }

  hideSubmenu()
}

// 添加快捷键处理
const handleKeydown = (e: KeyboardEvent) => {
  const isCtrl = e.ctrlKey || e.metaKey

  if (isCtrl) {
    switch (e.key.toLowerCase()) {
      case 'n':
        e.preventDefault()
        flowEventBus.emit('file-new')
        break
      case 'o':
        e.preventDefault()
        flowEventBus.emit('file-open')
        break
      case 's':
        e.preventDefault()
        flowEventBus.emit('file-save')
        break
      case 'z':
        e.preventDefault()
        flowEventBus.emit('undo')
        break
      case 'y':
        e.preventDefault()
        flowEventBus.emit('redo')
        break
      case 'x':
        e.preventDefault()
        flowEventBus.emit('cut')
        break
      case 'c':
        e.preventDefault()
        flowEventBus.emit('copy')
        break
      case 'v':
        e.preventDefault()
        flowEventBus.emit('paste')
        break
      case 'a':
        e.preventDefault()
        flowEventBus.emit('select-all')
        break
    }
  } else if (e.key === 'Delete') {
    flowEventBus.emit('delete')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.flow-menu {
  width: 100%;
  z-index: 1000;
  border-bottom: 1px solid #dcdfe6;
}

.el-menu {
  border-bottom: none !important;
  height: 32px;
}

.el-menu-item {
  height: 32px;
  line-height: 32px;
}

.submenu-popup {
  position: fixed;
  background: white;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 5px 0;
  min-width: 150px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.submenu-item {
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
}

.submenu-item:hover {
  background-color: #f5f7fa;
}

.el-divider {
  margin: 5px 0;
}

.el-icon {
  font-size: 16px;
}

.shortcut {
  margin-left: auto;
  padding-left: 16px;
  color: #909399;
  font-size: 12px;
}

.menu-label {
  flex: 1;
}
</style>