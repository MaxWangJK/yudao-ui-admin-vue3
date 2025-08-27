<template>
  <div v-loading="loading">
    <div class="flex items-start justify-between">
      <div>
        <span class="text-md font-bold">{{ settlement.projectName || '' }}</span>
      </div>
      <div>
        <slot></slot>
      </div>
    </div>
  </div>
  <ContentWrap class="mt-10px">
    <el-descriptions :column="3" direction="horizontal" class="mb-10px">
      <el-descriptions-item label="项目名称:">
        {{ settlement.projectName || '' }}
      </el-descriptions-item>
      <el-descriptions-item label="枪数:">
        {{ settlement.piles || '' }}
      </el-descriptions-item>
      <el-descriptions-item label="结算周期:">
        {{ formatQuarterPeriod(settlement.settlementPeriod) }}
      </el-descriptions-item>
      <el-descriptions-item label="总期数:">
        {{ settlement.period ?? '' }}
      </el-descriptions-item>
      <el-descriptions-item label="结算开始时间:">
        {{ formatYMD(settlement.startDate) }}
      </el-descriptions-item>
      <el-descriptions-item label="结算结束时间:">
        {{ formatYMD(settlement.endDate) }}
      </el-descriptions-item>
      <el-descriptions-item label="结算日期:">
        {{ formatDateAuto(settlement.settlementDate) }}
      </el-descriptions-item>
    </el-descriptions>
  </ContentWrap>
</template>
<script lang="ts" setup>
import { DICT_TYPE } from '@/utils/dict'
import * as ProjectSettlementApi from '@/api/crm/project/settlement'
import { formatDate } from '@/utils/formatTime'

defineOptions({ name: 'CrmProjectSettlementDetailsHeader' })
const props = defineProps<{
  settlement: ProjectSettlementApi.ProjectSettlementVO // 项目结算信息
  loading: boolean // 加载中
}>()

// 结算周期格式化：'2025-2' => '2025年第二季度'
function formatQuarterPeriod(val?: string) {
  if (!val) return ''
  const match = val.match(/^(\d{4})-(\d)$/)
  if (!match) return val
  const year = match[1]
  const quarter = match[2]
  const quarterMap = { '1': '第一季度', '2': '第二季度', '3': '第三季度', '4': '第四季度' }
  return `${year}年${quarterMap[quarter] || quarter}`
}

// [2025,4,1] => '2025-04-01' 或字符串直接返回
function formatYMD(val?: number[] | string) {
  if (!val) return ''
  if (typeof val === 'string') return val
  if (Array.isArray(val) && val.length === 3) {
    const [y, m, d] = val
    return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  }
  return ''
}

// 金额保留两位小数
function formatAmount(val: any) {
  if (val === null || val === undefined) return ''
  return Number(val).toFixed(2)
}

// 支持时间戳、字符串、Date
function formatDateAuto(val: any) {
  if (!val) return ''
  if (typeof val === 'number') {
    return formatDate(new Date(val), 'YYYY-MM-DD')
  }
  if (typeof val === 'string' || val instanceof Date) {
    return formatDate(val, 'YYYY-MM-DD')
  }
  return ''
}
</script>
