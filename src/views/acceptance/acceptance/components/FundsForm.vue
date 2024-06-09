<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
  >
    <el-table :data="formData" class="-mt-10px">
      <el-table-column label="序号" type="index" width="100" />
       <el-table-column label="设备购置费" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.equipmentFund`" :rules="formRules.equipmentFund" class="mb-0px!">
            <el-input v-model="row.equipmentFund" placeholder="请输入设备购置费" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="材料费" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.materialFund`" :rules="formRules.materialFund" class="mb-0px!">
            <el-input v-model="row.materialFund" placeholder="请输入材料费" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="实验外协费" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.experimentFund`" :rules="formRules.experimentFund" class="mb-0px!">
            <el-input v-model="row.experimentFund" placeholder="请输入实验外协费" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="人员费用" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.peopleFund`" :rules="formRules.peopleFund" class="mb-0px!">
            <el-input v-model="row.peopleFund" placeholder="请输入人员费用" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="其他费用" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.otherFund`" :rules="formRules.otherFund" class="mb-0px!">
            <el-input v-model="row.otherFund" placeholder="请输入其他费用" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="总金额" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.totalFund`" :rules="formRules.totalFund" class="mb-0px!">
            <el-input v-model="row.totalFund" placeholder="请输入总金额" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="right" label="操作" width="60">
        <template #default="{ $index }">
          <el-button @click="handleDelete($index)" link>—</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-form>
  <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加验收经费-新</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/acceptance/acceptance'

const props = defineProps<{
  acceptanceId: undefined // 验收ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.acceptanceId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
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