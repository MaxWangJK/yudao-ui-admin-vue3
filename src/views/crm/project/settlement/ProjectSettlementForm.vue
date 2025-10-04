<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="60%">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="项目" prop="projectId">
            <el-select
              v-model="formData.projectId"
              filterable
              placeholder="请选择关联项目"
              class="!w-100%"
            >
              <el-option
                v-for="item in projectOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结算日期" prop="settlementDate">
              <el-date-picker
                v-model="formData.settlementDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="选择结算日期"
                style="width: 100%"
                popper-class="full-width-datepicker"
              />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="结算周期" prop="settlementPeriod">
            <el-quarter-picker 
              v-model="formData.settlementPeriod" 
              placeholder="选择季度" 
              value-format="yyyy-q" 
              clearable 
              style="width: 100%"
              popper-class="full-width-datepicker" 
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结算开始时间" prop="startDate">
              <el-date-picker
                v-model="formData.startDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="选择结算开始时间"
                style="width: 100%"
                popper-class="full-width-datepicker"
              />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结算结束时间" prop="endDate">
              <el-date-picker
                v-model="formData.endDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="选择结算结束时间"
                style="width: 100%"
                popper-class="full-width-datepicker"
                :disabled="true"
              />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="收入备注" prop="incomeRemark">
            <el-input v-model="formData.incomeRemark" placeholder="请输入收入备注" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="支出备注" prop="expenseRemark">
            <el-input v-model="formData.expenseRemark" placeholder="请输入支出备注" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="对账回执" prop="proofAttachment">
            <UploadFile 
              v-model="formData.proofAttachment" 
              :isShowTip="true" 
              :limit="1" 
              :file-size="20"
              :file-type="['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx', 'xls', 'xlsx']"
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
import * as ProjectSettlementApi from '@/api/crm/project/settlement'
import * as ProjectApi from '@/api/crm/project'
import ElQuarterPicker from '@/components/ElQuarterPicker/index.vue'
import UploadFile from '@/components/UploadFile/src/UploadFile.vue'
import dayjs from 'dayjs'

/** 项目利润结算 表单 */
defineOptions({ name: 'ProjectSettlementForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  settlementPeriod: undefined as string | undefined,
  period: undefined,
  startDate: undefined as string | undefined,
  endDate: undefined as string | undefined,
  settlementDate: undefined,
  incomeRemark: undefined,
  expenseRemark: undefined,
  proofAttachment: '',
  remark: undefined,
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目不能为空', trigger: 'blur' }],
  settlementPeriod: [{ required: true, message: '结算周期不能为空', trigger: 'blur' }],
  settlementDate: [{ required: true, message: '结算日期不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const projectOptions = ref<ProjectApi.ProjectVO[]>([])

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
      const data = await ProjectSettlementApi.getProjectSettlement(id)
      formData.value = {
        ...data,
        // 将Date对象转换为YYYY-MM-DD格式的字符串
        settlementDate: data.settlementDate ? new Date(data.settlementDate).toISOString().split('T')[0] : undefined
      }
    } finally {
      formLoading.value = false
    }
  }
  // 获取项目列表
  projectOptions.value = await ProjectApi.getProjectSimpleList();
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
    const data = formData.value as unknown as ProjectSettlementApi.ProjectSettlementVO
    if (formType.value === 'create') {
      await ProjectSettlementApi.createProjectSettlement(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectSettlementApi.updateProjectSettlement(data)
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
    projectId: undefined,
    settlementPeriod: undefined,
    period: undefined,
    startDate: undefined,
    endDate: undefined,
    settlementDate: undefined,
    incomeRemark: undefined,
    expenseRemark: undefined,
    proofAttachment: '',
    remark: undefined,
  }
  formRef.value?.resetFields()
}

// 监听结算周期变化，自动设置开始和结束时间
watch(
  () => formData.value.settlementPeriod,
  (val) => {
    if (!val) {
      formData.value.startDate = undefined
      formData.value.endDate = undefined
      return
    }
    // 解析季度
    // 期望格式: "2024-2"
    const [yearStr, quarterStr] = val!.split('-')
    const year = Number(yearStr)
    const quarter = Number(quarterStr)
    let startMonth = 0
    switch (quarter) {
      case 1: startMonth = 0; break // 1月
      case 2: startMonth = 3; break // 4月
      case 3: startMonth = 6; break // 7月
      case 4: startMonth = 9; break // 10月
      default: startMonth = 0
    }
    const startDate = dayjs(new Date(year, startMonth, 1))
    const endDate = startDate.add(2, 'month').endOf('month')
    formData.value.startDate = startDate.format('YYYY-MM-DD')
    formData.value.endDate = endDate.format('YYYY-MM-DD')
  }
)
</script>