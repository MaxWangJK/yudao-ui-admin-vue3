<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="150px"
      v-loading="formLoading"
    >
      <el-form-item label="项目难度" prop="projectDifficulty">
        <el-input v-model="formData.projectDifficulty" placeholder="请输入项目难度" />
      </el-form-item>
      <el-form-item label="说明" prop="dockingMode">
        <el-input v-model="formData.dockingMode" type="textarea" placeholder="请输入说明" />
      </el-form-item>
      <el-form-item label="对接工时（人天）" prop="dockingHours">
        <el-input v-model="formData.dockingHours" placeholder="请输入对接工时（人天）" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ProjectDifficultyApi, ProjectDifficultyVO } from '@/api/crm/projectdifficulty'

/** 项目难度 表单 */
defineOptions({ name: 'ProjectDifficultyForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectDifficulty: undefined,
  dockingMode: undefined,
  dockingHours: undefined,
})
const formRules = reactive({
  projectDifficulty: [{ required: true, message: '项目难度不能为空', trigger: 'blur' }],
  dockingMode: [{ required: true, message: '说明不能为空', trigger: 'blur' }],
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
      formData.value = await ProjectDifficultyApi.getProjectDifficulty(id)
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
    const data = formData.value as unknown as ProjectDifficultyVO
    if (formType.value === 'create') {
      await ProjectDifficultyApi.createProjectDifficulty(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectDifficultyApi.updateProjectDifficulty(data)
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
    projectDifficulty: undefined,
    dockingMode: undefined,
    dockingHours: undefined,
  }
  formRef.value?.resetFields()
}
</script>
