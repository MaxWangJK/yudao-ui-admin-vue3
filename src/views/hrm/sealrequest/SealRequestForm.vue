<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="申请人ID" prop="applicantId">
        <el-input v-model="formData.applicantId" placeholder="请输入申请人ID" />
      </el-form-item>
      <el-form-item label="用章主体ID" prop="companyId">
        <el-input v-model="formData.companyId" placeholder="请输入用章主体ID" />
      </el-form-item>
      <el-form-item label="印章类型" prop="sealType">
        <el-select v-model="formData.sealType" placeholder="请选择印章类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_SEAL_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="文件名称" prop="fileName">
        <el-input v-model="formData.fileName" placeholder="请输入文件名称" />
      </el-form-item>
      <el-form-item label="用章次数" prop="sealCount">
        <el-input v-model="formData.sealCount" placeholder="请输入用章次数" />
      </el-form-item>
      <el-form-item label="附件" prop="attachment">
        <el-input v-model="formData.attachment" placeholder="请输入附件" />
      </el-form-item>
      <el-form-item label="是否打印" prop="isPrint">
        <el-radio-group v-model="formData.isPrint">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="申请说明" prop="instructions">
        <el-input v-model="formData.instructions" placeholder="请输入申请说明" />
      </el-form-item>
      <el-form-item label="申请时间" prop="applicantTime">
        <el-date-picker
          v-model="formData.applicantTime"
          type="date"
          value-format="x"
          placeholder="选择申请时间"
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
import { SealRequestApi, SealRequestVO } from '@/api/hrm/sealrequest'

/** 用章申请 表单 */
defineOptions({ name: 'SealRequestForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  applicantId: undefined,
  companyId: undefined,
  sealType: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  fileName: undefined,
  sealCount: undefined,
  attachment: undefined,
  isPrint: undefined,
  instructions: undefined,
  applicantTime: undefined
})
const formRules = reactive({
  applicantId: [{ required: true, message: '申请人ID不能为空', trigger: 'blur' }],
  companyId: [{ required: true, message: '用章主体ID不能为空', trigger: 'blur' }],
  sealType: [{ required: true, message: '印章类型不能为空', trigger: 'change' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  fileName: [{ required: true, message: '文件名称不能为空', trigger: 'blur' }],
  sealCount: [{ required: true, message: '用章次数不能为空', trigger: 'blur' }],
  attachment: [{ required: true, message: '附件不能为空', trigger: 'blur' }],
  isPrint: [{ required: true, message: '是否打印不能为空', trigger: 'blur' }],
  instructions: [{ required: true, message: '申请说明不能为空', trigger: 'blur' }],
  applicantTime: [{ required: true, message: '申请时间不能为空', trigger: 'blur' }]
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
      formData.value = await SealRequestApi.getSealRequest(id)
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
    const data = formData.value as unknown as SealRequestVO
    if (formType.value === 'create') {
      await SealRequestApi.createSealRequest(data)
      message.success(t('common.createSuccess'))
    } else {
      await SealRequestApi.updateSealRequest(data)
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
    applicantId: undefined,
    companyId: undefined,
    sealType: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    fileName: undefined,
    sealCount: undefined,
    attachment: undefined,
    isPrint: undefined,
    instructions: undefined,
    applicantTime: undefined
  }
  formRef.value?.resetFields()
}
</script>