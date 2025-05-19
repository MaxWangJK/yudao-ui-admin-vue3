<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="CRM的客户" prop="customerId">
        <el-input v-model="formData.customerId" placeholder="请输入CRM的客户" />
      </el-form-item>
      <el-form-item label="自动生成" prop="groupCode">
        <el-input v-model="formData.groupCode" placeholder="请输入自动生成" />
      </el-form-item>
      <el-form-item label="会议名称" prop="exhibitionName">
        <el-input v-model="formData.exhibitionName" placeholder="请输入会议名称" />
      </el-form-item>
      <el-form-item label="开始日期" prop="startTime">
        <el-date-picker
          v-model="formData.startTime"
          type="date"
          value-format="x"
          placeholder="选择开始日期"
        />
      </el-form-item>
      <el-form-item label="结束日期" prop="endTime">
        <el-date-picker
          v-model="formData.endTime"
          type="date"
          value-format="x"
          placeholder="选择结束日期"
        />
      </el-form-item>
      <el-form-item label="合作主体ID" prop="companyId">
        <el-input v-model="formData.companyId" placeholder="请输入合作主体ID" />
      </el-form-item>
      <el-form-item label="参会人数" prop="participantsCount">
        <el-input v-model="formData.participantsCount" placeholder="请输入参会人数" />
      </el-form-item>
      <el-form-item label="会议类型" prop="exhibitionType">
        <el-select v-model="formData.exhibitionType" placeholder="请选择会议类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="会议城市ID" prop="cityId">
        <el-input v-model="formData.cityId" placeholder="请输入会议城市ID" />
      </el-form-item>
      <el-form-item label="会议地点" prop="address">
        <el-input v-model="formData.address" placeholder="请输入会议地点" />
      </el-form-item>
      <el-form-item label="开票类型" prop="invoiceType">
        <el-select v-model="formData.invoiceType" placeholder="请选择开票类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="服务费费率" prop="serviceRate">
        <el-input v-model="formData.serviceRate" placeholder="请输入服务费费率" />
      </el-form-item>
      <el-form-item label="含税预算" prop="budget">
        <el-input v-model="formData.budget" placeholder="请输入含税预算" />
      </el-form-item>
      <el-form-item label="预计毛利润" prop="grossProfit">
        <el-input v-model="formData.grossProfit" placeholder="请输入预计毛利润" />
      </el-form-item>
      <el-form-item label="申请日期" prop="applyDate">
        <el-date-picker
          v-model="formData.applyDate"
          type="date"
          value-format="x"
          placeholder="选择申请日期"
        />
      </el-form-item>
      <el-form-item label="乙方单位ID" prop="bId">
        <el-input v-model="formData.bId" placeholder="请输入乙方单位ID" />
      </el-form-item>
      <el-form-item label="甲方单位名称ID" prop="aId">
        <el-input v-model="formData.aId" placeholder="请输入甲方单位名称ID" />
      </el-form-item>
      <el-form-item label="定金百分比" prop="depositPercent">
        <el-input v-model="formData.depositPercent" placeholder="请输入定金百分比" />
      </el-form-item>
      <el-form-item label="违约金约定" prop="penalty">
        <el-input v-model="formData.penalty" placeholder="请输入违约金约定" />
      </el-form-item>
      <el-form-item label="延期付款利率" prop="lateInterestRate">
        <el-input v-model="formData.lateInterestRate" placeholder="请输入延期付款利率" />
      </el-form-item>
      <el-form-item label="会前几天付定金" prop="advanceDays">
        <el-input v-model="formData.advanceDays" placeholder="请输入会前几天付定金" />
      </el-form-item>
      <el-form-item label="定金付款日期" prop="depositPaydate">
        <el-date-picker
          v-model="formData.depositPaydate"
          type="date"
          value-format="x"
          placeholder="选择定金付款日期"
        />
      </el-form-item>
      <el-form-item label="会后几日付尾款" prop="afterDays">
        <el-input v-model="formData.afterDays" placeholder="请输入会后几日付尾款" />
      </el-form-item>
      <el-form-item label="尾款付款日" prop="finalPaydate">
        <el-date-picker
          v-model="formData.finalPaydate"
          type="date"
          value-format="x"
          placeholder="选择尾款付款日"
        />
      </el-form-item>
      <el-form-item label="定金金额" prop="depositAmount">
        <el-input v-model="formData.depositAmount" placeholder="请输入定金金额" />
      </el-form-item>
      <el-form-item label="尾款金额" prop="finalAmount">
        <el-input v-model="formData.finalAmount" placeholder="请输入尾款金额" />
      </el-form-item>
      <el-form-item label="模版类型" prop="templateType">
        <el-select v-model="formData.templateType" placeholder="请选择模版类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="乙方模版ID" prop="templateBId">
        <el-input v-model="formData.templateBId" placeholder="请输入乙方模版ID" />
      </el-form-item>
      <el-form-item label="甲方模版ID" prop="templateAId">
        <el-input v-model="formData.templateAId" placeholder="请输入甲方模版ID" />
      </el-form-item>
      <el-form-item label="客户营业执照存储路径" prop="businessLicense">
        <el-input v-model="formData.businessLicense" placeholder="请输入客户营业执照存储路径" />
      </el-form-item>
      <el-form-item label="报价单存储路径" prop="quotationFile">
        <UploadFile v-model="formData.quotationFile" />
      </el-form-item>
      <el-form-item label="合同附件存储路径" prop="contractFile">
        <UploadFile v-model="formData.contractFile" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ExhibitionManagementApi, ExhibitionManagementVO } from '@/api/mice/exhibitionmanagement'

/** 建会管理 表单 */
defineOptions({ name: 'ExhibitionManagementForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  customerId: undefined,
  groupCode: undefined,
  exhibitionName: undefined,
  startTime: undefined,
  endTime: undefined,
  companyId: undefined,
  participantsCount: undefined,
  exhibitionType: undefined,
  cityId: undefined,
  address: undefined,
  invoiceType: undefined,
  serviceRate: undefined,
  budget: undefined,
  grossProfit: undefined,
  applyDate: undefined,
  bId: undefined,
  aId: undefined,
  depositPercent: undefined,
  penalty: undefined,
  lateInterestRate: undefined,
  advanceDays: undefined,
  depositPaydate: undefined,
  afterDays: undefined,
  finalPaydate: undefined,
  depositAmount: undefined,
  finalAmount: undefined,
  templateType: undefined,
  templateBId: undefined,
  templateAId: undefined,
  businessLicense: undefined,
  quotationFile: undefined,
  contractFile: undefined,
  status: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
})
const formRules = reactive({
  customerId: [{ required: true, message: 'CRM的客户不能为空', trigger: 'blur' }],
  groupCode: [{ required: true, message: '自动生成不能为空', trigger: 'blur' }],
  exhibitionName: [{ required: true, message: '会议名称不能为空', trigger: 'blur' }],
  startTime: [{ required: true, message: '开始日期不能为空', trigger: 'blur' }],
  endTime: [{ required: true, message: '结束日期不能为空', trigger: 'blur' }],
  companyId: [{ required: true, message: '合作主体ID不能为空', trigger: 'blur' }],
  participantsCount: [{ required: true, message: '参会人数不能为空', trigger: 'blur' }],
  exhibitionType: [{ required: true, message: '会议类型不能为空', trigger: 'change' }],
  cityId: [{ required: true, message: '会议城市ID不能为空', trigger: 'blur' }],
  address: [{ required: true, message: '会议地点不能为空', trigger: 'blur' }],
  serviceRate: [{ required: true, message: '服务费费率不能为空', trigger: 'blur' }],
  budget: [{ required: true, message: '含税预算不能为空', trigger: 'blur' }],
  grossProfit: [{ required: true, message: '预计毛利润不能为空', trigger: 'blur' }],
  applyDate: [{ required: true, message: '申请日期不能为空', trigger: 'blur' }],
  bId: [{ required: true, message: '乙方单位ID不能为空', trigger: 'blur' }],
  aId: [{ required: true, message: '甲方单位名称ID不能为空', trigger: 'blur' }],
  depositPercent: [{ required: true, message: '定金百分比不能为空', trigger: 'blur' }],
  penalty: [{ required: true, message: '违约金约定不能为空', trigger: 'blur' }],
  lateInterestRate: [{ required: true, message: '延期付款利率不能为空', trigger: 'blur' }],
  advanceDays: [{ required: true, message: '会前几天付定金不能为空', trigger: 'blur' }],
  depositPaydate: [{ required: true, message: '定金付款日期不能为空', trigger: 'blur' }],
  afterDays: [{ required: true, message: '会后几日付尾款不能为空', trigger: 'blur' }],
  finalPaydate: [{ required: true, message: '尾款付款日不能为空', trigger: 'blur' }],
  templateBId: [{ required: true, message: '乙方模版ID不能为空', trigger: 'blur' }],
  templateAId: [{ required: true, message: '甲方模版ID不能为空', trigger: 'blur' }],
  businessLicense: [{ required: true, message: '客户营业执照存储路径不能为空', trigger: 'blur' }],
  quotationFile: [{ required: true, message: '报价单存储路径不能为空', trigger: 'blur' }],
  contractFile: [{ required: true, message: '合同附件存储路径不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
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
      formData.value = await ExhibitionManagementApi.getExhibitionManagement(id)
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
    const data = formData.value as unknown as ExhibitionManagementVO
    if (formType.value === 'create') {
      await ExhibitionManagementApi.createExhibitionManagement(data)
      message.success(t('common.createSuccess'))
    } else {
      await ExhibitionManagementApi.updateExhibitionManagement(data)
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
    customerId: undefined,
    groupCode: undefined,
    exhibitionName: undefined,
    startTime: undefined,
    endTime: undefined,
    companyId: undefined,
    participantsCount: undefined,
    exhibitionType: undefined,
    cityId: undefined,
    address: undefined,
    invoiceType: undefined,
    serviceRate: undefined,
    budget: undefined,
    grossProfit: undefined,
    applyDate: undefined,
    bId: undefined,
    aId: undefined,
    depositPercent: undefined,
    penalty: undefined,
    lateInterestRate: undefined,
    advanceDays: undefined,
    depositPaydate: undefined,
    afterDays: undefined,
    finalPaydate: undefined,
    depositAmount: undefined,
    finalAmount: undefined,
    templateType: undefined,
    templateBId: undefined,
    templateAId: undefined,
    businessLicense: undefined,
    quotationFile: undefined,
    contractFile: undefined,
    status: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
  }
  formRef.value?.resetFields()
}
</script>