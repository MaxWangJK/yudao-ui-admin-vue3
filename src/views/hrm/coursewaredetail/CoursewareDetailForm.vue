<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="课件ID，关联courseware表" prop="coursewareId">
        <el-input v-model="formData.coursewareId" placeholder="请输入课件ID，关联courseware表" />
      </el-form-item>
      <el-form-item label="题目" prop="question">
        <el-input v-model="formData.question" placeholder="请输入题目" />
      </el-form-item>
      <el-form-item label="题目类型（选择、填空、论述）" prop="questionType">
        <el-select v-model="formData.questionType" placeholder="请选择题目类型（选择、填空、论述）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_QUESTION_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="答案" prop="answer">
        <el-input v-model="formData.answer" placeholder="请输入答案" />
      </el-form-item>
      <el-form-item label="选择题选项A" prop="optionA">
        <el-input v-model="formData.optionA" placeholder="请输入选择题选项A" />
      </el-form-item>
      <el-form-item label="选择题选项B" prop="optionB">
        <el-input v-model="formData.optionB" placeholder="请输入选择题选项B" />
      </el-form-item>
      <el-form-item label="选择题选项C" prop="optionC">
        <el-input v-model="formData.optionC" placeholder="请输入选择题选项C" />
      </el-form-item>
      <el-form-item label="选择题选项D" prop="optionD">
        <el-input v-model="formData.optionD" placeholder="请输入选择题选项D" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { CoursewareDetailApi, CoursewareDetailVO } from '@/api/hrm/coursewaredetail'

/** 课件详情 表单 */
defineOptions({ name: 'CoursewareDetailForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  coursewareId: undefined,
  question: undefined,
  questionType: undefined,
  answer: undefined,
  optionA: undefined,
  optionB: undefined,
  optionC: undefined,
  optionD: undefined
})
const formRules = reactive({
  coursewareId: [{ required: true, message: '课件ID，关联courseware表不能为空', trigger: 'blur' }],
  question: [{ required: true, message: '题目不能为空', trigger: 'blur' }],
  questionType: [{ required: true, message: '题目类型（选择、填空、论述）不能为空', trigger: 'change' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await CoursewareDetailApi.getCoursewareDetail(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as CoursewareDetailVO
    if (formType.value === 'create') {
      await CoursewareDetailApi.createCoursewareDetail(data)
      message.success(t('common.createSuccess'))
    } else {
      await CoursewareDetailApi.updateCoursewareDetail(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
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
  formRef.value?.resetFields()
}
</script>