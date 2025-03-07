<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="产品分类" prop="productCategoryId">
        <el-select v-model="formData.productCategoryId" disabled placeholder="请选择产品分类">

          <el-option
            v-for="dict in productCategoryList"
            :key="dict.id"
            :label="dict.name"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="属性分类" prop="productPropertiesCategory">
        <el-radio-group v-model="formData.productPropertiesCategory">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.ERP_PRODUCT_PROPERTIES_CATEGORY)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-radio-group>
      </el-form-item>
      <el-form-item label="单数属性" prop="ifSingleProperty">
        <el-radio-group v-model="formData.ifSingleProperty">
          <el-radio
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-radio-group>
       
      </el-form-item>
      <el-form-item label="属性英文" prop="productPropertiesEn">
        <el-select
          v-model="formData.productPropertiesEn"
          placeholder="请选择属性英文"
          clearable
          class="!w-240px"
        >
        <div v-if="formData.productPropertiesCategory===0">
       
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ERP_PRODUCT_COMMON_PROPERTIES)"
            :key="dict.value"
            :label="dict.value+'#'+dict.label"
            :value="dict.value"
          />
        </div>
        <div v-else-if="formData.productPropertiesCategory===1">

          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ERP_PRODUCT_PROPERTIES)"
            :key="dict.value"
            :label="dict.value+'#'+dict.label"
            :value="dict.value"
          />
        </div>
          <div v-else-if="formData.productPropertiesCategory===2">
            <el-option
              v-for="dict in getStrDictOptions(DICT_TYPE.ERP_PRODUCT_INPUT_PROPERTIES)"
              :key="dict.value"
              :label="dict.value+'#'+dict.label"
              :value="dict.value"
            />
          </div>
        </el-select>

      </el-form-item>
     
      <el-form-item label="必填" prop="ifRequired">
        <el-radio-group v-model="formData.ifRequired">
          <el-radio
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-radio-group>
      </el-form-item>
     
      <el-form-item 
      v-if="formData.productPropertiesCategory===1"
      label="记录sn" prop="ifSn">
        <el-radio-group v-model="formData.ifSn">
          <el-radio
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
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
import { defineProps } from 'vue';
import { getBoolDictOptions,getStrDictOptions,getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { ProductCategoryPropertiesApi, ProductCategoryPropertiesVO } from '@/api/erp/product/category/productcategoryproperties'
import { ProductCategoryVO } from '@/api/erp/product/category'

/** 从父组件取数据*/
const props =  defineProps<{
  productCategoryList: ProductCategoryVO[]
  productCategoryId: number
}>();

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
  productCategoryId:  null as number | null,
  ifSingleProperty: [],
  productPropertiesEn: undefined,
  productPropertiesCn: undefined,
  ifRequired: undefined,
  productPropertiesCategory: undefined,
  ifSn: undefined
})
const formRules = reactive({
  productCategoryId: [{ required: true, message: '类别属性不能为空', trigger: 'change' }],
  ifSingleProperty: [{ required: true, message: '单数属性不能为空', trigger: 'blur' }],
  ifRequired: [{ required: true, message: '必填不能为空', trigger: 'change' }],
  productPropertiesCategory: [{ required: true, message: '属性分类不能为空', trigger: 'change' }],
  ifSn: [{ required: true, message: '记录sn不能为空', trigger: 'blur' }],
  productPropertiesCn : [{ required: true, message: '属性中文不能为空', trigger: 'blur' }],
  productPropertiesEn : [{ required: true, message: '属性英文不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  formData.value.productCategoryId = props.productCategoryId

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
    productCategoryId: null as number | null,
    ifSingleProperty: [],
    productPropertiesEn: undefined,
    productPropertiesCn: undefined,
    ifRequired: undefined,
    productPropertiesCategory: undefined,
    ifSn: undefined
  }
  formRef.value?.resetFields()
}
</script>