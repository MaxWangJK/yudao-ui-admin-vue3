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
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="现学历" prop="currentEducation">
        <el-select v-model="formData.currentEducation" placeholder="请选择现学历">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EDUCATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="进修后学历" prop="advancedEducation">
        <el-select v-model="formData.advancedEducation" placeholder="请选择进修后学历">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EDUCATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="开始进修时间" prop="studyStartDate">
        <el-date-picker
          v-model="formData.studyStartDate"
          type="date"
          value-format="x"
          placeholder="选择开始进修时间"
        />
      </el-form-item>
      <el-form-item label="结束进修时间" prop="studyEndDate">
        <el-date-picker
          v-model="formData.studyEndDate"
          type="date"
          value-format="x"
          placeholder="选择结束进修时间"
        />
      </el-form-item>
      <el-form-item label="进修费用" prop="studyFee">
        <el-input v-model="formData.studyFee" placeholder="请输入进修费用" />
      </el-form-item>
      <el-form-item label="进修学校" prop="studySchool">
        <el-input v-model="formData.studySchool" placeholder="请输入进修学校" />
      </el-form-item>
      <el-form-item label="进修专业" prop="studyMajor">
        <el-input v-model="formData.studyMajor" placeholder="请输入进修专业" />
      </el-form-item>
      <el-form-item label="员工签字" prop="elecSignature">
        <el-input v-model="formData.elecSignature" placeholder="请输入员工签字" />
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
import { EducationApplyApi, EducationApplyVO } from '@/api/hrm/educationapply'

/** 学历进修申请 表单 */
defineOptions({ name: 'EducationApplyForm' })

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
  currentEducation: undefined,
  advancedEducation: undefined,
  studyStartDate: undefined,
  studyEndDate: undefined,
  studyFee: undefined,
  studySchool: undefined,
  studyMajor: undefined,
  elecSignature: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工ID不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  currentEducation: [{ required: true, message: '现学历不能为空', trigger: 'change' }],
  advancedEducation: [{ required: true, message: '进修后学历不能为空', trigger: 'change' }],
  studyStartDate: [{ required: true, message: '开始进修时间不能为空', trigger: 'blur' }],
  studyEndDate: [{ required: true, message: '结束进修时间不能为空', trigger: 'blur' }]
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
      formData.value = await EducationApplyApi.getEducationApply(id)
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
    const data = formData.value as unknown as EducationApplyVO
    if (formType.value === 'create') {
      await EducationApplyApi.createEducationApply(data)
      message.success(t('common.createSuccess'))
    } else {
      await EducationApplyApi.updateEducationApply(data)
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
    currentEducation: undefined,
    advancedEducation: undefined,
    studyStartDate: undefined,
    studyEndDate: undefined,
    studyFee: undefined,
    studySchool: undefined,
    studyMajor: undefined,
    elecSignature: undefined
  }
  formRef.value?.resetFields()
}
</script>