<template>
  <Dialog v-model="dialogVisible" title="上传文件">
    <el-upload
      ref="uploadRef"
      v-model:file-list="fileList"
      :action="uploadUrl"
      :auto-upload="false"
      :data="data"
      :disabled="formLoading"
      :limit="1"
      :on-change="handleFileChange"
      :on-error="submitFormError"
      :on-exceed="handleExceed"
      :on-success="submitFormSuccess"
      :http-request="httpRequest"
      accept=".jpg, .png, .gif, .pdf, .txt, .doc, .docx, .xls"
      drag
    >
      <i class="el-icon-upload"></i>
      <div class="el-upload__text">将文件拖到此处，或 <em>点击上传</em></div>
      <template #tip>
        <div class="el-upload__tip" style="color: red">
          提示：仅允许导入 jpg、png、gif、pdf、txt、doc、docx、xls格式文件！
        </div>
      </template>
    </el-upload>
    <template #footer>
      <el-button :disabled="formLoading" type="primary" @click="submitFileForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>

<script lang="ts" setup>
import { useUpload } from '@/components/UploadFile/src/useUpload'

defineOptions({ name: 'InfraFileForm' })

const { t } = useI18n()
const message = useMessage()

const dialogVisible = ref(false)
const formLoading = ref(false)
const fileList = ref([])
const data = ref({ path: '', category: 'crm_consumer', categoryId: undefined as number | undefined })
const uploadRef = ref()

const props = defineProps<{ customerId: number }>()

const { uploadUrl, httpRequest } = useUpload(undefined, 'crm_consumer', Number(props.customerId))

// 保证 data.value.categoryId 始终为最新 customerId
watch(() => props.customerId, (val) => {
  if (val && Number(val) >= 0) {
    data.value.categoryId = Number(val)
  } else {
    data.value.categoryId = undefined
  }
})
/** 打开弹窗 */
const open = (customerId: number | string) => {
  data.value.categoryId = customerId && Number(customerId) > 0 ? Number(customerId) : undefined
  dialogVisible.value = true
  resetForm()
}

/** 重置表单 */
const resetForm = () => {
  formLoading.value = false
  uploadRef.value?.clearFiles()
}

/** 文件变化处理 */
const handleFileChange = (file) => {
  data.value.path = file.name
  data.value.category = 'crm_consumer'
  data.value.categoryId = Number(props.customerId)
}

/** 提交上传 */
const submitFileForm = () => {
  if (fileList.value.length === 0) {
    message.error('请上传文件')
    return
  }
  unref(uploadRef)?.submit()
}

/** 上传成功处理 */
const emit = defineEmits(['success'])
const submitFormSuccess = () => {
  dialogVisible.value = false
  formLoading.value = false
  uploadRef.value?.clearFiles()
  message.success(t('common.createSuccess'))
  emit('success')
}

/** 上传错误处理 */
const submitFormError = () => {
  message.error('上传失败，请您重新上传！')
  formLoading.value = false
}

/** 文件超出提示 */
const handleExceed = () => {
  message.error('最多只能上传一个文件！')
}

defineExpose({ open })
</script>
