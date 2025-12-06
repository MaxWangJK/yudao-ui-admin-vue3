<template>
  <div class="app-container">
    <!-- 筛选区域 -->
    <div class="filter-container">
      <el-card shadow="never">
        <el-form :inline="true" :model="queryParams" class="demo-form-inline">
          <el-form-item label="标题">
            <el-input 
              v-model="queryParams.title" 
              placeholder="请输入" 
              clearable 
              style="width: 200px" 
            />
          </el-form-item>
          <el-form-item label="部门">
            <el-select 
              v-model="queryParams.deptId" 
              placeholder="请选择" 
              clearable 
              style="width: 200px"
            >
              <el-option
                v-for="dept in deptOptions"
                :key="dept.id"
                :label="dept.name"
                :value="dept.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="涉事人">
            <el-input 
              v-model="queryParams.personName" 
              placeholder="请输入" 
              clearable 
              style="width: 200px" 
            />
          </el-form-item>
          <el-form-item label="事项">
            <el-select 
              v-model="queryParams.reasonId" 
              placeholder="请选择" 
              clearable 
              style="width: 200px"
            >
              <el-option
                v-for="item in reportTypeOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select 
              v-model="queryParams.status" 
              placeholder="请选择" 
              clearable 
              style="width: 200px"
            >
              <el-option
                v-for="item in enumsType.reportStatus"
                :key="item.value"
                :label="item.text"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="填报时间">
            <el-date-picker
              v-model="createTimeRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleQuery" :loading="loading">
              查询
            </el-button>
            <el-button @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <!-- 表格区域 -->
    <div class="table-container">
      <el-card shadow="never">
        <div class="table-header">
          <el-button type="primary" @click="handleAdd">
            新增
          </el-button>
          <el-button @click="handleExport" :loading="exportLoading">
            导出
          </el-button>
        </div>

        <el-table
          v-loading="loading"
          :data="reportList"
          :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          stripe
          style="width: 100%"
        >
          <el-table-column 
            label="标题" 
            prop="title" 
            min-width="200" 
            align="center" 
            show-overflow-tooltip 
          />
          <el-table-column 
            label="部门" 
            prop="deptName" 
            min-width="120" 
            align="center" 
          />
          <el-table-column 
            label="涉事人" 
            prop="personName" 
            min-width="120" 
            align="center" 
          />
          <el-table-column label="事项" min-width="120" align="center">
            <template #default="{ row }">
              {{ row.reportTypeName || row.reason?.name || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="分值" min-width="80" align="center">
            <template #default="scope">
              {{ scope.row.userIntegralRecords?.[0]?.score || '-' }}
            </template>
          </el-table-column>
          <el-table-column 
            label="备注" 
            prop="remark" 
            min-width="250" 
            align="center" 
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ scope.row.remark || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="填报时间" min-width="160" align="center">
            <template #default="scope">
              {{ formatDisplayTime(scope.row.fillingTime) }}
            </template>
          </el-table-column>
          <el-table-column label="状态" min-width="100" align="center">
            <template #default="scope">
              <el-tag :type="getStatusTagType(scope.row.status)">
                {{ getStatusText(scope.row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column 
            label="审批人" 
            prop="approverName" 
            min-width="120" 
            align="center" 
          />
          <el-table-column 
            label="审批时间" 
            prop="approveTime" 
            min-width="160" 
            align="center" 
          />
          <el-table-column 
            label="操作" 
            min-width="120" 
            align="center" 
            fixed="right"
          >
            <template #default="scope">
              <span class="table-opera-item" @click="handleView(scope.row)" :title="'查看'">
                <el-icon class="table-opera-icon"><View /></el-icon>
              </span>
              <span v-if="scope.row.status === 1 || scope.row.status === 'STAGING'" class="table-opera-item ml10" @click="handleEdit(scope.row)" :title="'编辑'">
                <el-icon class="table-opera-icon"><Edit /></el-icon>
              </span>
              <span v-if="scope.row.status === 1 || scope.row.status === 'STAGING'" class="table-opera-item ml10" @click="handleCommit(scope.row.id)" :title="'提交'">
                <el-icon class="table-opera-icon" :class="{ 'loading-icon': commitLoading === scope.row.id }">
                  <UploadFilled /></el-icon>
              </span>
              <span v-if="scope.row.status === 1 || scope.row.status === 'STAGING'" class="table-opera-item ml10" @click="handleDelete(scope.row.id)" :title="'删除'">
                <el-icon class="table-opera-icon delete-icon"><Delete /></el-icon>
              </span>
            </template>
          </el-table-column>
        </el-table>

        <!-- 空状态 -->
        <template v-if="!loading && reportList.length === 0">
          <el-empty description="暂无上报数据" :image-size="200">
            <el-button type="primary" @click="handleAdd">新增上报</el-button>
          </el-empty>
        </template>

        <pagination
          v-show="total > 0"
          :total="total"
          v-model:page="queryParams.pageNo"
          v-model:limit="queryParams.pageSize"
          @pagination="getList"
        />
      </el-card>
    </div>

    <!-- 引入新增/编辑弹窗组件 -->
    <AddReport
      v-model:dialogVisible="dialogVisible"
      :optType="optType"
      :formData="formData"
      @success="handleAddEditSuccess"
    />

    <!-- 查看详情组件 -->
    <DetailComponent
      v-model:visible="detailDialogVisible"
      :report-id="selectedReportId"
      @refresh="getList"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, computed, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { View, Edit, UploadFilled, Delete } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'
import DetailComponent from '../common/detail.vue'
import { useRewardsPunishReasonStore } from '@/store/modules/rewardsPunishReason'
import { useDeptStore } from '@/store/modules/dept'
import Pagination from '@/components/Pagination/index.vue'
import AddReport from './add-report.vue'
import type { MyReportDTO, QueryParams } from '@/api/submit/myReporting/types'
import { getMyReportPage, deleteMyReport, exportMyReport, commitMyReport } from '@/api/submit/myReporting'
import { getMyReportDetail } from '@/api/submit/common/common'
import { enumsType } from '@/store/static'

// Store
const rewardsPunishReasonStore = useRewardsPunishReasonStore()
const deptStore = useDeptStore()

// Router
const route = useRoute()

// 计算属性
const deptOptions = computed(() => deptStore.getDeptList)

// 响应式数据
const reportList = ref<MyReportDTO[]>([])
const reportTypeOptions = ref<any[]>([])
const total = ref<number>(0)
const loading = ref<boolean>(true)
const exportLoading = ref<boolean>(false)
const commitLoading = ref<string>('')

const createTimeRange = ref<string[] | null>(null)
const dialogVisible = ref<boolean>(false)
const detailDialogVisible = ref<boolean>(false)
const selectedReportId = ref<string>('')
const optType = ref<'add' | 'edit'>('add')
const formData = ref<MyReportDTO>({
  id: '',
  title: '',
  deptId: '',
  deptName: '',
  reasonId: '',
  reportTypeName: '',
  personName: '',
  content: '',
  remark: '',
  imageUrls: [],
  status: 1,
  approverId: '',
  approverName: '',
  approveTime: '',
  approveComment: '',
  createBy: '',
  createTime: '',
  userIntegralRecords: [],
  comments: []
})

// 查询参数 - 搜索时使用 reasonId
const queryParams = reactive<QueryParams>({
  pageNo: 1,
  pageSize: 10,
  title: '',
  deptId: '',
  personName: '',
  reasonId: '', // 搜索时使用 reasonId
  status: '',
  startTime: undefined,
  endTime: undefined,
  isOwnReport: true
})

// 工具函数
const getStatusTagType = (status: string | number) => {
  const typeMap: Record<string | number, string> = {
    'STAGING': 'warning', 1: 'warning',
    'AUDIT': 'primary', 2: 'primary', 
    'APPROVED': 'success', 3: 'success',
    'REVIEW_FAILED': 'danger', 4: 'danger'
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status: string | number) => {
  const statusItem = enumsType.reportStatus.find(item => item.value === status)
  return statusItem ? statusItem.text : '未知状态'
}

const formatDateTime = (dateTime: string | undefined) => {
  if (!dateTime) return ''
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

const formatDisplayTime = (time: string | undefined) => {
  return time ? formatDateTime(time) : '-' 
}

// 初始化
onMounted(async () => {
  await initData()
})

// 初始化数据
const initData = async () => {
  try {
    // 并行加载数据
    await Promise.all([
      !rewardsPunishReasonStore.getIsSetRewardsPunishReason ? rewardsPunishReasonStore.setRewardsPunishReasonAction() : Promise.resolve(),
      !deptStore.getIsSetDept ? deptStore.setDeptInfoAction() : Promise.resolve()
    ])
    
    // 加载事项类型
    reportTypeOptions.value = rewardsPunishReasonStore.getRewardsPunishReasonList
    
    await getList()
  } catch (error) {
    console.error('初始化数据失败:', error)
    ElMessage.error('初始化数据失败')
  }
}

// 处理新增/编辑成功回调
const handleAddEditSuccess = () => {
  getList()
}

// 获取列表
const getList = async () => {
  loading.value = true
  try {
    const response = await getMyReportPage(queryParams)
    reportList.value = response.list || []
    total.value = response.total || 0
  } catch (error) {
    console.error('获取列表失败:', error)
    ElMessage.error('获取列表失败')
  } finally {
    loading.value = false
  }
}

// 查询
const handleQuery = () => {
  queryParams.pageNo = 1
  
  // 处理填报时间范围
  if (createTimeRange.value && createTimeRange.value.length === 2) {
    queryParams.startTime = createTimeRange.value[0] + 'T00:00:00'
    queryParams.endTime = createTimeRange.value[1] + 'T23:59:59'
  } else {
    queryParams.startTime = undefined
    queryParams.endTime = undefined
  }
  
  getList()
}

// 重置查询
const resetQuery = () => {
  Object.assign(queryParams, {
    pageNo: 1,
    pageSize: 10,
    title: '',
    deptId: '',
    personName: '',
    reasonId: '', // 重置 reasonId
    status: '',
    startTime: undefined,
    endTime: undefined,
    isOwnReport: true
  })
  
  createTimeRange.value = null
  getList()
}

// 新增
const handleAdd = () => {
  optType.value = 'add'
  // 重置formData为初始值
  formData.value = {
    id: '',
    title: '',
    deptId: '',
    deptName: '',
    reasonId: '',
    reportTypeName: '',
    personName: '',
    content: '',
    remark: '',
    imageUrls: [],
    status: 1,
    approverId: '',
    approverName: '',
    approveTime: '',
    approveComment: '',
    createBy: '',
    createTime: '',
    userIntegralRecords: [],
    comments: []
  }
  dialogVisible.value = true
}

// 修改
const handleEdit = async (row: MyReportDTO) => {
  try {
    // 获取完整的详情数据，包括comments字段
    const response = await getMyReportDetail(row.id)
    optType.value = 'edit'
    formData.value = response
    dialogVisible.value = true
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('获取详情失败')
  }
}

// 查看详情
const handleView = (row: MyReportDTO) => {
  selectedReportId.value = row.id
  detailDialogVisible.value = true
}

// 监听路由变化，当路由发生变化时关闭抽屉
watch(
  [() => route.path, () => route.fullPath],
  () => {
    detailDialogVisible.value = false
  },
  { immediate: true }
)

// 删除
const handleDelete = async (id: string) => {
  try {
    await ElMessageBox.confirm('确定删除该上报记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await deleteMyReport(id)
    ElMessage.success('删除成功')
    getList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error('删除失败')
    }
  }
}

// 提交上报
const handleCommit = async (id: string) => {
  try {
    await ElMessageBox.confirm('确定提交该上报记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    commitLoading.value = id
    await commitMyReport(id)
    ElMessage.success('提交成功')
    getList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('提交失败:', error)
      ElMessage.error('提交失败')
    }
  } finally {
    commitLoading.value = ''
  }
}

// 导出
// 导出
const handleExport = async () => {
  exportLoading.value = true
  try {
    const response = await exportMyReport(queryParams)
    
    // 处理文件下载
    if (response instanceof Blob) {
      // 创建Blob URL
      const blob = new Blob([response], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8' 
      })
      const url = window.URL.createObjectURL(blob)
      
      // 创建下载链接
      const link = document.createElement('a')
      link.href = url
      
      // 从响应头获取文件名，或者使用默认文件名
      const filename = getFilenameFromResponse(response) || `上报数据.xlsx`
      link.download = filename
      
      // 触发下载
      document.body.appendChild(link)
      link.click()
      
      // 清理
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      ElMessage.success('导出成功')
    } else {
      ElMessage.success('导出请求已发送')
    }
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
  } finally {
    exportLoading.value = false
  }
}

// 从响应中获取文件名
const getFilenameFromResponse = (response: any) => {
  try {
    // 如果是Response对象，从headers中获取
    if (response.headers) {
      const contentDisposition = response.headers.get('content-disposition')
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/i)
        if (filenameMatch && filenameMatch[1]) {
          return decodeURIComponent(filenameMatch[1])
        }
      }
    }
  } catch (e) {
    console.warn('获取文件名失败:', e)
  }
  return null
}
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.filter-container {
  margin-bottom: 20px;
}

.table-container {
  margin-top: 20px;
}

.table-header {
  margin-bottom: 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
}

:deep(.el-card) {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

:deep(.el-card__body) {
  padding: 20px;
}

:deep(.el-table) {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

:deep(.el-table th) {
  background-color: #f5f7fa;
  font-weight: 600;
}

:deep(.el-table--striped .el-table__body tr.el-table__row--striped td) {
  background-color: #fafafa;
}

:deep(.el-form-item__label) {
  font-weight: 500;
  color: #606266;
}

.dialog-footer {
  text-align: center;
  padding-top: 10px;
  border-top: 1px solid #e4e7ed;
}

.image-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.comments-container {
  max-height: 200px;
  overflow-y: auto;
}

.comment-item {
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.comment-item:last-child {
  border-bottom: none;
}

.comment-content {
  margin-bottom: 4px;
  line-height: 1.4;
}

/* 操作列样式 */
.table-opera-item {
  cursor: pointer;
  color: #409eff;
  transition: color 0.3s;
  display: inline-block;
}

.table-opera-item:hover {
  color: #66b1ff;
}

.table-opera-icon {
  font-size: 18px;
  vertical-align: middle;
}

.ml10 {
  margin-left: 10px;
}

.delete-icon {
  color: #eb333d;
}

.delete-icon:hover {
  color: #f56c6c;
}

.loading-icon {
  animation: rotate 1s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>