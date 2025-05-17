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
       <el-table-column label="单位名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.companyName`" :rules="formRules.companyName" class="mb-0px!">
            <el-input v-model="row.companyName" placeholder="请输入单位名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="部门名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptName`" :rules="formRules.deptName" class="mb-0px!">
            <el-input v-model="row.deptName" placeholder="请输入部门名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="职位名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.postName`" :rules="formRules.postName" class="mb-0px!">
            <el-input v-model="row.postName" placeholder="请输入职位名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="开始日期" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.startDate`" :rules="formRules.startDate" class="mb-0px!">
            <el-date-picker
              v-model="row.startDate"
              type="date"
              value-format="x"
              placeholder="选择开始日期"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="离职日期" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.endDate`" :rules="formRules.endDate" class="mb-0px!">
            <el-date-picker
              v-model="row.endDate"
              type="date"
              value-format="x"
              placeholder="选择离职日期"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="待遇（元/月）" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.monthlySalary`" :rules="formRules.monthlySalary" class="mb-0px!">
            <el-input v-model="row.monthlySalary" placeholder="请输入待遇（元/月）" />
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
    <el-button @click="handleAdd" round>+ 添加工作经历信息</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { UserApi } from '@/api/hrm/user'

const props = defineProps<{
  userId: undefined // 员工档案ID（关联hrm_user_infor）（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID（关联hrm_user_infor）不能为空', trigger: 'blur' }],
  companyName: [{ required: true, message: '单位名称不能为空', trigger: 'blur' }],
  deptName: [{ required: true, message: '部门名称不能为空', trigger: 'blur' }],
  postName: [{ required: true, message: '职位名称不能为空', trigger: 'blur' }],
  startDate: [{ required: true, message: '开始日期不能为空', trigger: 'blur' }],
  endDate: [{ required: true, message: '离职日期不能为空', trigger: 'blur' }],
  monthlySalary: [{ required: true, message: '待遇（元/月）不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.userId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await UserApi.getUserWorkInfoListByUserId(val)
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
    userId: undefined,
    companyName: undefined,
    deptName: undefined,
    postName: undefined,
    startDate: undefined,
    endDate: undefined,
    monthlySalary: undefined
  }
  row.userId = props.userId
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