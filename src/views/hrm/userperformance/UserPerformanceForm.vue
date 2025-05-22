<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="员工档案ID（关联 hrm_user_infor）" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工档案ID（关联 hrm_user_infor）" />
      </el-form-item>
      <el-form-item label="考核月份（格式：YYYY-MM）" prop="assessmentMonth">
        <el-input v-model="formData.assessmentMonth" placeholder="请输入考核月份（格式：YYYY-MM）" />
      </el-form-item>
      <el-form-item label="绩效等级" prop="performanceLevel">
        <el-select v-model="formData.performanceLevel" placeholder="请选择绩效等级">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PERFORMANCE_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="考核得分合计" prop="assessmentScoreTotal">
        <el-input v-model="formData.assessmentScoreTotal" placeholder="请输入考核得分合计" />
      </el-form-item>
      <el-form-item label="考勤得分" prop="attendanceScore">
        <el-input v-model="formData.attendanceScore" placeholder="请输入考勤得分" />
      </el-form-item>
      <el-form-item label="业绩考核得分" prop="performanceAssessmentScore">
        <el-input v-model="formData.performanceAssessmentScore" placeholder="请输入业绩考核得分" />
      </el-form-item>
      <el-form-item label="行为考核得分" prop="behaviorAssessmentScore">
        <el-input v-model="formData.behaviorAssessmentScore" placeholder="请输入行为考核得分" />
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
import { UserPerformanceApi, UserPerformanceVO } from '@/api/hrm/userperformance'

/** 员工绩效 表单 */
defineOptions({ name: 'UserPerformanceForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  assessmentMonth: undefined,
  performanceLevel: undefined,
  assessmentScoreTotal: undefined,
  attendanceScore: undefined,
  performanceAssessmentScore: undefined,
  behaviorAssessmentScore: undefined
})
const formRules = reactive({
  assessmentMonth: [{ required: true, message: '考核月份（格式：YYYY-MM）不能为空', trigger: 'blur' }],
  performanceLevel: [{ required: true, message: '绩效等级不能为空', trigger: 'change' }],
  assessmentScoreTotal: [{ required: true, message: '考核得分合计不能为空', trigger: 'blur' }],
  attendanceScore: [{ required: true, message: '考勤得分不能为空', trigger: 'blur' }],
  performanceAssessmentScore: [{ required: true, message: '业绩考核得分不能为空', trigger: 'blur' }],
  behaviorAssessmentScore: [{ required: true, message: '行为考核得分不能为空', trigger: 'blur' }]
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
      formData.value = await UserPerformanceApi.getUserPerformance(id)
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
    const data = formData.value as unknown as UserPerformanceVO
    if (formType.value === 'create') {
      await UserPerformanceApi.createUserPerformance(data)
      message.success(t('common.createSuccess'))
    } else {
      await UserPerformanceApi.updateUserPerformance(data)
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
    userId: undefined,
    assessmentMonth: undefined,
    performanceLevel: undefined,
    assessmentScoreTotal: undefined,
    attendanceScore: undefined,
    performanceAssessmentScore: undefined,
    behaviorAssessmentScore: undefined
  }
  formRef.value?.resetFields()
}
</script>