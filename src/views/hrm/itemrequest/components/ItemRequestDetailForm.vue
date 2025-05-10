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
       <el-table-column label="物品管理ID（关联 hrm_item）" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.itemId`" :rules="formRules.itemId" class="mb-0px!">
            <el-input v-model="row.itemId" placeholder="请输入物品管理ID（关联 hrm_item）" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="领用数量" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.requestCount`" :rules="formRules.requestCount" class="mb-0px!">
            <el-input v-model="row.requestCount" placeholder="请输入领用数量" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="申请说明" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.instructions`" :rules="formRules.instructions" class="mb-0px!">
            <el-input v-model="row.instructions" placeholder="请输入申请说明" />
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
    <el-button @click="handleAdd" round>+ 添加物品申请明细</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { ItemRequestApi } from '@/api/hrm/itemrequest'

const props = defineProps<{
  itemRequestId: undefined // 物品申请ID（关联 hrm_item_request）（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  itemRequestId: [{ required: true, message: '物品申请ID（关联 hrm_item_request）不能为空', trigger: 'blur' }],
  itemId: [{ required: true, message: '物品管理ID（关联 hrm_item）不能为空', trigger: 'blur' }],
  requestCount: [{ required: true, message: '领用数量不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.itemRequestId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await ItemRequestApi.getItemRequestDetailListByItemRequestId(val)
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
    itemRequestId: undefined,
    itemId: undefined,
    requestCount: undefined,
    instructions: undefined
  }
  row.itemRequestId = props.itemRequestId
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