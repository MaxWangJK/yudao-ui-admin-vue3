<template>
  <el-dialog v-model="visible" title="修改主域名" width="500px">
    <el-form :model="form" ref="formRef" label-width="100px">
      <el-form-item label="主域名" prop="domain" :rules="[{ required: true, message: '请输入主域名' }]">
        <el-input v-model="form.domain" placeholder="例如：https://s.yourdomain.com" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" :loading="loading" @click="submit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as ShortLinkApi from '@/api/system/shortlink'

const visible = ref(false)
const loading = ref(false)
const formRef = ref()
const form = reactive({ domain: '' })

const emit = defineEmits(['success'])

const open = async () => {
  visible.value = true
  loading.value = true
  try {
    const domain = await ShortLinkApi.getShortLinkDomain()
    form.domain = domain
  } finally {
    loading.value = false
  }
}

const submit = async () => {
  await formRef.value.validate()
  loading.value = true
  try {
    await ShortLinkApi.updateShortLinkDomain(form.domain)
    ElMessage.success('主域名已更新')
    emit('success')
    visible.value = false
  } finally {
    loading.value = false
  }
}

defineExpose({ open })
</script>
