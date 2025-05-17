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
      <el-form-item label="单位名称" prop="companyName">
        <el-input v-model="formData.companyName" placeholder="请输入单位名称" />
      </el-form-item>
      <el-form-item label="部门名称" prop="deptName">
        <el-input v-model="formData.deptName" placeholder="请输入部门名称" />
      </el-form-item>
      <el-form-item label="职位名称" prop="postName">
        <el-input v-model="formData.postName" placeholder="请输入职位名称" />
      </el-form-item>
      <el-form-item label="开始日期" prop="startDate">
        <el-date-picker
          v-model="formData.startDate"
          type="date"
          value-format="x"
          placeholder="选择开始日期"
        />
      </el-form-item>
      <el-form-item label="离职日期" prop="endDate">
        <el-date-picker
          v-model="formData.endDate"
          type="date"
          value-format="x"
          placeholder="选择离职日期"
        />
      </el-form-item>
      <el-form-item label="待遇（元/月）" prop="monthlySalary">
        <el-input v-model="formData.monthlySalary" placeholder="请输入待遇（元/月）" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { UserWorkInfoApi, UserWorkInfoVO } from '@/api/hrm/userworkinfo'

/** 工作经历信息 表单 */
defineOptions({ name: 'UserWorkInfoForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  companyName: undefined,
  deptName: undefined,
  postName: undefined,
  startDate: undefined,
  endDate: undefined,
  monthlySalary: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工档案ID（关联hrm_user_infor）不能为空', trigger: 'blur' }],
  companyName: [{ required: true, message: '单位名称不能为空', trigger: 'blur' }],
  deptName: [{ required: true, message: '部门名称不能为空', trigger: 'blur' }],
  postName: [{ required: true, message: '职位名称不能为空', trigger: 'blur' }],
  startDate: [{ required: true, message: '开始日期不能为空', trigger: 'blur' }],
  endDate: [{ required: true, message: '离职日期不能为空', trigger: 'blur' }],
  monthlySalary: [{ required: true, message: '待遇（元/月）不能为空', trigger: 'blur' }]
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
      formData.value = await UserWorkInfoApi.getUserWorkInfo(id)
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
    const data = formData.value as unknown as UserWorkInfoVO
    if (formType.value === 'create') {
      await UserWorkInfoApi.createUserWorkInfo(data)
      message.success(t('common.createSuccess'))
    } else {
      await UserWorkInfoApi.updateUserWorkInfo(data)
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
    companyName: undefined,
    deptName: undefined,
    postName: undefined,
    startDate: undefined,
    endDate: undefined,
    monthlySalary: undefined
  }
  formRef.value?.resetFields()
}
</script>