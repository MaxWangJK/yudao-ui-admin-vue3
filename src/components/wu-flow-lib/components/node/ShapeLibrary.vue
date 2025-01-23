<template>
  <div class="shape-library">
    <div v-for="(category, index) in categories" :key="index" class="accordion-item">
      <div class="accordion-header" @click="toggleCategory(index)">
        <span class="accordion-title">{{ category.title }}</span>
        <span class="accordion-icon">{{ activeIndex === index ? '▼' : '▶' }}</span>
      </div>
      <div class="accordion-content" :class="{ active: activeIndex === index }">
        <div class="icon-grid">
          <div
            v-for="(item, itemIndex) in category.items"
            :key="itemIndex"
            class="icon-item"
            :style="{ backgroundColor: item.backgroundColor }"
            draggable="true"
            @dragstart="handleDragStart($event, item)"
          >
            <div class="icon-wrapper" v-html="getIconSvg(item.icon)"></div>
            <span class="icon-label">{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="more-nodes">
      <button class="more-nodes-btn" @click="showMoreNodes">
        <el-icon><CirclePlus /></el-icon>
        更多节点
      </button>
    </div>

    <NodeSelector v-model:visible="isDialogVisible" @select="handleNodeSelect" />
  </div>
</template>

<script lang="ts">
import { CirclePlus } from '@element-plus/icons-vue'
import { FlowIcons, ToolbarIcons, UMLIcons } from '../../icons/index'
import NodeSelector from '../property/NodeSelector.vue'
import flowNodes from './flowNodes'
import extraNodes from '@/assets/data/extra-nodes.json'

const StylePreviewSVG = `
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="8" width="12" height="8" rx="2" fill="var(--node-color, #409EFF)" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
  <path d="M14 16L14 22" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
  <rect x="8" y="22" width="12" height="8" rx="2" fill="var(--node-color, #409EFF)" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
  <path d="M20 26L28 26" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
  <rect x="28" y="22" width="12" height="8" rx="2" fill="var(--node-color, #409EFF)" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
  <path d="M34 30L34 36" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
  <rect x="28" y="36" width="12" height="8" rx="2" fill="var(--node-color, #409EFF)" stroke="var(--border-color, #409EFF)" stroke-width="1.5"/>
</svg>
`

export default {
  name: 'ShapeLibrary',
  components: {
    NodeSelector,
    CirclePlus
  },
  data() {
    return {
      activeIndex: 0,
      categories: flowNodes.categories,
      isDialogVisible: false,
      AllIcons: { ...FlowIcons, ...UMLIcons, ...ToolbarIcons }
    }
  },
  methods: {
    toggleCategory(index: number) {
      this.activeIndex = this.activeIndex === index ? -1 : index
    },
    getIconSvg(type: string) {
      if (type.startsWith('style-')) {
        // 为风格图标返回统一的流程图SVG，通过CSS变量控制颜色
        const style = type.replace('style-', '')
        const colors = {
          default: { node: '#409EFF', border: '#409EFF' },
          primary: { node: '#409EFF', border: '#409EFF' },
          success: { node: '#67C23A', border: '#67C23A' },
          warning: { node: '#E6A23C', border: '#E6A23C' },
          danger: { node: '#F56C6C', border: '#F56C6C' }
          // 可以添加更多风格的颜色
        }

        const color = colors[style] || colors.default
        return StylePreviewSVG.replace(/var\(--node-color,[^)]+\)/g, color.node).replace(
          /var\(--border-color,[^)]+\)/g,
          color.border
        )
      }
      return this.AllIcons[type as keyof typeof FlowIcons] || FlowIcons.Process
    },
    handleDragStart(event: DragEvent, item: any) {
      if (event.dataTransfer) {
        event.dataTransfer.setData('application/json', JSON.stringify(item))
      }
    },
    showMoreNodes() {
      this.isDialogVisible = true
    },
    handleNodeSelect(nodes: any[]) {
      // 按分类组织节点
      const nodesByCategory = nodes.reduce((acc: any, node: any) => {
        const category = extraNodes.categories.find((c) =>
          c.nodes.some((n) => n.type === node.type)
        )
        if (category) {
          if (!acc[category.name]) {
            acc[category.name] = []
          }
          acc[category.name].push({
            type: node.type,
            label: node.name,
            icon: node.icon,
            backgroundColor: '#fff'
          })
        }
        return acc
      }, {})

      // 添加新分类到列表中
      Object.entries(nodesByCategory).forEach(([categoryName, items]) => {
        const existingCategory = this.categories.find((c) => c.title === categoryName)
        if (existingCategory) {
          existingCategory.items = [...existingCategory.items, ...(items as any[])]
        } else {
          this.categories.push({
            title: categoryName,
            items: items as any[]
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.shape-library {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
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
  flex: 1;
  overflow-y: auto;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
  background-color: #fff;
}

.accordion-content.active {
  max-height: 500px;
  padding: 16px;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 0;
}

.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: move;
  padding: 8px;
  border-radius: 4px;
  transition: background-color 0.3s;
  border: none;
}

.icon-item:hover {
  background-color: #ecf5ff;
}

.icon-wrapper {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.icon-label {
  font-size: 12px;
  color: #606266;
  text-align: center;
}

.more-nodes {
  padding: 12px;
  background: #fff;
  border-top: 1px solid #e4e7ed;
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
}

.more-nodes-btn {
  width: 100%;
  padding: 8px;
  border: none;
  border-radius: 4px;
  background: #409eff;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
  font-size: 14px;
}

.more-nodes-btn:hover {
  background: #66b1ff;
}

.more-nodes-btn .el-icon {
  font-size: 16px;
  margin-right: 4px;
}
</style>
