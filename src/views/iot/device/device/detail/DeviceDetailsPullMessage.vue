<template>
  <ContentWrap>
    <!-- 筛选栏 -->
    <el-form :inline="true" class="mb-4">
      <el-form-item label="消息状态">
        <el-select
          v-model="queryParams.status"
          placeholder="全部"
          clearable
          class="!w-240px"
          @change="getList"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.IOT_STATUS_OPTIONS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="getList" :icon="Search">查询</el-button>
        <el-button @click="resetQuery" :icon="Refresh">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="list" border>
      <el-table-column label="消息 ID" prop="messageId" width="200" show-overflow-tooltip />
      <el-table-column label="消息方法" prop="method" width="180" show-overflow-tooltip />
      <el-table-column label="状态" prop="status" width="100" align="center">
        <template #default="{ row }">
          <dict-tag :type="DICT_TYPE.IOT_STATUS_OPTIONS" :value="row.message?.status" />
        </template>
      </el-table-column>
      <el-table-column label="重试次数" prop="retryCount" width="100" align="center">
        <template #default="{ row }">
          <el-tag v-if="row.retryCount > 0" type="warning">{{ row.retryCount }}</el-tag>
          <span v-else>{{ row.retryCount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="消息内容" min-width="200">
        <template #default="{ row }">
          <el-text line-clamp="2" style="max-width: 100%">
            {{ formatMessageContent(row.message) }}
          </el-text>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="createTime" width="160" :formatter="dateFormatter" />
      <el-table-column label="过期时间" prop="expireTime" width="160" :formatter="dateFormatter">
        <template #default="{ row }">
          <span :class="{ 'text-danger': isExpiringSoon(row.expireTime) }">
            {{ dateFormatter(row, '', '', row.expireTime) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150" fixed="right" align="center">
        <template #default="{ row }">
          <el-button
            link
            type="primary"
            @click="handleViewDetail(row)"
            :icon="View"
          >
            查看
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(row)"
            :icon="Delete"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 消息详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="离线消息详情"
      width="800px"
      append-to-body
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="消息 ID">
          {{ currentMessage?.messageId }}
        </el-descriptions-item>
        <el-descriptions-item label="消息方法">
          {{ currentMessage?.method }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <dict-tag :type="DICT_TYPE.IOT_STATUS_OPTIONS" :value="currentMessage?.message?.status" />
        </el-descriptions-item>
        <el-descriptions-item label="重试次数">
          {{ currentMessage?.retryCount }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">
          {{ dateFormatter(currentMessage, '', '', currentMessage?.createTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="过期时间" :span="2">
          {{ dateFormatter(currentMessage, '', '', currentMessage?.expireTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="消息内容" :span="2">
          <el-input
            type="textarea"
            :value="formatMessageJson(currentMessage?.message)"
            :rows="10"
            readonly
          />
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </ContentWrap>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Search, Refresh, View, Delete } from '@element-plus/icons-vue'
import { DeviceApi, type IotDeviceMessagePullRespVO } from '@/api/iot/device/device'
import { dateFormatter } from '@/utils/formatTime'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps<{
  deviceId: number
}>()

// 查询参数
const queryParams = reactive({
  status: undefined as number | undefined
})

// 数据列表
const loading = ref(false)
const list = ref<IotDeviceMessagePullRespVO[]>([])

// 消息详情
const detailDialogVisible = ref(false)
const currentMessage = ref<IotDeviceMessagePullRespVO>()

/** 查询列表 */
const getList = async () => {
  // 如果 deviceId 不存在,不执行查询
  if (!props.deviceId) {
    console.warn('deviceId 为空,跳过查询离线消息列表')
    return
  }
  
  loading.value = true
  try {
    const data = await DeviceApi.getPullMessageList(props.deviceId, queryParams.status)
    list.value = data
  } finally {
    loading.value = false
  }
}

/** 重置查询 */
const resetQuery = () => {
  queryParams.status = undefined
  getList()
}

/** 查看详情 */
const handleViewDetail = (row: IotDeviceMessagePullRespVO) => {
  currentMessage.value = row
  detailDialogVisible.value = true
}

/** 删除消息 */
const handleDelete = async (row: IotDeviceMessagePullRespVO) => {
  try {
    await ElMessageBox.confirm('确定要删除该离线消息吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await DeviceApi.deletePullMessage(row.id, props.deviceId)
    ElMessage.success('删除成功')
    await getList()
  } catch {}
}

/** 格式化消息内容（简略显示） */
const formatMessageContent = (message: any) => {
  if (!message) return '-'
  const params = message.params || message.data
  return JSON.stringify(params || {})
}

/** 格式化消息 JSON（完整显示） */
const formatMessageJson = (message: any) => {
  if (!message) return ''
  return JSON.stringify(message, null, 2)
}

/** 判断是否即将过期（24小时内） */
const isExpiringSoon = (expireTime: Date) => {
  if (!expireTime) return false
  const now = new Date().getTime()
  const expire = new Date(expireTime).getTime()
  const diff = expire - now
  return diff > 0 && diff < 24 * 60 * 60 * 1000 // 24小时
}

onMounted(() => {
  getList()
})

/** 监听 deviceId 变化 */
watch(
  () => props.deviceId,
  (val) => {
    if (val) {
      getList()
    }
  }
)

// 暴露刷新方法给父组件
defineExpose({
  refresh: getList
})
</script>

<style scoped>
.text-danger {
  color: var(--el-color-danger);
}
</style>
