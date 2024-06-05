<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="合同主键ID" prop="contractId">
        <el-input v-model="formData.contractId" placeholder="请输入合同主键ID" />
      </el-form-item>
      <el-form-item label="课题编号" prop="code">
        <el-input v-model="formData.code" placeholder="请输入课题编号" />
      </el-form-item>
      <el-form-item label="年度" prop="year">
        <el-input v-model="formData.year" placeholder="请输入年度" />
      </el-form-item>
      <el-form-item label="课题名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入课题名称" />
      </el-form-item>
      <el-form-item label="开始时间" prop="beginDate">
        <el-date-picker
          v-model="formData.beginDate"
          type="date"
          value-format="x"
          placeholder="选择开始时间"
        />
      </el-form-item>
      <el-form-item label="结束时间" prop="endDate">
        <el-date-picker
          v-model="formData.endDate"
          type="date"
          value-format="x"
          placeholder="选择结束时间"
        />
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
      <el-form-item label="维护单位名称" prop="maintenanceUnitName">
        <el-input v-model="formData.maintenanceUnitName" placeholder="请输入维护单位名称" />
      </el-form-item>
      <el-form-item label="维护单位ID" prop="maintenanceUnitId">
        <el-input v-model="formData.maintenanceUnitId" placeholder="请输入维护单位ID" />
      </el-form-item>
      <el-form-item label="承担单位名称" prop="undertakingUnitName">
        <el-input v-model="formData.undertakingUnitName" placeholder="请输入承担单位名称" />
      </el-form-item>
      <el-form-item label="承担单位ID" prop="undertakingUnitId">
        <el-input v-model="formData.undertakingUnitId" placeholder="请输入承担单位ID" />
      </el-form-item>
      <el-form-item label="审核单位名称" prop="reviewUnitName">
        <el-input v-model="formData.reviewUnitName" placeholder="请输入审核单位名称" />
      </el-form-item>
      <el-form-item label="审核单位ID" prop="reviewUnitId">
        <el-input v-model="formData.reviewUnitId" placeholder="请输入审核单位ID" />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-input v-model="formData.state" placeholder="请输入状态" />
      </el-form-item>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="验收经费" name="funds">
        <FundsForm ref="fundsFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="验收详细信息" name="info">
        <InfoForm ref="infoFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { MainApi, MainVO } from '@/api/acceptance/acceptance'
import FundsForm from './components/FundsForm.vue'
import InfoForm from './components/InfoForm.vue'

/** 验收主 表单 */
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
  code: undefined,
  year: undefined,
  name: undefined,
  beginDate: undefined,
  endDate: undefined,
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  maintenanceUnitId: undefined,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  reviewUnitName: undefined,
  reviewUnitId: undefined,
  state: undefined,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('funds')
const fundsFormRef = ref()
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
    await fundsFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'funds'
    return
  }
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
    data.fundss = fundsFormRef.value.getData()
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
    code: undefined,
    year: undefined,
    name: undefined,
    beginDate: undefined,
    endDate: undefined,
    competentDeptId: undefined,
    competentDeptName: undefined,
    managerId: undefined,
    managerName: undefined,
    maintenanceUnitName: undefined,
    maintenanceUnitId: undefined,
    undertakingUnitName: undefined,
    undertakingUnitId: undefined,
    reviewUnitName: undefined,
    reviewUnitId: undefined,
    state: undefined,
  }
  formRef.value?.resetFields()
}
</script>
