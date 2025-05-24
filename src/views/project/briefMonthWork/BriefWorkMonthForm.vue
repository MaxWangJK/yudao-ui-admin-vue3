<template>
  <ContentWrap>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="简报开始日期" prop="briefStartDate">
            <el-date-picker
              v-model="formData.briefStartDate"
              type="date"
              disabled
              value-format="YYYY-MM-DD"
              placeholder="选择简报开始日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="简报结束日期" prop="briefEndDate">
            <el-date-picker
            disabled
              v-model="formData.briefEndDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择简报结束日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否选择客户" prop="selectCustomer">
            <el-radio-group v-model="formData.selectCustomer">
              <el-radio :label="true">是</el-radio>
              <el-radio :label="false">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <ContentWrap style="border: none;font-weight: 700" v-if="formData.selectCustomer">
            选择客户
          </ContentWrap>
          <CustomerForm ref="customerFormRef" :formFields="formFields" :userOptions="userOptions" v-if="formData.selectCustomer" />
          <ContentWrap style="border: none;font-weight: 700" >
            选择任务
          </ContentWrap>
          <TaskForm ref="taskFormRef" :formFields="formFields" />
          <ContentWrap style="border: none;font-weight: 700" >
            周报信息
          </ContentWrap>
          <DayReportForm :reportType="2" ref="dayReportFormRef" :time="time" />
        </el-col>
        <el-col :span="24">
          <el-form-item label="本月完成工作" prop="workComplate">
            <el-input type="textarea" :rows="5" v-model="formData.workComplate" placeholder="请输入本日完成工作" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="下月工作计划" prop="workPlan">
            <el-input type="textarea" :rows="5" v-model="formData.workPlan" placeholder="请输入明日工作计划" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="工作困难及协助" prop="workAssistance">
            <el-input type="textarea" :rows="5" v-model="formData.workAssistance" placeholder="请输入工作困难及协助" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="附件" prop="attachment">
              <UploadFile v-model="formData.attachment" :disabled="!!formType" :limit="1" :fileType="['doc','docx']"/>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div style="text-align: right">
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="goBack = false">取 消</el-button>
    </div>
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { BriefWorkApi, BriefWorkVO } from '@/api/task/briefWork'
import { useUserStore } from '@/store/modules/user'
import CustomerForm from '../briefWeekWork/components/selectCustomer.vue'
import TaskForm from '../briefWeekWork/components/selectTask.vue'
import DayReportForm from '../briefWeekWork/components/selectDayReport.vue'
import moment from 'moment';

/** 工作简报 表单 */
defineOptions({ name: 'BriefWorkForm' })
const { proxy }: any = getCurrentInstance();

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const time = ref([]) // 
const formFields = ref({ //字段显示隐藏权限控制,字段顺序就是显示的顺序
    name: 1,
    followUpStatus: 1 ,
    contactLastContent: 1,
    contactLastTime: 1,
    followUpUserId: 1,
    taskName: 1,
    taskLevel: 1,
    userId: 1,
    taskDescribe: 1,
  })
const formData = ref({
  id: undefined,
  briefType: 3,
  selectCustomer: true,
  briefCount: undefined,
  briefStartDate: undefined,
  briefEndDate: undefined,
  workComplate: undefined,
  workPlan: undefined,
  workAssistance: undefined,
  workExperience: undefined,
  attachment: undefined,
  processInstanceId: undefined,
  auditStatus: undefined
})
const formRules = reactive({
  briefStartDate: [{ required: true, message: '简报日期不能为空', trigger: 'blur' }],
  workComplate: [{ required: true, message: '本周期完成工作不能为空', trigger: 'blur' }],
  workPlan: [{ required: true, message: '下周工作计划不能为空', trigger: 'blur' }]
})

const formRef = ref() // 表单 Ref
const customerFormRef = ref() // 表单 Ref
const taskFormRef = ref() // 表单 Ref
const dayReportFormRef = ref() // 表单 Ref
/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as BriefWorkVO
     if(customerFormRef.value) {
      let customerData = customerFormRef.value.getData()
      data.customerIds =  customerData.map( v=> v.id)
    }
    let taskData = taskFormRef.value.getData()
    let dayReportData = dayReportFormRef.value.getData()
    data.taskIds =  taskData.map( v=> v.id)
    // data.taskIds =  dayReportData.map( v=> v.id)
    if (!formType.value) {
      await BriefWorkApi.createBriefWork(data)
      message.success(t('common.createSuccess'))
    } else {
      await BriefWorkApi.updateBriefWork(data)
      message.success(t('common.updateSuccess'))
    }
    // 发送操作成功的事件
    emit('success')
    goBack()
  } finally {
    formLoading.value = false
  }
}

const goBack = ()=> {
  proxy.$router.go(-1)
}


/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    briefType: 3,
    briefCount: undefined,
    briefStartDate: undefined,
    briefEndDate: undefined,
    selectCustomer: true,
    workComplate: undefined,
    workPlan: undefined,
    workAssistance: undefined,
    workExperience: undefined,
    attachment: undefined,
    processInstanceId: undefined,
    auditStatus: undefined
  }
  formRef.value?.resetFields()
}

const getFirstAndLastDayOfMonth = () => {
  let today = new Date(); // 当前日期
  let firstDayOfMonth;
  let lastDayOfMonth;
 
  // 设置当前月份的第一天
  firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1); // 设置日为1，自动调整为该月第一天
  firstDayOfMonth.setHours(0, 0, 0, 0); // 确保时间为00:00:00
 
  // 设置当前月份的最后一天
  lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0); // 设置日为下个月的第一天，然后减去1天
  lastDayOfMonth.setHours(23, 59, 59); // 确保时间为23:59:59
 
  return {
    firstDayOfMonth,
    lastDayOfMonth
  };
}
 

const route = useRoute();
onMounted(async () => {
  //获取当月第一天和最后一天
  const { firstDayOfMonth, lastDayOfMonth } = getFirstAndLastDayOfMonth();
  
  formData.value.briefStartDate = moment(firstDayOfMonth).format('YYYY-MM-DD'); // 输出格式为 YYYY-MM-DD
  formData.value.briefEndDate = moment(lastDayOfMonth).format('YYYY-MM-DD'); // 输出格式为 YYYY-MM-DD
  
  // formType.value = props.id || route.query.id


  // if (formType.value) await open(formType.value)

  time.value = [formData.value.briefStartDate, formData.value.briefEndDate]


  // if (!formType.value) {
  //   formData.value.userId = useUserStore().getUser.id
  // }

})
</script>