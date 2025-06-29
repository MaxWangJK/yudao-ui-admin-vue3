<template>
  <div>
    <div v-if="loading" class="loading-container">
      <el-skeleton :rows="5" animated />
    </div>
    <div v-else class="attachment-container">
      <!-- 图片展示部分 -->
      <div class="section" v-if="picUrls?.length">
        <h3 class="section-title">图片</h3>
        <div class="image-list">
          <div 
            v-for="(url, index) in picUrls" 
            :key="index" 
            class="image-item"
          >
            <el-image 
              :src="url" 
              :preview-src-list="picUrls"
              :initial-index="index"
              fit="cover"
              class="thumbnail"
            >
              <template #error>
                <div class="image-error">
                  <span>加载失败</span>
                </div>
              </template>
            </el-image>
          </div>
        </div>
      </div>
      <!-- 文件展示部分 -->
      <div class="section" v-if="fileUrls?.length">
        <h3 class="section-title">文件</h3>
        <div class="file-list">
          <div 
            v-for="(url, index) in fileUrls" 
            :key="index" 
            class="file-item"
          >
            <el-icon class="file-icon"><Document /></el-icon>
            <div class="file-info">
              <a 
                :href="url" 
                target="_blank" 
                class="file-name"
                @click.prevent="downloadFile(url)"
              >
                {{ extractFileName(url) }}
              </a>
              <!-- <div class="file-actions">
                <el-button 
                  type="primary" 
                  link
                  @click="downloadFile(url)"
                >
                  下载
                </el-button>
                <el-button 
                  type="info" 
                  link
                  @click="previewFile(url)"
                >
                  预览
                </el-button>
              </div> -->
            </div>
          </div>
        </div>
      </div>
      <!-- 空状态显示 -->
      <el-empty 
        v-if="!picUrls?.length && !fileUrls?.length" 
        description="暂无附件数据"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElMessage, ElLoading } from 'element-plus'
import { ref } from 'vue'
import { Document } from '@element-plus/icons-vue'

const props = defineProps<{
  loading: boolean
  picUrls: string[]
  fileUrls: string[]
}>()

// 从URL中提取文件名
const extractFileName = (url: string) => {
  try {
    const path = new URL(url).pathname
    return decodeURIComponent(path.substring(path.lastIndexOf('/') + 1))
  } catch {
    return decodeURIComponent(url.substring(url.lastIndexOf('/') + 1))
  }
}

// 下载文件
const downloadFile = (url: string) => {
  const loadingInstance = ElLoading.service({
    lock: true,
    text: '文件下载中...',
    background: 'rgba(0, 0, 0, 0.7)'
  })
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = extractFileName(url)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    ElMessage.success('文件下载开始')
  } catch (error: any) {
    ElMessage.error('下载失败: ' + error.message)
  } finally {
    setTimeout(() => {
      loadingInstance.close()
    }, 500)
  }
}

// 预览文件（简单实现）
const previewFile = (url: string) => {
  if (url.match(/\.(png|jpg|jpeg|gif|webp)$/i)) {
    window.open(url, '_blank')
  }
}
</script>

<style scoped>
.attachment-container { padding: 16px; }
.section { margin-bottom: 24px; }
.section-title { font-weight: bold; margin-bottom: 8px; }
.image-list { display: flex; flex-wrap: wrap; gap: 12px; }
.image-item { width: 120px; height: 120px; }
.thumbnail { width: 100%; height: 100%; object-fit: cover; }
.file-list { display: flex; flex-direction: column; gap: 12px; }
.file-item { display: flex; align-items: center; }
.file-icon { margin-right: 8px; }
.file-info { flex: 1; }
.file-name { color: #409EFF; text-decoration: underline; cursor: pointer; }
.file-actions { margin-left: 16px; }
.image-error { color: #f56c6c; text-align: center; }
</style>