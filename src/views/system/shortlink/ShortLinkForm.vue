<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="600px">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="原始链接" prop="originalUrl">
        <el-input
          v-model="formData.originalUrl"
          placeholder="请输入原始链接"
          type="textarea"
          :rows="3"
        />
      </el-form-item>
      <el-form-item label="自定义短码" prop="shortCode">
        <el-input
          v-model="formData.shortCode"
          placeholder="留空则自动生成"
          maxlength="20"
          show-word-limit
        />
        <div class="text-xs text-gray-500 mt-1">
          短码只能包含字母、数字、下划线和连字符，长度3-20位
        </div>
      </el-form-item>
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="formData.title"
          placeholder="请输入标题"
          maxlength="100"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="描述" prop="description">
        <el-input
          v-model="formData.description"
          placeholder="请输入描述"
          type="textarea"
          :rows="2"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="永久有效" prop="forever">
        <el-switch v-model="formData.forever" />
      </el-form-item>
      <el-form-item v-if="!formData.forever" label="过期时间" prop="expireTime">
        <el-date-picker
          v-model="formData.expireTime"
          type="datetime"
          placeholder="选择过期时间"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="x"
          class="!w-full"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch
          v-model="formData.status"
          active-text="开启"
          inactive-text="关闭"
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
// 状态布尔：true 开启，false 关闭
import * as ShortLinkApi from '@/api/system/shortlink'
import { ElMessage } from 'element-plus'

defineOptions({ name: 'ShortLinkForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  originalUrl: '',
  shortCode: '',
  title: '',
  description: '',
  forever: true,
  expireTime: undefined,
  status: true
})
const formRules = reactive({
  originalUrl: [
    { required: true, message: '原始链接不能为空', trigger: 'blur' },
    { type: 'url', message: '请输入正确的URL格式', trigger: 'blur' }
  ],
  shortCode: [
    { pattern: /^[a-zA-Z0-9_-]{3,20}$/, message: '短码只能包含字母、数字、下划线和连字符，长度3-20位', trigger: 'blur' }
  ],
  title: [
    { max: 100, message: '标题长度不能超过100个字符', trigger: 'blur' }
  ],
  description: [
    { max: 200, message: '描述长度不能超过200个字符', trigger: 'blur' }
  ],
  expireTime: [
    {
      validator: (_rule: any, _value: any, callback: any) => {
        if (!formData.value.forever && !formData.value.expireTime) {
          callback(new Error('请选择过期时间'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ],
  status: [
    { required: true, message: '状态不能为空', trigger: 'change' }
  ]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = type === 'create' ? '添加短链' : '修改短链'
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ShortLinkApi.getShortLink(id)
      if (formData.value && (formData.value as any).expireTime) {
        const et = (formData.value as any).expireTime as any
        ;(formData.value as any).expireTime = new Date(et).getTime()
      }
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
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ShortLinkApi.ShortLinkVO
    if (formType.value === 'create') {
      await ShortLinkApi.createShortLink(data)
      message.success(t('common.createSuccess'))
    } else {
      await ShortLinkApi.updateShortLink(data)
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
    originalUrl: '',
    shortCode: '',
    title: '',
    description: '',
    expireTime: undefined,
    status: true
  }
  formRef.value?.resetFields()
}

/** 检查短码可用性（本地格式校验） */
const checkShortCode = async () => {}
</script>
