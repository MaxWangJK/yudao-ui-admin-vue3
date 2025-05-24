<template>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="发布日期" width="170" align="center" prop="publishDate" />
      <el-table-column label="法院名称" align="center" prop="courtOrg" />
      <el-table-column label="公告类型" align="center" prop="courtType" />
      <el-table-column label="当事人" align="center" prop="parties" />
      <el-table-column label="案件原由" align="center" prop="reason" />
    </el-table>
  </ContentWrap>
</template>

<script setup lang="ts">
import { CompanyCourtInfoApi } from '@/api/crm/customer/companyInfo/companycourtinfo'

/** 企业法院公告信息 列表 */
defineOptions({ name: 'CompanyCourtInfo' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<CompanyCourtInfoVO[]>([]) // 列表的数据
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
    const data = await CompanyCourtInfoApi.getCompanyCourtInfoPage(queryParams)
    list.value = data.list
    total.value = data.total
    emit('success','CompanyCourtInfoIstrue', list.value)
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