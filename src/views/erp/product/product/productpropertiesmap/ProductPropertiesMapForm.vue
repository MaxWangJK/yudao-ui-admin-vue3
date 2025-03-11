<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="产品id" prop="productId">
        <el-input v-model="formData.productId" disabled placeholder="请输入产品id" />
      </el-form-item>
      <el-form-item label="分类属性" prop="productCategoryPropertiesId">
        <el-input v-model="formData.productCategoryPropertiesId" disabled placeholder="请输入产品分类属性id" />
      </el-form-item>
      <el-form-item label="属性" prop="productPropertiesProductId">
        <el-select v-model="formData.productPropertiesProductId" placeholder="请选择产品属性产品">
          <el-option
            v-for="item in products"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="分类属性值" prop="productCategoryPropertiesValue">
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
import { ProductPropertiesMapApi, ProductPropertiesMapVO } from '@/api/erp/product/product/productpropertiesmap'
import { ProductCategoryPropertiesCategoryMapApi,ProductCategoryPropertiesCategoryMapVO } from '@/api/erp/product/category/productcategoryproperties/propertiescategorymap'
import { ProductCategoryApi,ProductCategoryVO } from '@/api/erp/product/category'
import { ProductApi,ProductVO } from '@/api/erp/product/product'

/** 从父组件取值 */
const props = defineProps({
  productCategoryPropertiesId: {
    type: Number,
    default: undefined
  },
  productPropertiesCategory:{
    type: Number,
    default: () => {}
  },
  productId:{
    type: Number,
    default: () => {}
  }
})

/** ERP 产品属性映射 表单 */
defineOptions({ name: 'ProductPropertiesMapForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  productId: null as any,
  productCategoryPropertiesId: null as any,
  productPropertiesProductId: undefined,
  productCategoryPropertiesValue: undefined
})
const formRules = reactive({
  productCategoryPropertiesId: [{ required: true, message: '产品分类属性id不能为空', trigger: 'blur' }],
  productId: [{ required: true, message: '产品id不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
// 产品列表
const products = ref<ProductVO[]>([])

/** 通过 productCategoryPropertiesId查询所有的分类id */
const getProductPropertiesCategoryList = async () => {
  if (props.productCategoryPropertiesId) {
    //构建查询条件
    const params = {
      productCategoryPropertiesId: props.productCategoryPropertiesId
    }
    ProductCategoryPropertiesCategoryMapApi.getProductCategoryPropertiesCategoryMapPage(params).then((res) => {
        const data = res.list as ProductCategoryPropertiesCategoryMapVO[]
        //将所有的productCategoryId 汇总成数组
        const productCategoryIds = data.map((item) => item.productCategoryId)
        getProductList(productCategoryIds)
    })
  }
}

/** 通过productCategoryIds查询所有相关的product */
const getProductList = async (productCategoryIds: number[]) => {
  if (productCategoryIds.length > 0) {
    //构建查询条件
    ProductApi.getProductListByCategoryIds(productCategoryIds).then((res) => {
      
        products.value = res as ProductVO[]
    })
  }
}
/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  //赋值
  formData.value.productId = props.productId
  formData.value.productCategoryPropertiesId = props.productCategoryPropertiesId
await getProductPropertiesCategoryList()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ProductPropertiesMapApi.getProductPropertiesMap(id)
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
    const data = formData.value as unknown as ProductPropertiesMapVO
    if (formType.value === 'create') {
      await ProductPropertiesMapApi.createProductPropertiesMap(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductPropertiesMapApi.updateProductPropertiesMap(data)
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
    productId: null as any,
    productCategoryPropertiesId: null as any,
    productPropertiesProductId: undefined,
    productCategoryPropertiesValue: undefined
  }
  formRef.value?.resetFields()
}
</script>