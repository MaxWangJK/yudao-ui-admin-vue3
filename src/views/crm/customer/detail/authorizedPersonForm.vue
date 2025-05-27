<template>
<!-- 操作栏 -->
  <el-row justify="end">
    <el-button @click="openForm('create')" type="primary">
      <Icon class="mr-5px" icon="system-uicons:contacts" />
      创建关联单位
    </el-button>
  </el-row>
  <ContentWrap class="mt-10px">
    <el-table v-loading="loading" :data="formData" class="-mt-10px">
        <el-table-column label="序号" type="index" width="100" />
        <el-table-column label="单位名称" min-width="150" prop="customerName" />
        <el-table-column label="统一社会信用代码" min-width="150" prop="unifiedCreditCode" />
        <el-table-column label="开票地址" min-width="150" prop="invoicingAddress" />
        <el-table-column label="开票电话" min-width="150" prop="invoicingTelephone" />
        <el-table-column label="开户行" min-width="150" prop="companyBank" />
        <el-table-column label="开户账号" min-width="150" prop="companyAccount" />
        <el-table-column label="通讯地址" min-width="150" prop="companyAddress" />
        <el-table-column align="center" fixed="right" label="操作" width="120" v-if="!type">
          <template #default="scope">
            <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:customer-company:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:customer-company:delete']"
          >
            删除
          </el-button>
          </template>
        </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>
 
<!-- 表单弹窗：添加/修改 -->
  <CustomerCompanyForm ref="formRef" @success="getList" />
</template>
<script setup lang="ts">
import * as ContractApi from '@/api/crm/contract'
import { propTypes } from '@/utils/propTypes'
import CustomerCompanyForm from '@/views/crm/customercompany/CustomerCompanyForm.vue'
import { CustomerCompanyApi, CustomerCompanyVO } from '@/api/crm/customercompany'

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const total = ref(0) // 列表的总页数
const loading = ref(false) // 表单的加载中
const formData = ref([])
const formRef = ref() // 表单 Ref
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  customerId: undefined,
  companyName: undefined,
})
const props = defineProps<{
  bizId: number // 业务编号
}>()
const contactRef = ref() // 表单 Ref
/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    queryParams.customerId = props.bizId
    const data = await CustomerCompanyApi.getCustomerCompanyPage(queryParams)
    formData.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}
defineExpose({ getList })

/** 新增按钮操作 */
const openForm = (type: string, id?: number, bizId?: number) => {
  formRef.value.open(type, id, props.bizId)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await CustomerCompanyApi.deleteCustomerCompany(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

</script>
