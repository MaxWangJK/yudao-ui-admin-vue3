<template>
  <Dialog title="新增分类属性值" v-model="valueDialogVisible">
    <el-form ref="valueFormRef" :model="valueFormData" :rules="valueFormRules" label-width="100px" v-loading="formLoading">
      
      <el-form-item label="分类属性值" prop="productCategoryPropertiesValue">
        <el-input v-model="valueFormData.productCategoryPropertiesValue" placeholder="请输入分类属性值" clearable />
      </el-form-item>
     
    </el-form>
    <template #footer>
      <el-button @click="addProductCategoryPropertiesValue" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="valueDialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px" v-loading="formLoading">
      <el-form-item label="分类属性" prop="productCategoryPropertiesId" v-show="false">
        <el-input v-model="formData.productCategoryPropertiesId" placeholder="请输入分类属性" clearable />
      </el-form-item>
      <el-form-item label="分类属性" prop="productPropertiesCn">
        <el-input v-model="formData.productPropertiesCn" placeholder="请输入分类属性" clearable disabled />
      </el-form-item>
      <el-form-item label="产品分类" prop="productCategoryId" v-if="productPropertiesCategory === 1">
        <el-tree-select v-model="formData.productCategoryId" :data="productCategoryTree" :props="defaultProps"
          check-strictly default-expand-all placeholder="请选择上级编号" />
      </el-form-item>
      <el-row  v-if="productPropertiesCategory === 0">
        <el-col :span="21">
          <el-form-item label="分类属性值" prop="productCategoryPropertiesValue">
            <el-select v-model="formData.productCategoryPropertiesValue" placeholder="请选择产品分类属性值" clearable>
              <el-option v-for="dict in productCategoryPropertiesValueList" :key="dict.id"
                :label="dict.productCategoryPropertiesValue" :value="dict.productCategoryPropertiesValue" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="1">
          <span></span>
        </el-col>
        <el-col :span="1">
          <el-button type="primary" @click="openValueForm">新 增</el-button>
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
import { ProductCategoryPropertiesCategoryMapApi, ProductCategoryPropertiesCategoryMapVO } from '@/api/erp/product/category/productcategoryproperties/propertiescategorymap'
import { ProductCategoryApi } from '@/api/erp/product/category'
import { defaultProps, handleTree } from '@/utils/tree'
import { ProductCategoryPropertiesApi } from '@/api/erp/product/category/productcategoryproperties'
import { ProductCategoryPropertiesValueApi, ProductCategoryPropertiesValueVO } from '@/api/erp/product/category/productcategoryproperties/productcategorypropertiesvalue'


/** 产品属性类别 */
let productPropertiesCategory = ref()

/** 产品分类的list */
const productCategoryTree = ref() // 树形结构

/** 从父组件取数据*/
const props = defineProps<{
  productPropertiesCn: string,
  productCategoryPropertiesId: number,
}>();

/** ERP 产品分类属性绑定 表单 */
defineOptions({ name: 'ProductCategoryPropertiesCategoryMapForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
//分类属性值新增弹窗
const valueDialogVisible = ref(false) // 弹窗的是否展示
const valueFormData = ref({
  productCategoryPropertiesValue: null as any
})
const valueFormRules = reactive({
  productCategoryPropertiesValue: [
    { required: true, message: '请输入分类属性值', trigger: 'blur' },
  ]
})
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  productPropertiesCn: null as any,
  productCategoryId: undefined,
  productCategoryPropertiesValue: undefined,
  productCategoryPropertiesId: null as any
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref
/** 分类属性值list */
const productCategoryPropertiesValueList = ref()

/** 新增分类属性值 */
const addProductCategoryPropertiesValue = async () => {
  const data = {
    productCategoryPropertiesId: props.productCategoryPropertiesId,
    productCategoryPropertiesValue: valueFormData.value.productCategoryPropertiesValue
  } 
  await ProductCategoryPropertiesValueApi.createProductCategoryPropertiesValue(data).then((res) => {
    getAllProductCategoryPropertiesValue()
    valueDialogVisible.value = false
    message.success(t('common.createSuccess'))
  })
}

/** 查询分类属性值的可选项 */
const getAllProductCategoryPropertiesValue = async () => {
  await ProductCategoryPropertiesValueApi.getProductCategoryPropertiesValuePage({
    pageNo: 1,
    pageSize: 100,
    productCategoryPropertiesId: props.productCategoryPropertiesId
  }).then((res) => {
    productCategoryPropertiesValueList.value = res.list
  })
}


/** 判断使用下拉还是使用自定义属性 */
const getProductPropertiesCategory = async () => {

  ProductCategoryPropertiesApi.getProductCategoryProperties(props.productCategoryPropertiesId).then((res) => {
    productPropertiesCategory.value = res.productPropertiesCategory
  })
}
/** 打开分类属性值弹窗 */
const openValueForm = () => {
  valueDialogVisible.value = true
}
/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  formData.value.productCategoryPropertiesId = props.productCategoryPropertiesId
  formData.value.productPropertiesCn = props.productPropertiesCn
  await getProductPropertiesCategory()
  await getAllProductCategoryPropertiesValue()
  getAllProductCategory()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ProductCategoryPropertiesCategoryMapApi.getProductCategoryPropertiesCategoryMap(id)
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
  console.log(formData.value)
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ProductCategoryPropertiesCategoryMapVO
    if (formType.value === 'create') {
      await ProductCategoryPropertiesCategoryMapApi.createProductCategoryPropertiesCategoryMap(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductCategoryPropertiesCategoryMapApi.updateProductCategoryPropertiesCategoryMap(data)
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
    productPropertiesCn: null as any,
    productCategoryId: undefined,
    productCategoryPropertiesValue: undefined,
    productCategoryPropertiesId: null as any
  }
  formRef.value?.resetFields()
}

/** 获取所有产品分类 */
const getAllProductCategory = async () => {
  productCategoryTree.value = []
  const data = await ProductCategoryApi.getProductCategoryList({})
  const root: Tree = { id: 0, name: '顶级产品分类', children: [] }
  root.children = handleTree(data, 'id', 'parentId')
  productCategoryTree.value.push(root)
}

/** 通过分类属性查询分类属性的详情 */

</script>