<template>
  <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="0px"
    :inline-message="true">
    <el-table :data="formData" style="width: 100%" show-summary>
      <el-table-column label="序号" type="index" width="100" />
      <el-table-column prop="name" label="支出明显"   />
      <el-table-column label="计划金额(万元)" align="center">
        <el-table-column prop="amount1" label="集团拨款">
          <template #default="scope">
            <el-input v-model="scope.row.materialFund" placeholder="请输入" />
          </template>
        </el-table-column>
        <el-table-column prop="amount1" label="自筹">
          <template #default="scope">
            <el-input v-model="scope.row.materialFund" placeholder="请输入" />
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="实际金额(万元)" align="center">
        <el-table-column prop="state" label="集团拨款">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.materialFund`">
              <el-input v-model="row.materialFund" placeholder="请输入" />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="city" label="自筹">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.materialFund`">
              <el-input v-model="row.materialFund" placeholder="请输入" />
            </el-form-item>
          </template>
        </el-table-column>
      </el-table-column>

    </el-table>

  </el-form>
  <!-- <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加验收经费-新</el-button>
  </el-row> -->
</template>
<script setup lang="ts">
import { MainApi } from '@/api/acceptance/acceptance'

const props = defineProps<{
  acceptanceId: undefined // 验收ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([
  { materialFund: 0, name: '设备购置费' },
  { materialFund: 0, name: '材料费' },
  { materialFund: 0, name: '试验外协费' },
  { materialFund: 0, name: '其他' },
  { materialFund: 0, name: '人员费' }
])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.acceptanceId,
  async (val) => {
    // 1. 重置表单
    //  formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MainApi.getFundsListByAcceptanceId(val)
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
    acceptanceId: undefined,
    equipmentFund: undefined,
    materialFund: undefined,
    experimentFund: undefined,
    peopleFund: undefined,
    otherFund: undefined,
    totalFund: undefined,
  }
  row.acceptanceId = props.acceptanceId
  formData.value.push(row)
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