<template>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="股东名称" align="center" prop="partnerName" />
      <el-table-column label="认缴出资额" align="center" prop="totalShouldCapital" />
      <el-table-column label="股东类型" align="center" prop="partnerType" />
      <el-table-column label="实缴出资额" align="center" prop="totalRealCapital" />
    </el-table>
  </ContentWrap>

</template>

<script setup lang="ts">
import { PartnerDataApi } from '@/api/crm/customer/companyInfo/partnerdata'

/** 股东数据 列表 */
defineOptions({ name: 'PartnerData' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<PartnerDataVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 999,
  customerInfoId: ''
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const emit = defineEmits(['success'])
const getList = async () => {
  loading.value = true
  try {
    const data = await PartnerDataApi.getPartnerDataPage(queryParams)
    list.value = data.list
    total.value = data.total
    emit('success', 'PartnerDataIstrue', list.value)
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