<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="委托ID" prop="entrustId">
        <el-input v-model="formData.entrustId" placeholder="请输入委托ID" />
      </el-form-item>
      <el-form-item label="商品skuID" prop="skuId">
        <el-input v-model="formData.skuId" placeholder="请输入商品skuID" />
      </el-form-item>
      <el-form-item label="商品spuID" prop="spuId">
        <el-input v-model="formData.spuId" placeholder="请输入商品spuID" />
      </el-form-item>
      <el-form-item label="委托数量" prop="entrustNumber">
        <el-input v-model="formData.entrustNumber" placeholder="请输入委托数量" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import * as ProductApi from '@/api/entrust/product'

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  entrustId: undefined,
  skuId: undefined,
  spuId: undefined,
  entrustNumber: undefined
})
const formRules = reactive({
  entrustId: [{ required: true, message: '委托ID不能为空', trigger: 'blur' }],
  skuId: [{ required: true, message: '商品skuID不能为空', trigger: 'blur' }],
  spuId: [{ required: true, message: '商品spuID不能为空', trigger: 'blur' }],
  entrustNumber: [{ required: true, message: '委托数量不能为空', trigger: 'blur' }]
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
      formData.value = await ProductApi.getProduct(id)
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
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ProductApi.ProductVO
    if (formType.value === 'create') {
      await ProductApi.createProduct(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductApi.updateProduct(data)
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
    entrustId: undefined,
    skuId: undefined,
    spuId: undefined,
    entrustNumber: undefined
  }
  formRef.value?.resetFields()
}
</script>
