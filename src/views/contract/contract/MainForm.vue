<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">

    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="基础信息" name="basic">
        <el-form ref="formRef" :model="formData" :rules="formRules" label-width="250px" v-loading="formLoading">
          <el-row>
            <el-col :span="6">

              <el-form-item label="项目名称" prop="projectName">
                <el-input v-model="formData.projectName" placeholder="请输入项目名称" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="项目负责人" prop="projectLeader">
                <el-input v-model="formData.projectLeader" placeholder="请输入项目负责人" />
              </el-form-item></el-col>
            <!--            <el-col :span="6">
              <el-form-item label="项目负责人Id" prop="projectLeaderId">
                <el-input v-model="formData.projectLeaderId" placeholder="请输入项目负责人Id" />
              </el-form-item></el-col>-->
            <el-col :span="6">
              <el-form-item label="项目编号" prop="projectCode">
                <el-input v-model="formData.projectCode" placeholder="请输入项目编号" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="所属技术领域" prop="technicalField">
                <el-select v-model="formData.technicalField" placeholder="请选择所属技术领域">
                  <el-option v-for="(dict, index) in getStrDictOptions(DICT_TYPE.TECHNICAL_FIELD)" :key="index"
                    :label="dict.label" :value="dict.value" />
                </el-select>
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="年度" prop="year">
                <el-input v-model="formData.year" placeholder="请输入年度" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="开始时间" prop="beginDate">
                <el-date-picker v-model="formData.beginDate" type="date" value-format="x" placeholder="选择开始时间" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="结束时间" prop="endDate">
                <el-date-picker v-model="formData.endDate" type="date" value-format="x" placeholder="选择结束时间" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="计划类型" prop="planId">
                <el-select v-model="planUnit" placeholder="请选择计划类型" @change="planChange">
                  <el-option v-for="(dict, index)  in getStrDictOptions(DICT_TYPE.PLAN_ID)" :key="index"
                    :label="dict.label" :value="dict" />
                </el-select>
              </el-form-item></el-col>
            <!--            <el-col :span="6">
              <el-form-item label="计划Id" prop="planId">d
                <el-input v-model="formData.planId" placeholder="请输入计划Id" />
              </el-form-item></el-col>-->
            <!-- <el-col :span="6">
              <el-form-item label="课题实施所需的其他配套条件" prop="supportingCondition">
                <el-input v-model="formData.supportingCondition" placeholder="请输入课题实施所需的其他配套条件" />
              </el-form-item></el-col> -->
            <el-col :span="6">
              <el-form-item label="性别" prop="gender">
                <el-select v-model="formData.gender" placeholder="请选择性别">
                  <el-option v-for="(dict, index)  in  getStrDictOptions(DICT_TYPE.SYSTEM_USER_SEX)" :key="index"
                    :label="dict.label" :value="dict.value" />
                </el-select>
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="年龄" prop="age">
                <el-input v-model="formData.age" placeholder="请输入年龄" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="学历" prop="education">
                <el-select v-model="formData.education" placeholder="请选择学历">
                  <el-option v-for="(dict, index)  in  getStrDictOptions(DICT_TYPE.SYSTEM_EDUCATION)" :key="index"
                    :label="dict.label" :value="dict.value" />
                </el-select>
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="所学专业" prop="major">
                <el-select v-model="formData.major" placeholder="请选择所学专业">
                  <el-option v-for="(dict, index)  in  getStrDictOptions(DICT_TYPE.SYSTEM_MAJOR)" :key="index"
                    :label="dict.label" :value="dict.value" />
                </el-select>
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="从事专业" prop="engagMajor">
                <el-select v-model="formData.engagMajor" placeholder="请选择从事专业">
                  <el-option v-for="(dict, index)  in  getStrDictOptions(DICT_TYPE.SYSTEM_MAJOR)" :key="index"
                    :label="dict.label" :value="dict.value" />
                </el-select>
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="职务（职称）" prop="position">
                <el-input v-model="formData.position" placeholder="请输入职务（职称）" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="电话" prop="phoneNo">
                <el-input v-model="formData.phoneNo" placeholder="请输入电话" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="邮箱" prop="email">
                <el-input v-model="formData.email" placeholder="请输入邮箱" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="传真" prop="fax">
                <el-input v-model="formData.fax" placeholder="请输入传真" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="邮编" prop="postalCode">
                <el-input v-model="formData.postalCode" placeholder="请输入邮编" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="通讯地址" prop="address">
                <el-input v-model="formData.address" placeholder="请输入通讯地址" />
              </el-form-item></el-col>

            <!--            <el-col :span="6">
              <el-form-item label="主管部门ID" prop="competentDeptId">
                <el-input v-model="formData.competentDeptId" placeholder="请输入主管部门ID" />
              </el-form-item></el-col>-->
            <el-col :span="6">
              <el-form-item label="主管部门" prop="competentDeptName">
                <el-input v-model="formData.competentDeptName" placeholder="请输入主管部门" />
              </el-form-item></el-col>
            <!--            <el-col :span="6">
              <el-form-item label="主管工程师ID" prop="managerId">
                <el-input v-model="formData.managerId" placeholder="请输入主管工程师ID" />
              </el-form-item>
            </el-col>-->
            <el-col :span="6">
              <el-form-item label="主管工程师" prop="managerName">
                <el-input v-model="formData.managerName" placeholder="请输入主管工程师" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="维护单位名称" prop="maintenanceUnitName">
                <el-input v-model="formData.maintenanceUnitName" placeholder="请输入维护单位名称" />
              </el-form-item></el-col>
            <!--            <el-col :span="6">
              <el-form-item label="维护单位ID" prop="maintenanceUnitId">
                <el-input v-model="formData.maintenanceUnitId" placeholder="请输入维护单位ID" />
              </el-form-item>
            </el-col>-->
            <el-col :span="6">
              <el-form-item label="承担单位名称" prop="undertakingUnitName">
                <el-input v-model="formData.undertakingUnitName" placeholder="请输入承担单位名称" />
              </el-form-item></el-col>
            <el-col :span="24">
              <el-form-item label="负责人主要业绩" prop="achievement">
                <el-input v-model="formData.achievement" placeholder="请输入负责人主要业绩" type="textarea" resize="vertical"
                  :autosize="{ minRows: 2, maxRows: 4 }" />
              </el-form-item></el-col>
            <!--            <el-col :span="6">
              <el-form-item label="承担单位ID" prop="undertakingUnitId">
                <el-input v-model="formData.undertakingUnitId" placeholder="请输入承担单位ID" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="审核单位名称" prop="reviewUnitName">
                <el-input v-model="formData.reviewUnitName" placeholder="请输入审核单位名称" />
              </el-form-item></el-col>
            <el-col :span="6">
              <el-form-item label="审核单位ID" prop="reviewUnitId">
                <el-input v-model="formData.reviewUnitId" placeholder="请输入审核单位ID" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="状态" prop="state">
                <el-input v-model="formData.state" placeholder="请输入状态" />
              </el-form-item></el-col>-->
          </el-row>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="任务书详细信息" name="info">
        <InfoForm ref="infoFormRef" :contract-id="formData.id" v-if="subTabsName =='info'"/>
      </el-tab-pane>
      <el-tab-pane label="任务书项目目标" name="target">
        <TargetForm ref="targetFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="任务书考核指标" name="check">
        <CheckForm ref="checkFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="项目实施计划" name="plan">
        <PlanForm ref="planFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="任务书经费" name="funds">
        <FundsForm ref="fundsFormRef" :contract-id="formData.id" :dataMain="formData" />
      </el-tab-pane>
      <el-tab-pane label="参加单位" name="unit">
        <UnitForm ref="unitFormRef" :contract-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="项目所需设备" name="device">
        <DeviceForm ref="deviceFormRef" :contract-id="formData.id" @getData="setData"/>
      </el-tab-pane>
      <el-tab-pane label="主要参加人员" name="participant">
        <ParticipantForm ref="participantFormRef" :contract-id="formData.id" />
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
import InfoForm from './components/InfoForm.vue'
import TargetForm from './components/TargetForm.vue'
import CheckForm from './components/CheckForm.vue'
import PlanForm from './components/PlanForm.vue'
import FundsForm from './components/FundsForm.vue'
import UnitForm from './components/UnitForm.vue'
import DeviceForm from './components/DeviceForm.vue'
import ParticipantForm from './components/ParticipantForm.vue'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
const { wsCache } = useCache()
const user = wsCache.get(CACHE_KEY.USER).user
/** 任务书主 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const planUnit = ref();
const formData = ref({
  id: undefined,
  projectName: undefined,
  projectLeader: undefined,
  projectLeaderId: undefined,
  projectCode: undefined,
  technicalField: undefined,
  year: undefined,
  beginDate: undefined,
  endDate: undefined,
  planName: undefined,
  planId: undefined,
  supportingCondition: '',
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
  projectName: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  projectLeader: [{ required: true, message: '项目负责人不能为空', trigger: 'blur' }],
  //projectLeaderId: [{ required: true, message: '项目负责人Id不能为空', trigger: 'blur' }],
  projectCode: [{ required: true, message: '项目编号不能为空', trigger: 'blur' }],
  technicalField: [{ required: true, message: '所属技术领域不能为空', trigger: 'change' }],
  year: [{ required: true, message: '年度不能为空', trigger: 'blur' }],
  beginDate: [{ required: true, message: '开始时间不能为空', trigger: 'blur' }],
  endDate: [{ required: true, message: '结束时间不能为空', trigger: 'blur' }],
  planName: [{ required: true, message: '计划类型不能为空', trigger: 'change' }],
  planId: [{ required: true, message: '计划Id不能为空', trigger: 'blur' }],
  // supportingCondition: [{ required: true, message: '课题实施所需的其他配套条件不能为空', trigger: 'blur' }],
  gender: [{ required: true, message: '性别不能为空', trigger: 'blur' }],
  age: [{ required: true, message: '年龄不能为空', trigger: 'blur' }],
  education: [{ required: true, message: '学历不能为空', trigger: 'blur' }],
  major: [{ required: true, message: '所学专业不能为空', trigger: 'blur' }],
  engagMajor: [{ required: true, message: '从事专业不能为空', trigger: 'blur' }],
  position: [{ required: true, message: '职务（职称）不能为空', trigger: 'blur' }],
  phoneNo: [{ required: true, message: '电话不能为空', trigger: 'blur' }],
  email: [{ required: true, message: '邮箱不能为空', trigger: 'blur' }],
  //fax: [{ required: true, message: '传真不能为空', trigger: 'blur' }],
  postalCode: [{ required: true, message: '邮编不能为空', trigger: 'blur' }],
  address: [{ required: true, message: '通讯地址不能为空', trigger: 'blur' }],
  achievement: [{ required: true, message: '主要业绩不能为空', trigger: 'blur' }],
  /*  competentDeptId: [{ required: true, message: '主管部门ID不能为空', trigger: 'blur' }],
    competentDeptName: [{ required: true, message: '主管部门不能为空', trigger: 'blur' }],
    managerId: [{ required: true, message: '主管工程师ID不能为空', trigger: 'blur' }],
    managerName: [{ required: true, message: '主管工程师不能为空', trigger: 'blur' }],
    maintenanceUnitName: [{ required: true, message: '维护单位名称不能为空', trigger: 'blur' }],
    maintenanceUnitId: [{ required: true, message: '维护单位ID不能为空', trigger: 'blur' }],
    undertakingUnitName: [{ required: true, message: '承担单位名称不能为空', trigger: 'blur' }],
    undertakingUnitId: [{ required: true, message: '承担单位ID不能为空', trigger: 'blur' }],
    reviewUnitName: [{ required: true, message: '审核单位名称不能为空', trigger: 'blur' }],
    reviewUnitId: [{ required: true, message: '审核单位ID不能为空', trigger: 'blur' }],*/
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('basic')
const infoFormRef = ref()
const targetFormRef = ref()
const checkFormRef = ref()
const planFormRef = ref()
const fundsFormRef = ref()
const unitFormRef = ref()
const deviceFormRef = ref()
const participantFormRef = ref()

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  subTabsName.value = 'basic'
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await MainApi.getMain(id)
      planUnit.value = {
        value: formData.value.planId,
        lael: formData.value.planName
      }
      formData.value.gender = formData.value.gender.toString()
    } finally {
      formLoading.value = false
    }
  }
}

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
  try {
    await targetFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'target'
    return
  }
  try {
    await checkFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'check'
    return
  }
  try {
    await planFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'plan'
    return
  }
  try {
    await fundsFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'funds'
    return
  }
  try {
    await unitFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'unit'
    return
  }
  try {
    await deviceFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'device'
    return
  }
  try {
    await participantFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'participant'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as MainVO
    // 拼接子表的数据
    data.info = infoFormRef.value.getData()
    data.targets = targetFormRef.value.getData()
    data.checks = checkFormRef.value.getData()
    data.plans = planFormRef.value.getData()
    data.fundss = fundsFormRef.value.getData()
    data.units = unitFormRef.value.getData()
    data.devices = deviceFormRef.value.getData()
    data.participants = participantFormRef.value.getData()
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
const setData = (data:any) =>{
  formData.value.supportingCondition = ''
  for(var i = 0; i<data.length;i++){
    formData.value.supportingCondition =formData.value.supportingCondition+Number(i+1)+"、"+data[i].complement +"<br />"
  }
  console.log(formData.value.supportingCondition)
}
const planChange = (e) => {
  formData.value.planId = e.value;
  formData.value.planName = e.label
}
/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    projectName: undefined,
    projectLeader: undefined,
    projectLeaderId: undefined,
    projectCode: undefined,
    technicalField: undefined,
    year: undefined,
    beginDate: undefined,
    endDate: undefined,
    planName: undefined,
    planId: undefined,
    supportingCondition: '',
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
  planUnit.value = {}
}

defineExpose({ open }) // 提供 open 方法，用于打开弹窗

</script>
