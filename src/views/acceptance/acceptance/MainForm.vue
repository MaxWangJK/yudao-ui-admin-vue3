<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">

    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="验收详细" name="basic">
        <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px" v-loading="formLoading">
          <!-- <el-form-item label="合同Id" prop="contractId">
            <el-input v-model="formData.contractId" placeholder="请输入合同Id" />
          </el-form-item> -->
          <el-row>
            <el-col :span="12">
              <el-form-item label="任务书编号" prop="projectCode">
                <el-input v-model="formData.projectCode" placeholder="请输入任务书编号" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="任务书名称" prop="projectName">
                <el-input v-model="formData.projectName" placeholder="请输入任务书名称" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="项目负责人" prop="projectLeader">
                <el-input v-model="formData.projectLeader" placeholder="请输入项目负责人" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <!-- <el-form-item label="项目负责人ID" prop="projectLeaderId">
            <el-input v-model="formData.projectLeaderId" placeholder="请输入项目负责人ID" />
          </el-form-item> -->
              <el-form-item label="承担单位名称" prop="undertakingUnitName">
                <el-input v-model="formData.undertakingUnitName" placeholder="请输入承担单位名称" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <!-- <el-form-item label="承担单位ID" prop="undertakingUnitId">
            <el-input v-model="formData.undertakingUnitId" placeholder="请输入承担单位ID" />
          </el-form-item> -->
              <el-form-item label="开始时间" prop="beginDate">
                <el-date-picker v-model="formData.beginDate" type="date" value-format="x" placeholder="选择开始时间" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="结束时间" prop="endDate">
                <el-date-picker v-model="formData.endDate" type="date" value-format="x" placeholder="选择结束时间" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="验收年度" prop="accYear">
                <el-input v-model="formData.accYear" placeholder="请输入验收年度" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="验收时间" prop="accDate">
                <el-date-picker v-model="formData.accDate" type="date" value-format="x" placeholder="选择验收时间" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <!-- <el-form-item label="主管部门ID" prop="competentDeptId">
            <el-input v-model="formData.competentDeptId" placeholder="请输入主管部门ID" />
          </el-form-item> -->
              <el-form-item label="主管部门" prop="competentDeptName">
                <el-input v-model="formData.competentDeptName" placeholder="请输入主管部门" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <!-- <el-form-item label="主管工程师ID" prop="managerId">
            <el-input v-model="formData.managerId" placeholder="请输入主管工程师ID" />
          </el-form-item> -->
              <el-form-item label="主管工程师" prop="managerName">
                <el-input v-model="formData.managerName" placeholder="请输入主管工程师" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维护单位名称" prop="maintenanceUnitName">
                <el-input v-model="formData.maintenanceUnitName" placeholder="请输入维护单位名称" />
              </el-form-item>
            </el-col>
          
            <el-col :span="12">
              <el-form-item label="审核单位名称" prop="reviewUnitName">
                <el-input v-model="formData.reviewUnitName" placeholder="请输入审核单位名称" />
              </el-form-item>
            </el-col>
            
            <el-col :span="12">
              <el-form-item label="验收形式" prop="accMode">
                <el-select v-model="formData.accMode" placeholder="请选择验收形式">
                  <el-option v-for="dict in getStrDictOptions(DICT_TYPE.ACC_MODE)" :key="dict.value" :label="dict.label"
                    :value="dict.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="验收结果" prop="accResult">
                <el-input v-model="formData.accResult" placeholder="请输入验收结果" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="状态" prop="state">
                <el-input v-model="formData.state" placeholder="请输入状态" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="验收详细" name="info">
        <InfoForm ref="infoFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="验收项目目标" name="target">
        <TargetForm ref="targetFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="验收考核指标" name="check">
        <CheckForm ref="checkFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="验收项目论文成果" name="publications">
        <PublicationsForm ref="publicationsFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="验收其他成果" name="achie">
        <AchieForm ref="achieFormRef" :acceptance-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="验收经费-新" name="funds">
        <FundsForm ref="fundsFormRef" :acceptance-id="formData.id" />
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
import { MainApi, MainVO } from '@/api/acceptance/acceptance'
import InfoForm from './components/InfoForm.vue'
import TargetForm from './components/TargetForm.vue'
import CheckForm from './components/CheckForm.vue'
import PublicationsForm from './components/PublicationsForm.vue'
import AchieForm from './components/AchieForm.vue'
import FundsForm from './components/FundsForm.vue'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
const { wsCache } = useCache()
const user = wsCache.get(CACHE_KEY.USER).user
/** 验收 表单 */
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
  projectCode: undefined,
  projectName: undefined,
  projectLeader: user.nickname,
  projectLeaderId: user.id,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  beginDate: undefined,
  endDate: undefined,
  accYear: undefined,
  accDate: undefined,
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  maintenanceUnitId: undefined,
  reviewUnitName: undefined,
  reviewUnitId: undefined,
  accMode: undefined,
  accResult: undefined,
  state: undefined,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('basic')
const infoFormRef = ref()
const targetFormRef = ref()
const checkFormRef = ref()
const publicationsFormRef = ref()
const achieFormRef = ref()
const fundsFormRef = ref()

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
    await publicationsFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'publications'
    return
  }
  try {
    await achieFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'achie'
    return
  }
  try {
    await fundsFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'funds'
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
    data.publicationss = publicationsFormRef.value.getData()
    data.achies = achieFormRef.value.getData()
    data.fundss = fundsFormRef.value.getData()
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
    projectCode: undefined,
    projectName: undefined,
    projectLeader: user.nickname,
    projectLeaderId: user.id,
    undertakingUnitName: undefined,
    undertakingUnitId: undefined,
    beginDate: undefined,
    endDate: undefined,
    accYear: undefined,
    accDate: undefined,
    competentDeptId: undefined,
    competentDeptName: undefined,
    managerId: undefined,
    managerName: undefined,
    maintenanceUnitName: undefined,
    maintenanceUnitId: undefined,
    reviewUnitName: undefined,
    reviewUnitId: undefined,
    accMode: undefined,
    accResult: undefined,
    state: undefined,
  }
  formRef.value?.resetFields()
}
</script>