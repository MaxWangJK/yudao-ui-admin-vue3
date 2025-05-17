<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="员工ID" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工ID" />
      </el-form-item>
      <el-form-item label="培训ID，关联training表" prop="trainingId">
        <el-input v-model="formData.trainingId" placeholder="请输入培训ID，关联training表" />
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
      <el-form-item label="培训成绩" prop="trainingScore">
        <el-input v-model="formData.trainingScore" placeholder="请输入培训成绩" />
      </el-form-item>
      <el-form-item label="培训证书名称" prop="certificate">
        <el-input v-model="formData.certificate" placeholder="请输入培训证书名称" />
      </el-form-item>
      <el-form-item label="培训证书编号" prop="certificateNumber">
        <el-input v-model="formData.certificateNumber" placeholder="请输入培训证书编号" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData.remark" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { TrainingExperienceApi, TrainingExperienceVO } from '@/api/hrm/trainingexperience'

/** 培训经历 表单 */
defineOptions({ name: 'TrainingExperienceForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  trainingId: undefined,
  startTime: undefined,
  endTime: undefined,
  trainingScore: undefined,
  certificate: undefined,
  certificateNumber: undefined,
  remark: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工ID不能为空', trigger: 'blur' }],
  trainingId: [{ required: true, message: '培训ID，关联training表不能为空', trigger: 'blur' }],
  startTime: [{ required: true, message: '培训开始时间不能为空', trigger: 'blur' }],
  endTime: [{ required: true, message: '培训结束时间不能为空', trigger: 'blur' }]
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
      formData.value = await TrainingExperienceApi.getTrainingExperience(id)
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
    const data = formData.value as unknown as TrainingExperienceVO
    if (formType.value === 'create') {
      await TrainingExperienceApi.createTrainingExperience(data)
      message.success(t('common.createSuccess'))
    } else {
      await TrainingExperienceApi.updateTrainingExperience(data)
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
    trainingId: undefined,
    startTime: undefined,
    endTime: undefined,
    trainingScore: undefined,
    certificate: undefined,
    certificateNumber: undefined,
    remark: undefined
  }
  formRef.value?.resetFields()
}
</script>