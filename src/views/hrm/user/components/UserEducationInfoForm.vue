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
       <el-table-column label="学历" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.education`" :rules="formRules.education" class="mb-0px!">
            <el-input v-model="row.education" placeholder="请输入学历" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="入学日期" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.beginDate`" :rules="formRules.beginDate" class="mb-0px!">
            <el-date-picker
              v-model="row.beginDate"
              type="date"
              value-format="x"
              placeholder="选择入学日期"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="毕业日期" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.graduationDate`" :rules="formRules.graduationDate" class="mb-0px!">
            <el-date-picker
              v-model="row.graduationDate"
              type="date"
              value-format="x"
              placeholder="选择毕业日期"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="学校名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.schoolName`" :rules="formRules.schoolName" class="mb-0px!">
            <el-input v-model="row.schoolName" placeholder="请输入学校名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="专业名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.major`" :rules="formRules.major" class="mb-0px!">
            <el-input v-model="row.major" placeholder="请输入专业名称" />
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
    <el-button @click="handleAdd" round>+ 添加教育信息</el-button>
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
  education: [{ required: true, message: '学历不能为空', trigger: 'blur' }],
  beginDate: [{ required: true, message: '入学日期不能为空', trigger: 'blur' }],
  graduationDate: [{ required: true, message: '毕业日期不能为空', trigger: 'blur' }],
  schoolName: [{ required: true, message: '学校名称不能为空', trigger: 'blur' }]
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
      formData.value = await UserApi.getUserEducationInfoListByUserId(val)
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
    education: undefined,
    beginDate: undefined,
    graduationDate: undefined,
    schoolName: undefined,
    major: undefined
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