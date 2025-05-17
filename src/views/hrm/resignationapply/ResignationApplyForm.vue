<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="员工档案ID" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工档案ID" />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="预计离职日期" prop="expectedResignDate">
        <el-date-picker
          v-model="formData.expectedResignDate"
          type="date"
          value-format="x"
          placeholder="选择预计离职日期"
        />
      </el-form-item>
      <el-form-item label="离职原因：个人原因、发展原因、薪酬原因、工作压力大、不接受组织调整、其他" prop="resignationReason">
        <el-input v-model="formData.resignationReason" placeholder="请输入离职原因：个人原因、发展原因、薪酬原因、工作压力大、不接受组织调整、其他" />
      </el-form-item>
      <el-form-item label="离职原因说明" prop="reasonDescription">
        <Editor v-model="formData.reasonDescription" height="150px" />
      </el-form-item>
      <el-form-item label="对工作等环境和公司文化的反馈" prop="feedbackOnWorkEnv">
        <el-input v-model="formData.feedbackOnWorkEnv" placeholder="请输入对工作等环境和公司文化的反馈" />
      </el-form-item>
      <el-form-item label="对公司的意见和建议" prop="suggestions">
        <el-input v-model="formData.suggestions" placeholder="请输入对公司的意见和建议" />
      </el-form-item>
      <el-form-item label="希望公司在未来的发展中能够做到的改进" prop="suggestionsForImprovement">
        <el-input v-model="formData.suggestionsForImprovement" placeholder="请输入希望公司在未来的发展中能够做到的改进" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ResignationApplyApi, ResignationApplyVO } from '@/api/hrm/resignationapply'

/** 离职申请 表单 */
defineOptions({ name: 'ResignationApplyForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  expectedResignDate: undefined,
  resignationReason: undefined,
  reasonDescription: undefined,
  feedbackOnWorkEnv: undefined,
  suggestions: undefined,
  suggestionsForImprovement: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  expectedResignDate: [{ required: true, message: '预计离职日期不能为空', trigger: 'blur' }],
  resignationReason: [{ required: true, message: '离职原因：个人原因、发展原因、薪酬原因、工作压力大、不接受组织调整、其他不能为空', trigger: 'blur' }]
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
      formData.value = await ResignationApplyApi.getResignationApply(id)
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
    const data = formData.value as unknown as ResignationApplyVO
    if (formType.value === 'create') {
      await ResignationApplyApi.createResignationApply(data)
      message.success(t('common.createSuccess'))
    } else {
      await ResignationApplyApi.updateResignationApply(data)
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
    processInstanceId: undefined,
    auditStatus: undefined,
    expectedResignDate: undefined,
    resignationReason: undefined,
    reasonDescription: undefined,
    feedbackOnWorkEnv: undefined,
    suggestions: undefined,
    suggestionsForImprovement: undefined
  }
  formRef.value?.resetFields()
}
</script>