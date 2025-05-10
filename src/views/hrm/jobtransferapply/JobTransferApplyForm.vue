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
      <el-form-item label="调岗类型" prop="applyType">
        <el-select v-model="formData.applyType" placeholder="请选择调岗类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_APPLY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="调岗原因" prop="applyReason">
        <el-select v-model="formData.applyReason" placeholder="请选择调岗原因">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_APPLY_REASON)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="调动前部门" prop="beforeDeptId">
        <el-input v-model="formData.beforeDeptId" placeholder="请输入调动前部门" />
      </el-form-item>
      <el-form-item label="调动前职级" prop="beforePostLevel">
        <el-input v-model="formData.beforePostLevel" placeholder="请输入调动前职级" />
      </el-form-item>
      <el-form-item label="调动前档级" prop="beforeGradeLevel">
        <el-input v-model="formData.beforeGradeLevel" placeholder="请输入调动前档级" />
      </el-form-item>
      <el-form-item label="调动前薪资" prop="beforeSalary">
        <el-input v-model="formData.beforeSalary" placeholder="请输入调动前薪资" />
      </el-form-item>
      <el-form-item label="调动前岗位" prop="beforePostId">
        <el-input v-model="formData.beforePostId" placeholder="请输入调动前岗位" />
      </el-form-item>
      <el-form-item label="申请说明" prop="applyInfo">
        <el-input v-model="formData.applyInfo" placeholder="请输入申请说明" />
      </el-form-item>
      <el-form-item label="调动后部门" prop="afterDeptId">
        <el-input v-model="formData.afterDeptId" placeholder="请输入调动后部门" />
      </el-form-item>
      <el-form-item label="调动后薪资" prop="afterSalary">
        <el-input v-model="formData.afterSalary" placeholder="请输入调动后薪资" />
      </el-form-item>
      <el-form-item label="调动后职级" prop="afterPostLevel">
        <el-input v-model="formData.afterPostLevel" placeholder="请输入调动后职级" />
      </el-form-item>
      <el-form-item label="调动前档级" prop="afterGradeLevel">
        <el-input v-model="formData.afterGradeLevel" placeholder="请输入调动前档级" />
      </el-form-item>
      <el-form-item label="调动后岗位" prop="afterPostId">
        <el-input v-model="formData.afterPostId" placeholder="请输入调动后岗位" />
      </el-form-item>
      <el-form-item label="调动后岗位名称" prop="afterPostName">
        <el-input v-model="formData.afterPostName" placeholder="请输入调动后岗位名称" />
      </el-form-item>
      <el-form-item label="生效日期" prop="effectiverDate">
        <el-date-picker
          v-model="formData.effectiverDate"
          type="date"
          value-format="x"
          placeholder="选择生效日期"
        />
      </el-form-item>
      <el-form-item label="附件" prop="attachment">
        <el-input v-model="formData.attachment" placeholder="请输入附件" />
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
import { JobTransferApplyApi, JobTransferApplyVO } from '@/api/hrm/jobtransferapply'

/** 调岗申请 表单 */
defineOptions({ name: 'JobTransferApplyForm' })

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
  applyType: undefined,
  applyReason: undefined,
  beforeDeptId: undefined,
  beforePostLevel: undefined,
  beforeGradeLevel: undefined,
  beforeSalary: undefined,
  beforePostId: undefined,
  applyInfo: undefined,
  afterDeptId: undefined,
  afterSalary: undefined,
  afterPostLevel: undefined,
  afterGradeLevel: undefined,
  afterPostId: undefined,
  afterPostName: undefined,
  effectiverDate: undefined,
  attachment: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  applyType: [{ required: true, message: '调岗类型不能为空', trigger: 'change' }],
  applyReason: [{ required: true, message: '调岗原因不能为空', trigger: 'change' }],
  beforeDeptId: [{ required: true, message: '调动前部门不能为空', trigger: 'blur' }],
  effectiverDate: [{ required: true, message: '生效日期不能为空', trigger: 'blur' }],
  attachment: [{ required: true, message: '附件不能为空', trigger: 'blur' }]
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
      formData.value = await JobTransferApplyApi.getJobTransferApply(id)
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
    const data = formData.value as unknown as JobTransferApplyVO
    if (formType.value === 'create') {
      await JobTransferApplyApi.createJobTransferApply(data)
      message.success(t('common.createSuccess'))
    } else {
      await JobTransferApplyApi.updateJobTransferApply(data)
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
    applyType: undefined,
    applyReason: undefined,
    beforeDeptId: undefined,
    beforePostLevel: undefined,
    beforeGradeLevel: undefined,
    beforeSalary: undefined,
    beforePostId: undefined,
    applyInfo: undefined,
    afterDeptId: undefined,
    afterSalary: undefined,
    afterPostLevel: undefined,
    afterGradeLevel: undefined,
    afterPostId: undefined,
    afterPostName: undefined,
    effectiverDate: undefined,
    attachment: undefined
  }
  formRef.value?.resetFields()
}
</script>