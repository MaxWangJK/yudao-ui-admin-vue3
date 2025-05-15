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
        <!-- <el-col :span="8">
          <el-form-item label="项目编号" prop="projectCode">
            <el-input v-model="formData.projectCode" placeholder="请输入项目编号" />
          </el-form-item>
        </el-col> -->
        
        <el-col :span="8">
          <el-form-item label="项目级别" prop="projectLevel">
            <el-select v-model="formData.projectLevel" :disabled="formType" placeholder="请输入项目级别">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.TTS_PROJECT_LEVEL)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目类型" prop="projectType">
            <el-select v-model="formData.projectType" :disabled="formType" placeholder="请选择项目类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.TTS_PROJECT_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目名称" prop="name">
            <el-input v-model="formData.name" :disabled="formType" placeholder="请输入项目名称" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目负责人" prop="userId">
            <el-select
              v-model="formData.userId"
               :disabled="formType"
               placeholder="请选择项目负责人"
              filterable
            >
              <el-option
                v-for="item in userOptions"
                :key="item.id"
                :label="item.nickname"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目开始日期" prop="startDate">
            <el-date-picker
             :disabled="formType"
              v-model="formData.startDate"
              style="width: 100%"
              type="date"
              :disabled-date="disabledStartDate"
              value-format="YYYY-MM-DD"
              placeholder="选择项目开始日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目结束日期" prop="endDate">
            <el-date-picker
             :disabled="formType"
              v-model="formData.endDate"
              style="width: 100%"
              type="date"
              :disabled-date="disabledEndDate"
              value-format="YYYY-MM-DD"
              placeholder="选择项目结束日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="归属部门" prop="deptId">
            <el-tree-select
             :disabled="formType"
              v-model="formData.deptId"
              :data="deptTree"
              :props="defaultProps"
              check-strictly
              node-key="id"
              placeholder="请选择归属部门"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="立项奖金评估" prop="bonusEvaluation">
            <el-radio-group v-model="formData.bonusEvaluation">
              <el-switch
                v-model="formData.bonusEvaluation"
                @change="formData.bonusAmount = ''"
                class="ml-2"
              />
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="formData.bonusEvaluation">
          <el-form-item label="立项奖金金额" prop="bonusAmount">
            <el-input v-model="formData.bonusAmount" oninput="value=value.match(/^\d+(?:\.\d{0,2})?/)" placeholder="请输入奖金评估描述" />
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="formData.bonusEvaluation && formType">
          <el-form-item label="项目进度（%）" prop="progress">
            <el-input v-model="formData.progress" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入奖金评估描述" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="项目附件" prop="attachment">
            <UploadFile v-model="formData.attachment" :disabled="!!formType" :limit="1" :fileType="['doc','docx']"/>
          </el-form-item>
        </el-col>
      </el-row>
      <ContentWrap style="border: none;font-weight: 700" v-if="formData.auditStatus == 2">
        项目信息
      </ContentWrap>
      <el-row>
        <el-col :span="24">
          <el-form-item label="项目背景" prop="background">
            <el-input v-model="formData.background" type="textarea" :disabled="formType" :rows="5" placeholder="请输入项目背景" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="项目简介" prop="introduction">
            <el-input v-model="formData.introduction" type="textarea" :disabled="formType" :rows="5" placeholder="请输入项目简介" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="项目预期" prop="expectation">
            <el-input v-model="formData.expectation" type="textarea" :disabled="formType" :rows="5" placeholder="请输入项目预期" />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="项目进度" prop="progress">
            <el-input v-model="formData.progress" placeholder="请输入项目进度" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工作流编号" prop="processInstanceId">
            <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="审批状态" prop="auditStatus">
            <el-radio-group v-model="formData.auditStatus">
              <el-radio value="1">请选择字典生成</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col> -->
      </el-row>
      <ContentWrap style="border: none;font-weight: 700" v-if="formData.auditStatus == 2">
        奖金信息
      </ContentWrap>
      <el-row v-if="formData.auditStatus == 2">
        <el-col :span="8">
          <el-form-item label="系数总和" prop="">
            <el-input v-model="coefficient" disabled placeholder="系数总和" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="团队奖金" prop="">
            <el-input v-model="teamAmount" disabled placeholder="团队奖金" />
          </el-form-item>
        </el-col>
      </el-row>
      <ContentWrap style="border: none;font-weight: 700" v-if="formData.auditStatus == 2">
        团队成员
      </ContentWrap>
      <Bonus v-if="formData.auditStatus == 2" :userOptions="userOptions" :id="formData.id" @success="getData" />

      <ContentWrap style="border: none;font-weight: 700" v-if="formData.auditStatus == 2">
        任务信息
      </ContentWrap>
      <Task ref="taskRef" v-if="formData.auditStatus == 2" :userOptions="userOptions" :id="formData.id" :userId="formData.userId" :name="formData.name" />
      
    </el-form>
    <div style="text-align: right" v-if="!type">
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="goBack">取 消</el-button>
    </div>
  </ContentWrap>


</template>
<script setup lang="ts">
import { ProjectApi, ProjectVO } from '@/api/task/project'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import Bonus from './components/Bouns.vue'
import Task from './components/Task.vue'
import { defaultProps, handleTree } from '@/utils/tree'
import * as DeptApi from '@/api/system/dept'
import { propTypes } from '@/utils/propTypes'
import * as UserApi from '@/api/system/user'
import { useUserStore } from '@/store/modules/user'
const { proxy }: any = getCurrentInstance();

/** 项目管理 表单 */
defineOptions({ name: 'ProjectForm' })

const { t } = useI18n() // 国际化
const props = defineProps({
  id: propTypes.number.def(undefined),
  type: propTypes.number.def(undefined),
})
const pickerOptions =  ref({
    start: {
      disabledDate(time) {
        return time.getTime() < Date.now() - 86400000; // 禁用过去的时间（可选）
      }
    }
  })
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表
const message = useMessage() // 消息弹窗
const deptTree = ref() // 部门树形结构
const routeId = ref('')
const teamAmount = ref('')
const coefficient = ref('')
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const validateProgress = (_: any, __: any, callback: any) => {
  const num = Number(formData.value.progress)

  if(!num) {
    callback()

  }
  
  if (num <= 0 || num >100) {
    callback(new Error('请输入正确的项目进度'))
    return
  }

  callback()
}
const disabledStartDate = computed(() => {
      return (time) => {
        return formData.value.endDate ? time.getTime() > new Date(formData.value.endDate).getTime() - 60 * 60 * 24 * 1000 : false; 
      };
  }) 
//结束时间限制
const disabledEndDate = computed(() => {
      return (time) => {
        return formData.value.startDate ? time.getTime() < new Date(formData.value.startDate).getTime() : false; // 开始时间存在时禁用之前及同一天的日期。
      };
  }) 
const formData = ref({
  id: undefined,
  projectCode: undefined,
  name: undefined,
  projectLevel: undefined,
  projectType: undefined,
  userId: undefined,
  startDate: undefined,
  endDate: undefined,
  attachment: undefined,
  bonusEvaluation: undefined,
  bonusAmount: undefined,
  bonusIssueDate: undefined,
  background: undefined,
  introduction: undefined,
  expectation: undefined,
  progress: undefined,
  processInstanceId: undefined,
  auditStatus: undefined
})
const formRules = reactive({
  name: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  projectLevel: [{ required: true, message: '项目级别不能为空', trigger: 'change' }],
  projectType: [{ required: true, message: '项目类型不能为空', trigger: 'change' }],
  userId: [{ required: true, message: '项目负责人ID不能为空', trigger: 'blur' }],
  startDate: [{ required: true, message: '项目开始日期不能为空', trigger: 'blur' }],
  endDate: [{ required: true, message: '项目结束日期不能为空', trigger: 'blur' }],
  attachment: [{ required: true, message: '项目附件不能为空', trigger: 'blur' }],
  background: [{ required: true, message: '项目背景不能为空', trigger: 'blur' }],
  introduction: [{ required: true, message: '项目简介不能为空', trigger: 'blur' }],
  progress: [{ validator: validateProgress, trigger: 'blur' }],
  bonusAmount:[{ required: true, message: '立项奖金金额不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (id?: number) => {
  dialogVisible.value = true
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
    const data = formData.value as unknown as ProjectVO
    if (!formType.value) {
      await ProjectApi.createProject(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectApi.updateProject(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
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

const getData = (val) => {
let amount = 0
let coefficientNum = 0
val.forEach( item => {
  amount = amount + item.bonusAmount
  coefficientNum = coefficientNum + item.bonusPercentage
})
coefficient.value = (coefficientNum * 100).toFixed(2) + '%'
teamAmount.value = amount
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    projectCode: undefined,
    name: undefined,
    projectLevel: undefined,
    projectType: undefined,
    userId: undefined,
    startDate: undefined,
    endDate: undefined,
    attachment: undefined,
    bonusEvaluation: undefined,
    bonusAmount: undefined,
    bonusIssueDate: undefined,
    background: undefined,
    introduction: undefined,
    expectation: undefined,
    progress: undefined,
    processInstanceId: undefined,
    auditStatus: undefined
  }
  formRef.value?.resetFields()
}

const route = useRoute();
onMounted(async () => {
  formType.value = props.id || route.query.id


  if (formType.value) await open(formType.value)

  deptTree.value = handleTree(await DeptApi.getSimpleDeptList())
   // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()

  if (!formType.value) {
    formData.value.userId = useUserStore().getUser.id
  }

})
</script>