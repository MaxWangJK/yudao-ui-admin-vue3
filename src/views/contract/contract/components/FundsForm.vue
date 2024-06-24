<template>
  <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="0px"
    :inline-message="true">
    <el-table :data="formData" class="-mt-10px" :span-method="objectSpanMethod" 
    show-summary>
  
      <el-table-column prop="id" label="科目" width="180" />
      <el-table-column prop="name" label="其中" />
      <el-table-column prop="amount1" label="2024年">
      <template  #default="scope">
        <el-input v-model="scope.row.amount2" placeholder="请输入" />
      </template>
      </el-table-column>
      <el-table-column prop="amount2" label="2025年">
      <template  #default="scope">
        <el-input v-model="scope.row.amount2" placeholder="请输入" />
      </template>
      </el-table-column>
      <el-table-column prop="amount3" label="2026年" >
      <template  #default="scope">
        <el-input v-model="scope.row.amount3" placeholder="请输入" />
      </template>
      </el-table-column>
      <el-table-column prop="count" label="合计" />
    </el-table>
  </el-form>
  <!-- <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加任务书经费</el-button>
  </el-row> -->
</template>
<script setup lang="ts">
import { MainApi } from '@/api/contract/contract'
import type { TableColumnCtx } from 'element-plus'
const props = defineProps<{
  contractId: undefined // 任务书ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
// const formData = ref([])
const formData: User[] = [
  {
    id: '设备购置费',
    name: '集团经费',
    amount1: 0,
    amount2: 0,
    amount3: 0,
    count:0,
  },
  {
    id: '设备购置费',
    name: '企业自筹经费',
    amount1: 0,
    amount2: 0,
    count:0,
    amount3:0,
  },
  {
    id: '材料费',
    name: '集团经费',
    amount1: 0,
    amount2: 0,
    amount3: 0,
    count:0,
  },{
    id: '材料费',
    name: '企业自筹经费',
    amount1: 0,
    amount2: 0,
    amount3:0,
    count:0,
  },
  {
    id: '试验外协费',
    name: '集团经费',
    amount1: 0,
    amount2: 0,
    amount3: 0,
    count:0,
  },{
    id: '试验外协费',
    name: '企业自筹经费',
    amount1: 0,
    amount2: 0,
    amount3:0,
    count:0,
  },
  {
    id: '人员费用',
    name: '集团经费',
    amount1: 0,
    amount2: 0,
    amount3: 0,
    count:0,
  },{
    id: '其他费用',
    name: '企业自筹经费',
    amount1: 0,
    amount2: 0,
    amount3:0,
    count:0,
  }, {
    id: '其他费用',
    name: '企业自筹经费',
    amount1: 0,
    amount2: 0,
    amount3:0,
    count:0,
  }
]
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.contractId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MainApi.getFundsListByContractId(val)
    } finally {
      formLoading.value = false
    }
  },
  { immediate: true }
)

/** 新增按钮操作 */
const handleAdd = () => {
  const row = {
    id: undefined,
    contractId: undefined,
    fiscalYear: undefined,
    sourceExpend: undefined,
    sGroupFund: undefined,
    sGovernmentFund: undefined,
    sSelfFinancing: undefined,
    sOtherFund: undefined,
    sTotalFund: undefined,
    equipmentFund: undefined,
    materialFund: undefined,
    experimentFund: undefined,
    peopleFund: undefined,
    otherFund: undefined,
    totalFund: undefined,
  }
  row.contractId = props.contractId
  formData.value.push(row)
}
interface User {
  id: string
  name: string
  amount1: number
  amount2: number
  amount3: number
  count:number
}
interface SpanMethodProps {
  row: User
  column: TableColumnCtx<User>
  rowIndex: number
  columnIndex: number
}
const objectSpanMethod = ({
  row,
  column,
  rowIndex,
  columnIndex,
}: SpanMethodProps) => {
  if (columnIndex === 0 ||  columnIndex === 5 ) {
    if (rowIndex==0 || rowIndex==2 || rowIndex==4 || rowIndex==7  ) {
      return {
        rowspan: 2,
        colspan: 1,
      }
    }else if(rowIndex==6){
      return {
        rowspan: 1,
        colspan: 1,
      }
    }  else {
      return {
        rowspan: 0,
        colspan: 0,
      }
    }
  }
}

/** 删除按钮操作 */
const handleDelete = (index) => {
  formData.value.splice(index, 1)
}

/** 表单校验 */
const validate = () => {
  return formRef.value.validate()
}

/** 表单值 */
const getData = () => {
  return formData.value
}

defineExpose({ validate, getData })
</script>