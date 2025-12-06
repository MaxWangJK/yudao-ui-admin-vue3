<template>
  <div class="manage-container">
    <!-- 搜索栏区域 -->
    <div class="search-container">
      <el-form :model="search" ref="searchForm" inline label-width="60px" size="small">
        <el-form-item label="标题">
          <el-input 
            v-model="search.title" 
            :maxlength="50" 
            placeholder="请输入" 
            clearable 
            style="width: 180px;"
          />
        </el-form-item>
        <el-form-item label="事项">
          <el-select 
            v-model="search.reasonId" 
            filterable 
            placeholder="请选择..." 
            clearable 
            style="width: 150px;"
          >
            <el-option
              v-for="item in enums['REWARDS_PUNISH_REASON']"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select 
            v-model="search.type" 
            filterable 
            placeholder="请选择..." 
            clearable 
            style="width: 150px;"
          >
            <el-option
              v-for="(item, index) in integralRuleTypeEnum"
              :key="index"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="ep:search" size="small" @click="searchFun">查询</el-button>
          <el-button icon="ep:refresh" size="small" @click="reset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格操作栏 + 表格区域 -->
    <div class="table-wrapper">
      <!-- 操作按钮 -->
      <div class="table-toolbar">
        <el-button type="primary" icon="ep:plus" size="small" @click="add">新建</el-button>
      </div>

      <!-- 表格 -->
      <el-table 
        :data="tableListData"
        v-loading="listLoading"
        border
        size="small"
        :header-cell-style="{ background: '#f8f9fa', color: '#333', fontWeight: '500' }"
        style="width: 100%;"
      >
        <template #empty>
          <el-empty description="暂无数据" />
        </template>
        
        <el-table-column 
          prop="title" 
          label="标题" 
          min-width="180" 
          show-overflow-tooltip
        />
        <el-table-column 
          label="事项" 
          min-width="120" 
          show-overflow-tooltip
        >
          <template #default="{ row }">
            {{ getReasonName(row.reasonId) || '-' }}
          </template>
        </el-table-column>
        <el-table-column 
          label="规则类型" 
          min-width="100" 
          show-overflow-tooltip
        >
          <template #default="{ row }">
            {{ filterIntegralRuleTypeValue(row.type) }}
          </template>
        </el-table-column>
        
        <!-- 操作列：使用 link 类型 + 图标 -->
        <el-table-column 
          label="操作" 
          width="150"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <div class="operation-btn-group">
              <!-- 编辑按钮 -->
              <el-button 
                type="primary" 
                link 
                size="small" 
                @click="edit(row)"
                title="编辑"
              >
                <el-icon><Edit /></el-icon>
              </el-button>
              <!-- 删除按钮 -->
              <el-button 
                type="danger" 
                link 
                size="small" 
                @click="deleteRow(row)"
                title="删除"
              >
                <el-icon><Delete /></el-icon>
              </el-button>
              <!-- 查看按钮 -->
              <el-button 
                type="info" 
                link 
                size="small" 
                @click="view(row)"
                title="查看"
              >
                <el-icon><View /></el-icon>
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination 
          class="pagination"
          @size-change="handleSizeChange" 
          @current-change="pageList"
          :current-page="pageData.pageNum"
          :page-size="pageData.pageSize" 
          :page-sizes="[10, 20, 50]"
          :total="pageData.total"
          layout="total, sizes, prev, pager, next, jumper"
          background
          size="small"
        />
      </div>
    </div>

    <!-- 弹窗组件 -->
    <AddRule 
      v-model="open"
      :optType="optType" 
      :viewData="viewData"
      @handle-close="onRuleClose"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import AddRule from './addRule.vue'
import { Edit, Delete, View } from '@element-plus/icons-vue'
import { getIntegralRulePage, deleteIntegralRule } from '@/api/submit/systemConfig/ruleManage'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { IntegralRule } from '@/api/submit/systemConfig/ruleManage/types'
import { useRewardsPunishReasonStore } from '@/store/modules/rewardsPunishReason'

// 组件状态
const searchForm = ref()
const listLoading = ref(false)

// 弹窗状态
const open = ref(false)
const optType = ref('add')
const viewData = ref<IntegralRule>({})

// 获取奖惩原因store实例
const rewardsPunishReasonStore = useRewardsPunishReasonStore()

// 从store获取奖惩原因列表
const rewardsPunishReasonList = computed(() => 
  rewardsPunishReasonStore.getRewardsPunishReasonList
)

// 搜索条件
const search = reactive({
  title: '',
  reasonId: '',
  type: '',
})

// 分页数据
const pageData = reactive({
  total: 0,
  pages: 1,
  pageNum: 1,
  pageSize: 10
})

// 表格数据
const tableListData = ref<IntegralRule[]>([])

// 枚举数据 - 从rewardsPunishReasonStore获取
const enums = reactive({
  REWARDS_PUNISH_REASON: rewardsPunishReasonList.value
})

// 规则类型枚举
const integralRuleTypeEnum = [
  {code: 'FIXED_VALUE', name: '固定分值'},
  {code: 'MANUAL_VALUE', name: '手工分值'},
  {code: 'CALC_VALUE', name: '动态计算分值'},
  {code: 'CHOOSE_VALUE', name: '选择分值'}
]

// 根据 reasonId 获取事项名称
const getReasonName = (reasonId: string) => {
  if (!reasonId) return ''
  const reasonItem = enums.REWARDS_PUNISH_REASON.find(item => item.id === reasonId)
  return reasonItem?.name || ''
}

// 过滤规则类型显示值
const filterIntegralRuleTypeValue = (value: string) => {
  if (!value) return '-'
  const item = integralRuleTypeEnum.find(item => item.code === value)
  return item?.name || value
}

// 查询
const searchFun = () => {
  pageData.pageNum = 1
  pageList()
}

// 重置
const reset = () => {
  Object.assign(search, {
    title: '',
    reasonId: '',
    type: '',
  })
  pageData.pageNum = 1
  pageList()
}

// 分页大小变化
const handleSizeChange = (val: number) => {
  pageData.pageSize = val
  pageData.pageNum = 1
  pageList()
}

// 组件挂载时确保奖惩原因数据加载完成
onMounted(async () => {
  if (!rewardsPunishReasonStore.getIsSetRewardsPunishReason) {
    await rewardsPunishReasonStore.setRewardsPunishReasonAction()
  }
  await pageList()
})

// 获取列表数据
const pageList = async (pageNum?: number) => {
  if (pageNum !== undefined) {
    pageData.pageNum = pageNum
  }
  
  tableListData.value = []
  listLoading.value = true
  
  try {
    const response = await getIntegralRulePage({
      ...search,
      pageNo: pageData.pageNum,
      pageSize: pageData.pageSize,
    })
    
    if (response) {
      tableListData.value = response.list || []
      pageData.total = response.total || 0
      pageData.pages = Math.ceil(pageData.total / pageData.pageSize) || 1
    } else {
      ElMessage.error('获取数据失败')
    }
  } catch (error) {
    console.error('获取列表失败:', error)
    ElMessage.error('网络错误，请稍后重试')
  } finally {
    listLoading.value = false
  }
}

// 新增
const add = () => {
  optType.value = 'add'
  viewData.value = {}
  open.value = true
}

// 查看
const view = (row: IntegralRule) => {
  optType.value = 'view'
  viewData.value = { ...row }
  open.value = true
}

// 编辑
const edit = (row: IntegralRule) => {
  optType.value = 'edit'
  viewData.value = { ...row }
  open.value = true
}

// 删除
const deleteRow = async (row: IntegralRule) => {
  try {
    await ElMessageBox.confirm('确定删除该规则数据吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
    
    await deleteIntegralRule(row.id!)
    ElMessage.success('删除成功')
    pageList()
  } catch (error) {
    // 用户取消删除
  }
}

// 弹窗关闭后的回调函数
const onRuleClose = (refresh = false) => {
  if (refresh) {
    pageList(pageData.pageNum)
  }
}
</script>

<style lang="scss" scoped>
.manage-container {
  min-height: calc(100vh - 60px);
  background: #fff;
  padding: 15px;
}

/* 搜索栏样式 */
.search-container {
  background: #fff;
  padding: 10px 15px;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 15px;
}

/* 表格区域样式 */
.table-wrapper {
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 500px;
}

/* 表格操作栏 */
.table-toolbar {
  padding: 10px 15px;
  border-bottom: 1px solid #f1f1f1;
}

/* 表格样式 */
:deep(.el-table) {
  --el-table-row-hover-bg-color: #f8f9fa;
  --el-table-border-color: #e6e6e6;
  flex: 1;
  
  .el-table__body tr {
    height: 40px;
  }
  .el-table__header th {
    height: 40px;
    padding: 0 8px;
  }
  .el-table__body td {
    padding: 0 8px;
  }
}

/* 操作按钮组样式 */
.operation-btn-group {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  
  /* 确保链接按钮没有背景 */
  :deep(.el-button--link) {
    background: transparent;
    border: none;
    padding: 4px 6px;
    min-height: auto;
    
    .el-icon {
      font-size: 16px;
    }
  }
}

/* 分页容器 */
.pagination-container {
  padding: 15px;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid #f1f1f1;
  background: #fafafa;
}

/* 分页样式 */
.pagination {
  margin: 0;
}
</style>