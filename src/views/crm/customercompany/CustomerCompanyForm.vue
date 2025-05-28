<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="50%">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="150px"
      v-loading="formLoading"
    >
    <el-row>
        <el-col :span="12">
          <el-form-item label="客户ID" prop="customerId">
            <SelectComponent :customerList="customerList" :disabled="!!isbizId" v-model="formData.customerId"  />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="单位名称" prop="customerName">
            <el-input v-model="formData.companyName" placeholder="请输入单位名称" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="统一社会信用代码" prop="unifiedCreditCode">
            <el-input v-model="formData.unifiedCreditCode" placeholder="请输入统一社会信用代码" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="开票地址" prop="invoicingAddress">
            <el-input v-model="formData.invoicingAddress" placeholder="请输入开票地址" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="开票电话" prop="invoicingTelephone">
            <el-input v-model="formData.invoicingTelephone" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入开票电话" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="开户行" prop="companyBank">
            <el-input v-model="formData.companyBank" placeholder="请输入开户行" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="开户账号" prop="companyAccount">
            <el-input v-model="formData.companyAccount" placeholder="请输入开户账号" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="通讯地址" prop="companyAddress">
            <el-input v-model="formData.companyAddress" placeholder="请输入通讯地址" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { CustomerCompanyApi, CustomerCompanyVO } from '@/api/crm/customercompany'
import * as CustomerApi from '@/api/crm/customer'

/** 客户关联单位 表单 */
defineOptions({ name: 'CustomerCompanyForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const customerList = ref([]) // 客户列表的数据
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  customerId: undefined,
  companyName: undefined,
  unifiedCreditCode: undefined,
  invoicingAddress: undefined,
  invoicingTelephone: undefined,
  companyBank: undefined,
  companyAccount: undefined,
  companyAddress: undefined,
})
const formRules = reactive({
  customerId: [{ required: true, message: '客户ID不能为空', trigger: 'blur' }],
  companyName: [{ required: true, message: '单位名称不能为空', trigger: 'blur' }],
  unifiedCreditCode: [{ required: true, message: '统一社会信用代码不能为空', trigger: 'blur' }],
  invoicingAddress: [{ required: true, message: '开票地址不能为空', trigger: 'blur' }],
  invoicingTelephone: [{ required: true, message: '开票电话不能为空', trigger: 'blur' },
    {pattern: /^(1[3-9][0-9]|14[5|7]|15[0|1|2|3|4|5|6|7|8|9]|18[0|1|2|3|5|6|7|8|9])\d{8}$/, message: '请输入正确联系电话'}
  ],
  companyBank: [{ required: true, message: '开户行不能为空', trigger: 'blur' }],
  companyAccount: [{ required: true, message: '开户账号不能为空', trigger: 'blur' }],
  companyAddress: [{ required: true, message: '通讯地址不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const isbizId = ref('')
/** 打开弹窗 */
const open = async (type: string, id?: number, bizId?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  isbizId.value = bizId
  resetForm()
  formData.value.customerId =  bizId ? bizId : ''
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await CustomerCompanyApi.getCustomerCompany(id)
    } finally {
      formLoading.value = false
    }
  }
  // 获得客户列表
  customerList.value = await CustomerApi.getCustomerSimpleList()
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as CustomerCompanyVO
    if (formType.value === 'create') {
      await CustomerCompanyApi.createCustomerCompany(data)
      message.success(t('common.createSuccess'))
    } else {
      await CustomerCompanyApi.updateCustomerCompany(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    customerId: undefined,
    companyName: undefined,
    unifiedCreditCode: undefined,
    invoicingAddress: undefined,
    invoicingTelephone: undefined,
    companyBank: undefined,
    companyAccount: undefined,
    companyAddress: undefined,
  }
  formRef.value?.resetFields()
}
</script>