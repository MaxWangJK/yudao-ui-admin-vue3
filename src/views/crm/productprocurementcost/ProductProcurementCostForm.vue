<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="50%">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="164px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="产品名称" prop="projectId">
            <el-select
              v-model="formData.projectId"
              @change="changeProduct"
              clearable
              filterable
              placeholder="请选择产品名称"
            >
              <el-option
                v-for="item in productList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="产品编号" prop="projectCode">
            <el-input v-model="formData.projectCode" disabled placeholder="" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="客单价" prop="customerPrice">
            <el-input v-model="formData.customerPrice" placeholder="请输入客单价" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="采购成本" prop="purchaseCost">
            <el-input v-model="formData.purchaseCost" placeholder="请输入采购成本" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="代理费前返比例/金额" prop="agentFeePreReturn">
            <el-input v-model="formData.agentFeePreReturn" placeholder="请输入代理费前返比例/金额" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="代理费后返比例/金额" prop="agentFeePostReturn">
            <el-input v-model="formData.agentFeePostReturn" placeholder="请输入代理费后返比例/金额" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="线上溢价率" prop="onlineMarkupRate">
            <el-input v-model="formData.onlineMarkupRate" placeholder="请输入线上溢价率" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="线下溢价率" prop="offlineMarkupRate">
            <el-input v-model="formData.offlineMarkupRate" placeholder="请输入线下溢价率" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="税费成本" prop="taxCost">
            <el-input v-model="formData.taxCost" placeholder="请输入税费成本" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="管理成本" prop="managementCost">
            <el-input v-model="formData.managementCost" placeholder="请输入管理成本" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结算对账成本" prop="settlementReconciliationCost">
            <el-input v-model="formData.settlementReconciliationCost" placeholder="请输入结算对账成本" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结算开票成本" prop="settlementInvoiceCost">
            <el-input v-model="formData.settlementInvoiceCost" placeholder="请输入结算开票成本" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="顾问订单成本" prop="consultantOrderCost">
            <el-input v-model="formData.consultantOrderCost" placeholder="请输入顾问订单成本" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="溢价分佣" prop="markupCommission">
            <el-input v-model="formData.markupCommission" placeholder="请输入溢价分佣" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="顾问管理" prop="consultantManagement">
            <el-input v-model="formData.consultantManagement" placeholder="请输入顾问管理" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="基础服务费" prop="basicServiceFee">
            <el-input v-model="formData.basicServiceFee" placeholder="请输入顾问管理" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="代订服务费" prop="bookingPaymentServiceFee">
            <el-input v-model="formData.bookingPaymentServiceFee" placeholder="请输入顾问管理" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="票据分拣服务费" prop="billSortingServiceFee">
            <el-input v-model="formData.billSortingServiceFee" placeholder="请输入顾问管理" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input type="textarea" :rows="5" v-model="formData.remark" placeholder="请输入备注" />
          </el-form-item>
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
import { ProductProcurementCostApi, ProductProcurementCostVO } from '@/api/crm/productprocurementcost'

/** 产品采购成本 表单 */
defineOptions({ name: 'ProductProcurementCostForm' })
import * as ProductApi from '@/api/crm/product'

const productList = ref<ProductApi.ProductVO[]>([]) // 产品列表
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  projectId: undefined,
  projectCode: undefined,
  category: undefined,
  detailType: undefined,
  unit: undefined,
  customerPrice: undefined,
  purchaseCost: undefined,
  agentFeePreReturn: undefined,
  agentFeePostReturn: undefined,
  onlineMarkupRate: undefined,
  offlineMarkupRate: undefined,
  taxCost: undefined,
  managementCost: undefined,
  settlementReconciliationCost: undefined,
  settlementInvoiceCost: undefined,
  consultantOrderCost: undefined,
  markupCommission: undefined,
  consultantManagement: undefined,
  remark: undefined,
})
const formRules = reactive({
  projectId: [{ required: true, message: '产品ID不能为空', trigger: 'blur' }],
  customerPrice: [{ required: true, message: '客单价不能为空', trigger: 'blur' }],
  purchaseCost: [{ required: true, message: '采购成本不能为空', trigger: 'blur' }],
  agentFeePreReturn: [{ required: true, message: '代理费前返比例/金额不能为空', trigger: 'blur' }],
  agentFeePostReturn: [{ required: true, message: '代理费后返比例/金额不能为空', trigger: 'blur' }],
  onlineMarkupRate: [{ required: true, message: '线上溢价率不能为空', trigger: 'blur' }],
  offlineMarkupRate: [{ required: true, message: '线下溢价率不能为空', trigger: 'blur' }],
  taxCost: [{ required: true, message: '税费成本不能为空', trigger: 'blur' }],
  managementCost: [{ required: true, message: '管理成本不能为空', trigger: 'blur' }],
  settlementReconciliationCost: [{ required: true, message: '结算对账成本不能为空', trigger: 'blur' }],
  settlementInvoiceCost: [{ required: true, message: '结算开票成本不能为空', trigger: 'blur' }],
  consultantOrderCost: [{ required: true, message: '顾问订单成本不能为空', trigger: 'blur' }],
  markupCommission: [{ required: true, message: '溢价分佣不能为空', trigger: 'blur' }],
  consultantManagement: [{ required: true, message: '顾问管理不能为空', trigger: 'blur' }],
  basicServiceFee: [{ required: true, message: '基础服务费不能为空', trigger: 'blur' }],
  bookingPaymentServiceFee: [{ required: true, message: '代订服务费不能为空', trigger: 'blur' }],
  billSortingServiceFee: [{ required: true, message: '票据分拣服务费不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  console.log('%csrc/views/crm/productprocurementcost/ProductProcurementCostForm.vue:172 id', 'color: #007acc;', id);
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ProductProcurementCostApi.getProductProcurementCost(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗


const changeProduct = (val) => {
  let arr = productList.value.filter(v => v.id === val)
  if (arr.length) {
    formData.value.projectCode = arr[0]['no']
    formData.value.category = arr[0]['category']
    formData.value.detailType = arr[0]['detailType']
    formData.value.unit = arr[0]['unit']
  }
}
/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ProductProcurementCostVO
    if (formType.value === 'create') {
      await ProductProcurementCostApi.createProductProcurementCost(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProductProcurementCostApi.updateProductProcurementCost(data)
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
    projectId: undefined,
    projectCode: undefined,
    customerPrice: undefined,
    purchaseCost: undefined,
    agentFeePreReturn: undefined,
    agentFeePostReturn: undefined,
    onlineMarkupRate: undefined,
    offlineMarkupRate: undefined,
    taxCost: undefined,
    managementCost: undefined,
    settlementReconciliationCost: undefined,
    settlementInvoiceCost: undefined,
    consultantOrderCost: undefined,
    markupCommission: undefined,
    consultantManagement: undefined,
    remark: undefined,
  }
  formRef.value?.resetFields()
}
onMounted( async() => {
  productList.value = await ProductApi.getProductSimpleList()

})
</script>
