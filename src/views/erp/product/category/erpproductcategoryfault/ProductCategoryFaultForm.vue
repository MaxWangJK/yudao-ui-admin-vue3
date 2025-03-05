<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="类别id" prop="productCategoryId">
        <el-input v-model="formData.productCategoryId" type="textarea" placeholder="请输入类别id" />
      </el-form-item>
      <el-form-item label="故障部位" prop="productFaultPart">
        <el-select v-model="formData.productFaultPart" placeholder="请选择故障部位">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ERP_PRODUCT_FAULT_PART)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="具体故障" prop="productFault">
        <el-input v-model="formData.productFault" placeholder="请输入具体故障" />
      </el-form-item>
      <el-form-item label="影响销售" prop="ifAffectSale">
        <el-radio-group v-model="formData.ifAffectSale">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="影响销售%" prop="affectSalePercentage">
        <el-input v-model="formData.affectSalePercentage" placeholder="请输入影响销售%" />
      </el-form-item>
      <el-form-item label="影响销售金额" prop="affectSaleMoney">
        <el-input v-model="formData.affectSaleMoney" placeholder="请输入影响销售金额" />
      </el-form-item>
      <el-form-item label="影响回收" prop="ifAffectRecycle">
        <el-radio-group v-model="formData.ifAffectRecycle">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="影响回收%" prop="affectRecyclePercentage">
        <el-input v-model="formData.affectRecyclePercentage" placeholder="请输入影响回收%" />
      </el-form-item>
      <el-form-item label="影响回收金额" prop="affectRecycleMoney">
        <el-input v-model="formData.affectRecycleMoney" placeholder="请输入影响回收金额" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { ProductCategoryFaultApi, ProductCategoryFaultVO } from '@/api/erp/product/category/erpproductcategoryfault'

/** ERP 产品分类故障 表单 */
defineOptions({ name: 'ProductCategoryFaultForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  productCategoryId: undefined,
  productFaultPart: undefined,
  productFault: undefined,
  ifAffectSale: undefined,
  affectSalePercentage: undefined,
  affectSaleMoney: undefined,
  ifAffectRecycle: undefined,
  affectRecyclePercentage: undefined,
  affectRecycleMoney: undefined
})
const formRules = reactive({
  productCategoryId: [{ required: true, message: '类别id不能为空', trigger: 'blur' }],
  productFaultPart: [{ required: true, message: '故障部位不能为空', trigger: 'change' }],
  productFault: [{ required: true, message: '具体故障不能为空', trigger: 'blur' }]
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
      formData.value = await ProductCategoryFaultApi.getProductCategoryFault(id)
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
    const data = formData.value as unknown as ProductCategoryFaultVO
    if (formType.value === 'create') {
      await ProductCategoryFaultApi.createProductCategoryFault(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductCategoryFaultApi.updateProductCategoryFault(data)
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
    productFaultPart: undefined,
    productFault: undefined,
    ifAffectSale: undefined,
    affectSalePercentage: undefined,
    affectSaleMoney: undefined,
    ifAffectRecycle: undefined,
    affectRecyclePercentage: undefined,
    affectRecycleMoney: undefined
  }
  formRef.value?.resetFields()
}
</script>