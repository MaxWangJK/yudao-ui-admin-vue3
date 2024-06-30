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
<!--      <el-table-column label="序号" type="index" width="100" />-->
       <el-table-column label="序号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.orderNumber`" :rules="formRules.number" class="mb-0px!">
            <el-input v-model="row.orderNumber" placeholder="请输入序号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="考核指标" min-width="200">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.asseCheck`" :rules="formRules.check" class="mb-0px!">
            <el-input v-model="row.asseCheck" type="textarea" placeholder="请输入考核指标" />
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
    <el-button @click="handleAdd" round>+ 添加任务书考核指标</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/contract/contract'

const props = defineProps<{
  contractId: undefined // 任务书主键Id（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  contractId: [{ required: true, message: '任务书主键Id不能为空', trigger: 'blur' }],
  number: [{ required: true, message: '序号不能为空', trigger: 'blur' }],
  check: [{ required: true, message: '考核指标不能为空', trigger: 'blur' }],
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
      formData.value = await MainApi.getCheckListByContractId(val)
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
    number: undefined,
    check: undefined,
  }
  row.contractId = props.contractId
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
