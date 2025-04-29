<template>
  <!-- 操作栏 -->
  <el-row justify="end">
    <el-button @click="openFormAdd">
      <Icon class="mr-5px" icon="clarity:contract-line" />
      创建方案报价
    </el-button>
  </el-row>
  <!-- 列表 -->
  <ContentWrap class="mt-10px">
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="报价单编号" align="center" prop="no" />
      <el-table-column label="客户名称" align="center" prop="customerId">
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
      <el-table-column label="商机负责人" align="center" prop="ownerUserId">
        <template #default="scope">
          <el-link
            :underline="false"
            type="primary"
            @click="openContactDetail(scope.row.ownerUserId)"
          >
            {{ scope.row.ownerUserName }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="账期" align="center" prop="paymentTerm">
        <template #default="scope">
          <dict-tag :type="'payment_term'" :value="scope.row.paymentTerm" />
        </template>
      </el-table-column>
      <el-table-column label="授信方式" align="center" prop="creditMethod">
        <template #default="scope">
          <dict-tag :type="'credit_method'" :value="scope.row.creditMethod" />
        </template>
      </el-table-column>
      <el-table-column label="授信计算周期" align="center" prop="creditCalcCycle">
        <template #default="scope">
          <dict-tag :type="'credit_calc_cycle'" :value="scope.row.creditCalcCycle" />
        </template>
      </el-table-column>
      <el-table-column label="授信额度" align="center" prop="creditLimit" />
      <el-table-column label="合作主体" align="center" prop="partnerCompanyName" />
      <el-table-column label="审批状态" align="center" prop="auditStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYSTEM_USER_SEX" :value="scope.row.auditStatus" />
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>

</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { QuotationApi, QuotationVO } from '@/api/crm/quotation'
import * as CustomerApi from '@/api/crm/customer'
import * as UserApi from '@/api/system/user'
import * as DeptApi from '@/api/system/dept'
import { propTypes } from '@/utils/propTypes'

/** CRM 方案报价 列表 */
defineOptions({ name: 'Quotation' })
const props = defineProps({
  bizId: propTypes.number.def(undefined),
})
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const { push } = useRouter()

const loading = ref(true) // 列表的加载中
const list = ref<QuotationVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  no: undefined,
  customerId: undefined,
  ownerUserId: undefined,
  partnerCompanyId: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    console.log('%csrc/views/crm/contract/components/QuotationList.vue:112 props.bizId', 'color: #007acc;', props.bizId);
    queryParams.customerId = props.bizId
    const data = await QuotationApi.getQuotationPage(queryParams)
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
const openFormAdd =  () => {
  push({ name: 'QuotationAdd' })
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await QuotationApi.deleteQuotation(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}


/** 初始化 **/
onMounted(async () => {
  getList()
})
</script>