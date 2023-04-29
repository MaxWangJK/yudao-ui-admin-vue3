<template>
  <Dialog v-model="dialogVisible" title="代码预览" width="80%">
    <el-space>
      <el-alert effect="dark" title="请注意看使用说明" type="success" />
      <el-text type="primary" size="large"> 不模拟 </el-text>
      <el-text
        >即默认规则，这个字段会在“insert”语句那里被忽略掉，一般第一次进来配置的时候都是这个。
      </el-text>
      <el-text type="primary" size="large"> 递增 </el-text>
      <el-text
        >设定一个数字，从这个数字开始比如“3”，那么生成的递增规则的数字为“3、4、5……”。
        （选做？）如果是主键，那么会自动跳过数据库已经存在的主键，比如“3”，生成三个数据“3、4、5”，但由于数据库已经有4，那么跳过4，生成“3、5、6”。
      </el-text>
      <el-text type="primary" size="large"> 随机 </el-text>
      <el-text
        >随机做好了一定的随机规则，现在有STRING("字符串")， NAME("人名")， CITY("城市")，
        URL("网址")， EMAIL("邮箱")， IP("IP")， INTEGER("整数")， DECIMAL("小数")，
        UNIVERSITY("大学")， DATE("日期")， TIMESTAMP("时间戳")， PHONE("手机号")。
        这些规则可能还会有更细的划分，比如可以自定连续日期，但有可能考虑到这些规则的加入不仅程序会更加复杂，用户也得细心设置这些规则才能生成正确的数据，像这种细分的东西，用户还是自己自己实现规则搞定。
      </el-text>
      <el-text type="primary" size="large"> 固定 </el-text>
      <el-text>文本，填什么就是什么，直接加入到“insert”语句。</el-text>
      <el-text type="primary" size="large"> 规则 </el-text>
      <el-text
        >通过正则表达式生成随机数据，使用的是com.mifmif.common.regex.Generex，语法地址在这（
        <el-icon>
          <Bell />
        </el-icon>
        ）。
      </el-text>
      <el-text type="primary" size="large"> 词库 </el-text>
      <el-text
        >通过curl命令实现，参数填 curl
        命令之后的参数（不包含curl命令），你的系统一定要支持curl命令才能使用。 对面的响应格式为
        ["a1","b1"……] 即可
      </el-text>
    </el-space>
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
