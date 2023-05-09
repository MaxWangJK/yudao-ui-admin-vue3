<template>
  <Dialog v-model="dialogVisible" title="代码预览" width="80%">
    <div class="common-layout">
      <el-container v-if="active == 1">
        <el-header>请配置模拟类型、模拟参数以及模拟参数默认值</el-header>
        <el-main>
          <fake-data-colum-info-form ref="fakeDataColumInfoFormRef" :columns="formData.columns" />
        </el-main>
        <el-footer>
          <div class="slider-demo-block">
            <span class="demonstration">数据生成量</span>
            <el-slider v-model="queryParams.num" max="1000" show-stops show-input />
          </div>
        </el-footer>
      </el-container>
      <el-container v-if="active == 2">
        <el-header>请配置模拟类型、模拟参数以及模拟参数默认值</el-header>
        <el-main>
          <div v-loading="loading" :gutter="12" element-loading-text="加载代码中..." shadow="hover">
            <div>
              <pre><code class="hljs" v-html="highlightedCode(previewResult)"></code></pre>
            </div>
          </div>
        </el-main>
        <el-footer>
          <el-button class="float-right" text type="primary" @click="copy()">
            {{ t('common.copy') }}
          </el-button>
        </el-footer>
      </el-container>
    </div>
    <el-steps :active="active" finish-status="success">
      <el-step description="请配置模拟类型、模拟参数以及模拟参数默认值" title="步骤 1" />
      <el-step description="SQL" title="步骤 2" />
    </el-steps>
    <el-button style="margin-top: 12px" @click="next">下一步（循环）</el-button>
  </Dialog>
</template>
<script lang="ts" name="InfraCodegenFakeData" setup>
import { FakeDataColumInfoForm } from './components'
import { ref } from 'vue'
import * as CodegenApi from '@/api/infra/codegen'

import 'highlight.js/styles/github.css' // 导入代码高亮样式
import hljs from 'highlight.js' // 导入代码高亮文件
import sql from 'highlight.js/lib/languages/sql'
import { useClipboard } from '@vueuse/core'

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const loading = ref(false) // 加载中的状态
const fakeDataColumInfoFormRef = ref<ComponentRef<typeof FakeDataColumInfoForm>>()

const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formData = ref<CodegenApi.CodegenUpdateReqVO>({
  table: {},
  columns: []
})
/** 获得详情 */
const getDetail = async (id: number) => {
  if (!id) {
    return
  }
  formLoading.value = true
  try {
    formData.value = await CodegenApi.getCodegenTable(id)
  } finally {
    formLoading.value = false
  }
}

/** 加载sql造数代码*/
const previewResult = ref('')
const queryParams = reactive({
  tableId: undefined,
  num: 1
})
const getFakeData = async () => {
  loading.value = true
  try {
    previewResult.value = await CodegenApi.fakeDataCodegen(queryParams)
  } finally {
    loading.value = false
  }
}

const active = ref(1)

const next = () => {
  if (active.value == 1) {
    submitForm()
    getFakeData()
  }
  if (active.value++ > 1) active.value = 1
}

/** 提交按钮 */
const submitForm = async () => {
  // 参数校验
  if (!unref(formData)) return
  try {
    // 提交请求
    await CodegenApi.updateCodegenTable(formData.value)
    message.success(t('common.updateSuccess'))
    close()
  } catch {}
}

/** 打开弹窗 */
const open = async (id: number) => {
  //回到第一个步骤
  active.value = 1
  //清空上次的结果
  previewResult.value = ''
  //记录表单id
  queryParams.tableId = id
  getDetail(id)
  dialogVisible.value = true
}

defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 代码高亮 **/
const highlightedCode = (item) => {
  const result = hljs.highlight('sql', item || '', true)
  return result.value || '&nbsp;'
}

/** 复制 **/
const copy = async () => {
  const { copy, copied, isSupported } = useClipboard({ source: previewResult.value })
  if (!isSupported) {
    message.error(t('common.copyError'))
    return
  }
  await copy()
  if (unref(copied)) {
    message.success(t('common.copySuccess'))
  }
}

if (onMounted) {
  /** 初始化 **/
  onMounted(async () => {
    // 注册代码高亮的各种语言
    hljs.registerLanguage('sql', sql)
  })
}
</script>
<style lang="scss"></style>
