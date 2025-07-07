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
          <el-form-item label="部门" prop="deptId">
            <el-select
             filterable
             clearable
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
        <el-col :span="12">
          <el-form-item label="场地ID" prop="siteId">
            <el-select
              filterable
              clearable
              v-model="formData.siteId"
              class="w-1/1"
            >
              <el-option
                v-for="item in siteOptions"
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
          <el-form-item label="类型" prop="type">
            <el-select v-model="formData.type" placeholder="请选择类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="状态" prop="projectStatus">
            <el-radio-group  
              v-model="formData.projectStatus"
            >
              <el-radio value="0">关闭</el-radio>
              <el-radio value="1">开启</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="项目投资额" prop="totalInvestment">
            <el-input-number v-model="formData.totalInvestment" :min="0" :step="1" placeholder="请输入项目投资额" class="w-1/1" />
            <span class="ml-2">万元</span>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="场地枪数" prop="estimatedPiles">
            <el-input v-model="estimatedPiles" readonly placeholder="自动带出" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :label-width="120" label="单把充电枪成本" prop="gunCost">
            <el-input :value="gunCost" readonly placeholder="自动计算" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="12">
          <el-form-item label="场地合同" prop="cooperationAgreement">
            <el-select
              filterable
              clearable
              v-model="formData.cooperationAgreement"
              class="w-1/1"
            >
              <el-option
                v-for="item in contractOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id ?? ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="EPC合同" prop="epcContractId">
            <el-select
              filterable
              clearable
              v-model="formData.epcContractId"
              class="w-1/1"
            >
              <el-option
                v-for="item in contractOptions"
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
          <el-form-item label="设备合同" prop="purchaseContractId">
            <el-select
              filterable
              clearable
              v-model="formData.purchaseContractId"
              class="w-1/1"
            >
              <el-option
                v-for="item in contractOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id ?? ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col>
          <el-form-item v-if="formData.type === 2" label="合伙人明细">
            <ProjectPartnetForm 
              ref="partnerFormRef" 
              v-model:partners="formData.partners" 
              :disabled="formLoading" 
              :price="formData.totalInvestment" 
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="12">
          <el-form-item label="同意建桩证明" prop="buildPermit">
            <UploadFile 
              v-model="formData.buildPermit" 
              :isShowTip="false" 
              :limit="1" 
              :file-type="['pdf']"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="场地权属证明" prop="ownershipProof">
            <UploadFile 
              v-model="formData.ownershipProof" 
              :isShowTip="false" 
              :limit="1" 
              :file-type="['pdf']" 
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="项目备案" prop="projectRecord">
            <UploadFile 
              v-model="formData.projectRecord"
              :isShowTip="false" 
              :limit="1" 
              :file-type="['pdf']" 
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="供电答复单" prop="powerSupplyReply">
            <UploadFile 
              v-model="formData.powerSupplyReply" 
              :isShowTip="false" 
              :limit="1" 
              :file-type="['pdf']" 
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col v-if="formData.type === 2" :span="12">
          <el-form-item label="合作投资协议" prop="investmentAgreement">
            <UploadFile 
              v-model="formData.investmentAgreement"
              :isShowTip="false" 
              :limit="1" 
              :file-type="['pdf']" 
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="其他补充材料" prop="supplementaryMaterials">
            <UploadFile 
              v-model="formData.supplementaryMaterials" 
              :isShowTip="false" 
              :limit="5" 
              :file-type="['pdf']" 
            />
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
import ProjectPartnetForm from './component/ProjectPartnetForm.vue'
import { totalCountFormat } from '@/views/mall/promotion/coupon/formatter'
import UploadFile from '@/components/UploadFile/src/UploadFile.vue'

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
  totalInvestment: 0,
  partner: undefined,
  ratio: undefined,
  investment: 0,
  cooperationAgreement: undefined,
  purchaseContractId: undefined,
  epcContractId: undefined,
  buildPermit: '',
  ownershipProof: '',
  projectRecord: '',
  powerSupplyReply: '',
  investmentAgreement: '',
  supplementaryMaterials: [],
  partners:[],
  type: undefined,
  projectStatus: undefined
})
const formRules = reactive({
  deptId: [{ required: true, message: '部门ID不能为空', trigger: 'blur' }],
  siteId: [{ required: true, message: '场地ID不能为空', trigger: 'blur' }],
  totalInvestment: [{ required: true, message: '项目总投资额不能为空', trigger: 'blur' }],
  type: [{ required: true, message: '类型不能为空', trigger: 'change' }],
  projectStatus: [{ required: true, message: '状态不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const deptList = ref<DeptApi.DeptVO[]>([])
const contractOptions = ref<ContractApi.ContractVO[]>([]) // 合同列表
const siteOptions = ref<StationSiteApi.StationSiteVO[]>([]) // 场地列表
const partnerFormRef = ref()
const estimatedPiles = ref<number | undefined>(undefined)
const gunCost = computed(() => {
  if (!estimatedPiles.value || !formData.value.totalInvestment) return ''
  if (Number(estimatedPiles.value) === 0) return ''
  return (Number(formData.value.totalInvestment) / Number(estimatedPiles.value)).toFixed(2)
})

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
  // 校验子表
  if (partnerFormRef.value && !(await partnerFormRef.value.validate())) {
    message.error('请完善合伙人明细')
    return
  }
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
    totalInvestment: 0,
    partner: undefined,
    ratio: undefined,
    investment: 0,
    cooperationAgreement: undefined,
    purchaseContractId: undefined,
    epcContractId: undefined,
    buildPermit: '',
    ownershipProof: '',
    projectRecord: '',
    powerSupplyReply: '',
    investmentAgreement: '',
    supplementaryMaterials: [],
    partners:[],
    type: undefined,
    projectStatus: undefined
  }
  formRef.value?.resetFields()
}
</script>