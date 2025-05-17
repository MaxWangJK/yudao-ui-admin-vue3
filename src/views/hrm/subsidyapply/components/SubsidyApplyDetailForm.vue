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
       <el-table-column label="补助类型" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.subsidyType`" :rules="formRules.subsidyType" class="mb-0px!">
            <el-select v-model="row.subsidyType" placeholder="请选择补助类型">
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.HRM_SUBSIDY_TYPE)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
            </el-select>
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="原补助金额" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.beforeMoney`" :rules="formRules.beforeMoney" class="mb-0px!">
            <el-input v-model="row.beforeMoney" placeholder="请输入原补助金额" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="补助后金额" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.afterMoney`" :rules="formRules.afterMoney" class="mb-0px!">
            <el-input v-model="row.afterMoney" placeholder="请输入补助后金额" />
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
    <el-button @click="handleAdd" round>+ 添加补助申请明细</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { SubsidyApplyApi } from '@/api/hrm/subsidyapply'

const props = defineProps<{
  subsidyApplicationId: undefined // 补助申请ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  subsidyApplicationId: [{ required: true, message: '补助申请ID不能为空', trigger: 'blur' }],
  subsidyType: [{ required: true, message: '补助类型不能为空', trigger: 'change' }],
  beforeMoney: [{ required: true, message: '原补助金额不能为空', trigger: 'blur' }],
  afterMoney: [{ required: true, message: '补助后金额不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.subsidyApplicationId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await SubsidyApplyApi.getSubsidyApplyDetailListBySubsidyApplicationId(val)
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
    subsidyApplicationId: undefined,
    subsidyType: undefined,
    beforeMoney: undefined,
    afterMoney: undefined
  }
  row.subsidyApplicationId = props.subsidyApplicationId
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