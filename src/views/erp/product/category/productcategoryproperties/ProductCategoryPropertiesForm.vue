<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="类别属性id" prop="productCategoryId">
        <el-select v-model="formData.productCategoryId" placeholder="请选择类别属性id">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="是否单数属性" prop="ifSingleProperty">
        <el-checkbox-group v-model="formData.ifSingleProperty">
          <el-checkbox
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="设备属性英文" prop="productPropertiesEn">
        <el-input v-model="formData.productPropertiesEn" placeholder="请输入设备属性英文" />
      </el-form-item>
      <el-form-item label="设备属性中文" prop="productPropertiesCn">
        <el-input v-model="formData.productPropertiesCn" placeholder="请输入设备属性中文" />
      </el-form-item>
      <el-form-item label="是否必填" prop="ifRequired">
        <el-select v-model="formData.ifRequired" placeholder="请选择是否必填">
          <el-option
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否配件" prop="ifAttachment">
        <el-select v-model="formData.ifAttachment" placeholder="请选择是否配件">
          <el-option
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否允许记录sn" prop="ifSn">
        <el-radio-group v-model="formData.ifSn">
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
import { getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { ProductCategoryPropertiesApi, ProductCategoryPropertiesVO } from '@/api/erp/product/category/productcategoryproperties'

/** ERP 产品分类属性 表单 */
defineOptions({ name: 'ProductCategoryPropertiesForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  productCategoryId: undefined,
  ifSingleProperty: [],
  productPropertiesEn: undefined,
  productPropertiesCn: undefined,
  ifRequired: undefined,
  ifAttachment: undefined,
  ifSn: undefined
})
const formRules = reactive({
  productCategoryId: [{ required: true, message: '类别属性id不能为空', trigger: 'change' }],
  ifSingleProperty: [{ required: true, message: '是否单数属性不能为空', trigger: 'blur' }],
  ifRequired: [{ required: true, message: '是否必填不能为空', trigger: 'change' }],
  ifAttachment: [{ required: true, message: '是否配件不能为空', trigger: 'change' }],
  ifSn: [{ required: true, message: '是否允许记录sn不能为空', trigger: 'blur' }]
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
      formData.value = await ProductCategoryPropertiesApi.getProductCategoryProperties(id)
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
    const data = formData.value as unknown as ProductCategoryPropertiesVO
    if (formType.value === 'create') {
      await ProductCategoryPropertiesApi.createProductCategoryProperties(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductCategoryPropertiesApi.updateProductCategoryProperties(data)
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
    productCategoryId: undefined,
    ifSingleProperty: [],
    productPropertiesEn: undefined,
    productPropertiesCn: undefined,
    ifRequired: undefined,
    ifAttachment: undefined,
    ifSn: undefined
  }
  formRef.value?.resetFields()
}
</script>