<template>
  <div class="manage-container">
    <div class="wrap">
      <el-form
        class="wrap b-white top"
        :model="search"
        ref="searchForm"
        label-width="120px"
        label-position="right"
        size="default"
      >
        <el-row :gutter="24">
          <el-col :span="4">
            <el-form-item class="label1" label="月份">
              <el-date-picker
                v-model="search.yearMonth"
                type="month"
                placeholder="请选择..."
                value-format="YYYY-MM"
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item class="label1" label="工号">
              <el-input
                v-model="search.employeeId"
                :maxlength="20"
                auto-complete="off"
                placeholder="请输入"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item class="label1" label="手机号">
              <el-input
                v-model="search.mobileNo"
                :maxlength="30"
                auto-complete="off"
                placeholder="请输入"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item class="label1" label="姓名">
              <el-input
                v-model="search.employeeName"
                :maxlength="30"
                auto-complete="off"
                placeholder="请输入"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item class="label1" label="已发短信">
              <el-select v-model="search.msmSend" placeholder="请选择..." clearable>
                <el-option
                  v-for="(item, index) in yesOrNoList"
                  :key="index"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="4">
            <el-form-item class="label1" label="已签署">
              <el-select v-model="search.signed" placeholder="请选择..." clearable>
                <el-option
                  v-for="(item, index) in yesOrNoList"
                  :key="index"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="14" class="mt4">
            <el-button size="small" type="primary" @click="searchFun">
              <el-icon class="btn-icon">
                <Search />
              </el-icon>
              查询
            </el-button>
            <el-button size="small" type @click="reset">
              <el-icon class="btn-icon">
                <RefreshLeft />
              </el-icon>
              重置
            </el-button>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="line"></div>
    <div class="wrap">
      <div class="table-content">
        <div class="b-white">
          <el-button type="primary" size="small" @click="importData">
            <el-icon class="btn-icon">
              <UploadFilled />
            </el-icon>
            导入
          </el-button>
          <el-button 
            type="primary" 
            size="small" 
            class="ml10" 
            @click="batchSend"
            :disabled="!canBatchSend"
          >
            <el-icon class="btn-icon">
              <Message />
            </el-icon>
            批量发送
          </el-button>
        </div>
        <el-table
          border
          stripe
          size="default"
          ref="table"
          class="mt16"
          v-loading="listLoading"
          :data="tableListData"
          @selection-change="handleSelectionChange"
        >
          <template #empty>
            <el-empty description="暂无数据" />
          </template>
          <el-table-column type="selection" width="55" :selectable="isRowSelectable" />
          <el-table-column show-overflow-tooltip label="月份" prop="fullYearMonth" />
          <el-table-column show-overflow-tooltip label="工号" prop="employeeId" />
          <el-table-column
            show-overflow-tooltip
            label="手机号"
            prop="mobileNo"
            min-width="100px"
          />
          <el-table-column show-overflow-tooltip label="姓名" prop="employeeName" />
          <el-table-column show-overflow-tooltip label="工资" prop="salary" />
          <el-table-column show-overflow-tooltip label="出勤天数" prop="attendanceDays" />
          <el-table-column show-overflow-tooltip label="出勤工资" prop="attendanceSalary" />
          <el-table-column show-overflow-tooltip label="通讯费" prop="communicationFees" />
          <el-table-column show-overflow-tooltip label="加班费" prop="overtimePay" />
          <el-table-column show-overflow-tooltip label="岗位补贴" prop="jobSubsidies" />
          <el-table-column show-overflow-tooltip label="全勤奖" prop="fullAttendanceBonus" />
          <el-table-column show-overflow-tooltip label="扣餐费" prop="mealExpenses" />
          <el-table-column show-overflow-tooltip label="房补" prop="housingSupplement" />
          <el-table-column show-overflow-tooltip label="补发" prop="supplementFees" />
          <el-table-column show-overflow-tooltip label="扣保险" prop="insurancePremiumExpenses" />
          <el-table-column show-overflow-tooltip label="扣罚" prop="penaltyDeductionExpenses" />
          <el-table-column show-overflow-tooltip label="扣保证金" prop="marginExpenses" />
          <el-table-column show-overflow-tooltip label="退回保证金" prop="refundOfDeposit" />
          <el-table-column show-overflow-tooltip label="应发工资" prop="salariesPayable" />
          <el-table-column show-overflow-tooltip label="安排签署日期" prop="arrangeSigningDate" />
          <el-table-column show-overflow-tooltip label="发送时间" prop="msmSendTime" />
          <el-table-column show-overflow-tooltip label="签署时间" prop="signedTime" />
          <el-table-column fixed="right" label="操作">
              <template #default="{ row }">
                <span
                  class="my-primary"
                  @click="deleteRow(row)"
                  v-if="row.msmSend === 'N' && row.signed === 'N'"
                >
                  <el-icon class="table-opera-icon" title="删除">
                    <Delete color="#eb333d" />
                  </el-icon>
                </span>
                <span class="my-primary ml10" @click="handleSendMsm(row)" v-if="row.msmSend === 'N'">
                  <el-icon class="table-opera-icon" title="发送">
                    <Message />
                  </el-icon>
                </span>
                <span class="my-primary ml10" @click="view(row)">
                  <el-icon class="table-opera-icon" title="查看">
                    <View />
                  </el-icon>
                </span>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          class="mt16 tr"
          @size-change="handleSizeChange"
          :page-sizes="[10, 20, 50, 100, 200]"
          @current-change="pageList"
          :current-page="pageData.pageNum"
          :page-size="pageData.pageSize"
          :total="pageData.total"
          layout="->,total, sizes, prev, pager, next, jumper"
          :page-count="pageData.pages"
        />
      </div>
      <ImportPaySlip :optType="optType" :dialogVisible="dialogVisible" @handle-close="close" />
      <PaySlipDetail
        ref="paySlipDetail"
        :dialog-visible="detailDialogVisible"
        @update:dialog-visible="detailDialogVisible = $event"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, RefreshLeft, UploadFilled, Delete, Message, View } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
import ImportPaySlip from './import.vue'
import PaySlipDetail from './paySlipDetail.vue'
import { getPaySlipPage, deletePaySlip, sendMsm, batchSendMsm } from '@/api/submit/paySlip'
import { PaySlipDTO, QueryParams } from '@/api/submit/paySlip/types'

const { t: $t } = useI18n()

const searchForm = ref()
const table = ref()
const paySlipDetail = ref()

// 定义搜索条件类型
interface SearchParams {
  yearMonth: string;
  employeeId: string;
  employeeName: string;
  mobileNo: string;
  signed: string; // 前端使用字符串'Y'/'N'，后端接口需要布尔值
  msmSend: string; // 前端使用字符串'Y'/'N'，后端接口需要布尔值
  year: string;
  month: string;
}

const search = reactive<SearchParams>({
  yearMonth: '',
  employeeId: '',
  employeeName: '',
  mobileNo: '',
  signed: '',
  msmSend: '',
  year: '',
  month: ''
})

const listLoading = ref(false)
const tableListData = ref([])
const pageData = reactive({
  total: 0,
  pages: 1,
  pageNum: 1,
  pageSize: 10
})

const dialogVisible = ref(false)
const optType = ref('import')
const detailDialogVisible = ref(false)

// 选中的行数据
const selectionData = ref([])

// 判断是否可以批量发送
const canBatchSend = computed(() => {
  if (!selectionData.value || selectionData.value.length === 0) {
    return false
  }
  // 检查是否有未发送的记录
  return selectionData.value.some(item => item?.msmSend === 'N')
})

// 选择变化时的处理函数
const handleSelectionChange = (selection) => {
  selectionData.value = selection || []
}

// 批量发送
const batchSend = () => {
  if (!selectionData.value || selectionData.value.length === 0) {
    ElMessage.warning('请先选择要发送的数据')
    return
  }
  
  // 过滤出未发送的记录
  const unSendList = selectionData.value.filter(item => item?.msmSend === 'N')
  if (!unSendList || unSendList.length === 0) {
    ElMessage.warning('所选数据中没有未发送的记录')
    return
  }
  
  // 确认批量发送
  ElMessageBox.confirm('确定要批量发送选中的记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const ids = unSendList.map(item => item.id)
    batchSendMsm(ids).then(() => {
      ElMessage.success('批量发送成功')
      pageList() // 刷新列表
    }).catch(() => {
      ElMessage.error('批量发送失败')
    })
  }).catch(() => {
    // 用户取消操作
  })
}

const yesOrNoList = [
  { code: 'Y', name: '是' },
  { code: 'N', name: '否' }
]

onMounted(() => {
  pageList()
})

const searchFun = () => {
  pageData.pageNum = 1
  pageList()
}

const reset = () => {
  Object.assign(search, {
    yearMonth: '',
    employeeId: '',
    employeeName: '',
    mobileNo: '',
    signed: '',
    msmSend: ''
  })
  pageData.pageNum = 1
  pageList()
}

const pageList = () => {
  listLoading.value = true
  // 处理查询参数
  const query: QueryParams = {
    // 将页码和每页条数映射为接口需要的字段名
    pageNo: pageData.pageNum,
    pageSize: pageData.pageSize,
    // 提取工号、姓名、手机号
    employeeId: search.employeeId,
    employeeName: search.employeeName,
    mobileNo: search.mobileNo
  }
  
  // 将yearMonth拆分为year和month
  if (search.yearMonth) {
    const [year, month] = search.yearMonth.split('-')
    query.year = year
    query.month = month
  } else {
    // 如果没有选择yearMonth，使用单独的year和month字段
    query.year = search.year
    query.month = search.month
  }
  
  // 将signed直接传递为'Y'/'N'
  if (search.signed) {
    query.signed = search.signed
  }
  
  // 将msmSend直接传递为'Y'/'N'
  if (search.msmSend) {
    query.msmSend = search.msmSend
  }
  
  getPaySlipPage(query).then(res => {
    listLoading.value = false
    tableListData.value = res.list; // 列表字段是 list
    pageData.total = res.total; // total 是根节点的字段
    pageData.pages = Math.ceil(res.total / pageData.pageSize);
  }).catch(() => {
    listLoading.value = false
  })
}

const handleSizeChange = (size: number) => {
  pageData.pageSize = size
  pageData.pageNum = 1
  pageList()
}

const importData = () => {
  dialogVisible.value = true
}

const close = () => {
  dialogVisible.value = false
  pageList()
}

const deleteRow = (row: PaySlipDTO) => {
  ElMessageBox.confirm('确定要删除这条记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    deletePaySlip(row.id).then(() => {
      ElMessage.success('删除成功')
      pageList()
    }).catch(() => {
      ElMessage.error('删除失败')
    })
  }).catch(() => {})
}

const handleSendMsm = (row: PaySlipDTO) => {
  ElMessageBox.confirm('确定要发送短信吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    sendMsm(row.id).then(() => {
      ElMessage.success('发送成功')
      pageList()
    }).catch(() => {
      ElMessage.error('发送失败')
    })
  }).catch(() => {})
}

const view = (row: PaySlipDTO) => {
  paySlipDetail.value.setEntity(row)
  detailDialogVisible.value = true
}

// 判断行是否可以选择
const isRowSelectable = (row: PaySlipDTO) => {
  // 只有查看按钮可见的情况：
  // 1. msmSend为Y且signed为Y：删除和发送按钮都不可见
  // 2. msmSend为Y且signed为N：删除和发送按钮都不可见
  // 因此，当msmSend为Y时，只有查看按钮可见，禁止选择
  return row.msmSend !== 'Y'
}
</script>

<style lang="scss" scoped>
.manage-container {
  width: 100%;
  min-height: calc(100vh - 60px);
  background-color: #f5f7fa;
  padding: 20px;
  
  // 整体容器样式
  .wrap {
    margin-bottom: 20px;
  }
  
  // 分割线样式
  .line {
    height: 1px;
    background-color: #e8e8e8;
    margin-bottom: 20px;
  }
  
  // 卡片样式
  .table-content {
    .b-white {
      background-color: #fff;
      padding: 16px;
      border-radius: 4px;
      margin-bottom: 0;
    }
  }
  
  // 间距类
  .mt16 {
    margin-top: 16px;
  }
  
  .mt4 {
    margin-top: 4px;
  }
  
  .tr {
    text-align: right;
  }
  
  .ml10 {
    margin-left: 10px;
  }
  
  // 链接样式
  .my-primary {
    color: #409eff;
    cursor: pointer;
    &:hover {
      color: #66b1ff;
    }
  }
  
  // 按钮图标样式
  .btn-icon {
    margin-right: 4px;
  }
  
  // 表格操作图标样式
  .table-opera-icon {
    font-size: 18px;
  }
  
  // 表格样式优化
  .el-table {
    border-radius: 4px;
    
    // 优化表头样式
    th {
      background-color: #fafafa;
      font-weight: 500;
      text-align: center;
    }
    
    // 优化表格内容
    td {
      text-align: center;
    }
    
    // 优化表格行悬停效果
    .el-table__row {
      transition: background-color 0.2s ease;
      
      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
  
  // 分页器样式
  .el-pagination {
    margin-top: 20px;
    text-align: right;
  }
}
</style>