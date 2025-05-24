<template>
 
  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="变更日期" align="center" width="170" prop="changeRecordDate" />
      <el-table-column label="变更类型" align="center" prop="changeRecordItem" />
      <el-table-column label="变更前" align="center" prop="changeRecordBefore" />
      <el-table-column label="变更后" align="center" prop="changeRecordAfter" />
    </el-table>
  </ContentWrap>
</template>

<script setup lang="ts">
import { ChangeRecordDataApi } from '@/api/crm/customer/companyInfo/changerecorddata'

/** 工商变更数据 列表 */
defineOptions({ name: 'CrmChangeRecordData' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ChangeRecordDataVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 999,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const emit = defineEmits(['success'])
const getList = async () => {
  loading.value = true
  try {
    const data = await ChangeRecordDataApi.getChangeRecordDataPage(queryParams)
    list.value = data.list
    total.value = data.total
    emit('success','ChangeRecordDataFormIstrue', list.value)
  } finally {
    loading.value = false
  }
}


/** 初始化 **/
const { params } = useRoute()
onMounted(() => {
  queryParams.customerInfoId = params.id
  getList()
})
</script>