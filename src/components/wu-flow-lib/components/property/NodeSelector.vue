<template>
  <div v-if="visible" class="nodes-dialog-overlay" @click="handleClose">
    <div class="nodes-dialog" @click.stop>
      <div class="dialog-header">
        <h3>选择节点类型</h3>
        <div class="header-actions">
          <button class="btn-confirm" @click="handleConfirm" :disabled="!hasSelection">
            确定 ({{ selectedNodes.length }})
          </button>
          <button class="close-btn" @click="handleClose">×</button>
        </div>
      </div>
      <div class="dialog-content">
        <!-- 左侧类型树 -->
        <div class="category-tree">
          <div 
            v-for="category in extraNodes.categories" 
            :key="category.name"
            class="tree-item"
            :class="{ active: selectedCategories.includes(category.name) }"
            @click="toggleCategory(category.name)"
          >
            <span class="tree-icon">📁</span>
            <span class="tree-label">{{ category.name }}</span>
          </div>
        </div>

        <!-- 右侧节点列表 -->
        <div class="nodes-list">
          <template v-if="currentNodes.length">
            <div class="nodes-grid">
              <div 
                v-for="node in currentNodes" 
                :key="node.type"
                class="node-item"
                :class="{ active: isNodeSelected(node) }"
                @click="toggleNodeSelect(node)"
              >
                <span v-if="isNodeSelected(node)" class="check-icon">✓</span>
                <span class="node-icon">{{ node.icon }}</span>
                <span class="node-name">{{ node.name }}</span>
              </div>
            </div>
          </template>
          <div v-else class="empty-state">
            请选择左侧节点类型
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue'
import extraNodes from '@/assets/data/extra-nodes.json'

export default defineComponent({
  name: 'NodeSelector',
  
  props: {
    visible: {
      type: Boolean,
      required: true
    }
  },

  emits: ['update:visible', 'select'],

  setup(props, { emit }) {
    const selectedCategories = ref<string[]>([])
    const selectedNodes = ref<any[]>([])

    const currentNodes = computed(() => {
      if (selectedCategories.value.length === 0) return []
      return extraNodes.categories
        .filter(c => selectedCategories.value.includes(c.name))
        .flatMap(c => c.nodes)
    })

    const hasSelection = computed(() => selectedNodes.value.length > 0)

    const toggleCategory = (name: string) => {
      const index = selectedCategories.value.indexOf(name)
      if (index === -1) {
        selectedCategories.value.push(name)
      } else {
        selectedCategories.value.splice(index, 1)
        // 移除该分类下的所有已选节点
        const categoryNodes = extraNodes.categories
          .find(c => c.name === name)?.nodes || []
        selectedNodes.value = selectedNodes.value.filter(node => 
          !categoryNodes.some(n => n.type === node.type)
        )
      }
    }

    const isNodeSelected = (node: any) => {
      return selectedNodes.value.some(n => n.type === node.type)
    }

    const toggleNodeSelect = (node: any) => {
      const index = selectedNodes.value.findIndex(n => n.type === node.type)
      if (index === -1) {
        selectedNodes.value.push(node)
      } else {
        selectedNodes.value.splice(index, 1)
      }
    }

    const handleClose = () => {
      selectedCategories.value = []
      selectedNodes.value = []
      emit('update:visible', false)
    }

    const handleConfirm = () => {
      const selectedNodesWithData = selectedNodes.value.map(node => ({
        ...node,
        type: node.type,
        label: node.name,
        icon: node.icon,
        template: node.template
      }))
      
      emit('select', selectedNodesWithData)
      handleClose()
    }

    return {
      selectedCategories,
      selectedNodes,
      currentNodes,
      hasSelection,
      extraNodes,
      toggleCategory,
      isNodeSelected,
      toggleNodeSelect,
      handleClose,
      handleConfirm
    }
  }
})
</script>

<style scoped>
.nodes-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.nodes-dialog {
  background: #fff;
  border-radius: 8px;
  width: 800px;
  height: 600px;
  display: flex;
  flex-direction: column;
}

.dialog-header {
  padding: 8px 16px;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dialog-header h3 {
  font-size: 16px;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-confirm {
  padding: 4px 12px;
  border: none;
  border-radius: 4px;
  background: #409eff;
  color: #fff;
  cursor: pointer;
  font-size: 14px;
}

.btn-confirm:disabled {
  background: #a0cfff;
  cursor: not-allowed;
}

.close-btn {
  border: none;
  background: none;
  font-size: 20px;
  color: #909399;
  cursor: pointer;
}

.dialog-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.category-tree {
  width: 200px;
  border-right: 1px solid #e4e7ed;
  padding: 16px;
  overflow-y: auto;
}

.tree-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.tree-item:hover {
  background: #f5f7fa;
}

.tree-item.active {
  background: #ecf5ff;
  color: #409eff;
}

.tree-icon {
  font-size: 16px;
}

.tree-label {
  font-size: 14px;
}

.nodes-list {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.nodes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
}

.node-item {
  padding: 16px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  position: relative;
}

.node-item:hover {
  border-color: #409eff;
  background: #ecf5ff;
}

.node-icon {
  font-size: 24px;
}

.node-name {
  font-size: 14px;
  color: #606266;
}

.empty-state {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 14px;
}

.node-item.active {
  border-color: #409eff;
  background: #ecf5ff;
}

.tree-item.active {
  background: #ecf5ff;
  color: #409eff;
}

.check-icon {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 16px;
  height: 16px;
  background: #409eff;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}
</style> 