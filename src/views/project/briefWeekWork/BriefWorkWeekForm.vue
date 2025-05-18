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
          <TaskForm ref="taskFormRef" :formFields="formFields" :dataList="formData.tasks" />
          <ContentWrap style="border: none;font-weight: 700" >
            日报信息
          </ContentWrap>
          <DayReportForm :reportType="1" ref="dayReportFormRef" :time="time" />
        </el-col>
        <el-col :span="24">
          <el-form-item label="本周完成工作" prop="workComplate">
            <el-input type="textarea" :rows="5" v-model="formData.workComplate" placeholder="请输入本日完成工作" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="下周工作计划" prop="workPlan">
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
import CustomerForm from './components/selectCustomer.vue'
import TaskForm from './components/selectTask.vue'
import DayReportForm from './components/selectDayReport.vue'
import * as UserApi from '@/api/system/user'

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
    name: false,
    followUpStatus: false ,
    contactLastContent: false,
    contactLastTime: false,
    followUpUserId: false,
    taskName: false,
    taskLevel: false,
    userId: false,
    taskDescribe: false,
  })
const formData = ref({
  id: undefined,
  briefType: 2,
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

const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表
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
    briefType: 1,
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

const route = useRoute();
onMounted(async () => {
  //获取当前时间的周一和周日
  const now = new Date();
  const dayOfWeek = now.getDay();
  
  let monday = new Date(now);
  if (dayOfWeek !== 0) {
      monday.setDate(now.getDate() - dayOfWeek + 1);
  } else {
      monday.setDate(now.getDate() - 6);
  }
  
  let sunday = new Date(now);
  const daysUntilSunday = (7 - dayOfWeek) % 7; // 计算到下一个周日的天数差
  sunday.setDate(now.getDate() + daysUntilSunday);
  
  formData.value.briefStartDate = monday.toISOString().slice(0, 10); // 输出格式为 YYYY-MM-DD
  formData.value.briefEndDate = sunday.toISOString().slice(0, 10); // 输出格式为 YYYY-MM-DD
  console.log('%csrc/views/project/briefWeekWork/BriefWorkWeekForm.vue:202 formData.value.briefStartDate ', 'color: #007acc;', formData.value.briefStartDate );
  time.value = [formData.value.briefStartDate + ' 00:00:00', formData.value.briefEndDate + ' 23:59:59']
   // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
  // formType.value = props.id || route.query.id


  // if (formType.value) await open(formType.value)


  // if (!formType.value) {
  //   formData.value.userId = useUserStore().getUser.id
  // }

})
</script>