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
      <el-form-item label="收款单位" prop="customerId">
        <el-select
          v-model="queryParams.customerId"
          class="!w-240px"
          clearable
          filterable
          placeholder="请选择收款单位"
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
      <el-form-item label="合同名称" prop="contractId">
        <el-select
          v-model="queryParams.contractId"
          class="!w-240px"
          clearable
          filterable
          placeholder="请选择合同名称"
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in contractList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="类型" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择类型"
          clearable
          class="!w-240px"
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_RECEIVABLE_PLAN_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
          
        </el-select>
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
        <!-- <el-button
          v-hasPermi="['crm:receivable-plan:create']"
          plain
          type="primary"
          @click="openForm('create')"
        >
          <Icon class="mr-5px" icon="ep:plus" />
          新增
        </el-button> -->
        <el-button
          v-hasPermi="['crm:receivable-plan:export']"
          :loading="exportLoading"
          plain
          type="success"
          @click="handleExport"
        >
          <Icon class="mr-5px" icon="ep:download" />
          导出
        </el-button>

        <el-button plain type="warning" @click="openSummaryDialog">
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
        label="计划付款日期"
        prop="returnTime"
        width="180px"
      />
      <el-table-column align="center" label="收款单位" prop="customerName" min-width="300">
        <template #default="scope">
          <el-link
            :underline="false"
            type="primary"
            @click="openCustomerDetail(scope.row.customerId)"
          >
            {{ scope.row.customerName }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column
       align="center"
        label="类型"
        prop="type"
        width="100"
      >
        <template #default="scope">
          <el-tag v-if="scope.row.type === 0" type="info">合同</el-tag>
          <el-tag v-else-if="scope.row.type === 1" type="warning">临时</el-tag>
          <el-tag v-else>未知</el-tag>
        </template>
      </el-table-column>
      <el-table-column align="center" label="合同名称" prop="contractName" min-width="200px" >
                <template #default="scope">
          <el-link
            :underline="false"
            type="primary"
            @click="openContractDetail(scope.row.contractId)"
          >
            {{ scope.row.contractName }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" label="期数" prop="period">
        <template #default="scope">
          <el-link :underline="false" type="primary" @click="openDetail(scope.row.id)">
            {{ scope.row.period }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" label="类型" prop="status" width="160">
          <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_RECEIVABLE_PLAN_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column
        align="center"
        label="计划付款金额（元）"
        prop="price"
        width="160"
        :formatter="erpPriceTableColumnFormatter"
      />
      <el-table-column
        align="center"
        label="已付款金额（元）"
        prop="receivable.price"
        width="160"
      >
        <template #default="scope">
          <el-text>
            {{ erpPriceInputFormatter((scope.row.receivable && Array.isArray(scope.row.receivable) && scope.row.receivable.length > 0) ? scope.row.receivable.reduce((sum, r) => sum + (r.price || 0), 0) : 0) }}
          </el-text>
        </template>
      </el-table-column>
      <!-- <el-table-column
        align="center"
        label="实际付款日期"
        prop="receivable.returnTime"
        width="180px"
        :formatter="dateFormatter2"
      /> -->
      <el-table-column
        align="center"
        label="应付款金额（元）"
        prop="receivable.price"
        width="160"
      >
        <template #default="scope">
          <el-text>
            {{ erpPriceInputFormatter(scope.row.price - ((scope.row.receivable && Array.isArray(scope.row.receivable) && scope.row.receivable.length > 0) ? scope.row.receivable.reduce((sum, r) => sum + (r.price || 0), 0) : 0)) }}
          </el-text>
        </template>
      </el-table-column>
      <!-- <el-table-column label="审核状态" align="center" width="90" prop="auditStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" />
        </template>
      </el-table-column> -->
      <!-- v-if ="(scope.row.type ===  1 && scope.row.auditStatus === 20) || (scope.row.type === 0)" -->
       <!-- v-if="(scope.row.price - ((scope.row.receivable && Array.isArray(scope.row.receivable) && scope.row.receivable.length > 0) ? scope.row.receivable.reduce((sum, r) => sum + (r.price || 0), 0) : 0) > 0)" -->
      <el-table-column align="center" fixed="right" label="操作" width="180px">
        <template #default="scope">
          <el-button 
            
            v-hasPermi="['crm:receivable:create']"
            link
            type="success"
            @click="openReceivableForm(scope.row)"
          >
            创建付款
          </el-button>
          <el-button
            v-hasPermi="['crm:receivable-plan:update']"
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
          >
            编辑
          </el-button>
          <el-button
            v-hasPermi="['crm:receivable-plan:delete']"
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
  <ReceivablePlanForm ref="formRef" @success="getList" />
  <ReceivableForm ref="receivableFormRef" @success="getList" />
    <!-- 汇总弹窗 -->
  <Dialog v-model="summaryDialogVisible" title="付款计划汇总" @open="fetchSummaryData">
    <div v-loading="summaryLoading" style="height:400px;">  
      <div v-if="!summaryLoading && summaryChartData.length === 0" style="text-align:center;padding:100px 0;">暂无数据</div>
      <div v-else ref="summaryChartRef" style="width:100%;height:100%;"></div>
    </div>
  </Dialog>
</template>

<script lang="ts" setup>
import { DICT_TYPE,getIntDictOptions } from '@/utils/dict'
import { dateFormatter2 } from '@/utils/formatTime'
import download from '@/utils/download'
import * as ReceivablePlanApi from '@/api/crm/receivable/plan'
import * as CustomerApi from '@/api/crm/customer'
import * as ContractApi from '@/api/crm/contract'
import { erpPriceInputFormatter, erpPriceTableColumnFormatter } from '@/utils'
import ReceivableForm from '@/views/crm/receivable/ReceivableForm.vue'
import ReceivablePlanForm from './ReceivablePlanForm.vue'
import ContractList from '../../contract/components/ContractList.vue'

import * as echarts from 'echarts'

defineOptions({ name: 'ReceivablePlan' })
// 汇总弹窗相关
const summaryDialogVisible = ref(false)
const summaryLoading = ref(false)
const summaryChartRef = ref()
const summaryChartData = ref<any[]>([])

const openSummaryDialog = () => {
  summaryDialogVisible.value = true
}

const fetchSummaryData = async () => {
  summaryLoading.value = true
  try {
    const res = await ReceivablePlanApi.getWaitPayData()
    summaryChartData.value = Array.isArray(res) ? res : (res.data || [])
    // Dialog弹窗动画结束后再渲染ECharts，避免宽高为0
    setTimeout(() => {
      nextTick(() => renderSummaryChart())
    }, 200)
  } finally {
    summaryLoading.value = false
  }
}

const renderSummaryChart = () => {
  if (!summaryChartRef.value) return
  // 销毁旧实例，防止多次渲染
  let chart = echarts.getInstanceByDom(summaryChartRef.value)
  if (chart) chart.dispose()
  chart = echarts.init(summaryChartRef.value)
  const xAxis = [
    '未付款',
    '1个月内',
    '2个月内',
    '3个月内',
    '4个月内',
    '5个月内',
    '6个月内',
    '7个月内',
    '8个月内',
    '9个月内',
    '10个月内',
    '11个月内',
    '12个月内'
  ]
  const series = summaryChartData.value.map(item => ({
    name: item.deptName || `部门${item.deptId}`,
    type: 'bar',
    stack: '金额',
    emphasis: { focus: 'series' },
    barWidth: 32,
    itemStyle: {
      borderRadius: [0, 0, 0, 0]
    },
    data: [
      item.passPrice || 0,
      item.month1Price || 0,
      item.month2Price || 0,
      item.month3Price || 0,
      item.month4Price || 0,
      item.month5Price || 0,
      item.month6Price || 0,
      item.month7Price || 0,
      item.month8Price || 0,
      item.month9Price || 0,
      item.month10Price || 0,
      item.month11Price || 0,
      item.month12Price || 0
    ]
  }))
  chart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: summaryChartData.value.map(item => item.deptName || `部门${item.deptId}`) },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: xAxis,
      axisTick: { alignWithLabel: true },
      axisLabel: { fontWeight: 'bold' }
    },
    yAxis: {
      type: 'value',
      name: '金额（万元）',
      axisLabel: { fontWeight: 'bold' }
    },
    series
  })
}

watch(summaryDialogVisible, (val) => {
  if (!val && summaryChartRef.value) {
    const chart = echarts.getInstanceByDom(summaryChartRef.value)
    if (chart) chart.dispose()
  }
})

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  sceneType: undefined, // 默认和 activeName 相等
  customerId: undefined,
  contractId: undefined,
  status: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const customerList = ref<CustomerApi.CustomerVO[]>([]) // 客户列表
const contractList = ref<ContractApi.ContractVO[]>([])

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ReceivablePlanApi.getReceivablePlanPage(queryParams)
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
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 创建付款操作 */
const receivableFormRef = ref()
const openReceivableForm = (row: ReceivablePlanApi.ReceivablePlanVO) => {
  receivableFormRef.value.open('create', undefined, row)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ReceivablePlanApi.deleteReceivablePlan(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await ReceivablePlanApi.exportReceivablePlan(queryParams)
    download.excel(data, '付款计划.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 打开详情 */
const { push } = useRouter()
const openDetail = (id: number) => {
  push({ name: 'CrmReceivablePlanDetail', params: { id } })
}

/** 打开客户详情 */
const openCustomerDetail = (id: number) => {
  push({ name: 'CrmCustomerDetail', params: { id } })
}
/** 打开合同详情 */
const openContractDetail = (id: number) => {
  push({ name: 'CrmContractDetail', params: { id } })
}

/** 初始化 **/
onMounted(async () => {
  await getList()
  // 获得客户列表
  customerList.value = await CustomerApi.getCustomerSimpleList()
    // 获得合同列表
  contractList.value = await ContractApi.getContractSimpleAllList()
})
</script>
