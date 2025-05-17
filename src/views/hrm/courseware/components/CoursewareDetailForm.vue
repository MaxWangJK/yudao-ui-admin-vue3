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
       <el-table-column label="题目" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.question`" :rules="formRules.question" class="mb-0px!">
            <el-input v-model="row.question" placeholder="请输入题目" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="题目类型（选择、填空、论述）" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.questionType`" :rules="formRules.questionType" class="mb-0px!">
            <el-select v-model="row.questionType" placeholder="请选择题目类型（选择、填空、论述）">
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.HRM_QUESTION_TYPE)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
            </el-select>
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="答案" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.answer`" :rules="formRules.answer" class="mb-0px!">
            <el-input v-model="row.answer" placeholder="请输入答案" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="选择题选项A" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.optionA`" :rules="formRules.optionA" class="mb-0px!">
            <el-input v-model="row.optionA" placeholder="请输入选择题选项A" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="选择题选项B" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.optionB`" :rules="formRules.optionB" class="mb-0px!">
            <el-input v-model="row.optionB" placeholder="请输入选择题选项B" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="选择题选项C" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.optionC`" :rules="formRules.optionC" class="mb-0px!">
            <el-input v-model="row.optionC" placeholder="请输入选择题选项C" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="选择题选项D" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.optionD`" :rules="formRules.optionD" class="mb-0px!">
            <el-input v-model="row.optionD" placeholder="请输入选择题选项D" />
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
    <el-button @click="handleAdd" round>+ 添加课件详情</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { CoursewareApi } from '@/api/hrm/courseware'

const props = defineProps<{
  coursewareId: undefined // 课件ID，关联courseware表（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  coursewareId: [{ required: true, message: '课件ID，关联courseware表不能为空', trigger: 'blur' }],
  question: [{ required: true, message: '题目不能为空', trigger: 'blur' }],
  questionType: [{ required: true, message: '题目类型（选择、填空、论述）不能为空', trigger: 'change' }]
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.coursewareId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await CoursewareApi.getCoursewareDetailListByCoursewareId(val)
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
    coursewareId: undefined,
    question: undefined,
    questionType: undefined,
    answer: undefined,
    optionA: undefined,
    optionB: undefined,
    optionC: undefined,
    optionD: undefined
  }
  row.coursewareId = props.coursewareId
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