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
      <el-form-item label="师徒类型. 0拜师 1收徒" prop="mentorsType">
        <el-select v-model="formData.mentorsType" placeholder="请选择师徒类型. 0拜师 1收徒">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MENTORS_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="接受员工Id" prop="acceptUserId">
        <el-input v-model="formData.acceptUserId" placeholder="请输入接受员工Id" />
      </el-form-item>
      <el-form-item label="生效日期" prop="effectiverDate">
        <el-date-picker
          v-model="formData.effectiverDate"
          type="date"
          value-format="x"
          placeholder="选择生效日期"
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
import { MentorsApplyApi, MentorsApplyVO } from '@/api/hrm/mentorsapply'

/** 师徒申请 表单 */
defineOptions({ name: 'MentorsApplyForm' })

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
  mentorsType: undefined,
  acceptUserId: undefined,
  effectiverDate: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  mentorsType: [{ required: true, message: '师徒类型. 0拜师 1收徒不能为空', trigger: 'change' }],
  acceptUserId: [{ required: true, message: '接受员工Id不能为空', trigger: 'blur' }],
  effectiverDate: [{ required: true, message: '生效日期不能为空', trigger: 'blur' }]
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
      formData.value = await MentorsApplyApi.getMentorsApply(id)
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
    const data = formData.value as unknown as MentorsApplyVO
    if (formType.value === 'create') {
      await MentorsApplyApi.createMentorsApply(data)
      message.success(t('common.createSuccess'))
    } else {
      await MentorsApplyApi.updateMentorsApply(data)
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
    mentorsType: undefined,
    acceptUserId: undefined,
    effectiverDate: undefined
  }
  formRef.value?.resetFields()
}
</script>