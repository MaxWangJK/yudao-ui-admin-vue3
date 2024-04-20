<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="合同编号" prop="code">
        <el-input v-model="formData.code" placeholder="请输入合同编号" />
      </el-form-item>
      <el-form-item label="任务名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入任务名称" />
      </el-form-item>
      <el-form-item label="所属技术领域" prop="technicalField">
        <el-select v-model="formData.technicalField" placeholder="请选择所属技术领域">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.TECHNICAL_FIELD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="计划类型Id" prop="planId">
        <el-input v-model="formData.planId" placeholder="请输入计划类型Id" />
      </el-form-item>
      <el-form-item label="计划类型名称" prop="planName">
        <el-select v-model="formData.planName" placeholder="请选择计划类型名称">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.PLAN_ID)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="年度" prop="year">
        <el-input v-model="formData.year" placeholder="请输入年度" />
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
      <el-form-item label="负责人Id" prop="directorId">
        <el-input v-model="formData.directorId" placeholder="请输入负责人Id" />
      </el-form-item>
      <el-form-item label="负责人姓名" prop="director">
        <el-input v-model="formData.director" placeholder="请输入负责人姓名" />
      </el-form-item>
      <el-form-item label="负责人性别" prop="gender">
        <el-input v-model="formData.gender" placeholder="请输入负责人性别" />
      </el-form-item>
      <el-form-item label="年龄" prop="age">
        <el-input v-model="formData.age" placeholder="请输入年龄" />
      </el-form-item>
      <el-form-item label="学历" prop="education">
        <el-select v-model="formData.education" placeholder="请选择学历">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.EDUCATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="所学专业" prop="major">
        <el-select v-model="formData.major" placeholder="请选择所学专业">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.MAJOR)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="从事专业" prop="engagMajor">
        <el-select v-model="formData.engagMajor" placeholder="请选择从事专业">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.MAJOR)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="职务（职称）" prop="position">
        <el-input v-model="formData.position" placeholder="请输入职务（职称）" />
      </el-form-item>
      <el-form-item label="电话" prop="phoneNo">
        <el-input v-model="formData.phoneNo" placeholder="请输入电话" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="formData.email" placeholder="请输入邮箱" />
      </el-form-item>
      <el-form-item label="传真" prop="fax">
        <el-input v-model="formData.fax" placeholder="请输入传真" />
      </el-form-item>
      <el-form-item label="邮编" prop="postalCode">
        <el-input v-model="formData.postalCode" placeholder="请输入邮编" />
      </el-form-item>
      <el-form-item label="通讯地址" prop="address">
        <el-input v-model="formData.address" type="textarea" placeholder="请输入通讯地址" />
      </el-form-item>
      <el-form-item label="主要业绩" prop="achievement">
        <el-input v-model="formData.achievement" type="textarea" placeholder="请输入主要业绩" />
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
      <el-tab-pane label="合同经费" name="funds">
        <FundsForm ref="fundsFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="合同详细信息" name="info">
        <InfoForm ref="infoFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="合同主要参加人员" name="participant">
        <ParticipantForm ref="participantFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="合同实施计划" name="plan">
        <PlanForm ref="planFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="合同单位信息" name="units">
        <UnitsForm ref="unitsFormRef" :contract-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { MainApi, MainVO } from '@/api/contract/contract'
import FundsForm from './components/FundsForm.vue'
import InfoForm from './components/InfoForm.vue'
import ParticipantForm from './components/ParticipantForm.vue'
import PlanForm from './components/PlanForm.vue'
import UnitsForm from './components/UnitsForm.vue'

/** 合同（任务书）信息主 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  code: undefined,
  name: undefined,
  technicalField: undefined,
  planId: undefined,
  planName: undefined,
  year: undefined,
  beginDate: undefined,
  endDate: undefined,
  directorId: undefined,
  director: undefined,
  gender: undefined,
  age: undefined,
  education: undefined,
  major: undefined,
  engagMajor: undefined,
  position: undefined,
  phoneNo: undefined,
  email: undefined,
  fax: undefined,
  postalCode: undefined,
  address: undefined,
  achievement: undefined,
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
const participantFormRef = ref()
const planFormRef = ref()
const unitsFormRef = ref()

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
  try {
    await participantFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'participant'
    return
  }
  try {
    await planFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'plan'
    return
  }
  try {
    await unitsFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'units'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as MainVO
    // 拼接子表的数据
    data.fundss = fundsFormRef.value.getData()
    data.info = infoFormRef.value.getData()
    data.participants = participantFormRef.value.getData()
    data.plans = planFormRef.value.getData()
    data.unitss = unitsFormRef.value.getData()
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
    code: undefined,
    name: undefined,
    technicalField: undefined,
    planId: undefined,
    planName: undefined,
    year: undefined,
    beginDate: undefined,
    endDate: undefined,
    directorId: undefined,
    director: undefined,
    gender: undefined,
    age: undefined,
    education: undefined,
    major: undefined,
    engagMajor: undefined,
    position: undefined,
    phoneNo: undefined,
    email: undefined,
    fax: undefined,
    postalCode: undefined,
    address: undefined,
    achievement: undefined,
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
