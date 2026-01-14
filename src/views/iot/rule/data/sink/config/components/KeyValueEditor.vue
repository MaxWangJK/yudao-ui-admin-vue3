<template>
  <div v-for="(item, index) in items" :key="index" class="flex mb-2 w-full">
    <el-input v-model="item.key" class="mr-2" :placeholder="keyPlaceholder || '键'" />
    <el-input v-model="item.value" :placeholder="valuePlaceholder || '值'" />
    <el-button class="ml-2" text type="danger" @click="removeItem(index)">
      <el-icon>
        <Delete />
      </el-icon>
      删除
    </el-button>
  </div>
  <el-button text type="primary" @click="addItem">
    <el-icon>
      <Plus />
    </el-icon>
    {{ addButtonText }}
  </el-button>
</template>

<script lang="ts" setup>
import { Delete, Plus } from '@element-plus/icons-vue'
import { isEmpty } from '@/utils/is'

defineOptions({ name: 'KeyValueEditor' })

interface KeyValueItem {
  key: string
  value: string
}

const props = defineProps<{
  modelValue: Record<string, string>
  addButtonText: string
  keyPlaceholder?: string
  valuePlaceholder?: string
}>()
const emit = defineEmits(['update:modelValue'])
const items = ref<KeyValueItem[]>([]) // 内部 key-value 项列表
const isInternalUpdate = ref(false) // 标记是否为内部更新，避免循环触发

/** 添加项目 */
const addItem = () => {
  items.value.push({ key: '', value: '' })
  // 不需要手动调用 updateModelValue，watch 会自动触发
}

/** 移除项目 */
const removeItem = (index: number) => {
  items.value.splice(index, 1)
  // 不需要手动调用 updateModelValue，watch 会自动触发
}

/** 更新 modelValue */
const updateModelValue = () => {
  const result: Record<string, string> = {}
  items.value.forEach((item) => {
    if (item.key) {
      result[item.key] = item.value
    }
  })
  isInternalUpdate.value = true
  emit('update:modelValue', result)
  nextTick(() => {
    isInternalUpdate.value = false
  })
}

/** 监听项目变化 */
watch(items, updateModelValue, { deep: true })

/** 监听 modelValue 变化，同步到内部 items */
watch(
  () => props.modelValue,
  (val) => {
    // 如果是内部更新触发的，跳过处理
    if (isInternalUpdate.value) {
      return
    }
    
    // 如果传入的值为空对象或 null/undefined
    if (isEmpty(val)) {
      // 只有当 items 不为空时才清空（避免重复清空导致的问题）
      if (items.value.length > 0) {
        items.value = []
      }
      return
    }
    
    // 将对象转换为数组形式
    const newItems = Object.entries(val).map(([key, value]) => ({ key, value }))
    
    // 检查是否需要更新（避免循环更新）
    const isDifferent = JSON.stringify(items.value) !== JSON.stringify(newItems)
    if (isDifferent) {
      items.value = newItems
    }
  },
  { immediate: true } // 立即执行一次，确保初始化时也能加载数据
)
</script>
