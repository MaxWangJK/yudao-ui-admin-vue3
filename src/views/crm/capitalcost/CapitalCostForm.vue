<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="50%">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="项目编码" prop="projectCode">
            <el-input v-model="formData.projectCode" placeholder="请输入项目编码" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结算账期" prop="paymentTerm">
            <el-select v-model="formData.paymentTerm" placeholder="请选择结算账期">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.PAYMENT_TERM)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="授信方式" prop="creditMethod">
            <el-select v-model="formData.creditMethod" placeholder="请选择授信方式">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CREDIT_METHOD)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="适用项目" prop="applicableProjects">
            <el-select v-model="formData.applicableProjects" placeholder="请选择适用项目">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_APPLICABLE_PROJECTS)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="计算周期" prop="creditCalcCycle">
            <el-input v-model="formData.creditCalcCycle" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入计算周期" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="出票周期" prop="ticketIssuanceCycle">
            <el-input v-model="formData.ticketIssuanceCycle" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入出票周期" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结算周期" prop="settlementCycle">
            <el-input v-model="formData.settlementCycle" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入结算周期" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="使用天数" prop="usageDays">
            <el-input v-model="formData.usageDays" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入使用天数" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="年利率" prop="annualInterestRate">
            <el-input v-model="formData.annualInterestRate" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入年利率（如8%请输入0.08）" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="比例收费" prop="proportionalFee">
            <el-input v-model="formData.proportionalFee" oninput = "value=value.match(/^\d+(?:\.\d{0,4})?/)" placeholder="请输入比例收费（如8%请输入0.08）" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input type="textarea" :rows="5" v-model="formData.remark" placeholder="请输入备注" />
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
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { CapitalCostApi, CapitalCostVO } from '@/api/crm/capitalcost'

/** 资金成本 表单 */
defineOptions({ name: 'CapitalCostForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectCode: undefined,
  paymentTerm: undefined,
  creditMethod: undefined,
  applicableProjects: undefined,
  creditCalcCycle: undefined,
  ticketIssuanceCycle: undefined,
  settlementCycle: undefined,
  usageDays: undefined,
  annualInterestRate: undefined,
  remark: undefined,
})
const formRules = reactive({
  projectCode: [{ required: true, message: '项目编码不能为空', trigger: 'blur' }],
  paymentTerm: [{ required: true, message: '结算账期不能为空', trigger: 'change' }],
  creditMethod: [{ required: true, message: '授信方式不能为空', trigger: 'change' }],
  applicableProjects: [{ required: true, message: '适用项目不能为空', trigger: 'change' }],
  creditCalcCycle: [{ required: true, message: '计算周期不能为空', trigger: 'blur' }],
  ticketIssuanceCycle: [{ required: true, message: '出票周期不能为空', trigger: 'blur' }],
  settlementCycle: [{ required: true, message: '结算周期不能为空', trigger: 'blur' }],
  usageDays: [{ required: true, message: '使用天数不能为空', trigger: 'blur' }],
  annualInterestRate: [{ required: true, message: '年利率不能为空', trigger: 'blur' }],
  proportionalFee: [{ required: true, message: '比例收费不能为空', trigger: 'blur' }],
  creditLimitCalculationCycle: [{ required: true, message: '授信额度计算周期不能为空', trigger: 'blur' }],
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
      formData.value = await CapitalCostApi.getCapitalCost(id)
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
    const data = formData.value as unknown as CapitalCostVO
    if (formType.value === 'create') {
      await CapitalCostApi.createCapitalCost(data)
      message.success(t('common.createSuccess'))
    } else {
      await CapitalCostApi.updateCapitalCost(data)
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
    projectCode: undefined,
    paymentTerm: undefined,
    creditMethod: undefined,
    applicableProjects: undefined,
    creditCalcCycle: undefined,
    ticketIssuanceCycle: undefined,
    settlementCycle: undefined,
    usageDays: undefined,
    annualInterestRate: undefined,
    remark: undefined,
  }
  formRef.value?.resetFields()
}
</script>
