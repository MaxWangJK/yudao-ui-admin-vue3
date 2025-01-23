<template>
  <div class="property-panel">
    <div class="panel-header"> 属性面板 </div>
    <div class="panel-content" v-if="selectedNode">
      <!-- 基础属性 -->
      <div class="property-section">
        <div class="section-title">基础属性</div>
        <el-form label-width="80px" size="small">
          <el-form-item label="标签">
            <el-input v-model="selectedNode.label" @change="updateNodeProperty('label')" />
          </el-form-item>
          <el-form-item label="宽度">
            <el-input-number v-model="selectedNode.width" @change="updateNodeProperty('width')" />
          </el-form-item>
          <el-form-item label="高度">
            <el-input-number v-model="selectedNode.height" @change="updateNodeProperty('height')" />
          </el-form-item>
        </el-form>
      </div>

      <!-- 样式属性 -->
      <div class="property-section">
        <div class="section-title">样式属性</div>
        <el-form label-width="80px" size="small">
          <el-form-item label="填充色">
            <el-color-picker
              v-model="selectedNode.fillColor"
              @change="updateNodeProperty('fillColor')"
            />
          </el-form-item>
          <el-form-item label="边框色">
            <el-color-picker
              v-model="selectedNode.strokeColor"
              @change="updateNodeProperty('strokeColor')"
            />
          </el-form-item>
          <el-form-item label="边框宽度">
            <el-input-number
              v-model="selectedNode.strokeWidth"
              @change="updateNodeProperty('strokeWidth')"
            />
          </el-form-item>
        </el-form>
      </div>

      <!-- 文字属性 -->
      <div class="property-section">
        <div class="section-title">文字属性</div>
        <el-form label-width="80px" size="small">
          <el-form-item label="字体">
            <el-select v-model="selectedNode.fontFamily" @change="updateNodeProperty('fontFamily')">
              <el-option label="Arial" value="Arial" />
              <el-option label="微软雅黑" value="Microsoft YaHei" />
              <el-option label="宋体" value="SimSun" />
            </el-select>
          </el-form-item>
          <el-form-item label="字号">
            <el-input-number
              v-model="selectedNode.fontSize"
              @change="updateNodeProperty('fontSize')"
            />
          </el-form-item>
          <el-form-item label="字体颜色">
            <el-color-picker
              v-model="selectedNode.fontColor"
              @change="updateNodeProperty('fontColor')"
            />
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="panel-empty" v-else> 请选择一个节点 </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { flowEventBus } from '../../events'
import type { Cell } from '@maxgraph/core'

interface NodeProperties {
  label: string
  width: number
  height: number
  fillColor: string
  strokeColor: string
  strokeWidth: number
  fontFamily: string
  fontSize: number
  fontColor: string
}

defineOptions({
  name: 'PropertyPanel'
})

const selectedNode = ref<NodeProperties | null>(null)

// 监听节点选择事件
onMounted(() => {
  flowEventBus.on('node-selected', (nodes: [Cell]) => {
    if (nodes.length === 0) {
      return
    }
    let node: Cell = nodes[0]
    selectedNode.value = {
      label: node.getValue() || '',
      width: node.geometry.width,
      height: node.geometry.height,
      fillColor: node.getStyle()['fillColor'] || '#ffffff',
      strokeColor: node.getStyle()['strokeColor'] || '#000000',
      strokeWidth: node.getStyle()['strokeWidth'] || 1,
      fontFamily: node.getStyle()['fontFamily'] || 'Arial',
      fontSize: node.getStyle()['fontSize'] || 14,
      fontColor: node.getStyle()['fontColor'] || '#000000'
    }
  })

  flowEventBus.on('node-unselected', () => {
    selectedNode.value = null
  })
})

// 更新节点属性
const updateNodeProperty = (property: string) => {
  flowEventBus.emit('update-node-property', {
    property,
    value: selectedNode.value[property]
  })
}
</script>

<style scoped>
.property-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.panel-header {
  padding: 12px 16px;
  font-size: 14px;
  font-weight: bold;
  border-bottom: 1px solid #dcdfe6;
}

.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.property-section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 13px;
  color: #606266;
  margin-bottom: 12px;
}

.panel-empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 14px;
}

:deep(.el-form-item) {
  margin-bottom: 12px;
}

:deep(.el-input-number) {
  width: 100%;
}
</style>
