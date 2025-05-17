<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="员工ID" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工ID" />
      </el-form-item>
      <el-form-item label="消息类型，如系统通知、提醒、关怀等" prop="messageType">
        <el-select v-model="formData.messageType" placeholder="请选择消息类型，如系统通知、提醒、关怀等">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MESSAGE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="消息关怀类型，如生日、节日等" prop="careType">
        <el-select v-model="formData.careType" placeholder="请选择消息关怀类型，如生日、节日等">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_CARA_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知主题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入通知主题" />
      </el-form-item>
      <el-form-item label="通知内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="通知方式，如邮件、短信、系统通知" prop="noticeMethod">
        <el-select v-model="formData.noticeMethod" placeholder="请选择通知方式，如邮件、短信、系统通知">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_NOTICE_METHOD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知时间" prop="noticeTime">
        <el-date-picker
          v-model="formData.noticeTime"
          type="date"
          value-format="x"
          placeholder="选择通知时间"
        />
      </el-form-item>
      <el-form-item label="消息状态：0=未读，1=已读" prop="messageStatus">
        <el-select v-model="formData.messageStatus" placeholder="请选择消息状态：0=未读，1=已读">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MESSAGE_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="已读时间" prop="readTime">
        <el-date-picker
          v-model="formData.readTime"
          type="date"
          value-format="x"
          placeholder="选择已读时间"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { UserMessageApi, UserMessageVO } from '@/api/hrm/usermessage'

/** 员工消息 表单 */
defineOptions({ name: 'UserMessageForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  messageType: undefined,
  careType: undefined,
  title: undefined,
  content: undefined,
  noticeMethod: undefined,
  noticeTime: undefined,
  messageStatus: undefined,
  readTime: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工ID不能为空', trigger: 'blur' }],
  messageType: [{ required: true, message: '消息类型，如系统通知、提醒、关怀等不能为空', trigger: 'change' }],
  title: [{ required: true, message: '通知主题不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '通知内容不能为空', trigger: 'blur' }],
  noticeMethod: [{ required: true, message: '通知方式，如邮件、短信、系统通知不能为空', trigger: 'change' }],
  noticeTime: [{ required: true, message: '通知时间不能为空', trigger: 'blur' }],
  messageStatus: [{ required: true, message: '消息状态：0=未读，1=已读不能为空', trigger: 'change' }]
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
      formData.value = await UserMessageApi.getUserMessage(id)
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
    const data = formData.value as unknown as UserMessageVO
    if (formType.value === 'create') {
      await UserMessageApi.createUserMessage(data)
      message.success(t('common.createSuccess'))
    } else {
      await UserMessageApi.updateUserMessage(data)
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
    userId: undefined,
    messageType: undefined,
    careType: undefined,
    title: undefined,
    content: undefined,
    noticeMethod: undefined,
    noticeTime: undefined,
    messageStatus: undefined,
    readTime: undefined
  }
  formRef.value?.resetFields()
}
</script>