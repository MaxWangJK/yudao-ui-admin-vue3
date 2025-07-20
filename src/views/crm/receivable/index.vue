<template>
  
  

  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      ref="queryFormRef"
      :inline="true"
      :model="queryParams"
      class="-mb-15px"
      label-width="68px"
    >
      <el-form-item label="日期" prop="returnTime">
        <el-date-picker
          v-model="queryParams.returnTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="实际收付单位" prop="customerId" label-width="100px">
        <el-select
          v-model="queryParams.customerId"
          class="!w-240px"
          placeholder="请选择实际收付单位"
          filterable
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in customerList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="收支类型" prop="transactionType">
        <el-select
          v-model="queryParams.transactionType"
          class="!w-150px"
          clearable
          placeholder="请选择收支类型"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_RECEIVABLE_TRANSACTION_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
      <el-form-item label="收入类型" prop="type">
        <el-select
          v-model="queryParams.paymentType"
          class="!w-150px"
          clearable
          placeholder="请选择收入类型"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PAYMENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="支出类型" prop="type">
        <el-select
          v-model="queryParams.receivableType "
          class="!w-150px"
          clearable
          placeholder="请选择支出类型"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_RECEIVABLE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目名称" prop="projectId">
        <el-select
          v-model="queryParams.projectId"
          class="!w-240px"
          placeholder="请选择项目名称"
          filterable
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in projectList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="收付主体" prop="deptId">
        <el-select
          v-model="queryParams.deptId"
          class="!w-240px"
          placeholder="请选择收付主体"
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in deptList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="金额(元)">
        <el-input-number
          v-model="queryParams.priceMin"
          :precision="2"
          class="!w-110px mr-8px"
          :controls="false"
          placeholder="最小金额"
        />
        <span style="margin: 0 8px;">-</span>
        <el-input-number
          v-model="queryParams.priceMax"
          :precision="2"
          class="!w-110px"
          :controls="false"
          placeholder="最大金额"
        />
      </el-form-item>
      
      <el-form-item>
        <el-button @click="handleQuery">
          <Icon class="mr-5px" icon="ep:search" />
          搜索
        </el-button>
        <el-button @click="resetQuery">
          <Icon class="mr-5px" icon="ep:refresh" />
          重置
        </el-button>
        <el-button
          v-hasPermi="['crm:receivable:create']"
          plain
          type="primary"
          @click="openPaymentForm('create')"
        >
          <Icon class="mr-5px" icon="ep:plus" />
          新增
        </el-button>
        <el-button
          v-hasPermi="['crm:receivable:export']"
          :loading="exportLoading"
          plain
          type="success"
          @click="handleExport"
        >
          <Icon class="mr-5px" icon="ep:download" />
          导出
        </el-button>
        <el-button plain type="warning" @click="openSummaryForm">
          <Icon class="mr-5px" icon="ep:view" />
          查看汇总
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :show-overflow-tooltip="true" :stripe="true">
      <el-table-column
        :formatter="dateFormatter2"
        align="center"
        label="日期"
        prop="returnTime"
        width="150px"
      />
      
      <el-table-column align="center" label="实际收付单位" prop="customerName" min-width="350px">
        <template #default="scope">
          <el-link
            :underline="false"
            @click="openCustomerDetail(scope.row.customerId)"
          >
            {{ scope.row.customerName }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column
        align="center"
        label="收入金额(元)"
        prop="price"
        width="140"
      >
        <template #default="scope">
          <span v-if="scope.row.transactionType === 0">{{ erpPriceInputFormatter(scope.row.price) }}</span>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column
        align="center"
        label="支出金额(元)"
        prop="price"
        width="140"
      >
        <template #default="scope">
          <span v-if="scope.row.transactionType === 1">{{ erpPriceInputFormatter(scope.row.price) }}</span>
          <span v-else>-</span>
        </template>
      </el-table-column>

      <el-table-column align="center" label="收付主体" prop="name" min-width="350px">
        <template #default="scope">
           {{ scope.row.deptName }}
        </template>
      </el-table-column>

      <el-table-column align="center" label="收款类型" prop="returnType" width="130px">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PAYMENT_TYPE" :value="scope.row.paymentType" />
        </template>
      </el-table-column>

      <el-table-column align="center" label="付款类型" prop="receivableType" width="130px">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_RECEIVABLE_TYPE" :value="scope.row.receivableType" />
        </template>
      </el-table-column>

      <el-table-column align="center" label="项目名称" prop="projectName" min-width="350px">
        <template #default="scope">
           {{ scope.row.projectName }}
        </template>
      </el-table-column>
      
      <!-- <el-table-column align="center" label="合同编号" prop="contractNo" width="180">
        <template #default="scope">
          <el-link
            v-if="scope.row.contract && scope.row.contract.no"
            :underline="false"
            type="primary"
            @click="openContractDetail(scope.row.contractId)"
          >
            {{ scope.row.contract.no }}
          </el-link>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column
        align="center"
        label="合同金额（元）"
        prop="contract.totalPrice"
        width="140"
        :formatter="erpPriceTableColumnFormatter"
      /> -->
      <!-- <el-table-column align="center" label="负责人" prop="ownerUserName" width="120" />
      <el-table-column align="center" label="所属部门" prop="ownerUserDeptName" width="100px" />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="更新时间"
        prop="updateTime"
        width="180px"
      />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="创建时间"
        prop="createTime"
        width="180px"
      />
      <el-table-column align="center" label="创建人" prop="creatorName" width="120" />
      <el-table-column align="center" fixed="right" label="付款状态" prop="auditStatus" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" />
        </template>
      </el-table-column> -->
      <el-table-column align="center" fixed="right" label="操作" width="180px">
        <template #default="scope">
          <el-button
            v-hasPermi="['crm:receivable:query']"
            link
            type="primary"
            @click="openDetail(scope.row.id)"
            >
            查看
          </el-button>
          <el-button
            v-hasPermi="['crm:receivable:update']"
            link
            type="primary"
            @click="scope.row.transactionType === 1 ? openForm('update', scope.row.id) : openPaymentForm('update', scope.row.id)"
          >
            编辑
          </el-button>
          <!-- <el-button
            v-if="scope.row.auditStatus === 0"
            v-hasPermi="['crm:receivable:update']"
            link
            type="primary"
            @click="handleSubmit(scope.row)"
          >
            提交审核
          </el-button>
          <el-button
            v-else
            v-hasPermi="['crm:receivable:update']"
            link
            type="primary"
            @click="handleProcessDetail(scope.row)"
          >
            查看审批
          </el-button> -->
          <el-button
            v-hasPermi="['crm:receivable:delete']"
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      v-model:limit="queryParams.pageSize"
      v-model:page="queryParams.pageNo"
      :total="total"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <ReceivableForm ref="formRef" @success="getList" />
  <PaymentForm ref="paymentFormRef" @success="getList" />
  <SummaryForm ref="summaryFormRef"  />
</template>
<script lang="ts" setup>
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { dateFormatter, dateFormatter2 } from '@/utils/formatTime'
import download from '@/utils/download'
import * as ReceivableApi from '@/api/crm/receivable'
import ReceivableForm from './ReceivableForm.vue'
import * as CustomerApi from '@/api/crm/customer'
import * as DeptApi from '@/api/system/dept'
import * as ProjectApi from '@/api/crm/project'
import { TabsPaneContext } from 'element-plus'
import { erpPriceInputFormatter } from '@/utils'
import { is } from 'bpmn-js/lib/util/ModelUtil'
import SummaryForm from './components/SummaryForm.vue'
import PaymentForm from './PaymentForm.vue'

defineOptions({ name: 'Receivable' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  sceneType: undefined, // 默认和 activeName 相等
  returnTime: [], // 收付日期
  customerId: undefined,
  projectId: undefined,
  deptId: undefined, // 收付主体
  paymentType: undefined,
  receivableType: undefined,
  priceMin: undefined, // 金额最小值
  priceMax: undefined, // 金额最大值
  isDeposit: undefined, // 是否押金
  transactionType: undefined, // 收支类型

})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const activeName = ref('1') // 列表 tab
const customerList = ref<CustomerApi.CustomerVO[]>([]) // 客户列表
const deptList = ref<DeptApi.DeptVO[]>([])
const projectList = ref<ProjectApi.ProjectVO[]>([])
const showSummaryDialog = ref(false)
const options = ref([
  { label: '是', value: 1 },
  { label: '否', value: 0 }
])

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ReceivableApi.getReceivablePage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  queryParams.priceMin = undefined
  queryParams.priceMax = undefined
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}
const paymentFormRef = ref()
const openPaymentForm = (type: string, id?: number) => {
  paymentFormRef.value.open(type, id)
}

/** 汇总表单 */
const summaryFormRef = ref()
const openSummaryForm = () => {
  summaryFormRef.value.open()
}
/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ReceivableApi.deleteReceivable(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 提交审核 **/
const handleSubmit = async (row: ReceivableApi.ReceivableVO) => {
  await message.confirm(`您确定提交编号为【${row.no}】的付款审核吗？`)
  await ReceivableApi.submitReceivable(row.id)
  message.success('提交审核成功！')
  await getList()
}

/** 查看审批 */
const handleProcessDetail = (row: ReceivableApi.ReceivableVO) => {
  push({ name: 'BpmProcessInstanceDetail', query: { id: row.processInstanceId } })
}

/** 打开付款详情 */
const { push } = useRouter()
const openDetail = (id: number) => {
  push({ name: 'CrmReceivableDetail', params: { id } })
}

/** 打开客户详情 */
const openCustomerDetail = (id: number) => {
  push({ name: 'CrmCustomerDetail', params: { id } })
}

/** 打开合同详情 */
const openContractDetail = (id: number) => {
  push({ name: 'CrmContractDetail', params: { id } })
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await ReceivableApi.exportReceivable(queryParams)
    download.excel(data, '付款.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(async () => {
  await getList()
  // 获得客户列表
  customerList.value = await CustomerApi.getCustomerSimpleList()
  // 加载部门列表
  deptList.value = await DeptApi.querySimpleDeptList(2)
  // 加载项目列表
  projectList.value = await ProjectApi.getProjectSimpleList()
})

watch(
  () => queryParams.priceMax,
  (newVal) => {
    if (
      queryParams.priceMin !== undefined &&
      newVal !== undefined &&
      newVal < queryParams.priceMin
    ) {
      queryParams.priceMax = queryParams.priceMin
    }
  }
)
</script>
