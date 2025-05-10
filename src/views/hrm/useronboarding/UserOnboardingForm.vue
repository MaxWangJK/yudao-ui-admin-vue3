<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="人才库id" prop="talentId">
        <el-input v-model="formData.talentId" placeholder="请输入人才库id" />
      </el-form-item>
      <el-form-item label="员工ID" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工ID" />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="聘用形式（全职、见习、实习、劳务、劳动、联创、其他）" prop="employType">
        <el-select v-model="formData.employType" placeholder="请选择聘用形式（全职、见习、实习、劳务、劳动、联创、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="员工签字" prop="eSignature">
        <el-input v-model="formData.eSignature" placeholder="请输入员工签字" />
      </el-form-item>
      <el-form-item label="提交日期" prop="submissionDate">
        <el-date-picker
          v-model="formData.submissionDate"
          type="date"
          value-format="x"
          placeholder="选择提交日期"
        />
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
import { UserOnboardingApi, UserOnboardingVO } from '@/api/hrm/useronboarding'

/** 入职申请 表单 */
defineOptions({ name: 'UserOnboardingForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  talentId: undefined,
  userId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  employType: undefined,
  eSignature: undefined,
  submissionDate: undefined
})
const formRules = reactive({
  talentId: [{ required: true, message: '人才库id不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '员工ID不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  submissionDate: [{ required: true, message: '提交日期不能为空', trigger: 'blur' }]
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
      formData.value = await UserOnboardingApi.getUserOnboarding(id)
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
    const data = formData.value as unknown as UserOnboardingVO
    if (formType.value === 'create') {
      await UserOnboardingApi.createUserOnboarding(data)
      message.success(t('common.createSuccess'))
    } else {
      await UserOnboardingApi.updateUserOnboarding(data)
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
    talentId: undefined,
    userId: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    employType: undefined,
    eSignature: undefined,
    submissionDate: undefined
  }
  formRef.value?.resetFields()
}
</script>