<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="项目名称" prop="deptId">
            <el-select
             filterable
             clearable
             disabled
              v-model="formData.deptId"
              class="w-1/1"
            >
              <el-option
                v-for="item in deptList"
                :key="item.id"
                :label="item.name"
                :value="item.id ?? ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="场地租赁合同" prop="cooperationAgreementConfig">
            <el-select 
              v-model="formData.cooperationAgreementConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col  :span="12">
          <el-form-item label="设备采购合同" prop="purchaseContractConfig">
            <el-select 
              v-model="formData.purchaseContractConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col  :span="12">
          <el-form-item label="EPC施工合同" prop="epcContractConfig">
            <el-select 
              v-model="formData.epcContractConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col  :span="12">
          <el-form-item label="同意建桩证明" prop="buildPermitConfig">
            <el-select 
              v-model="formData.buildPermitConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col  :span="12">
          <el-form-item label="场地权属证明" prop="ownershipProofConfig">
            <el-select 
              v-model="formData.ownershipProofConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col  :span="12">
          <el-form-item label="项目备案" prop="projectRecordConfig">
            <el-select 
              v-model="formData.projectRecordConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col  :span="12">
          <el-form-item label="供电答复单" prop="powerSupplyReplyConfig">
            <el-select 
              v-model="formData.powerSupplyReplyConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col  :span="12">
          <el-form-item label="投资合作协议" prop="investmentAgreementConfig">
            <el-select 
              v-model="formData.investmentAgreementConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col  :span="12">
          <el-form-item label="合作分成协议" prop="investmentShareAgreementConfig">
            <el-select 
              v-model="formData.investmentShareAgreementConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col  :span="12">
          <el-form-item label="其他补充材料" prop="supplementaryMaterialsConfig">
            <el-select 
              v-model="formData.supplementaryMaterialsConfig" 
              placeholder="请选择配置"
              
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_DOCUMENT_CONFIG)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import * as ProjectApi from '@/api/crm/project'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import * as DeptApi from '@/api/system/dept'
import * as ContractApi from '@/api/crm/contract'
import * as StationSiteApi from '@/api/crm/stationsite'

/** CRM 项目信息 表单 */
defineOptions({ name: 'ProjectForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改

const formData = ref({
  id: undefined,
  deptId: undefined,
  siteId: undefined,
  type: undefined,
  projectStatus: undefined,
  powerSupplyType: undefined,
  purchaseContractConfig: undefined,
  cooperationAgreementConfig:undefined,
  epcContractConfig: undefined,
  buildPermitConfig: undefined,
  ownershipProofConfig: undefined,
  projectRecordConfig: undefined,
  powerSupplyReplyConfig: undefined,
  investmentAgreementConfig: undefined,
  investmentShareAgreementConfig: undefined,
  supplementaryMaterialsConfig: undefined
})
const formRules = computed(() => ({

}))
const formRef = ref() // 表单 Ref
const deptList = ref<DeptApi.DeptVO[]>([])
const contractOptions = ref<ContractApi.ContractVO[]>([]) // 合同列表
const siteOptions = ref<StationSiteApi.StationSiteVO[]>([]) // 场地列表
const estimatedPiles = ref<number | undefined>(undefined)

watch(
  () => formData.value.siteId,
  async (siteId) => {
    if (siteId) {
      const site = await StationSiteApi.getStationSite(siteId)
      estimatedPiles.value = site.estimatedPiles
    } else {
      estimatedPiles.value = undefined
    }
  }
)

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
      formData.value = await ProjectApi.getProject(id)
    } finally {
      formLoading.value = false
    }
  }
  // 加载部门列表
  deptList.value = await DeptApi.querySimpleDeptList(3)
  // 获得合同列表
  contractOptions.value = await ContractApi.getContractSimpleAllList()
  // 获得场地列表
  siteOptions.value = await StationSiteApi.getStationSiteSimpleList()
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
    const data = formData.value as unknown as ProjectApi.ProjectVO
    if (formType.value === 'create') {
      await ProjectApi.createProject(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectApi.updateProject(data)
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
    deptId: undefined,
    siteId: undefined,
    type: undefined,
    projectStatus: undefined,
    powerSupplyType: undefined,
    purchaseContractConfig: undefined,
    cooperationAgreementConfig:undefined,
    epcContractConfig: undefined,
    buildPermitConfig: undefined,
    ownershipProofConfig: undefined,
    projectRecordConfig: undefined,
    powerSupplyReplyConfig: undefined,
    investmentAgreementConfig: undefined,
    investmentShareAgreementConfig: undefined,
    supplementaryMaterialsConfig: undefined
  }
  formRef.value?.resetFields()
}
</script>