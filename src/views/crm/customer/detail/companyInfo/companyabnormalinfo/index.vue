<template>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="异常日期" width="170" align="center" prop="idate" />
      <el-table-column label="异常原因" align="center" prop="ireason" />
      <el-table-column label="检查机构" align="center" prop="orgName" />
      <el-table-column label="移除异常原因" align="center" prop="oreason" />
    </el-table>
   
  </ContentWrap>

</template>

<script setup lang="ts">
import { CompanyAbnormalInfoApi } from '@/api/crm/customer/companyInfo/companyabnormalinfo'

/** 企业经营异常信息 列表 */
defineOptions({ name: 'CompanyAbnormalInfo' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<CompanyAbnormalInfoVO[]>([]) // 列表的数据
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
    const data = await CompanyAbnormalInfoApi.getCompanyAbnormalInfoPage(queryParams)
    list.value = data.list
    total.value = data.total
    emit('success','CompanyaBnormalInfoIstrue', list.value)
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