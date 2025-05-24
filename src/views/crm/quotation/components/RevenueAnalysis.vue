<template>
    <AuthTable :data="formData" :fields="formFields" class="-mt-10px" v-loading="loading" :summary-method="getSummaries"
    show-summary :span-method="arraySpanMethod">
      <template #quotationProductscategory>
        <el-table-column label="产品类型" align="center" min-width="150">
          <template #default="{ row }">
            <dict-tag :type="DICT_TYPE.CRM_PRODUCT_CATEGORY" :value="row.category" />
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsdetailType>
        <el-table-column label="产品明细类型" align="center" min-width="190">
          <template #default="{ row }">
              <dict-tag :type="DICT_TYPE.CRM_PRODUCT_DETAIL_TYPE" :value="row.detailType" />
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOsalesVolume>
        <el-table-column label="销售额" align="center" prop="revenueAnalysisVO.salesVolume" min-width="150">
          <template #default="{ row }">
              {{row.revenueAnalysisVO.salesVolume}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOtotalOrderVolume>
        <el-table-column label="订单量" align="center" prop="revenueAnalysisVO.totalOrderVolume" min-width="150">
          <template #default="{ row }">
            {{row.revenueAnalysisVO.totalOrderVolume}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOtotalIncome>
        <el-table-column label="营业收入" align="center" prop="revenueAnalysisVO.totalIncome" min-width="150">
          <template #default="{ row }">
            {{row.revenueAnalysisVO.totalIncome}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOincomeInterestRate>
        <el-table-column label="收入利率（%）" align="center" prop="revenueAnalysisVO.incomeInterestRate" min-width="130">
          <template #default="{ row }">
            {{(row.revenueAnalysisVO.incomeInterestRate * 100).toFixed(2) + '%'}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOdeductibleCost>
        <el-table-column label="应扣成本" align="center" prop="revenueAnalysisVO.deductibleCost" min-width="150">
          <template #default="{ row }">
            {{row.revenueAnalysisVO.deductibleCost}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOprofit>
        <el-table-column label="利润" align="center" prop="revenueAnalysisVO.profit" min-width="150">
          <template #default="{ row }">
            {{row.revenueAnalysisVO.profit}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOprofitRate>
        <el-table-column label="利润率（%）" align="center" prop="revenueAnalysisVO.profitRate" min-width="250">
          <template #default="{ row }">
            {{(row.revenueAnalysisVO.profitRate * 100).toFixed(2) + '%'}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOprofitSharingRatio>
        <el-table-column label="您的分润比例（%）" align="center" prop="revenueAnalysisVO.profitSharingRatio" min-width="150">
          <template #default="{ row }">
              <!-- <dict-tag :type="DICT_TYPE.CRM_SERVICE_FEE_INVOICE" :value="row.serviceInvoice" /> -->
            {{(row.revenueAnalysisVO.profitSharingRatio * 100).toFixed(2) + '%'}}
          </template>
        </el-table-column>
      </template>
      <template #quotationProductsrevenueAnalysisVOprofitSharingIncome>
        <el-table-column label="您的分润收入" align="center" prop="revenueAnalysisVO.profitSharingIncome" min-width="250">
          <template #default="{ row }">
            {{row.revenueAnalysisVO.profitSharingIncome}}
          </template>
        </el-table-column>
      </template>
    </AuthTable>
</template>

<script setup lang="ts">
import { QuotationApi, QuotationVO } from '@/api/crm/quotation'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import * as BusinessApi from '@/api/crm/business'

const props = defineProps<{
  quotationId: undefined, // 报价编号（主表的关联字段）
  products: undefined
  formFields: {}
}>()
const loading = ref(false) // 列表的加载中
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
interface RevenueAnalysisVO {
  id: string
  name: string
  salesVolume: number
  totalOrderVolume: number
  totalIncome: number
  incomeInterestRate: number
  deductibleCost: number
  profit: number
  profitRate: number
}

interface SummaryMethodProps<T = RevenueAnalysisVO> {
  columns: TableColumnCtx<T>[]
  data: T[]
}

interface Product {
  id: number
  productName: string
  revenueAnalysisVO: RevenueAnalysisVO
}
const getSummaries = (param: SummaryMethodProps<Product>) => {
  const { columns, data } = param
  const sums: string[] = []

  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }

    const property = column.property
    
    const isNestedField = property ? property.includes('.') : ''

    let values: number[] = []

    if (isNestedField) {
      const [parentField, childField] = property.split('.')
      values = data.map((item) => {
        const parentValue = item[parentField as keyof Product]
        return parentValue ? Number((parentValue as any)[childField]) : NaN
      })
    } else {
      values = data.map((item) => Number(item[property as keyof Product]))
    }

    if (!values.every((value) => Number.isNaN(value))) {
      let total = `${values.reduce((prev, curr) => {
        const value = Number(curr)
        if (!Number.isNaN(value)) {
          if(property === 'revenueAnalysisVO.profitSharingIncome' || property === 'revenueAnalysisVO.profitSharingRatio') return value
          
          return prev + value
        } else {
          return prev
        }
      }, 0)}`
       // 检查是否是百分比字段
      if (column.label.includes('%')) {
        sums[index] = `${(total * 100).toFixed(2)}%` // 转换为百分比格式
      } else {
        sums[index] = `${Number(total).toFixed(2)}` // 保留两位小数
      }
    } else {
      sums[index] = ''
    }
  })

  return sums
}
/** 表单值 */
const getData = async (data) => {
  loading.value = true
  try {
  let list = await QuotationApi.getRevenueList(data)
  list.quotationProducts.forEach(v => {
    v.revenueAnalysisVO.profitSharingRatio = list.totalRevenueAnalysis.profitSharingRatio
    v.revenueAnalysisVO.profitSharingIncome = list.totalRevenueAnalysis.profitSharingIncome
  })
  formData.value = list.quotationProducts
  } finally {
    loading.value = false
  }
}
const getName = (opt, val) => {
  const arr = opt.filter(v => v.value == val)
  return arr.length ? arr[0]['label'] : ''
}

defineExpose({ getData })


const arraySpanMethod = ({
  row,
  column,
  rowIndex,
  columnIndex,
}) => {
  if (column.property === 'revenueAnalysisVO.profitSharingIncome' || column.property === 'revenueAnalysisVO.profitSharingRatio') {
    if (rowIndex=== 0) {
      return {
        rowspan: formData.value.length,
        colspan: 1,
      }
    } else {
      return {
        rowspan: 0,
        colspan: 0,
      }
    }
  }
}
</script>