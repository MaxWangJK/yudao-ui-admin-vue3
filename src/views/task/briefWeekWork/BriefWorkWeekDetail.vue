<template>
  <ContentWrap>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="简报日期" prop="briefStartDate">
            <el-date-picker
              v-model="formData.briefStartDate"
              type="date"
              value-format="x"
              placeholder="选择简报开始日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="本日完成工作" prop="workComplate">
            <el-input v-model="formData.workComplate" placeholder="请输入本周期完成工作" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="明日工作计划" prop="workPlan">
            <el-input v-model="formData.workPlan" placeholder="请输入下周期工作计划" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="工作困难及协助" prop="workAssistance">
            <el-input v-model="formData.workAssistance" placeholder="请输入工作困难及协助" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="附件" prop="attachment">
              <UploadFile v-model="formData.attachment" :disabled="!!formType" :limit="1" :fileType="['doc','docx']"/>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="goBack = false">取 消</el-button>
    </template>
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { BriefWorkApi, BriefWorkVO } from '@/api/task/briefWork'

/** 工作简报 表单 */
defineOptions({ name: 'BriefWorkForm' })
const { proxy }: any = getCurrentInstance();

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  briefType: 1,
  briefCount: undefined,
  briefStartDate: undefined,
  briefEndDate: undefined,
  selectCustomer: undefined,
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


/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as BriefWorkVO
    if (formType.value === 'create') {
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
    selectCustomer: undefined,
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
</script>