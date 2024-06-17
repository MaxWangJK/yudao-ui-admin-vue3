<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="150px"
      v-loading="formLoading"
    >
      <el-row :gutter="20">
        <el-col :span="24" >
          <el-form-item label="项目名称" prop="projectName">
            <el-input v-model="formData.projectName" placeholder="请输入项目名称" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="立项年度" prop="year">
            <el-date-picker v-model="formData.year" type="year" value-format="YYYY" placeholder="请选择立项年度"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="项目负责人" prop="projectLeader">
            <el-input v-model="formData.projectLeader" placeholder="请输入项目负责人" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="牵头单位" prop="undertakingUnitName">
            <el-input v-model="formData.undertakingUnitName" placeholder="请输入牵头单位" />
          </el-form-item>
        </el-col>
        <el-col :span="6" v-if="false">
          <el-form-item label="牵头单位ID" prop="undertakingUnitId" >
            <el-input v-model="formData.undertakingUnitId" placeholder="请输入牵头单位ID" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="主要完成单位" prop="mainUnits">
            <el-input v-model="formData.mainUnits" placeholder="请输入主要完成单位" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="合作单位" prop="coopUnits" >
            <el-input v-model="formData.coopUnits" type="textarea" placeholder="请输入合作单位,多个单位用逗号隔开" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="研发周期" prop="developmentCycle">
            <el-input-number v-model="formData.developmentCycle" :min="1" placeholder="请输入研发周期" />年
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="总经费(万元)" prop="totalFee">
            <el-input-number v-model="formData.totalFee" :min="1" placeholder="请输入总经费" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="拨款(万元)" prop="applyFee">
            <el-input-number v-model="formData.applyFee" :min="1" placeholder="请输入拨款" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="自筹(万元)" prop="sefeFee">
            <el-input-number v-model="formData.sefeFee" :min="1" placeholder="请输入自筹" />
          </el-form-item>
        </el-col>
<!--        <el-col >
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
          <el-form-item label="审核单位名称" prop="reviewUnitName">
            <el-input v-model="formData.reviewUnitName" placeholder="请输入审核单位名称" />
          </el-form-item>
          <el-form-item label="审核单位ID" prop="reviewUnitId">
            <el-input v-model="formData.reviewUnitId" placeholder="请输入审核单位ID" />
          </el-form-item>
          <el-form-item label="审核状态" prop="state">
            <el-input v-model="formData.state" placeholder="请输入审核状态" />
          </el-form-item>
        </el-col>-->
      </el-row>
      <el-form-item label="项目目标" prop="briefObjectives">
        <Editor v-model="formData.briefObjectives" height="150px" />
      </el-form-item>
      <el-form-item label="研究内容" prop="briefContents">
        <Editor v-model="formData.briefContents" height="150px" />
      </el-form-item>
      <el-form-item label="创新点" prop="briefInnovate">
        <Editor v-model="formData.briefInnovate" height="150px" />
      </el-form-item>
      <el-form-item label="科技及产业化成果" prop="briefAchievement">
        <Editor v-model="formData.briefAchievement" height="150px" />
      </el-form-item>
      <el-form-item label="经济、社会效益" prop="briefBenefit">
        <Editor v-model="formData.briefBenefit" height="150px" />
      </el-form-item>

    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { MainApi, MainVO } from '@/api/apply/apply'

/** 立项 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectName: undefined,
  year: undefined,
  projectLeader: undefined,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  mainUnits: undefined,
  coopUnits: undefined,
  briefObjectives: undefined,
  briefContents: undefined,
  briefInnovate: undefined,
  briefAchievement: undefined,
  briefBenefit: undefined,
  developmentCycle: undefined,
  totalFee: undefined,
  applyFee: undefined,
  sefeFee: undefined,
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  maintenanceUnitId: undefined,
  reviewUnitName: undefined,
  reviewUnitId: undefined,
  state: undefined,
})
const formRules = reactive({
  projectName: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  year: [{ required: true, message: '立项年度不能为空', trigger: 'blur' }],
  projectLeader: [{ required: true, message: '项目负责人不能为空', trigger: 'blur' }],
  undertakingUnitName: [{ required: true, message: '牵头单位不能为空', trigger: 'blur' }],
  mainUnits: [{ required: true, message: '主要完成单位不能为空', trigger: 'blur' }],
  coopUnits: [{ required: true, message: '合作单位不能为空', trigger: 'blur' }],
  developmentCycle: [{ required: true, message: '研发周期不能为空', trigger: 'blur' }],
  totalFee: [{ required: true, message: '总经费不能为空', trigger: 'blur' }],
  applyFee: [{ required: true, message: '拨款不能为空', trigger: 'blur' }],
  sefeFee: [{ required: true, message: '自筹不能为空', trigger: 'blur' }],
  briefObjectives: [{ required: true, message: '项目目标不能为空', trigger: 'blur' }],
  briefContents: [{ required: true, message: '研究内容不能为空', trigger: 'blur' }],
  briefInnovate: [{ required: true, message: '创新点不能为空', trigger: 'blur' }],
  briefAchievement: [{ required: true, message: '科技及产业化成果不能为空', trigger: 'blur' }],
  briefBenefit: [{ required: true, message: '经济、社会效益不能为空', trigger: 'blur' }],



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
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as MainVO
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
    projectName: undefined,
    year: undefined,
    undertakingUnitName: undefined,
    undertakingUnitId: undefined,
    mainUnits: undefined,
    coopUnits: undefined,
    briefObjectives: undefined,
    briefContents: undefined,
    briefInnovate: undefined,
    briefAchievement: undefined,
    briefBenefit: undefined,
    developmentCycle: undefined,
    totalFee: undefined,
    applyFee: undefined,
    sefeFee: undefined,
    competentDeptId: undefined,
    competentDeptName: undefined,
    managerId: undefined,
    managerName: undefined,
    maintenanceUnitName: undefined,
    maintenanceUnitId: undefined,
    reviewUnitName: undefined,
    reviewUnitId: undefined,
    state: undefined,
  }
  formRef.value?.resetFields()
}
</script>
