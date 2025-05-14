<template>
    <el-table :data="formData" class="-mt-10px">
       <el-table-column label="产品类型" align="center" min-width="150">
        <template #default="{ row }">
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_CATEGORY" :value="row.category" />
        </template>
      </el-table-column>
      
      <el-table-column label="产品明细类型" align="center" min-width="190">
        <template #default="{ row }">
            <dict-tag :type="DICT_TYPE.CRM_PRODUCT_DETAIL_TYPE" :value="row.detailType" />
        </template>
      </el-table-column>
      <el-table-column label="销售额" align="center" min-width="150">
        <template #default="{ row }">
            {{row.revenueAnalysisVO.salesVolume}}
        </template>
      </el-table-column>
      <el-table-column label="订单量" align="center" min-width="150">
        <template #default="{ row }">
          {{row.revenueAnalysisVO.totalOrderVolume}}
        </template>
      </el-table-column>
      <el-table-column label="营业收入" align="center" min-width="150">
        <template #default="{ row }">
          {{row.revenueAnalysisVO.totalIncome}}
        </template>
      </el-table-column>
       <el-table-column label="收入利率" align="center" min-width="130">
        <template #default="{ row }">
          {{(row.revenueAnalysisVO.incomeInterestRate * 100).toFixed(2) + '%'}}
        </template>
      </el-table-column>
      <el-table-column label="应扣成本" align="center" min-width="150">
        <template #default="{ row }">
          {{row.revenueAnalysisVO.deductibleCost}}
        </template>
      </el-table-column>
      <el-table-column label="利润" align="center" min-width="150">
        <template #default="{ row }">
          {{row.revenueAnalysisVO.profit}}
        </template>
      </el-table-column>
      <el-table-column label="利润率" align="center" min-width="250">
        <template #default="{ row }">
          {{(row.revenueAnalysisVO.profitRate * 100).toFixed(2) + '%'}}
        </template>
      </el-table-column>
      <el-table-column label="您的分润比例" align="center" min-width="150">
        <template #default="{ row }">
            <dict-tag :type="DICT_TYPE.CRM_SERVICE_FEE_INVOICE" :value="row.serviceInvoice" />
        </template>
      </el-table-column>
      <el-table-column label="您的分润收入" align="center" min-width="250">
        <template #default="{ row }">
            <dict-tag :type="DICT_TYPE.CRM_SERVICE_FEE_INVOICE_ITEMS" :value="row.serviceInvoiceItem" />
        </template>
      </el-table-column>
    </el-table>
</template>

<script setup lang="ts">
import { QuotationApi, QuotationVO } from '@/api/crm/quotation'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import * as BusinessApi from '@/api/crm/business'

const props = defineProps<{
  quotationId: undefined, // 报价编号（主表的关联字段）
  products: undefined

}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])

/** 表单值 */
const getData = async (data) => {
  let list = await QuotationApi.getRevenueList(data)
  console.log('%csrc/views/crm/quotation/components/RevenueAnalysis.vue:79 list.totalRevenueAnalysis', 'color: #007acc;', list.totalRevenueAnalysis);
  formData.value = list.quotationProducts
}
const getName = (opt, val) => {
  const arr = opt.filter(v => v.value == val)
  return arr.length ? arr[0]['label'] : ''
}

defineExpose({ getData })
</script>