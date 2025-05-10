<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="员工档案ID（关联hrm_user_infor）" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工档案ID（关联hrm_user_infor）" />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="转正日期" prop="confirmationDate">
        <el-date-picker
          v-model="formData.confirmationDate"
          type="date"
          value-format="x"
          placeholder="选择转正日期"
        />
      </el-form-item>
      <el-form-item label="是否转正（1：是，0：否）" prop="isConfirmed">
        <el-select v-model="formData.isConfirmed" placeholder="请选择是否转正（1：是，0：否）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="申请日期" prop="applicationDate">
        <el-date-picker
          v-model="formData.applicationDate"
          type="date"
          value-format="x"
          placeholder="选择申请日期"
        />
      </el-form-item>
      <el-form-item label="转正申请说明" prop="applicationNote">
        <el-input v-model="formData.applicationNote" placeholder="请输入转正申请说明" />
      </el-form-item>
      <el-form-item label="工作业绩评分" prop="workPerformanceScore">
        <el-input v-model="formData.workPerformanceScore" placeholder="请输入工作业绩评分" />
      </el-form-item>
      <el-form-item label="出勤情况评分" prop="attendanceScore">
        <el-input v-model="formData.attendanceScore" placeholder="请输入出勤情况评分" />
      </el-form-item>
      <el-form-item label="团队协作评分" prop="teamworkScore">
        <el-input v-model="formData.teamworkScore" placeholder="请输入团队协作评分" />
      </el-form-item>
      <el-form-item label="能力表现评分" prop="abilityPerformanceScore">
        <el-input v-model="formData.abilityPerformanceScore" placeholder="请输入能力表现评分" />
      </el-form-item>
      <el-form-item label="本人签字" prop="eSignature">
        <el-input v-model="formData.eSignature" placeholder="请输入本人签字" />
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
import { FullMemberApplyApi, FullMemberApplyVO } from '@/api/hrm/fullmemberapply'

/** 转正申请 表单 */
defineOptions({ name: 'FullMemberApplyForm' })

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
  confirmationDate: undefined,
  isConfirmed: undefined,
  applicationDate: undefined,
  applicationNote: undefined,
  workPerformanceScore: undefined,
  attendanceScore: undefined,
  teamworkScore: undefined,
  abilityPerformanceScore: undefined,
  eSignature: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID（关联hrm_user_infor）不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  confirmationDate: [{ required: true, message: '转正日期不能为空', trigger: 'blur' }],
  isConfirmed: [{ required: true, message: '是否转正（1：是，0：否）不能为空', trigger: 'change' }],
  applicationDate: [{ required: true, message: '申请日期不能为空', trigger: 'blur' }],
  workPerformanceScore: [{ required: true, message: '工作业绩评分不能为空', trigger: 'blur' }],
  attendanceScore: [{ required: true, message: '出勤情况评分不能为空', trigger: 'blur' }],
  teamworkScore: [{ required: true, message: '团队协作评分不能为空', trigger: 'blur' }],
  abilityPerformanceScore: [{ required: true, message: '能力表现评分不能为空', trigger: 'blur' }]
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
      formData.value = await FullMemberApplyApi.getFullMemberApply(id)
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
    const data = formData.value as unknown as FullMemberApplyVO
    if (formType.value === 'create') {
      await FullMemberApplyApi.createFullMemberApply(data)
      message.success(t('common.createSuccess'))
    } else {
      await FullMemberApplyApi.updateFullMemberApply(data)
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
    confirmationDate: undefined,
    isConfirmed: undefined,
    applicationDate: undefined,
    applicationNote: undefined,
    workPerformanceScore: undefined,
    attendanceScore: undefined,
    teamworkScore: undefined,
    abilityPerformanceScore: undefined,
    eSignature: undefined
  }
  formRef.value?.resetFields()
}
</script>