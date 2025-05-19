<template>
  <el-row :gutter="20">
    <el-col :span="16">
      <ContentWrap title="新增客户投诉">
        <el-form
          ref="formRef"
          v-loading="formLoading"
          :model="formData"
          :rules="formRules"
          label-width="100px"
        >

          <el-form-item label="客户" prop="customerId">
            <SelectComponent v-model="formData.customerId" :customerList="customerList" />
            <!-- <el-select
              v-model="formData.customerId"
              clearable
              filterable
              lable-key="name"
              placeholder="请选择客户"
              value-key="id"
            >
              <el-option
                v-for="item in customerList"
                :key="item.id"
                :label="item.name"
                :value="item.id!"
              />
            </el-select> -->
          </el-form-item>

          <el-form-item label="投诉级别" prop="complaintLevel">
            <el-select v-model="formData.complaintLevel" placeholder="请选择投诉级别">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_COMPLAINT_LEVEL)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="投诉方式" prop="complaintMethod">
            <el-select v-model="formData.complaintMethod" placeholder="请选择投诉方式">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_COMPLAINT_METHOD)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="事件描述" prop="feedbackProblem">
            <el-input v-model="formData.feedbackProblem" placeholder="请输入事件描述" type="textarea" :rows="5"/>
          </el-form-item>

          <el-form-item label="附件(可选)" prop="suggestion">
            <UploadFile v-model="formData.suggestion" :limit="5" :fileType="['png','jpg','jpeg','bmp','doc','xls','pdf','txt']"/>
          </el-form-item>

          <el-form-item label="处理时效" prop="processingEfficiency">
            <el-input v-model="formData.processingEfficiency" placeholder="请输入处理时效，单位：天" />
          </el-form-item>

          <el-form-item label="投诉人" prop="complaintUserId">
            <el-input v-model="formData.complaintUserName" placeholder="请选择投诉人" readonly @click="handleSelectUserForm('complaintUser')"/>
          </el-form-item>

          <el-form-item label="被投诉人" prop="accusedComplaintUserId">
            <el-input v-model="formData.accusedComplaintUserName" placeholder="请选择被投诉人" readonly @click="handleSelectUserForm('accusedComplaintUser')" />
          </el-form-item>


          <el-form-item>
            <el-button :disabled="formLoading" type="primary" @click="submitForm">
              确 定
            </el-button>
          </el-form-item>
        </el-form>
      </ContentWrap>
    </el-col>

    <!-- 审批相关：流程信息 -->
    <el-col :span="8">
      <ContentWrap title="审批流程" :bodyStyle="{ padding: '0 20px 0' }">
        <ProcessInstanceTimeline
          ref="timelineRef"
          :activity-nodes="activityNodes"
          :show-status-icon="false"
          @select-user-confirm="selectUserConfirm"
        />
      </ContentWrap>
    </el-col>
  </el-row>

  <!-- 用户选择弹窗 -->
  <UserSelectForm ref="userSelectFormRef" @confirm="handleUserSelectConfirm" />

</template>

<script lang="ts" setup>
import {DICT_TYPE, getIntDictOptions} from "@/utils/dict";
import { useTagsViewStore } from '@/store/modules/tagsView'
import { CustomerComplaintsApi, CustomerComplaintsVO } from '@/api/crm/customer-complaints'
import * as CustomerApi from '@/api/crm/customer'
import UserSelectForm from '@/components/UserSelectForm/index.vue'

// 审批相关：import
import * as DefinitionApi from '@/api/bpm/definition'
import ProcessInstanceTimeline from '@/views/bpm/processInstance/detail/ProcessInstanceTimeline.vue'
import * as ProcessInstanceApi from '@/api/bpm/processInstance'
import { CandidateStrategy, NodeId } from '@/components/SimpleProcessDesignerV2/src/consts'
import { ApprovalNodeInfo } from '@/api/bpm/processInstance'

import  SelectComponent  from '@/components/SelectCustomer/src/index.vue'
defineOptions({ name: 'CustomerComplaintsCreate' })

const message = useMessage() // 消息弹窗
const { delView } = useTagsViewStore() // 视图操作
const { push, currentRoute } = useRouter() // 路由
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formData = ref({ //表单数据
  customerId: undefined, // 客户ID
  complaintLevel: undefined, // 投诉级别
  complaintMethod: undefined, // 投诉方式
  complaintUserId: undefined, // 投诉人ID
  complaintUserName:undefined, // 投诉人姓名
  accusedComplaintUserId: undefined, // 被投诉人ID
  accusedComplaintUserName:undefined, //被投诉人姓名
  processingEfficiency: undefined, // 处理时效：天
  feedbackProblem: undefined, // 事件描述
  suggestion: '', // 投诉附件
  startUserSelectAssignees:undefined //发起人自选审批人 ,示例：{taskKey1:[1, 2],taskKey2:[1,2]}
})
const formRules = reactive({ //表单验证规则
  customerId: [{ required: true, message: '客户不能为空', trigger: 'blur' }],
  complaintLevel: [{ required: true, message: '投诉级别不能为空', trigger: 'blur' }],
  complaintMethod: [{ required: true, message: '投诉方式不能为空', trigger: 'blur' }],
  complaintUserId: [{ required: true, message: '投诉人不能为空', trigger: 'change' }],
  accusedComplaintUserId: [{ required: true, message: '被投诉人不能为空', trigger: 'change' }],
  processingEfficiency: [{ required: true, message: '处理时效不能为空', trigger: 'change' }],
  feedbackProblem: [{ required: true, message: '事件描述不能为空', trigger: 'change' }]
})
const formRef = ref() // 表单 Ref
const customerList = ref([] as CustomerApi.CustomerVO[]) // 客户列表
const userSelectFormRef = ref(); //选择用户

// 审批相关：变量
const processDefineKey = 'crm_complaints' // 流程定义 Key
const startUserSelectTasks = ref([]) // 发起人需要选择审批人的用户任务列表
const startUserSelectAssignees = ref({}) // 发起人选择审批人的数据
const tempStartUserSelectAssignees = ref({}) // 历史发起人选择审批人的数据，用于每次表单变更时，临时保存
const activityNodes = ref<ProcessInstanceApi.ApprovalNodeInfo[]>([]) // 审批节点信息
const processDefinitionId = ref('') //流程模型ID

/** 提交表单 */
const submitForm = async () => {
  // 1.1 校验表单
  await formRef.value.validate()
  // 1.2 审批相关：校验指定审批人
  if (startUserSelectTasks.value?.length > 0) {
    for (const userTask of startUserSelectTasks.value) {
      if (
        Array.isArray(startUserSelectAssignees.value[userTask.id]) &&
        startUserSelectAssignees.value[userTask.id].length === 0
      ) {
        return message.warning(`请选择${userTask.name}的审批人`)
      }
    }
  }

  // 2. 提交请求
  formLoading.value = true
  try {
    const data = { ...formData.value } as unknown as CustomerComplaintsVO
    // 审批相关：设置指定审批人
    if (startUserSelectTasks.value?.length > 0) {
      data.startUserSelectAssignees = startUserSelectAssignees.value
    }
    await CustomerComplaintsApi.createCustomerComplaints(data)
    message.success('保存成功')
    // 关闭当前 Tab
    delView(unref(currentRoute))
    // 跳转到客户投诉查询列表
    await push({ name: 'CustomerComplaints' })
  } finally {
    formLoading.value = false
  }
}

/** 审批相关：获取审批详情,用于节点预测 */
const getApprovalDetail = async () => {
  try {
    const data = await ProcessInstanceApi.getApprovalDetail({
      processDefinitionId: processDefinitionId.value,
      activityId: NodeId.START_USER_NODE_ID
    })

    if (!data) {
      message.error('查询不到审批详情信息！')
      return
    }
    // 获取审批节点，显示 Timeline 的数据
    activityNodes.value = data.activityNodes

    // 获取发起人自选的任务
    startUserSelectTasks.value = data.activityNodes?.filter(
      (node: ApprovalNodeInfo) => CandidateStrategy.START_USER_SELECT === node.candidateStrategy
    )
    // 恢复之前的选择审批人
    if (startUserSelectTasks.value?.length > 0) {
      for (const node of startUserSelectTasks.value) {
        if (
          tempStartUserSelectAssignees.value[node.id] &&
          tempStartUserSelectAssignees.value[node.id].length > 0
        ) {
          startUserSelectAssignees.value[node.id] = tempStartUserSelectAssignees.value[node.id]
        } else {
          startUserSelectAssignees.value[node.id] = []
        }
      }
    }
  } finally {
  }
}

/** 审批相关：选择发起人 */
const selectUserConfirm = (id: string, userList: any[]) => {
  startUserSelectAssignees.value[id] = userList?.map((item: any) => item.id)
}

/** 选择用户弹窗*/
const handleSelectUserForm = (activityId:string) => {
  userSelectFormRef.value.open(activityId, []);
}

/** 选择用户后确认*/
const handleUserSelectConfirm = (activityId: string, userList: any[])=>{
  formData.value[activityId+"Id"] = userList[0].id
  formData.value[activityId+"Name"] = userList[0].nickname
}

/** 初始化 */
onMounted(async () => {
  //获得流程模型定义
  const processDefinitionDetail = await DefinitionApi.getProcessDefinition(
    undefined,
    processDefineKey
  )

  if (!processDefinitionDetail) {
    message.error('流程模型未配置，请检查！')
    return
  }

  processDefinitionId.value = processDefinitionDetail.id  // 流程模型ID
  startUserSelectTasks.value = processDefinitionDetail.startUserSelectTasks

  // 审批相关：加载最新的审批详情，主要用于节点预测
  await getApprovalDetail()

  // 查询客户列表
  customerList.value = await CustomerApi.getSelfCustomerSimpleList()
})

/** 审批相关：预测流程节点会因为输入的参数值而产生新的预测结果值，所以需重新预测一次, formData.value可改成实际业务中的特定字段
watch(
  formData.value,
  (newValue, oldValue) => {
    if (!oldValue) {
      return
    }
    if (newValue && Object.keys(newValue).length > 0) {
      // 记录之前的节点审批人
      tempStartUserSelectAssignees.value = startUserSelectAssignees.value
      startUserSelectAssignees.value = {}
      // 加载最新的审批详情,主要用于节点预测
      getApprovalDetail()
    }
  },
  {
    immediate: true
  }
)

*/

</script>
