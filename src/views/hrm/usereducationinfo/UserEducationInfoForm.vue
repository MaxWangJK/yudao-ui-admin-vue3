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
      <el-form-item label="学历" prop="education">
        <el-input v-model="formData.education" placeholder="请输入学历" />
      </el-form-item>
      <el-form-item label="入学日期" prop="beginDate">
        <el-date-picker
          v-model="formData.beginDate"
          type="date"
          value-format="x"
          placeholder="选择入学日期"
        />
      </el-form-item>
      <el-form-item label="毕业日期" prop="graduationDate">
        <el-date-picker
          v-model="formData.graduationDate"
          type="date"
          value-format="x"
          placeholder="选择毕业日期"
        />
      </el-form-item>
      <el-form-item label="学校名称" prop="schoolName">
        <el-input v-model="formData.schoolName" placeholder="请输入学校名称" />
      </el-form-item>
      <el-form-item label="专业名称" prop="major">
        <el-input v-model="formData.major" placeholder="请输入专业名称" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { UserEducationInfoApi, UserEducationInfoVO } from '@/api/hrm/usereducationinfo'

/** 教育信息 表单 */
defineOptions({ name: 'UserEducationInfoForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  education: undefined,
  beginDate: undefined,
  graduationDate: undefined,
  schoolName: undefined,
  major: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID（关联hrm_user_infor）不能为空', trigger: 'blur' }],
  education: [{ required: true, message: '学历不能为空', trigger: 'blur' }],
  beginDate: [{ required: true, message: '入学日期不能为空', trigger: 'blur' }],
  graduationDate: [{ required: true, message: '毕业日期不能为空', trigger: 'blur' }],
  schoolName: [{ required: true, message: '学校名称不能为空', trigger: 'blur' }]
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
      formData.value = await UserEducationInfoApi.getUserEducationInfo(id)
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
    const data = formData.value as unknown as UserEducationInfoVO
    if (formType.value === 'create') {
      await UserEducationInfoApi.createUserEducationInfo(data)
      message.success(t('common.createSuccess'))
    } else {
      await UserEducationInfoApi.updateUserEducationInfo(data)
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
    education: undefined,
    beginDate: undefined,
    graduationDate: undefined,
    schoolName: undefined,
    major: undefined
  }
  formRef.value?.resetFields()
}
</script>