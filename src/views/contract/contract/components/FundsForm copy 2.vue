<template>
  <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="0px"
    :inline-message="true">
    <el-table :data="formData" class="-mt-10px" :span-method="objectSpanMethod" show-summary>

      <el-table-column prop="id" label="科目" width="180" />
      <el-table-column prop="name" label="其中" />
      <el-table-column prop="amount1" :label='item + "年"' v-for="(item, index) in rows" :key="index">
        <template #default="scope">
          <el-input-number v-model="scope.row[item]" :precision="2"  @change="changeNum" :min="0" :max="9999999"/>
        </template>
      </el-table-column>
      <el-table-column prop="count" label="合计">
        <template #default="scope">
        {{scope.row.count}}
        </template>
      </el-table-column>
    </el-table>
  </el-form>
  <!-- <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加任务书经费</el-button>
  </el-row> -->
</template>
<script setup lang="ts">
import { dateFormatter3 } from '@/utils/formatTime'
const props = defineProps<{
  dataMain: {},
  contractId: undefined // 任务书ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
// const formData = ref([])
const rows = ref([])
const formData = ref([
  {
    id: '设备购置费',
    name: '集团经费',
    count: 0,
  },
  {
    id: '设备购置费',
    name: '企业自筹经费',
    count: 0,
  },
  {
    id: '材料费',
    name: '集团经费',
    count: 0,
  }, {
    id: '材料费',
    name: '企业自筹经费',
    count: 0,
  },
  {
    id: '试验外协费',
    name: '集团经费',
    count: 0,
  }, {
    id: '试验外协费',
    name: '企业自筹经费',
    count: 0,
  },
  {
    id: '人员费用',
    name: '集团经费',
    count: 0,
  }, {
    id: '其他费用',
    name: '集团经费',
    count: 0,
  }, {
    id: '其他费用',
    name: '企业自筹经费',
    count: 0,
  }
])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref


/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.contractId,
  async (val) => {
    // 1. 重置表单
    // formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      // formData.value = await MainApi.getFundsListByContractId(val)
    } finally {
      formLoading.value = false
    }
  },
  { immediate: true }
)
watch(
  () => props.dataMain,
  (dataMain) => {
    rows.value = []
    if (dataMain.beginDate && dataMain.endDate) {
      var a1 = Number(dateFormatter3(dataMain.beginDate))
      var a2 = Number(dateFormatter3(dataMain.endDate))
      for (var i = a1; i <= a2; i++) {
        rows.value.push(i);
        for (var j = 0; j < formData.value.length; j++) {
          formData.value[j][i] = 0
        }
      }
    }
  },
  { immediate: true }
)
 const changeNum =()=>{
  for (var j = 0; j < formData.value.length; j++) {
      var count = 0 
           for(var i=0;i<rows.value.length;i++){
            count= count + formData.value[j][rows.value[i]]
           }
           formData.value[j].count = count
        }
        formData.value[0].count =  formData.value[0].count +formData.value[1].count
        formData.value[1].count= 0
        formData.value[2].count =  formData.value[2].count +formData.value[3].count
        formData.value[3].count= 0
        formData.value[4].count =  formData.value[4].count +formData.value[5].count
        formData.value[5].count= 0
        formData.value[7].count =  formData.value[7].count +formData.value[8].count
        formData.value[8].count= 0
      
 }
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


const objectSpanMethod = ({
  row,
  column,
  rowIndex,
  columnIndex,
}) => {
  if (columnIndex === 0 || columnIndex == (rows.value.length+2)) {
    if (rowIndex == 0 || rowIndex == 2 || rowIndex == 4 || rowIndex == 7) {
      return {
        rowspan: 2,
        colspan: 1,
      }
    } else if (rowIndex == 6) {

      return {
        rowspan: 1,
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