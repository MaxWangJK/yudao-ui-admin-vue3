<template>
  <ContentWrap style="margin-right:10px">

    <processForm
      ref="formRef"
      :model="formData"
      :rules="formRules"
      :fields="formFields"
      label-width="100px"
      v-loading="formLoading"
    >
      <template #projectName>
        <el-col :span="12">
          <el-form-item label="项目名称" prop="projectName">
              <el-input v-model="formData.projectName" disabled placeholder="请输入任务名称" />
            </el-form-item>
          </el-col>
      </template>
      <template #projectUser>
        <el-col :span="12">
          <el-form-item label="项目负责人" prop="projectUser">
            <el-select v-model="formData.projectUser" disabled placeholder="">
              <el-option
                v-for="dict in userOptions"
                :key="dict.id"
                :label="dict.nickname"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template>
      <template #taskName>
        <el-col :span="12">
          <el-form-item label="任务标题" prop="taskName">
            <el-input v-model="formData.taskName" :disabled="formFields.taskName !== 2 || isTrue" placeholder="请输入任务名称" />
          </el-form-item>
        </el-col>
      </template>
      <template #userId>
        <el-col :span="12">
          <el-form-item label="任务负责人" prop="userId">
            <el-select v-model="formData.userId" :disabled="formFields.userId !== 2 || isTrue" placeholder="请选择成员姓名">
              <el-option
                v-for="dict in userOptions"
                :key="dict.id"
                :label="dict.nickname"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template>
      <template #startDate>
        <el-col :span="12">
          <el-form-item label="开始日期"  prop="startDate">
            <el-date-picker
              :disabled="formFields.startDate !== 2 || isTrue"
              style="width: 100%"
              v-model="formData.startDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择开始日期"
            />
          </el-form-item>
        </el-col>
      </template>
      <template #endDate>
        <el-col :span="12">
          <el-form-item label="截止日期" prop="endDate">
            <el-date-picker
              :disabled="formFields.endDate !== 2 || isTrue"
              v-model="formData.endDate"
              style="width: 100%"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择截止日期"
            />
          </el-form-item>
        </el-col>
      </template>
      <template #taskLevel>
        <el-col :span="12">
          <el-form-item label="任务优先级" prop="taskLevel">
            <el-select v-model="formData.taskLevel" :disabled="formFields.taskLevel !== 2 || isTrue" filterable clearable placeholder="请输入任务优先级" class="w-1/1">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.TTS_TASK_LEVEL)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template>
      <template #taskProgress>
        <el-col :span="12" v-if="formType === 'update'">
          <el-form-item label="任务进度" prop="taskProgress">
            <el-input v-model="formData.taskProgress" :disabled="formFields.taskProgress !== 2 || isTrue" oninput = "value=value.replace(/[^\d]/g,'')" placeholder="请输入任务进度" />
          </el-form-item>
        </el-col>
      </template>
      <template #attachment>
        <el-col :span="24">
          <el-form-item label="任务附件" prop="attachment">
            <UploadFile v-model="formData.attachment" :disabled="formFields.attachment !== 2 || isTrue" :limit="1" :fileType="['doc','docx']"/>
          </el-form-item>
        </el-col>
      </template>
      <template #taskDescribe>
        <el-col :span="24">
          <el-form-item label="任务描述" prop="taskDescribe">
            <el-input v-model="formData.taskDescribe" :disabled="formFields.taskDescribe !== 2 || isTrue" type="textarea" :rows="5" placeholder="请输入任务描述" />
          </el-form-item>
        </el-col>
      </template>
    </processForm>
  </ContentWrap>

</template>
<script setup lang="ts">
import { ProjectTaskApi, ProjectTaskVO } from '@/api/task/task'
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { propTypes } from '@/utils/propTypes'
import * as DeptApi from '@/api/system/dept'
import * as UserApi from '@/api/system/user'
import { getLimitForm } from '@/api/bpm/form'

/** 任务 表单 */
defineOptions({ name: 'ProjectTaskForm' })
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表

const isTrue = ref(false)
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const props = defineProps({
  id: propTypes.number.def(undefined),
})
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const validateProgress = (_: any, __: any, callback: any) => {
  const num = Number(formData.value.taskProgress)
  
  if (num <= 0 || num >100) {
    callback(new Error('请输入正确的任务进度'))
    return
  }

  callback()
}
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formFields = ref({ //字段显示隐藏权限控制,字段顺序就是显示的顺序
    projectName: 1,
    projectUser: 1,
    taskName: 1,
    userId: 1,
    startDate: 1 ,
    endDate: 1,
    taskLevel: 1,
    taskProgress: 1,
    attachment: 1,
    taskDescribe: 1 ,
  })
const formData = ref({
  id: undefined,
  taskName: undefined,
  userId: undefined,
  taskLevel: undefined,
  startDate: undefined,
  endDate: undefined,
  attachment: undefined,
  taskDescribe: undefined,
  taskProgress: undefined,
  projectId: undefined,
  taskState: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  projectUser: undefined,
  projectName: undefined,
})
const formRules = reactive({
  taskName: [{ required: true, message: '任务名称不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '任务负责人不能为空', trigger: 'blur' }],
  taskLevel: [{ required: true, message: '任务优先级不能为空', trigger: 'blur' }],
  startDate: [{ required: true, message: '开始日期不能为空', trigger: 'blur' }],
  endDate: [{ required: true, message: '截止日期不能为空', trigger: 'blur' }],
  taskDescribe: [{ required: true, message: '任务描述不能为空', trigger: 'blur' }],
  projectId: [{ required: true, message: '项目Id不能为空', trigger: 'blur' }],
  taskProgress: [{ validator: validateProgress, trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (id) => {
  dialogVisible.value = true
  // formData.value.projectName = data.name
  // formData.value.projectUser = data.userId
  // resetForm()
  // // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ProjectTaskApi.getProjectTask(id)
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
    const data = formData.value as unknown as ProjectTaskVO
    if(formType.value === 'create') {
      await ProjectTaskApi.createProjectTask(data)
      message.success(t('common.createSuccess'))
    } else {
      data.taskProgress = (Number(data.taskProgress) / 100).toFixed(2)
      await ProjectTaskApi.updateProjectTask(data)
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
    taskName: undefined,
    userId: undefined,
    taskLevel: undefined,
    startDate: undefined,
    endDate: undefined,
    attachment: undefined,
    taskDescribe: undefined,
    taskProgress: undefined,
    projectId: undefined,
    taskState: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    projectUser: undefined,
    projectName: undefined,
  }
  // formRef.value?.resetFields()
}

const route = useRoute();
//获取字段权限
const getLimit = async () => {
  let data = {
    modelNodeId: route.query.taskDefinitionKey,
    processDefinitionId: route.query.processDefinitionId
  }
  let field = await getLimitForm(data)
  for(let key in formFields.value) {
    
    if(formFields.value.hasOwnProperty(key)) {
      field.fields.map( v => {
        let newKey = v.field
        if(v.field.indexOf('.') > -1) {
          newKey = v.field.split('.')[1]
        }

        if(newKey === key) formFields.value[key] =  v.permission
      })
    }
  }
}

onMounted(async () => {
  isTrue.value = !!route.query.isDetail
  formType.value = props.id

  if (formType.value) await open(formType.value)
  
  if(route.query.processDefinitionId) getLimit()
   // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()

})
</script>