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
       <el-table-column label="经费来源ID" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.sourceId`" :rules="formRules.sourceId" class="mb-0px!">
            <el-input v-model="row.sourceId" placeholder="请输入经费来源ID" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="支出类型ID" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.expenseId`" :rules="formRules.expenseId" class="mb-0px!">
            <el-input v-model="row.expenseId" placeholder="请输入支出类型ID" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="经费科目" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.secondaryCategory`" :rules="formRules.secondaryCategory" class="mb-0px!">
            <el-input v-model="row.secondaryCategory" placeholder="请输入经费科目" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="经费金额" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.amount`" :rules="formRules.amount" class="mb-0px!">
            <el-input v-model="row.amount" placeholder="请输入经费金额" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="经费年度" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.fiscalYear`" :rules="formRules.fiscalYear" class="mb-0px!">
            <el-input v-model="row.fiscalYear" placeholder="请输入经费年度" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="总金额" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.totalAmount`" :rules="formRules.totalAmount" class="mb-0px!">
            <el-input v-model="row.totalAmount" placeholder="请输入总金额" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="单位Id" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.unitId`" :rules="formRules.unitId" class="mb-0px!">
            <el-input v-model="row.unitId" placeholder="请输入单位Id" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="单位名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.unitName`" :rules="formRules.unitName" class="mb-0px!">
            <el-input v-model="row.unitName" placeholder="请输入单位名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="乐观锁" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.revision`" :rules="formRules.revision" class="mb-0px!">
            <el-input v-model="row.revision" placeholder="请输入乐观锁" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="创建人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.createdBy`" :rules="formRules.createdBy" class="mb-0px!">
            <el-input v-model="row.createdBy" placeholder="请输入创建人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.createdTime`" :rules="formRules.createdTime" class="mb-0px!">
            <el-date-picker
              v-model="row.createdTime"
              type="date"
              value-format="x"
              placeholder="选择创建时间"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updatedBy`" :rules="formRules.updatedBy" class="mb-0px!">
            <el-input v-model="row.updatedBy" placeholder="请输入更新人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updatedTime`" :rules="formRules.updatedTime" class="mb-0px!">
            <el-date-picker
              v-model="row.updatedTime"
              type="date"
              value-format="x"
              placeholder="选择更新时间"
            />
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
    <el-button @click="handleAdd" round>+ 添加合同经费</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/contract/contract'

const props = defineProps<{
  contractId: undefined // 合同ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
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
    sourceId: undefined,
    expenseId: undefined,
    secondaryCategory: undefined,
    amount: undefined,
    fiscalYear: undefined,
    totalAmount: undefined,
    unitId: undefined,
    unitName: undefined,
    revision: undefined,
    createdBy: undefined,
    createdTime: undefined,
    updatedBy: undefined,
    updatedTime: undefined,
  }
  row.contractId = props.contractId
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