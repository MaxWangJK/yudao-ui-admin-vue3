<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
    :disabled="disabled"
  >
  <AuthTable v-loading="loading" :fields="formFields" :data="formData" class="-mt-10px">
      <template #productsother>
        <el-table-column label="序号" type="index" width="100" />
       <!-- <el-table-column label="产品编号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.productId`" :rules="formRules.productId" class="mb-0px!">
            <el-input v-model="row.productId" placeholder="请输入产品编号" disabled />
          </el-form-item>
        </template>
      </el-table-column> -->
      </template>
      <template #productsproductName>
        <el-table-column label="产品名称" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.productName`" :rules="formRules.productName" class="mb-0px!" v-if="!type">
              <el-input v-model="row.productName" placeholder="请输入产品名称" disabled />
            </el-form-item>
            <div v-else>
              {{row.productName}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #productscategory>
        <el-table-column label="产品类别" align="center" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.category`" :rules="formRules.category" class="mb-0px!">
              <dict-tag :type="DICT_TYPE.CRM_PRODUCT_CATEGORY" :value="row.category" />
            </el-form-item>
          </template>
        </el-table-column>
      </template>
      <template #productsdetailType>
        <el-table-column label="产品明细" align="center" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.detailType`" :rules="formRules.detailType" class="mb-0px!">
              <dict-tag :type="DICT_TYPE.CRM_PRODUCT_DETAIL_TYPE" :value="row.detailType" />
            </el-form-item>
          </template>
        </el-table-column>
      </template>
      <template #productsproductUnit>
        <el-table-column label="产品单位" align="center" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.productUnit`" :rules="formRules.productUnit" class="mb-0px!" v-if="!type">
              <el-select v-model="row.productUnit" placeholder="产品单位" disabled>
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PRODUCT_UNIT)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
              <dict-tag v-else :type="DICT_TYPE.CRM_PRODUCT_UNIT" :value="row.productUnit" />
          </template>
        </el-table-column>
      </template>
      <template #productsbasicServiceFee>
        <el-table-column label="基础服务费（元）" min-width="130">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.basicServiceFee`" :rules="formRules.basicServiceFee" class="mb-0px!">
              <!-- <el-input v-model="row.basicServiceFee" oninput="value=value.match(/^\d+(?:\.\d{0,2})?/)" placeholder=""  /> -->
              {{row.basicServiceFee}}
            </el-form-item>
          </template>
        </el-table-column>
      </template>
      <template #productsadvancePaymentServiceFee>
        <el-table-column label="垫资服务费（元）" min-width="140">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.offlinePrice`" :rules="formRules.offlinePrice" class="mb-0px!">
              <!-- <el-input v-model="row.offlinePrice" oninput="value=value.match(/^\d+(?:\.\d{0,2})?/)" placeholder=""  /> -->
              {{row.advancePaymentServiceFee}}
            </el-form-item>
          </template>
        </el-table-column>
      </template>
      <template #productsbookingPaymentServiceFee>
        <el-table-column label="代订服务费（元）" min-width="130">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.advancePaymentServiceFee`" :rules="formRules.advancePaymentServiceFee" class="mb-0px!">
              {{row.bookingPaymentServiceFee}}
            </el-form-item>
          </template>
        </el-table-column>
      </template>
      <template #productsbillSortingServiceFee>
        <el-table-column label="票据分拣服务费（元）" min-width="130">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.billSortingServiceFee`" :rules="formRules.billSortingServiceFee" class="mb-0px!">
              {{row.billSortingServiceFee}}
            </el-form-item>
          </template>
        </el-table-column>
      </template>
      <template #productstotalServiceFee>
        <el-table-column label="服务费收入合计（元）" min-width="130">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.totalServiceFee`" :rules="formRules.totalServiceFee" class="mb-0px!">
              {{row.totalServiceFee}}
            </el-form-item>
          </template>
        </el-table-column>
        <!-- <el-table-column label="线上价格" align="center" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.onlinePrice`" :rules="formRules.onlinePrice" class="mb-0px!" v-if="!type">
              <el-input v-model="row.onlinePrice" placeholder="请输入线上价格" disabled />
            </el-form-item>
            <div v-else>
              {{row.onlinePrice}}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="线下价格" align="center" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.offlinePrice`" :rules="formRules.offlinePrice" class="mb-0px!" v-if="!type">
              <el-input v-model="row.offlinePrice" placeholder="请输入线下价格" disabled />
            </el-form-item>
            <div v-else>
              {{row.onlinePrice}}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="总计价格" align="center" min-width="150">
          <template #default="{ row }">
            <div>
              {{row.onlinePrice}}
            </div>
          </template>
        </el-table-column> -->
      </template>
      <template #productsproductInvoice>
        <el-table-column label="产品票据" align="center" min-width="140">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.productInvoice`" :rules="formRules.productInvoice" class="mb-0px!" v-if="!type">
              <el-select v-model="row.productInvoice" placeholder="请选择状态" disabled>
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PRODUCT_INVOICE)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
              <dict-tag v-else :type="DICT_TYPE.CRM_PRODUCT_INVOICE" :value="row.productInvoice" />
          </template>
        </el-table-column>
      </template>
      <template #productsproductInvoiceItem>
        <el-table-column label="产品开具项目" align="center" min-width="160">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.productInvoiceItem`" :rules="formRules.productInvoiceItem" class="mb-0px!" v-if="!type">
              <el-select v-model="row.productInvoiceItem" placeholder="请选择状态" disabled>
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PRODUCT_INVOICE_ITEMS)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
              <dict-tag v-else :type="DICT_TYPE.CRM_PRODUCT_INVOICE_ITEMS" :value="row.productInvoiceItem" />
          </template>
        </el-table-column>
      </template>
      <template #productsserviceInvoice>
        <el-table-column label="服务费票据" align="center" min-width="140">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.serviceInvoice`" :rules="formRules.serviceInvoice" class="mb-0px!" v-if="!type">
              <el-select v-model="row.serviceInvoice" placeholder="服务费票据" disabled>
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.CRM_SERVICE_FEE_INVOICE)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
              <dict-tag v-else :type="DICT_TYPE.CRM_SERVICE_FEE_INVOICE" :value="row.serviceInvoice" />
          </template>
        </el-table-column>
      </template>
      <template #productsserviceInvoiceItem>
        <el-table-column label="服务开具项目" align="center" min-width="160">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.serviceInvoiceItem`" :rules="formRules.serviceInvoiceItem" class="mb-0px!" v-if="!type">
              <el-select v-model="row.serviceInvoiceItem" placeholder="服务开具项目" disabled>
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.CRM_SERVICE_FEE_INVOICE_ITEMS)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
              <dict-tag v-else :type="DICT_TYPE.CRM_SERVICE_FEE_INVOICE_ITEMS" :value="row.serviceInvoiceItem" />
          </template>
        </el-table-column>
      </template>
      <template #productsother1>
        <el-table-column align="center" fixed="right" label="操作" width="60" v-if="!type">
          <template #default="{ $index }">
            <el-button @click="handleDelete($index)" link>—</el-button>
          </template>
        </el-table-column>
      </template>
    </AuthTable>
  </el-form>
</template>
<script setup lang="ts">
import * as ProductApi from '@/api/crm/product'
import { erpPriceInputFormatter, erpPriceMultiply } from '@/utils'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'

const props = defineProps<{
  products: undefined
  disabled: false,
  type: undefined,
  formFields: {}
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  productId: [{ required: true, message: '产品不能为空', trigger: 'blur' }],
  contractPrice: [{ required: true, message: '合同价格不能为空', trigger: 'blur' }],
  count: [{ required: true, message: '产品数量不能为空', trigger: 'blur' }],
  
})
const formRef = ref([]) // 表单 Ref
const productList = ref<ProductApi.ProductVO[]>([]) // 产品列表

/** 初始化设置产品项 */
watch(
  () => props.products,
  async (val) => {
    formData.value = val
  },
  { immediate: true }
)

/** 新增按钮操作 */
const handleAdd = () => {
  const row = {
    id: undefined,
    productId: undefined,
    productUnit: undefined, // 产品单位
    productNo: undefined, // 产品条码
    productPrice: undefined, // 产品价格
    contractPrice: undefined
  }
  formData.value.push(row)
}

/** 删除按钮操作 */
const handleDelete = (index: number) => {
  formData.value.splice(index, 1)
}

/** 处理产品变更 */
const onChangeProduct = (productId, row) => {
  const product = productList.value.find((item) => item.id === productId)
  if (product) {
    row.productUnit = product.unit
    row.productNo = product.no
    row.basicServiceFee = product.basicServiceFee
    row.advancePaymentServiceFee = product.advancePaymentServiceFee
    row.bookingPaymentServiceFee = product.bookingPaymentServiceFee
    row.billSortingServiceFee = product.billSortingServiceFee
    row.totalServiceFee = product.totalServiceFee
  }
}

/** 表单校验 */
const validate = () => {
  return formRef.value.validate()
}
defineExpose({ validate })

/** 初始化 */
onMounted(async () => {
  productList.value = await ProductApi.getProductSimpleList()
})
</script>
