<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="合同主键Id" prop="contractId">
        <el-input v-model="formData.contractId" placeholder="请输入合同主键Id" />
      </el-form-item>
      <el-form-item label="合同编号" prop="contractCode">
        <el-input v-model="formData.contractCode" placeholder="请输入合同编号" />
      </el-form-item>
      <el-form-item label="执行区段" prop="section">
        <el-input v-model="formData.section" placeholder="请输入执行区段" />
      </el-form-item>
      <el-form-item label="进展情况（正常，拖延，停顿）" prop="progress">
        <el-input v-model="formData.progress" placeholder="请输入进展情况（正常，拖延，停顿）" />
      </el-form-item>
      <el-form-item label="负责人Id" prop="directorId">
        <el-input v-model="formData.directorId" placeholder="请输入负责人Id" />
      </el-form-item>
      <el-form-item label="负责人姓名" prop="director">
        <el-input v-model="formData.director" placeholder="请输入负责人姓名" />
      </el-form-item>
      <el-form-item label="主管部门ID" prop="competentDeptId">
        <el-input v-model="formData.competentDeptId" placeholder="请输入主管部门ID" />
      </el-form-item>
      <el-form-item label="主管部门" prop="competentDeptName">
        <el-input v-model="formData.competentDeptName" placeholder="请输入主管部门" />
      </el-form-item>
      <el-form-item label="主管工程师ID" prop="managerId">
        <el-input v-model="formData.managerId" placeholder="请输入主管工程师ID" />
      </el-form-item>
      <el-form-item label="主管工程师" prop="managerName">
        <el-input v-model="formData.managerName" placeholder="请输入主管工程师" />
      </el-form-item>
      <el-form-item label="创建人" prop="createdBy">
        <el-input v-model="formData.createdBy" placeholder="请输入创建人" />
      </el-form-item>
      <el-form-item label="创建时间" prop="createdTime">
        <el-date-picker
          v-model="formData.createdTime"
          type="date"
          value-format="x"
          placeholder="选择创建时间"
        />
      </el-form-item>
      <el-form-item label="更新人" prop="updatedBy">
        <el-input v-model="formData.updatedBy" placeholder="请输入更新人" />
      </el-form-item>
      <el-form-item label="更新时间" prop="updatedTime">
        <el-date-picker
          v-model="formData.updatedTime"
          type="date"
          value-format="x"
          placeholder="选择更新时间"
        />
      </el-form-item>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="执行详细信息" name="info">
        <InfoForm ref="infoFormRef" :process-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { MainApi, MainVO } from '@/api/process/process'
import InfoForm from './components/InfoForm.vue'

/** 执行主 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  contractId: undefined,
  contractCode: undefined,
  section: undefined,
  progress: undefined,
  directorId: undefined,
  director: undefined,
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  createdBy: undefined,
  createdTime: undefined,
  updatedBy: undefined,
  updatedTime: undefined,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('info')
const infoFormRef = ref()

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
      formData.value = await MainApi.getMain(id)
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
  // 校验子表单
  try {
    await infoFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'info'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as MainVO
    // 拼接子表的数据
    data.info = infoFormRef.value.getData()
    if (formType.value === 'create') {
      await MainApi.createMain(data)
      message.success(t('common.createSuccess'))
    } else {
      await MainApi.updateMain(data)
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
    contractId: undefined,
    contractCode: undefined,
    section: undefined,
    progress: undefined,
    directorId: undefined,
    director: undefined,
    competentDeptId: undefined,
    competentDeptName: undefined,
    managerId: undefined,
    managerName: undefined,
    createdBy: undefined,
    createdTime: undefined,
    updatedBy: undefined,
    updatedTime: undefined,
  }
  formRef.value?.resetFields()
}
</script>