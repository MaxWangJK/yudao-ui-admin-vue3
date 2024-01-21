<template>
  <div>
    <!-- 刷新table -->
    <el-tooltip effect="dark" content="刷新" placement="top">
      <el-button circle @click="handleRefresh()"><Icon icon="ep:refresh" /></el-button>
    </el-tooltip>

    <!-- 显示/隐藏搜索内容 -->
    <el-tooltip
      effect="dark"
      :content="showSearchContent ? '隐藏搜索' : '显示搜索'"
      placement="top"
    >
      <el-button circle @click="handleShowSearch"><Icon icon="ep:search" /></el-button>
    </el-tooltip>

    <!-- 插槽 -->
    <slot></slot>
  </div>
</template>

<script setup>
defineOptions({ name: 'TableRightToolbar' })

const props = defineProps({
  /**
   * 是否显示搜索内容
   */
  showSearchContent: {
    type: Boolean,
    default: true
  },
  /**
   * 是否需要显示/隐藏按钮
   */
  search: {
    type: Boolean,
    default: true
  }
})

const emits = defineEmits(['update:showSearch', 'refreshTable'])

// 显示/隐藏搜索内容
const handleShowSearch = () => {
  emits('update:showSearchContent', !props.showSearchContent)
}

// 刷新table
const handleRefresh = () => {
  emits('refreshTable')
}
</script>
