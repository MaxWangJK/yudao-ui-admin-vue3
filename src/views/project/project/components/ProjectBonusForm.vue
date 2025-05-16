<template>
  <Dialog title="添加成员" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="110px"
      v-loading="formLoading"
    >
      <el-form-item label="成员姓名" prop="userId">
        <el-select v-model="formData.userId" placeholder="请选择成员姓名">
            <el-option
              v-for="dict in userOptions"
              :key="dict.id"
              :label="dict.nickname"
              :value="dict.id"
            />
          </el-select>
      </el-form-item>
      <el-form-item label="奖金系数占比" prop="bonusPercentage">
        <el-input v-model="formData.bonusPercentage" oninput="value=value.match(/^\d+(?:\.\d{0,2})?/)" placeholder="请输入奖金系数占比" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ProjectBonusApi, ProjectBonusVO } from '@/api/task/bonus'
import * as UserApi from '@/api/system/user'
import { propTypes } from '@/utils/propTypes'

/** 项目奖金 表单 */
defineOptions({ name: 'ProjectBonusForm' })
// const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表

const props = defineProps({
  id: propTypes.number.def(undefined),
  userOptions: [],
})
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const validateMin = (_: any, __: any, callback: any) => {
  const num = Number(formData.value.bonusPercentage)
  if (!num) {
    callback(new Error('请输入奖金系数占比'))
    return
  }
  if (num < 0 || num >100) {
    callback(new Error('请输入奖金系数占比'))
    return
  }

  callback()
}

const formData = ref({
  id: undefined,
  projectId: undefined,
  userId: undefined,
  bonusPercentage: undefined,
  bonusAmount: undefined,
  bonusIssueDate: undefined,
  bonusState: undefined,
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '员工ID不能为空', trigger: 'blur' }],
  bonusPercentage: [{ required: true, validator: validateMin, trigger: 'blur' }],
})

const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (id?: number) => {
  dialogVisible.value = true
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
    const data = JSON.parse(JSON.stringify(formData.value as unknown as ProjectBonusVO))
    data.projectId = props.id
    data.bonusPercentage = Number(data.bonusPercentage / 100).toFixed(4)
      await ProjectBonusApi.createProjectBonus(data)
      message.success(t('common.createSuccess'))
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
    projectId: undefined,
    userId: undefined,
    bonusPercentage: undefined,
    bonusAmount: undefined,
    bonusIssueDate: undefined,
    bonusState: undefined
  }
  formRef.value?.resetFields()
}
</script>