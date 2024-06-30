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
       <el-table-column label="设备名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.name`" :rules="formRules.name" class="mb-0px!">
            <el-input v-model="row.name" placeholder="请输入设备名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="设备型号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.type`" :rules="formRules.type" class="mb-0px!">
            <el-select v-model="row.type" placeholder="请选择设备型号">
                <el-option label="请选择字典生成" value="" />
            </el-select>
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="费用" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.expense`" :rules="formRules.expense" class="mb-0px!">
            <el-input v-model="row.expense" placeholder="请输入费用" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="生产厂家（供应商）" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.supplier`" :rules="formRules.supplier" class="mb-0px!">
            <el-input v-model="row.supplier" placeholder="请输入生产厂家（供应商）" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="作用" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.influence`" :rules="formRules.influence" class="mb-0px!">
            <el-input v-model="row.influence" placeholder="请输入作用" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="课题实施所需的其他配套条件" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.complement`" :rules="formRules.complement" class="mb-0px!">
            <el-input v-model="row.complement" placeholder="请输入课题实施所需的其他配套条件"  @change="setData"/>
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
    <el-button @click="handleAdd" round>+ 添加项目所需设备</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/contract/contract'

const props = defineProps<{
  contractId: undefined // 合同主键Id（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref
const emit = defineEmits(['getData'])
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
      formData.value = await MainApi.getDeviceListByContractId(val)
    } finally {
      formLoading.value = false
    }
  },
  { immediate: true }
)
const setData = () =>{
  emit('getData',formData.value)
}
/** 新增按钮操作 */
const handleAdd = () => {
  const row = {
    id: undefined,
    contractId: undefined,
    name: undefined,
    type: undefined,
    expense: undefined,
    supplier: undefined,
    influence: undefined,
    complement: undefined,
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