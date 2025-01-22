<template>
  <el-dialog
    v-model="dialogVisible"
    title="预览导出图片"
    width="800px"
    :before-close="handleClose"
  >
    <div class="preview-container">
      <div class="preview-wrapper" :style="previewBackground">
        <img :src="imageUrl" class="preview-image" />
      </div>
      <div class="background-selector">
        <span>背景：</span>
        <el-radio-group v-model="background" size="small">
          <el-radio-button label="transparent">透明</el-radio-button>
          <el-radio-button label="white">白色</el-radio-button>
          <el-radio-button label="black">黑色</el-radio-button>
        </el-radio-group>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleConfirm">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps<{
  imageUrl: string
  visible: boolean
}>()

const emits = defineEmits<{
  'update:visible': [value: boolean]
  'confirm': [imageUrl: string]
}>()

const dialogVisible = computed({
  get: () => props.visible,
  set: (value) => emits('update:visible', value)
})

const background = ref('transparent')

const previewBackground = computed(() => {
  switch (background.value) {
    case 'transparent':
      return {
        background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAADFJREFUOI1j/P///38GKgETlQwYNWDUABYGBgYGxv///zNSYsB/BgYGBioawEgNXwAAoBAP/gOzm/MAAAAASUVORK5CYII=)'
      }
    case 'white':
      return { background: '#ffffff' }
    case 'black':
      return { background: '#000000' }
    default:
      return {}
  }
})

const handleClose = () => {
  dialogVisible.value = false
}

const handleConfirm = () => {
  emits('confirm', props.imageUrl)
  handleClose()
}
</script>

<style scoped>
.preview-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.preview-wrapper {
  padding: 20px;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-image {
  max-width: 100%;
  max-height: 500px;
}

.background-selector {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style> 