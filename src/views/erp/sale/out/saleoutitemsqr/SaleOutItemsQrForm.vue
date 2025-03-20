<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="销售出库编号" prop="outId">
        <el-input v-model="formData.outId" placeholder="请输入销售出库编号" />
      </el-form-item>
      <el-form-item label="销售订单项编号" prop="orderItemId">
        <el-input v-model="formData.orderItemId" placeholder="请输入销售订单项编号" />
      </el-form-item>
      <el-form-item label="销售出库单项编号" prop="outItemId">
        <el-input v-model="formData.outItemId" placeholder="请输入销售出库单项编号" />
      </el-form-item>
      <el-form-item label="仓库编号" prop="warehouseId">
        <el-input v-model="formData.warehouseId" placeholder="请输入仓库编号" />
      </el-form-item>
      <el-form-item label="产品编号" prop="productId">
        <el-input v-model="formData.productId" placeholder="请输入产品编号" />
      </el-form-item>
      <el-form-item label="产品单位单位" prop="productUnitId">
        <el-input v-model="formData.productUnitId" placeholder="请输入产品单位单位" />
      </el-form-item>
      <el-form-item label="产品单价" prop="productPrice">
        <el-input v-model="formData.productPrice" placeholder="请输入产品单价" />
      </el-form-item>
      <el-form-item label="数量" prop="count">
        <el-input v-model="formData.count" placeholder="请输入数量" />
      </el-form-item>
      <el-form-item label="总价" prop="totalPrice">
        <el-input v-model="formData.totalPrice" placeholder="请输入总价" />
      </el-form-item>
      <el-form-item label="税率，百分比" prop="taxPercent">
        <el-input v-model="formData.taxPercent" placeholder="请输入税率，百分比" />
      </el-form-item>
      <el-form-item label="税额，单位：元" prop="taxPrice">
        <el-input v-model="formData.taxPrice" placeholder="请输入税额，单位：元" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData.remark" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { SaleOutItemsQrApi, SaleOutItemsQrVO } from '@/api/erp/sale/out/saleoutitemsqr'


/** ERP 销售出库项二维码 表单 */
defineOptions({ name: 'SaleOutItemsQrForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  outId: undefined,
  orderItemId: undefined,
  outItemId: undefined,
  warehouseId: undefined,
  productId: undefined,
  productUnitId: undefined,
  productPrice: undefined,
  count: undefined,
  totalPrice: undefined,
  taxPercent: undefined,
  taxPrice: undefined,
  remark: undefined
})
const formRules = reactive({
  outId: [{ required: true, message: '销售出库编号不能为空', trigger: 'blur' }],
  orderItemId: [{ required: true, message: '销售订单项编号不能为空', trigger: 'blur' }],
  outItemId: [{ required: true, message: '销售出库单项编号不能为空', trigger: 'blur' }],
  warehouseId: [{ required: true, message: '仓库编号不能为空', trigger: 'blur' }],
  productId: [{ required: true, message: '产品编号不能为空', trigger: 'blur' }],
  productUnitId: [{ required: true, message: '产品单位单位不能为空', trigger: 'blur' }],
  productPrice: [{ required: true, message: '产品单价不能为空', trigger: 'blur' }],
  count: [{ required: true, message: '数量不能为空', trigger: 'blur' }],
  totalPrice: [{ required: true, message: '总价不能为空', trigger: 'blur' }]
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
      formData.value = await SaleOutItemsQrApi.getSaleOutItemsQr(id)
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
    const data = formData.value as unknown as SaleOutItemsQrVO
    if (formType.value === 'create') {
      await SaleOutItemsQrApi.createSaleOutItemsQr(data)
      message.success(t('common.createSuccess'))
    } else {
      await SaleOutItemsQrApi.updateSaleOutItemsQr(data)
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
    outId: undefined,
    orderItemId: undefined,
    outItemId: undefined,
    warehouseId: undefined,
    productId: undefined,
    productUnitId: undefined,
    productPrice: undefined,
    count: undefined,
    totalPrice: undefined,
    taxPercent: undefined,
    taxPrice: undefined,
    remark: undefined
  }
  formRef.value?.resetFields()
}
</script>