<template>
  <div class="app-container">
    <!-- 筛选区域 -->
    <div class="filter-container">
      <el-card shadow="never">
        <el-form :inline="true" :model="queryParams" class="demo-form-inline">
          <el-form-item label="部门">
            <el-select 
              v-model="queryParams.orgId" 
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

          <el-form-item label="用户名">
            <el-input 
              v-model="queryParams.userName" 
              placeholder="请输入" 
              clearable 
              style="width: 200px" 
            />
          </el-form-item>

          <el-form-item label="月份范围">
            <el-date-picker
              v-model="monthRange"
              type="monthrange"
              range-separator="至"
              start-placeholder="开始月份"
              end-placeholder="结束月份"
              format="YYYY-MM"
              value-format="YYYY-MM"
              style="width: 250px"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleQuery" :loading="listLoading">
              <el-icon class="table-opera-icon"><Search /></el-icon>
              查询
            </el-button>
            <el-button @click="resetQuery">
              <el-icon class="table-opera-icon"><RefreshLeft /></el-icon>
              重置
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <!-- 操作区域 -->
    <div class="table-header">
      <el-button type="primary" size="small" @click="handleExport" :loading="exportLoading">
        <el-icon class="table-opera-icon"><Download /></el-icon>
        导出
      </el-button>
      <el-button type="primary" size="small" @click="syncUser" :loading="syncLoading">
        <el-icon class="table-opera-icon"><Refresh /></el-icon>
        同步数据
      </el-button>
    </div>

    <!-- 表格区域 -->
    <div class="table-container">
      <el-card shadow="never">
        <el-table
          v-loading="listLoading"
          :data="tableListData"
          :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          stripe
          style="width: 100%"
        >
          <template #empty>
            <el-empty description="暂无数据" :image-size="200">
              <el-button type="primary" @click="handleQuery">刷新数据</el-button>
            </el-empty>
          </template>
          <el-table-column show-overflow-tooltip label="排名" prop="ranking" min-width="80" align="center" />
          <el-table-column show-overflow-tooltip label="部门" prop="deptName" min-width="120" align="center" />
          <el-table-column show-overflow-tooltip label="用户名" prop="userName" min-width="120" align="center" />
          <el-table-column show-overflow-tooltip label="积分" prop="score" min-width="100" align="center" />

          <el-table-column 
            label="操作" 
            min-width="100" 
            align="center" 
            fixed="right"
          >
            <template #default="{row}">
              <span class="table-opera-item" @click="view(row)" :title="'详情'">
                <el-icon class="table-opera-icon"><View /></el-icon>
              </span>
            </template>
          </el-table-column>
        </el-table>

        <pagination
          v-show="pageData.total > 0"
          :total="pageData.total"
          v-model:page="queryParams.pageNo"
          v-model:limit="queryParams.pageSize"
          @pagination="handleQuery"
        />
      </el-card>
    </div>

    <user-score-detail ref="userScoreDetail" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, RefreshLeft, Download, Refresh, View } from '@element-plus/icons-vue'
import { useDeptStore } from '@/store/modules/dept'
import Pagination from '@/components/Pagination/index.vue'
import UserScoreDetail from './userScoreDetail.vue'
import { userScoreApi } from '@/api/submit/userScore'
import type { UserScoreListReqVO, UserScoreListRespVO } from '@/api/submit/userScore/types'

// Store
const deptStore = useDeptStore()

// 部门列表
const deptOptions = computed(() => deptStore.getDeptList)

// 搜索参数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  deptName: '',
  orgId: '',
  userName: '',
  beginMonth: undefined,
  endMonth: undefined
})

// 月份范围
const monthRange = ref<string[] | null>(null)

// 列表数据
const tableListData = ref<UserScoreListRespVO[]>([])
const listLoading = ref(false)
const syncLoading = ref(false)
const exportLoading = ref(false) // 导出加载状态（和其他页面一致）

// 分页数据
const pageData = reactive({
  total: 0
})

// 组件引用
const userScoreDetail = ref()

// 页面加载时获取数据
onMounted(() => {
  handleQuery()
})

// 同步用户数据
const syncUser = async () => {
  syncLoading.value = true
  try {
    await userScoreApi.syncUserScore()
    ElMessage.success('用户数据同步成功')
    handleQuery()
  } catch (error) {
    ElMessage.error('同步失败，请稍后重试')
  } finally {
    syncLoading.value = false
  }
}

// 查询
const handleQuery = async () => {
  // 设置月份范围参数
  if (monthRange.value && monthRange.value.length === 2) {
    queryParams.beginMonth = monthRange.value[0]
    queryParams.endMonth = monthRange.value[1]
  } else {
    queryParams.beginMonth = undefined
    queryParams.endMonth = undefined
  }
  
  tableListData.value = []
  listLoading.value = true
  
  try {
    // 转换查询参数
    const params: UserScoreListReqVO = {
      userName: queryParams.userName,
      deptName: queryParams.deptName,
      orgId: queryParams.orgId,
      beginMonth: queryParams.beginMonth,
      endMonth: queryParams.endMonth,
      pageNo: queryParams.pageNo,
      pageSize: queryParams.pageSize
    }
    
    const res = await userScoreApi.getUserScoreStatic(params)

    // 前端计算排名（接口无ranking字段）
    const rankedList = res.list.map((item: any, index: number) => ({
      ...item,
      ranking: index + 1
    }))
    tableListData.value = rankedList
    pageData.total = res.total

  } catch (error) {
    ElMessage.error('查询失败，请稍后重试')
  } finally {
    listLoading.value = false
  }
}

// 重置
const resetQuery = () => {
  queryParams.deptName = ''
  queryParams.orgId = ''
  queryParams.userName = ''
  queryParams.beginMonth = undefined
  queryParams.endMonth = undefined
  monthRange.value = null
  queryParams.pageNo = 1
  queryParams.pageSize = 10
  handleQuery()
}

// 从响应头提取文件名（和其他页面逻辑一致）
const getFilenameFromResponse = (response: any) => {
  // 适配不同响应头格式（content-disposition 可能是小写）
  const disposition = response.headers?.['content-disposition'] || response.headers?.['Content-Disposition']
  if (!disposition) return null
  
  // 匹配文件名（兼容 "filename=xxx.xlsx" 或 "filename*=UTF-8''xxx.xlsx" 格式）
  const match = disposition.match(/filename=([^;]+)/i) || disposition.match(/filename\*=UTF-8''([^;]+)/i)
  if (match && match[1]) {
    return decodeURIComponent(match[1].replace(/["']/g, '')) // 解码并去除引号
  }
  return null
}

// 导出（完全按照其他页面样式修改）
const handleExport = async () => {
  exportLoading.value = true
  try {
    // 构造导出参数（无需分页，导出全部符合条件数据）
    const exportParams: UserScoreListReqVO = {
      userName: queryParams.userName,
      deptName: queryParams.deptName,
      orgId: queryParams.orgId,
      beginMonth: queryParams.beginMonth,
      endMonth: queryParams.endMonth
    }

    // 调用导出接口（传递 responseType: 'blob' 配置）
    const response = await userScoreApi.exportUserScoreStatic(exportParams, {
      responseType: 'blob'
    })
    
    // 处理文件下载（和其他页面逻辑完全一致）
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
      const filename = getFilenameFromResponse(response) || `用户积分排名.xlsx`
      link.download = filename
      
      // 触发下载
      document.body.appendChild(link)
      link.click()
      
      // 清理资源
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

// 查看详情
const view = (row: UserScoreListRespVO) => {
  userScoreDetail.value.open({
    monthRange: monthRange.value || [],
    row
  })
}
</script>

<style scoped>
.app-container {
  min-height: 800px;
  background: #fff;
}

.filter-container {
  margin-bottom: 20px;
}

.table-header {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 20px;
}

.table-container {
  margin-top: 20px;
}

.table-opera-icon {
  margin-right: 4px;
}

.table-opera-item {
  cursor: pointer;
  color: #409eff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.table-opera-item:hover {
  color: #66b1ff;
}

.manage-container {
  min-height: 800px;
  background: #fff;
}

.manage-container .wrap {
  padding: 10px 10px;
  width: calc(100% - 30px);
}

.manage-container .wrap .top {
  background: #fff;
  padding: 30px 10px 0;
}

.manage-container .wrap .table-content {
  background: #fff;
  margin-top: 20px;
  padding: 10px 20px;
  padding-right: 10px;
}

.manage-container .line {
  height: 10px;
  background: #f0f2f5;
  padding-right: 10px;
}

.manage-container .operas-btns {
  display: flex;
}
</style>