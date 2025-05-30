<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
  >
    <AuthTable v-loading="loading" :fields="formFields" :data="formData" class="-mt-10px">
      <template #contractAAuthorizedCompanysother>
        <el-table-column label="序号" type="index" width="100" />
      </template>
      <template #contractAAuthorizedCompanyscustomerName>
        <el-table-column label="单位名称" min-width="150" prop="customerName" />
      </template>
      <template #contractAAuthorizedCompanysunifiedCreditCode>
        <el-table-column label="统一社会信用代码" min-width="150" prop="unifiedCreditCode" />
      </template>
      <template #contractAAuthorizedCompanysinvoicingAddress>
        <el-table-column label="开票地址" min-width="150" prop="invoicingAddress" />
      </template>
      <template #contractAAuthorizedCompanysinvoicingTelephone>
        <el-table-column label="开票电话" min-width="150" prop="invoicingTelephone" />
      </template>
      <template #contractAAuthorizedCompanyscompanyBank>
        <el-table-column label="开户行" min-width="150" prop="companyBank" />
      </template>
      <template #contractAAuthorizedCompanyscompanyAccount>
        <el-table-column label="开户账号" min-width="150" prop="companyAccount" />
      </template>
      <template #contractAAuthorizedCompanyscompanyAddress>
        <el-table-column label="通讯地址" min-width="150" prop="companyAddress" />
      </template>
      <template #contractAAuthorizedCompanysother2>
        <el-table-column align="center" fixed="right" label="操作" width="60" v-if="!type">
          <template #default="{ $index }">
            <el-button @click="handleDelete($index)" link>—</el-button>
          </template>
        </el-table-column>
      </template>
    </AuthTable>
  </el-form>
  <el-row justify="center" class="mt-3" v-if="!type">
    <el-button @click="handleAdd" round>+ 添加</el-button>
  </el-row>

<CustomerCompany ref="formRef" @success="getList" />
</template>
<script setup lang="ts">
import * as ContractApi from '@/api/crm/contract'
import { propTypes } from '@/utils/propTypes'
import CustomerCompany from '@/components/relateCompany/index.vue'


const message = useMessage() // 消息弹窗
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  contractId: [{ required: true, message: '合同ID不能为空', trigger: 'blur' }],
  customerName: [{ required: true, message: '单位名称不能为空', trigger: 'blur' }],
  unifiedCreditCode: [{ required: true, message: '统一社会信用代码不能为空', trigger: 'blur' }],
  invoicingAddress: [{ required: true, message: '开票地址不能为空', trigger: 'blur' }],
  invoicingTelephone: [{ required: true, message: '开票电话不能为空', trigger: 'blur' }],
  companyBank: [{ required: true, message: '开户行不能为空', trigger: 'blur' }],
  companyAccount: [{ required: true, message: '开户账号不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 查询列表 */
const getList = async (val) => {
    // formData.value = val
    let newList = []
      val.forEach(v => {
        newList.push({
          customerName: v.companyName,
          unifiedCreditCode: v.unifiedCreditCode,
          invoicingAddress: v.invoicingAddress,
          invoicingTelephone: v.invoicingTelephone,
          companyBank: v.companyBank,
          companyAccount: v.companyAccount,
          companyAddress: v.companyAddress,
          // id: v.id,
          customerCompanyId: v.id
        })
      })
      formData.value = newList
}

const contactRef = ref() // 表单 Ref
/** 新增按钮操作 */
const handleAdd = () => {
  if(!props.customerId) return message.warning('请先选择客户')

  formRef.value.open(formData.value, props.customerId)
}


const props = defineProps<{
  data: undefined,
  type: undefined,
  customerId: undefined,
  formFields: {}
}>()

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.data,
  async (val) => {
    // 1. 重置表单
    formData.value = val
  },
  { immediate: true }
)


/** 删除按钮操作 */
const handleDelete = (index) => {
  formData.value.splice(index, 1)
}

/** 表单校验 */
const validate = () => {
  return formRef.value.validate()
}

/** 表单值 */
const getData = () => {
  return formData.value
}

defineExpose({ validate, getData })
</script>
