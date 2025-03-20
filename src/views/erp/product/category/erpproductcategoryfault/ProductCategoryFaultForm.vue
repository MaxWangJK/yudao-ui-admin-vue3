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
        <!-- 普通显示 -->
        <el-select v-model="formData.productCategoryId" placeholder="请选择产品分类" @change="limitFaultPart" disabled filterable clearable>
          <el-option v-for="item in productCategoryList" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="故障部位" prop="productFaultPart">
        <el-select v-model="formData.productFaultPart" placeholder="请选择故障部位">
          <el-option
            v-for="dict in dictfaultPartListSelect"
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
          <el-radio
            v-for="dict in getStrDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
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
          <el-radio
            v-for="dict in getStrDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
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
import { defineProps } from 'vue';
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { ProductCategoryFaultApi, ProductCategoryFaultVO } from '@/api/erp/product/category/erpproductcategoryfault'
import { ProductCategoryVO } from '@/api/erp/product/category'
import { ProductCategoryPartApi, ProductCategoryPartVO} from '@/api/erp/product/category/productcategorypart'

/** 从父组件取productCategoryList数组*/
const props = defineProps<{
  productCategoryList: ProductCategoryVO[]
  productCategoryId: number
  
}
>();

/** 定义一个类型部位数组 */
const productCategoryPartList = ref<ProductCategoryPartVO[]>([])

/** 定义一个字典类型的故障部位数组 */
let dictfaultPartList = ref<{ value: string, label: string }[]>([])
let dictfaultPartListSelect = ref<{ value: string, label: string }[]>([])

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
  productCategoryId:  null as number | null,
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
  productCategoryId: [{ required: true, message: '产品分类不能为空', trigger: 'blur' }],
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
  formData.value.productCategoryId = props.productCategoryId

  // 修改时，设置数据
  if (id) {
    formLoading.value = true

    try {
      const data = await ProductCategoryFaultApi.getProductCategoryFault(id)
      formData.value = {
        ...data,
        ifAffectRecycle: data.ifAffectRecycle ? 'true' : 'false' ,// 转换为字典对应的值
        ifAffectSale: data.ifAffectSale? 'true' : 'false' // 转换为字典对应的值
        
      }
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
    productCategoryId: null as number | null,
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

/** 获取现在的产品分类id，通过产品分类id查询产品分类部位数组 */
const limitFaultPart = (productCategoryId: number) => {
  if (productCategoryId) {
    // 清空故障部位
    formData.value.productFaultPart = undefined
    ProductCategoryPartApi.getProductCategoryPartPage({ productCategoryId })
      .then(res => {
        productCategoryPartList.value = res.list
        //拿到所有的故障部位，然后在表单中显示
        const faultPartList = productCategoryPartList.value.map(item => item.productFaultPart)
        // 过滤出faultPartList中没有的dictfaultPartList
        dictfaultPartListSelect.value = dictfaultPartList.value.filter(item => faultPartList.includes(item.value))
      })
  }
}

/** 创建页面 */
onMounted(() => {
  dictfaultPartList.value = getStrDictOptions(DICT_TYPE.ERP_PRODUCT_FAULT_PART)
  dictfaultPartListSelect.value = dictfaultPartList.value
})
</script>