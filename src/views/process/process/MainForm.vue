<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="任务书Id" prop="contractId">
        <el-input v-model="formData.contractId" placeholder="请输入任务书Id" />
      </el-form-item>
      <el-form-item label="任务书编号" prop="projectCode">
        <el-input v-model="formData.projectCode" placeholder="请输入任务书编号" />
      </el-form-item>
      <el-form-item label="任务书名称" prop="projectName">
        <el-input v-model="formData.projectName" placeholder="请输入任务书名称" />
      </el-form-item>
      <el-form-item label="项目负责人" prop="projectLeader">
        <el-input v-model="formData.projectLeader" placeholder="请输入项目负责人" />
      </el-form-item>
      <el-form-item label="项目负责人ID" prop="projectLeaderId">
        <el-input v-model="formData.projectLeaderId" placeholder="请输入项目负责人ID" />
      </el-form-item>
      <el-form-item label="承担单位名称" prop="undertakingUnitName">
        <el-input v-model="formData.undertakingUnitName" placeholder="请输入承担单位名称" />
      </el-form-item>
      <el-form-item label="承担单位ID" prop="undertakingUnitId">
        <el-input v-model="formData.undertakingUnitId" placeholder="请输入承担单位ID" />
      </el-form-item>
      <el-form-item label="项目目标" prop="projectObjectives">
        <el-input v-model="formData.projectObjectives" type="textarea" placeholder="请输入项目目标" />
      </el-form-item>
      <el-form-item label="考核指标" prop="projectEvaluation">
        <el-input v-model="formData.projectEvaluation" type="textarea" placeholder="请输入考核指标" />
      </el-form-item>
      <el-form-item label="执行时间区段" prop="processDate">
        <el-date-picker
          v-model="formData.processDate"
          type="date"
          value-format="x"
          placeholder="选择执行时间区段"
        />
      </el-form-item>
      <el-form-item label="是否偏差" prop="deviation">
        <el-input v-model="formData.deviation" placeholder="请输入是否偏差" />
      </el-form-item>
      <el-form-item label="偏差原因" prop="reason">
        <el-input v-model="formData.reason" placeholder="请输入偏差原因" />
      </el-form-item>
      <el-form-item label="实际进度" prop="schedule">
        <el-input v-model="formData.schedule" type="textarea" placeholder="请输入实际进度" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { MainApi, MainVO } from '@/api/process/process'

/** 执行 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  contractId: undefined,
  projectCode: undefined,
  projectName: undefined,
  projectLeader: undefined,
  projectLeaderId: undefined,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  projectObjectives: undefined,
  projectEvaluation: undefined,
  processDate: undefined,
  deviation: undefined,
  reason: undefined,
  schedule: undefined,
})
const formRules = reactive({
  contractId: [{ required: true, message: '任务书Id不能为空', trigger: 'blur' }],
  projectCode: [{ required: true, message: '任务书编号不能为空', trigger: 'blur' }],
  projectName: [{ required: true, message: '任务书名称不能为空', trigger: 'blur' }],
  projectLeader: [{ required: true, message: '项目负责人不能为空', trigger: 'blur' }],
  projectLeaderId: [{ required: true, message: '项目负责人ID不能为空', trigger: 'blur' }],
  undertakingUnitName: [{ required: true, message: '承担单位名称不能为空', trigger: 'blur' }],
  undertakingUnitId: [{ required: true, message: '承担单位ID不能为空', trigger: 'blur' }],
  projectObjectives: [{ required: true, message: '项目目标不能为空', trigger: 'blur' }],
  projectEvaluation: [{ required: true, message: '考核指标不能为空', trigger: 'blur' }],
  processDate: [{ required: true, message: '执行时间区段不能为空', trigger: 'blur' }],
  deviation: [{ required: true, message: '是否偏差不能为空', trigger: 'blur' }],
  reason: [{ required: true, message: '偏差原因不能为空', trigger: 'blur' }],
  schedule: [{ required: true, message: '实际进度不能为空', trigger: 'blur' }],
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
      formData.value = await MainApi.getMain(id)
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
    const data = formData.value as unknown as MainVO
    if (formType.value === 'create') {
      await MainApi.createMain(data)
      message.success(t('common.createSuccess'))
    } else {
      await MainApi.updateMain(data)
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
    contractId: undefined,
    projectCode: undefined,
    projectName: undefined,
    projectLeader: undefined,
    projectLeaderId: undefined,
    undertakingUnitName: undefined,
    undertakingUnitId: undefined,
    projectObjectives: undefined,
    projectEvaluation: undefined,
    processDate: undefined,
    deviation: undefined,
    reason: undefined,
    schedule: undefined,
  }
  formRef.value?.resetFields()
}
</script>