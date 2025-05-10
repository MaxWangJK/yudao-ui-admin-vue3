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
      <el-form-item label="培训名称" prop="trainingName">
        <el-input v-model="formData.trainingName" placeholder="请输入培训名称" />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="培训开始时间" prop="startTime">
        <el-date-picker
          v-model="formData.startTime"
          type="date"
          value-format="x"
          placeholder="选择培训开始时间"
        />
      </el-form-item>
      <el-form-item label="培训结束时间" prop="endTime">
        <el-date-picker
          v-model="formData.endTime"
          type="date"
          value-format="x"
          placeholder="选择培训结束时间"
        />
      </el-form-item>
      <el-form-item label="培训学时" prop="trainingHours">
        <el-input v-model="formData.trainingHours" placeholder="请输入培训学时" />
      </el-form-item>
      <el-form-item label="讲师" prop="lecturer">
        <el-input v-model="formData.lecturer" placeholder="请输入讲师" />
      </el-form-item>
      <el-form-item label="培训地点" prop="trainingLocation">
        <el-input v-model="formData.trainingLocation" placeholder="请输入培训地点" />
      </el-form-item>
      <el-form-item label="培训目的" prop="trainingPurpose">
        <el-input v-model="formData.trainingPurpose" placeholder="请输入培训目的" />
      </el-form-item>
      <el-form-item label="部门ID" prop="deptId">
        <el-input v-model="formData.deptId" placeholder="请输入部门ID" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { TrainingApi, TrainingVO } from '@/api/hrm/training'

/** 培训信息 表单 */
defineOptions({ name: 'TrainingForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  coursewareId: undefined,
  trainingName: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  startTime: undefined,
  endTime: undefined,
  trainingHours: undefined,
  lecturer: undefined,
  trainingLocation: undefined,
  trainingPurpose: undefined,
  deptId: undefined
})
const formRules = reactive({
  coursewareId: [{ required: true, message: '课件ID，关联courseware表不能为空', trigger: 'blur' }],
  trainingName: [{ required: true, message: '培训名称不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  startTime: [{ required: true, message: '培训开始时间不能为空', trigger: 'blur' }],
  endTime: [{ required: true, message: '培训结束时间不能为空', trigger: 'blur' }],
  deptId: [{ required: true, message: '部门ID不能为空', trigger: 'blur' }]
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
      formData.value = await TrainingApi.getTraining(id)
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
    const data = formData.value as unknown as TrainingVO
    if (formType.value === 'create') {
      await TrainingApi.createTraining(data)
      message.success(t('common.createSuccess'))
    } else {
      await TrainingApi.updateTraining(data)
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
    trainingName: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    startTime: undefined,
    endTime: undefined,
    trainingHours: undefined,
    lecturer: undefined,
    trainingLocation: undefined,
    trainingPurpose: undefined,
    deptId: undefined
  }
  formRef.value?.resetFields()
}
</script>