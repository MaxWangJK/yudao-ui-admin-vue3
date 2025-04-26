<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="票据模版ID" prop="billTemplateId">
        <el-input v-model="formData.billTemplateId" placeholder="请输入票据模版ID" />
      </el-form-item>
      <el-form-item label="产品ID" prop="productId">
        <el-input v-model="formData.productId" placeholder="请输入产品ID" />
      </el-form-item>
      <el-form-item label="产品票据" prop="productInvoice">
        <el-input v-model="formData.productInvoice" placeholder="请输入产品票据" />
      </el-form-item>
      <el-form-item label="产品开票项目" prop="productInvoiceItems">
        <el-input v-model="formData.productInvoiceItems" placeholder="请输入产品开票项目" />
      </el-form-item>
      <el-form-item label="服务费票据" prop="serviceFeeInvoice">
        <el-input v-model="formData.serviceFeeInvoice" placeholder="请输入服务费票据" />
      </el-form-item>
      <el-form-item label="服务费开票项目" prop="serviceFeeInvoiceItems">
        <el-input v-model="formData.serviceFeeInvoiceItems" placeholder="请输入服务费开票项目" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { BillTemplateProductApi, BillTemplateProductVO } from '@/api/crm/billtemplateproduct'

/** 票据模版产品关联 表单 */
defineOptions({ name: 'BillTemplateProductForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  billTemplateId: undefined,
  productId: undefined,
  productInvoice: undefined,
  productInvoiceItems: undefined,
  serviceFeeInvoice: undefined,
  serviceFeeInvoiceItems: undefined,
  status: undefined,
})
const formRules = reactive({
  billTemplateId: [{ required: true, message: '票据模版ID不能为空', trigger: 'blur' }],
  productId: [{ required: true, message: '产品ID不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '状态不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await BillTemplateProductApi.getBillTemplateProduct(id)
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
    const data = formData.value as unknown as BillTemplateProductVO
    if (formType.value === 'create') {
      await BillTemplateProductApi.createBillTemplateProduct(data)
      message.success(t('common.createSuccess'))
    } else {
      await BillTemplateProductApi.updateBillTemplateProduct(data)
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
    billTemplateId: undefined,
    productId: undefined,
    productInvoice: undefined,
    productInvoiceItems: undefined,
    serviceFeeInvoice: undefined,
    serviceFeeInvoiceItems: undefined,
    status: undefined,
  }
  formRef.value?.resetFields()
}
</script>
