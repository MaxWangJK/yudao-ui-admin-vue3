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
       <el-table-column label="序号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.number`" :rules="formRules.number" class="mb-0px!">
            <el-input v-model="row.number" placeholder="请输入序号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="考核指标" min-width="200">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.check`" :rules="formRules.check" class="mb-0px!">
            <el-input v-model="row.check" type="textarea" placeholder="请输入考核指标" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="实际完成情况" min-width="200">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.actual`" :rules="formRules.actual" class="mb-0px!">
            <el-input v-model="row.actual" type="textarea" placeholder="请输入实际完成情况" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="是否完成：0：未完成 1：完成" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.isComplete`" :rules="formRules.isComplete" class="mb-0px!">
            <el-select v-model="row.isComplete" placeholder="请选择是否完成：0：未完成 1：完成">
                <el-option
                  v-for="dict in getStrDictOptions(DICT_TYPE.IS_COMPLETE)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
            </el-select>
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
    <el-button @click="handleAdd" round>+ 添加验收考核指标</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { MainApi } from '@/api/acceptance/acceptance'

const props = defineProps<{
  acceptanceId: undefined // 验收主键ID（主表的关联字段）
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
      formData.value = await MainApi.getCheckListByAcceptanceId(val)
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
    number: undefined,
    check: undefined,
    actual: undefined,
    isComplete: undefined,
  }
  row.acceptanceId = props.acceptanceId
  formData.value.push(row)
}

const message = useMessage() // 消息弹窗
/** 删除按钮操作 */
const handleDelete = async (index) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    formData.value.splice(index, 1)
  } catch {}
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