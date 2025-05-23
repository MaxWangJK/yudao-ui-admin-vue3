<template>
  <ContentWrap>
    <processForm
      ref="formRef"
      :model="formData"
      :rules="formRules"
      :fields="formFields"
      label-width="120px"
      v-loading="formLoading"
    >
    
       <template #briefStartDate>
          <el-col :span="8">
            <el-form-item label="简报日期" prop="briefStartDate">
              <el-date-picker
                :disabled="formFields.briefStartDate !== 2 || isTrue"
                v-model="formData.briefStartDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="选择简报日期"
              />
            </el-form-item>
          </el-col>
        </template>
        <template #workComplate>
        
        <el-col :span="24">
          <el-form-item label="本日完成工作" prop="workComplate">
            <el-input type="textarea" :disabled="formFields.workComplate !== 2 || isTrue" :rows="5" v-model="formData.workComplate" placeholder="请输入本日完成工作" />
          </el-form-item>
        </el-col>
      </template>
      <template #workPlan>
        <el-col :span="24">
          <el-form-item label="明日工作计划" prop="workPlan">
            <el-input type="textarea" :disabled="formFields.workPlan !== 2 || isTrue" :rows="5" v-model="formData.workPlan" placeholder="请输入明日工作计划" />
          </el-form-item>
        </el-col>
      </template>
      <template #workAssistance>
        <el-col :span="24">
          <el-form-item label="工作困难及协助" prop="workAssistance">
            <el-input type="textarea" :disabled="formFields.workAssistance !== 2 || isTrue" :rows="5" v-model="formData.workAssistance" placeholder="请输入工作困难及协助" />
          </el-form-item>
        </el-col>
      </template>
      <template #attachment>
        <el-col :span="24">
          <el-form-item label="附件" prop="attachment">
              <UploadFile v-model="formData.attachment" :disabled="formFields.attachment !== 2 || isTrue" :limit="1" :fileType="['doc','docx']"/>
          </el-form-item>
        </el-col>
      </template>
    </processForm>
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { BriefWorkApi, BriefWorkVO } from '@/api/task/briefWork'
import { useUserStore } from '@/store/modules/user'
import { propTypes } from '@/utils/propTypes'
import { getLimitForm } from '@/api/bpm/form'

/** 工作简报 表单 */
defineOptions({ name: 'BriefWorkForm' })
const { proxy }: any = getCurrentInstance();

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const props = defineProps({
  id: propTypes.number.def(undefined),
})
const isTrue = ref(false)
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const authType = ref('') // 是否流程审批页面
const formFields = ref({ //字段显示隐藏权限控制
        briefStartDate: 1,
        workComplate: 1 ,
        workPlan: 1,
        workAssistance: 1,
        attachment: 1 
      })
const formData = ref({
  id: undefined,
  briefType: 1,
  selectCustomer: false,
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
  workComplate: [{ required: true, message: '本日期完成工作不能为空', trigger: 'blur' }],
  workPlan: [{ required: true, message: '明日工作计划不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (id?: number) => {
  // resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await BriefWorkApi.getBriefWork({id: id, briefType: 1})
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
  formData.value.briefEndDate = formData.value.briefStartDate
  try {
    const data = formData.value as unknown as BriefWorkVO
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
    selectCustomer: false,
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
//获取字段权限
const getLimit = async () => {
  let data = {
    modelNodeId: route.query.taskDefinitionKey,
    processDefinitionId: route.query.processDefinitionId
  }
  let field = await getLimitForm(data)
  formFields.value = Object.assign(formFields.value, field.fields)

  for(let key in formFields.value) {
    let newKey = key
    if(formFields.value.hasOwnProperty(newKey)) {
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
  formType.value = props.id || route.query.id
  authType.value = route.query.authId
  isTrue.value = !!route.query.isDetail

  if (formType.value) await open(formType.value)

  if(route.query.processDefinitionId) getLimit()

  if (!formType.value) {
    formData.value.userId = useUserStore().getUser.id
  }

})
</script>