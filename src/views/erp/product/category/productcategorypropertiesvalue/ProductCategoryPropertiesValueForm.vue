<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="产品分类属性" prop="productCategoryPropertiesId">
        <el-select v-model="formData.productCategoryPropertiesId" placeholder="请选择产品分类属性">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ERP_PRODUCT_COMMON_PROPERTIES)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="产品分类属性值" prop="productCategoryPropertiesValue">
        <el-input v-model="formData.productCategoryPropertiesValue" placeholder="请输入产品分类属性值" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { ProductCategoryPropertiesValueApi, ProductCategoryPropertiesValueVO } from '@/api/erp/product/category/productcategoryproperties/productcategorypropertiesvalue'

/** ERP 产品分类属性值 表单 */
defineOptions({ name: 'ProductCategoryPropertiesValueForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  productCategoryPropertiesId: undefined,
  productCategoryPropertiesValue: undefined
})
const formRules = reactive({
  productCategoryPropertiesId: [{ required: true, message: '产品分类属性不能为空', trigger: 'change' }],
  productCategoryPropertiesValue: [{ required: true, message: '产品分类属性值不能为空', trigger: 'blur' }]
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
      formData.value = await ProductCategoryPropertiesValueApi.getProductCategoryPropertiesValue(id)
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
    const data = formData.value as unknown as ProductCategoryPropertiesValueVO
    if (formType.value === 'create') {
      await ProductCategoryPropertiesValueApi.createProductCategoryPropertiesValue(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductCategoryPropertiesValueApi.updateProductCategoryPropertiesValue(data)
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
    productCategoryPropertiesId: undefined,
    productCategoryPropertiesValue: undefined
  }
  formRef.value?.resetFields()
}
</script>