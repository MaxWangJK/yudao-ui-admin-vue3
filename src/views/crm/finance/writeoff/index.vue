<template>
  <ContentWrap>
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item label="往来单位" prop="customerId">
        <el-select
          v-model="queryParams.customerId"
          class="!w-240px"
          clearable
          filterable
          placeholder="请选择往来单位"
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
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="往来单位" align="center" prop="customerName" min-width="200px">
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
      <el-table-column label="未核销收款票据金额" align="center" prop="unwrittenOffIncomeInvoiceAmount" min-width="180px" />
      <el-table-column label="未核销收款金额" align="center" prop="unwrittenOffIncomeAmount" min-width="180px" />
      <el-table-column label="应收额" align="center" prop="unwrittenOffIncomeDiffAmount" min-width="180px">
        <template #header>
          <span class="diffAmount">应收额</span>
        </template>
        <template #default="scope">
          <span class="diffAmount">{{ scope.row.unwrittenOffIncomeDiffAmount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="未核销付款票据金额" align="center" prop="unwrittenOffOutcomeInvoiceAmount" min-width="180px" />
      <el-table-column label="未核销付款金额" align="center" prop="unwrittenOffOutcomeAmount" min-width="180px" />
      <el-table-column label="应付额" align="center" prop="unwrittenOffOutcomeDiffAmount" min-width="180px">
        <template #header>
          <span class="diffAmount">应付额</span>
        </template>
        <template #default="scope">
          <span class="diffAmount">{{ scope.row.unwrittenOffOutcomeDiffAmount }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>
</template>

<script setup lang="ts">
import { FinanceWriteoffApi, CrmFinanceWriteoffRespVO } from '@/api/crm/finance/writeoff'
import * as CustomerApi from '@/api/crm/customer'

defineOptions({ name: 'CrmFinanceWriteOff' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true)
const list = ref<CrmFinanceWriteoffRespVO[]>([])
const total = ref(0)
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  customerId: undefined
})
const queryFormRef = ref()
const customerList = ref<CustomerApi.CustomerVO[]>([])

const getList = async () => {
  loading.value = true
  try {
    const data = await FinanceWriteoffApi.getFinanceInvoicePage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

const { push } = useRouter()
const openCustomerDetail = (id: number) => {
  push({ name: 'CrmCustomerDetail', params: { id } })
}

onMounted(async () => {
  await getList()
  customerList.value = await CustomerApi.getCustomerSimpleList()
})
</script>

<style lang="scss" scoped>
.diffAmount {
  font-weight: bold;
  color: #55a8f6; // 蓝色
}
</style>
