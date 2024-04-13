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
       <el-table-column label="姓名" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.name`" :rules="formRules.name" class="mb-0px!">
            <el-input v-model="row.name" placeholder="请输入姓名" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="性别" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.gender`" :rules="formRules.gender" class="mb-0px!">
            <el-input v-model="row.gender" placeholder="请输入性别" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="年龄" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.age`" :rules="formRules.age" class="mb-0px!">
            <el-input v-model="row.age" placeholder="请输入年龄" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="学历" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.education`" :rules="formRules.education" class="mb-0px!">
            <el-input v-model="row.education" placeholder="请输入学历" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="职务（职称）" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.position`" :rules="formRules.position" class="mb-0px!">
            <el-input v-model="row.position" placeholder="请输入职务（职称）" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="从事专业" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.engagingProfession`" :rules="formRules.engagingProfession" class="mb-0px!">
            <el-input v-model="row.engagingProfession" placeholder="请输入从事专业" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="课题主要分工" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.divideWork`" :rules="formRules.divideWork" class="mb-0px!">
            <el-input v-model="row.divideWork" placeholder="请输入课题主要分工" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="所在单位id" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptId`" :rules="formRules.deptId" class="mb-0px!">
            <el-input v-model="row.deptId" placeholder="请输入所在单位id" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="所在单位名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptName`" :rules="formRules.deptName" class="mb-0px!">
            <el-input v-model="row.deptName" placeholder="请输入所在单位名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="排序号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.orderNo`" :rules="formRules.orderNo" class="mb-0px!">
            <el-input v-model="row.orderNo" placeholder="请输入排序号" />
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
    <el-button @click="handleAdd" round>+ 添加合同主要参加人员</el-button>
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
      formData.value = await MainApi.getParticipantListByContractId(val)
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
    name: undefined,
    gender: undefined,
    age: undefined,
    education: undefined,
    position: undefined,
    engagingProfession: undefined,
    divideWork: undefined,
    deptId: undefined,
    deptName: undefined,
    orderNo: undefined,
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