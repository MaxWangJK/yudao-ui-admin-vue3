<template>
  <ContentWrap>

    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="产品名称" prop="projectName">
        <el-input v-model="formData.projectName" placeholder="请输入产品名称" />
      </el-form-item>
      <el-form-item label="项目类型" prop="projectType">
        <el-select v-model="formData.projectType" placeholder="请选择项目类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.TTS_PROJECT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="申请部门" prop="deptId">
        <el-input v-model="formData.deptId" placeholder="请输入申请部门" />
      </el-form-item>
      <el-form-item label="申请人" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入申请人" />
      </el-form-item>
      <el-form-item label="测试完成日期" prop="testCompletionDate">
        <el-date-picker
          v-model="formData.testCompletionDate"
          type="date"
          value-format="x"
          placeholder="选择测试完成日期"
        />
      </el-form-item>
      <el-form-item label="申请上线日期" prop="onlineDate">
        <el-date-picker
          v-model="formData.onlineDate"
          type="date"
          value-format="x"
          placeholder="选择申请上线日期"
        />
      </el-form-item>
      <el-form-item label="上线系统是否涉及第三方系统" prop="externalSystem">
        <el-input v-model="formData.externalSystem" placeholder="请输入上线系统是否涉及第三方系统（如：是/否）" />
      </el-form-item>
      <el-form-item label="上线注意事项" prop="precautions">
        <el-input v-model="formData.precautions" placeholder="请输入上线注意事项" />
      </el-form-item>
      <el-form-item label="失败应急处理" prop="emergencyManagement">
        <el-input v-model="formData.emergencyManagement" placeholder="请输入失败应急处理" />
      </el-form-item>
      <el-form-item label="申请人签字" prop="applicantSign">
        <Ceshi />
      </el-form-item>
      <!-- <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item> -->
    </el-form>
    
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </ContentWrap>

</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { OnlineApplicationApi, OnlineApplicationVO } from '@/api/task/online'
import Ceshi from './ceshi.vue'
/** 上线申请 表单 */
defineOptions({ name: 'OnlineApplicationForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectName: undefined,
  projectType: undefined,
  deptId: undefined,
  userId: undefined,
  testCompletionDate: undefined,
  onlineDate: undefined,
  externalSystem: undefined,
  precautions: undefined,
  emergencyManagement: undefined,
  applicantSign: undefined,
  processInstanceId: undefined,
  auditStatus: undefined
})
const formRules = reactive({
  projectName: [{ required: true, message: '产品名称不能为空', trigger: 'blur' }],
  projectType: [{ required: true, message: '项目类型不能为空', trigger: 'change' }],
  deptId: [{ required: true, message: '申请部门不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '申请人不能为空', trigger: 'blur' }],
  testCompletionDate: [{ required: true, message: '测试完成日期不能为空', trigger: 'blur' }],
  onlineDate: [{ required: true, message: '申请上线日期不能为空', trigger: 'blur' }],
  externalSystem: [{ required: true, message: '上线系统是否涉及第三方系统（如：是/否）不能为空', trigger: 'blur' }],
  precautions: [{ required: true, message: '上线注意事项不能为空', trigger: 'blur' }],
  emergencyManagement: [{ required: true, message: '失败应急处理不能为空', trigger: 'blur' }],
  applicantSign: [{ required: true, message: '申请人签字不能为空', trigger: 'blur' }]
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
      formData.value = await OnlineApplicationApi.getOnlineApplication(id)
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
    const data = formData.value as unknown as OnlineApplicationVO
    if (formType.value === 'create') {
      await OnlineApplicationApi.createOnlineApplication(data)
      message.success(t('common.createSuccess'))
    } else {
      await OnlineApplicationApi.updateOnlineApplication(data)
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
    projectName: undefined,
    projectType: undefined,
    deptId: undefined,
    userId: undefined,
    testCompletionDate: undefined,
    onlineDate: undefined,
    externalSystem: undefined,
    precautions: undefined,
    emergencyManagement: undefined,
    applicantSign: undefined,
    processInstanceId: undefined,
    auditStatus: undefined
  }
  formRef.value?.resetFields()
}
</script>