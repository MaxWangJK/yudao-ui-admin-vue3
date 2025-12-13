<template>
  <Dialog title="批量生成短链" v-model="dialogVisible" width="700px">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="批量链接" prop="urls">
        <el-input
          v-model="formData.urls"
          type="textarea"
          :rows="10"
          placeholder="请输入要生成短链的URL，每行一个&#10;例如：&#10;https://www.example1.com&#10;https://www.example2.com&#10;https://www.example3.com"
        />
        <div class="text-xs text-gray-500 mt-1">
          每行输入一个URL，最多支持100个链接
        </div>
      </el-form-item>
      <el-form-item>
        <el-button @click="parseUrls" type="info">解析链接</el-button>
        <span class="ml-2 text-sm text-gray-500">
          共解析到 {{ parsedUrls.length }} 个有效链接
        </span>
      </el-form-item>
    </el-form>

    <!-- 解析结果预览 -->
    <div v-if="parsedUrls.length > 0" class="mt-4">
      <el-divider content-position="left">解析结果预览</el-divider>
      <el-table :data="parsedUrls" max-height="300" border>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="URL" prop="url" show-overflow-tooltip />
        <el-table-column label="状态" width="100" align="center">
          <template #default="scope">
            <el-tag v-if="scope.row.valid" type="success">有效</el-tag>
            <el-tag v-else type="danger">无效</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="错误信息" prop="error" show-overflow-tooltip />
      </el-table>
    </div>

    <!-- 生成结果 -->
    <div v-if="generateResults.length > 0" class="mt-4">
      <el-divider content-position="left">生成结果</el-divider>
      <el-table :data="generateResults" max-height="300" border>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="原始链接" prop="originalUrl" show-overflow-tooltip />
        <el-table-column label="短链接" prop="shortUrl" width="200">
          <template #default="scope">
            <el-link v-if="scope.row.success" type="primary" @click="copyShortUrl(scope.row.shortUrl)">
              {{ scope.row.shortUrl }}
            </el-link>
            <span v-else class="text-red-500">生成失败</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="scope">
            <el-tag v-if="scope.row.success" type="success">成功</el-tag>
            <el-tag v-else type="danger">失败</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="错误信息" prop="error" show-overflow-tooltip />
      </el-table>
      
      <div class="mt-4 text-center">
        <el-button @click="exportResults" type="success">
          <Icon icon="ep:download" />导出结果
        </el-button>
      </div>
    </div>

    <template #footer>
      <el-button 
        @click="handleGenerate" 
        type="primary" 
        :disabled="formLoading || parsedUrls.filter(u => u.valid).length === 0"
      >
        <Icon icon="ep:plus" />生成短链
      </el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import * as ShortLinkApi from '@/api/system/shortlink'
import { ElMessage } from 'element-plus'
import { download } from '@/utils'

defineOptions({ name: 'BatchCreateDialog' })

const dialogVisible = ref(false)
const formLoading = ref(false)
const formData = ref({
  urls: ''
})
const formRules = reactive({
  urls: [
    { required: true, message: '请输入要生成短链的URL', trigger: 'blur' }
  ]
})
const formRef = ref()

const parsedUrls = ref<Array<{url: string, valid: boolean, error?: string}>>([])
const generateResults = ref<Array<{
  originalUrl: string,
  shortUrl?: string,
  success: boolean,
  error?: string
}>>([])

/** 打开弹窗 */
const open = () => {
  dialogVisible.value = true
  resetForm()
}
defineExpose({ open })

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    urls: ''
  }
  parsedUrls.value = []
  generateResults.value = []
  formRef.value?.resetFields()
}

/** 解析URL */
const parseUrls = () => {
  const urls = formData.value.urls.split('\n').filter(url => url.trim())
  
  if (urls.length === 0) {
    ElMessage.warning('请输入URL')
    return
  }
  
  if (urls.length > 100) {
    ElMessage.warning('最多支持100个链接')
    return
  }
  
  parsedUrls.value = urls.map(url => {
    const trimmedUrl = url.trim()
    const valid = isValidUrl(trimmedUrl)
    return {
      url: trimmedUrl,
      valid,
      error: valid ? undefined : '无效的URL格式'
    }
  })
  
  const validCount = parsedUrls.value.filter(u => u.valid).length
  ElMessage.success(`解析完成，共 ${validCount} 个有效链接`)
}

/** 验证URL格式 */
const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/** 生成短链 */
const emit = defineEmits(['success'])
const handleGenerate = async () => {
  const validUrls = parsedUrls.value.filter(u => u.valid).map(u => u.url)
  
  if (validUrls.length === 0) {
    ElMessage.warning('没有有效的URL可以生成短链')
    return
  }
  
  formLoading.value = true
  try {
    const results = await ShortLinkApi.batchCreateShortLink(validUrls)
    generateResults.value = results.map((result: any, index: number) => ({
      originalUrl: validUrls[index],
      shortUrl: result.success ? result.shortUrl : undefined,
      success: result.success,
      error: result.success ? undefined : result.error
    }))
    
    const successCount = generateResults.value.filter(r => r.success).length
    ElMessage.success(`批量生成完成，成功 ${successCount} 个，失败 ${generateResults.value.length - successCount} 个`)
    
    emit('success')
  } catch (error) {
    ElMessage.error('批量生成失败')
  } finally {
    formLoading.value = false
  }
}

/** 复制短链接 */
const copyShortUrl = async (shortUrl: string) => {
  try {
    await navigator.clipboard.writeText(shortUrl)
    ElMessage.success('短链接已复制到剪贴板')
  } catch {
    ElMessage.error('复制失败，请手动复制')
  }
}

/** 导出结果 */
const exportResults = () => {
  const csvContent = [
    ['序号', '原始链接', '短链接', '状态', '错误信息'],
    ...generateResults.value.map((result, index) => [
      index + 1,
      result.originalUrl,
      result.shortUrl || '',
      result.success ? '成功' : '失败',
      result.error || ''
    ])
  ].map(row => row.join(',')).join('\n')
  
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `批量生成短链结果_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(link.href)
}
</script>