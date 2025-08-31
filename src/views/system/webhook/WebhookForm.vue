<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="业务标识" prop="bizName">
        <el-input v-model="formData.bizName" placeholder="请输入业务标识" />
      </el-form-item>
      <el-form-item label="通证" prop="accessToken">
        <el-input v-model="formData.accessToken" placeholder="请输入通证" />
      </el-form-item>
      <el-form-item label="加签密钥" prop="secret">
        <el-input v-model="formData.secret" placeholder="请输入加签密钥" />
      </el-form-item>
      <el-form-item label="平台类型" prop="type">
        <el-select v-model="selectedType" placeholder="请选择类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.WEBHOOK_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="onOff">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.ON_OFF)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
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
import { getIntDictOptions, DICT_TYPE, getDictLabel } from '@/utils/dict'
import { WebhookApi, Webhook } from '@/api/system/webhook'

/** webhook 表单 */
defineOptions({ name: 'WebhookForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  bizName: undefined,
  accessToken: undefined,
  secret: undefined,
  type: '0',
  status: 0
})
const formRules = reactive({
  bizName: [{ required: true, message: '群名称不能为空', trigger: 'blur' }],
  accessToken: [{ required: true, message: '通证不能为空', trigger: 'blur' }],
  secret: [{ required: true, message: '加签密钥不能为空', trigger: 'blur' }],
  type: [{ required: true, message: '类型（0:钉钉,1:企微,2:飞书）不能为空', trigger: 'change' }],
  status: [{ required: true, message: '状态（0正常 1关闭）不能为空', trigger: 'blur' }]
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
      formData.value = await WebhookApi.getWebhook(id)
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
    const data = formData.value as unknown as Webhook
    if (formType.value === 'create') {
      await WebhookApi.createWebhook(data)
      message.success(t('common.createSuccess'))
    } else {
      await WebhookApi.updateWebhook(data)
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
    bizName: undefined,
    accessToken: undefined,
    secret: undefined,
    type: '',
    status: 1
  }
  formRef.value?.resetFields()
}
const selectedType = computed({
  get() {
    return getDictLabel(DICT_TYPE.WEBHOOK_TYPE, formData.value.type)
  },
  set(value) {
    formData.value.type = value
  }
})
const onOff = computed({
  get() {
    return Number(formData.value.status)
  },
  set(value) {
    formData.value.status = value
  }
})
</script>
