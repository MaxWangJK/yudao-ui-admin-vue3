<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="单据日期" prop="billDate">
            <el-date-picker
              v-model="formData.billDate"
              type="date"
              value-format="x"
              placeholder="选择单据日期"
              class="!w-100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="往来单位" prop="customerId">
            <el-select
              v-model="formData.customerId"
              filterable
              placeholder="请选择往来单位"
              class="!w-100%"
            >
              <el-option
                v-for="item in customerList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="发票类型" prop="invoiceType">
            <el-select v-model="formData.invoiceType" placeholder="请选择发票类型" class="!w-100%">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FINANCE_INVOICE_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="辅助类型" prop="auxiliaryType">
            <el-select v-model="formData.auxiliaryType" placeholder="请选择辅助类型" class="!w-100%">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FINANCE_INVOICE_AUXILIARY_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="票据号" prop="ticketNumber">
            <el-input v-model="formData.ticketNumber" placeholder="请输入票据号" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="金额" prop="amount">
            <el-input type="number" v-model="formData.amount" placeholder="请输入金额" />
          </el-form-item>
        </el-col>
      </el-row>
      <!-- <el-row>
        <el-col :span="12">
          <el-form-item label="核销状态" prop="writeOffStatus">
            <el-select v-model="formData.writeOffStatus" placeholder="请选择核销状态" class="!w-100%">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FINANCE_INVOICE_WRITE_OFF_STATUS)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row> -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input type="textarea" v-model="formData.remark" class="!w-100%"/>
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
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { FinanceInvoiceApi, FinanceInvoiceVO } from '@/api/crm/finance'
import * as CustomerApi from '@/api/crm/customer'

/** CRM 财务票据 表单 */
defineOptions({ name: 'FinanceInvoiceForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  ticketNumber: undefined,
  billDate: undefined,
  invoiceType: undefined,
  auxiliaryType: undefined,
  writeOffStatus: undefined,
  customerId: undefined,
  amount: undefined,
  remark: undefined,
})
const formRules = reactive({
  ticketNumber: [{ required: true, message: '票据号不能为空', trigger: 'blur' }],
  billDate: [{ required: true, message: '单据日期不能为空', trigger: 'blur' }],
  invoiceType: [{ required: true, message: '发票类型不能为空', trigger: 'change' }],
  auxiliaryType: [{ required: true, message: '辅助类型不能为空', trigger: 'change' }],
  customerId: [{ required: true, message: '往来单位不能为空', trigger: 'blur' }],
  amount: [{ required: true, message: '金额不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const customerList = ref<CustomerApi.CustomerVO[]>([])

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 获取客户列表
  customerList.value = await CustomerApi.getCustomerSimpleAllList()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await FinanceInvoiceApi.getFinanceInvoice(id)
    } finally {
      formLoading.value = false
    }
  }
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
    const data = formData.value as unknown as FinanceInvoiceVO
    if (formType.value === 'create') {
      await FinanceInvoiceApi.createFinanceInvoice(data)
      message.success(t('common.createSuccess'))
    } else {
      await FinanceInvoiceApi.updateFinanceInvoice(data)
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
    ticketNumber: undefined,
    billDate: undefined,
    invoiceType: undefined,
    auxiliaryType: undefined,
    writeOffStatus: undefined,
    customerId: undefined,
    amount: undefined,
    remark: undefined,
  }
  formRef.value?.resetFields()
}
</script>