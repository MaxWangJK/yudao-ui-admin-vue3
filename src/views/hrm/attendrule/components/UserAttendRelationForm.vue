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
       <el-table-column label="员工ID" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.userId`" :rules="formRules.userId" class="mb-0px!">
            <el-input v-model="row.userId" placeholder="请输入员工ID" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="部门ID" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptId`" :rules="formRules.deptId" class="mb-0px!">
            <el-input v-model="row.deptId" placeholder="请输入部门ID" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="岗位ID" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.postId`" :rules="formRules.postId" class="mb-0px!">
            <el-input v-model="row.postId" placeholder="请输入岗位ID" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="绑定类型：1员工 2部门 3岗位" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.bindType`" :rules="formRules.bindType" class="mb-0px!">
            <el-select v-model="row.bindType" placeholder="请选择绑定类型：1员工 2部门 3岗位">
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.HRM_BIND_TYPE)"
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
    <el-button @click="handleAdd" round>+ 添加考勤关系</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { AttendRuleApi } from '@/api/hrm/attendrule'

const props = defineProps<{
  ruleId: undefined // 绑定的规则（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  ruleId: [{ required: true, message: '绑定的规则不能为空', trigger: 'blur' }],
  bindType: [{ required: true, message: '绑定类型：1员工 2部门 3岗位不能为空', trigger: 'change' }]
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.ruleId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await AttendRuleApi.getUserAttendRelationListByRuleId(val)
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
    ruleId: undefined,
    userId: undefined,
    deptId: undefined,
    postId: undefined,
    bindType: undefined
  }
  row.ruleId = props.ruleId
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