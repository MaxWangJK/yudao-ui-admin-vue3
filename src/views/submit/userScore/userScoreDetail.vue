<template>
  <el-drawer title="数据详情" v-model="dialogVisible" size="38%" :before-close="handleClose">
    <div class="drawer-content">
      <div class="group-warp">
        <el-divider content-position="left"><span class="group-name">基础信息</span></el-divider>
        <div class="group-container basic">
          <el-descriptions
            :column="2"
            size="default"
            border>
            <el-descriptions-item :span="1" label="排名">
              {{ search.row.ranking }}
            </el-descriptions-item>
            <el-descriptions-item :span="1" label="积分">
              {{ search.row.score }}
            </el-descriptions-item>
            <el-descriptions-item label="姓名">
              {{ search.row.userName }}
            </el-descriptions-item>
            <el-descriptions-item label="部门">
              {{ search.row.deptName }}
            </el-descriptions-item>
            <el-descriptions-item label="月份范围">
              {{ monthRangeStr }}
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </div>

      <div class="group-warp">
        <el-divider content-position="left"><span class="group-name">月度明细</span></el-divider>
        <div class="group-container detail">
          <div class="table-content">
            <div class="b-white">
              <el-button type="primary" size="small" @click="exportExcel" :loading="exportLoading">
                <el-icon class="btn-icon">
                  <Download />
                </el-icon>
                导出
              </el-button>
            </div>
            <el-table border stripe size="default" ref="table" class="mt16" v-loading="listLoading" :data="tableListData">
              <template #empty>
                <el-empty description="暂无数据" />
              </template>
              <el-table-column show-overflow-tooltip label="用户名" prop="userName" />
              <el-table-column show-overflow-tooltip label="年度" prop="year" />
              <el-table-column show-overflow-tooltip label="月度" prop="month" />
              <el-table-column show-overflow-tooltip label="积分" prop="score" />
            </el-table>

            <Pagination
              v-if="pageData.total > 0"
              class="mt16 tr"
              v-model:pageNo="queryParams.pageNo"
              v-model:pageSize="queryParams.pageSize"
              :total="pageData.total"
              @query="pageList"
            />
          </div>
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import Pagination from '@/components/Pagination/index.vue'
import { userScoreApi } from '@/api/submit/userScore'
// 修复类型导入路径（确保与项目实际路径一致）
import type { UserScoreListReqVO, UserScoreListRespVO } from '@/api/submit/userScore/type'

// 搜索参数
const search = reactive({
  row: {} as Partial<UserScoreListRespVO & { userId: string }>, // 补充userId类型
  monthRange: [] as string[]
})

// 导出加载状态
const exportLoading = ref(false)

// 对话框显示状态
const dialogVisible = ref(false)

// 查询参数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  userId: '',
  beginMonth: undefined as string | undefined,
  endMonth: undefined as string | undefined
})

// 列表数据
const tableListData = ref<UserScoreListRespVO[]>([])
const listLoading = ref(false)

// 分页数据
const pageData = reactive({
  total: 0
})

// 月份范围字符串（格式化显示）
const monthRangeStr = computed(() => {
  if (search.monthRange && search.monthRange.length === 2) {
    return search.monthRange.join(' 至 ')
  }
  return '暂无'
})

// 从响应头提取文件名（核心工具方法）
const getFilenameFromResponse = (response: any) => {
  // 适配不同后端返回的响应头格式（大小写兼容）
  const disposition = response.headers?.['content-disposition'] || response.headers?.['Content-Disposition']
  if (!disposition) return null
  
  // 匹配两种常见文件名格式：filename=xxx.xlsx 或 filename*=UTF-8''xxx.xlsx
  const match = disposition.match(/filename=([^;]+)/i) || disposition.match(/filename\*=UTF-8''([^;]+)/i)
  if (match && match[1]) {
    // 解码文件名（处理中文乱码）并去除引号
    return decodeURIComponent(match[1].replace(/["']/g, ''))
  }
  return null
}

// 分页查询月度明细
const pageList = async () => {
  tableListData.value = []
  listLoading.value = true
  
  try {
    const params: UserScoreListReqVO = {
      userId: queryParams.userId,
      beginMonth: queryParams.beginMonth,
      endMonth: queryParams.endMonth,
      pageNo: queryParams.pageNo,
      pageSize: queryParams.pageSize
    }
    
    const res = await userScoreApi.getUserScoreList(params)
    if (res.code === 200 && res.data) { // 增加res.data判空，避免报错
      tableListData.value = res.data.list || []
      pageData.total = res.data.total || 0
    } else {
      ElMessage.warning('暂无相关明细数据')
    }
  } catch (error) {
    console.error('月度明细查询失败:', error)
    ElMessage.error('查询失败，请稍后重试')
  } finally {
    listLoading.value = false
  }
}

// 导出月度明细Excel
const exportExcel = async () => {
  exportLoading.value = true
  try {
    // 构造导出参数（不含分页，导出全部符合条件数据）
    const params: UserScoreListReqVO = {
      userId: queryParams.userId,
      beginMonth: queryParams.beginMonth,
      endMonth: queryParams.endMonth
    }

    // 调用导出接口，指定响应类型为blob（接收文件流）
    const response = await userScoreApi.exportUserScoreList(params, {
      responseType: 'blob'
    })

    // 处理文件下载逻辑
    if (response instanceof Blob) {
      // 创建Excel格式的Blob对象
      const blob = new Blob([response], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8'
      })
      const url = window.URL.createObjectURL(blob)

      // 创建下载链接
      const link = document.createElement('a')
      link.href = url
      
      // 提取文件名（优先用后端返回的文件名，否则用默认名）
      const username = search.row.userName || '未知用户'
      const filename = getFilenameFromResponse(response) || `${username}_积分月度明细.xlsx`
      link.download = filename

      // 触发下载并清理资源
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      ElMessage.success('导出成功')
    } else {
      ElMessage.success('导出请求已发送')
    }
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败，请稍后重试')
  } finally {
    exportLoading.value = false
  }
}

// 打开详情抽屉
const open = (data: { row: Partial<UserScoreListRespVO & { userId: string }>, monthRange: string[] }) => {
  dialogVisible.value = true
  search.row = data.row || {}
  search.monthRange = data.monthRange || []
  
  // 初始化查询参数
  queryParams.userId = data.row?.userId || ''
  queryParams.beginMonth = data.monthRange?.[0]
  queryParams.endMonth = data.monthRange?.[1]
  queryParams.pageNo = 1 // 重置为第一页
  
  // 触发分页查询
  pageList()
}

// 关闭抽屉（重置状态）
const handleClose = () => {
  dialogVisible.value = false
  // 重置搜索参数
  search.row = {}
  search.monthRange = []
  // 重置列表数据
  tableListData.value = []
  pageData.total = 0
  // 重置查询参数
  queryParams.userId = ''
  queryParams.beginMonth = undefined
  queryParams.endMonth = undefined
  queryParams.pageNo = 1
}

// 暴露open方法给父组件调用
defineExpose({
  open
})
</script>

<style scoped>
.drawer-content {
  padding: 0px 40px;
}

.drawer-content .group-name {
  color: #A8ABB2;
  font-size: 14px;
}

.drawer-content .group-warp {
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid #f5f5f5;
}

.drawer-content .group-warp:last-child {
  padding-bottom: 0px;
  margin-bottom: 0px;
  border-bottom: none;
}

.drawer-content .group-container {
  padding: 10px 15px;
  background-color: #fafafa;
  border-radius: 8px;
}

.table-content {
  position: relative;
}

.b-white {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
}

.btn-icon {
  margin-right: 4px;
}

.mt16 {
  margin-top: 16px;
}

.tr {
  text-align: right;
}

/* 优化描述列表样式 */
.el-descriptions {
  font-size: 14px;
}

.el-descriptions-item__label {
  font-weight: 500;
  color: #666;
}
</style>