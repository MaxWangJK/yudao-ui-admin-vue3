<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="明细编号" prop="recordId">
        <el-input v-model="formData.recordId" placeholder="请输入明细编号" />
      </el-form-item>
      <el-form-item label="产品编号" prop="productId">
        <el-input v-model="formData.productId" placeholder="请输入产品编号" />
      </el-form-item>
      <el-form-item label="仓库编号" prop="warehouseId">
        <el-input v-model="formData.warehouseId" placeholder="请输入仓库编号" />
      </el-form-item>
      <el-form-item label="货位编号" prop="warehouseLocationId">
        <el-input v-model="formData.warehouseLocationId" placeholder="请输入货位编号" />
      </el-form-item>
      <el-form-item label="业务类型" prop="bizType">
        <el-select v-model="formData.bizType" placeholder="请选择业务类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="业务编号" prop="bizId">
        <el-input v-model="formData.bizId" placeholder="请输入业务编号" />
      </el-form-item>
      <el-form-item label="业务项编号" prop="bizItemId">
        <el-input v-model="formData.bizItemId" placeholder="请输入业务项编号" />
      </el-form-item>
      <el-form-item label="业务单号" prop="bizNo">
        <el-input v-model="formData.bizNo" placeholder="请输入业务单号" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { StockRecordQrApi, StockRecordQrVO } from '@/api/erp/stock/record/stockrecordqr'


/** ERP 产品库存明细二维码 表单 */
defineOptions({ name: 'StockRecordQrForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  recordId: undefined,
  productId: undefined,
  warehouseId: undefined,
  warehouseLocationId: undefined,
  bizType: undefined,
  bizId: undefined,
  bizItemId: undefined,
  bizNo: undefined
})
const formRules = reactive({
  recordId: [{ required: true, message: '明细编号不能为空', trigger: 'blur' }],
  productId: [{ required: true, message: '产品编号不能为空', trigger: 'blur' }],
  warehouseId: [{ required: true, message: '仓库编号不能为空', trigger: 'blur' }],
  warehouseLocationId: [{ required: true, message: '货位编号不能为空', trigger: 'blur' }],
  bizType: [{ required: true, message: '业务类型不能为空', trigger: 'change' }],
  bizId: [{ required: true, message: '业务编号不能为空', trigger: 'blur' }],
  bizItemId: [{ required: true, message: '业务项编号不能为空', trigger: 'blur' }],
  bizNo: [{ required: true, message: '业务单号不能为空', trigger: 'blur' }]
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
      formData.value = await StockRecordQrApi.getStockRecordQr(id)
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
    const data = formData.value as unknown as StockRecordQrVO
    if (formType.value === 'create') {
      await StockRecordQrApi.createStockRecordQr(data)
      message.success(t('common.createSuccess'))
    } else {
      await StockRecordQrApi.updateStockRecordQr(data)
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
    recordId: undefined,
    productId: undefined,
    warehouseId: undefined,
    warehouseLocationId: undefined,
    bizType: undefined,
    bizId: undefined,
    bizItemId: undefined,
    bizNo: undefined
  }
  formRef.value?.resetFields()
}
</script>