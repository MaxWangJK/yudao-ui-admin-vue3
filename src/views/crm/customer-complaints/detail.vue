<template>
  <ContentWrap>
    <el-descriptions :column="1" border>

      <el-descriptions-item label="处理状态">
        <dict-tag :type="DICT_TYPE.BPM_PROCESS_INSTANCE_STATUS" :value="detailData.status" />
      </el-descriptions-item>

      <el-descriptions-item label="投诉级别">
        <dict-tag :type="DICT_TYPE.CRM_COMPLAINT_LEVEL" :value="detailData.complaintLevel" />
      </el-descriptions-item>

      <el-descriptions-item label="投诉方式">
        <dict-tag :type="DICT_TYPE.CRM_COMPLAINT_METHOD" :value="detailData.complaintMethod" />
      </el-descriptions-item>

      <el-descriptions-item label="客户姓名">
        {{ detailData.customerName }}
      </el-descriptions-item>

      <el-descriptions-item label="事件描述">
        {{ detailData.feedbackProblem}}
      </el-descriptions-item>



      <el-descriptions-item label="投诉附件">
        <span v-if="detailData.suggestion">
          <el-link
            v-for="(link, index) in detailData.suggestion.split(',')"
            :key="index"
            :href="link"
            type="primary"
            target="_blank"
          >
            附件{{ index + 1 }}&nbsp;&nbsp;
          </el-link>
          <span v-if="index < detailData.suggestion.split(',').length - 1">, </span>
        </span>
        <span v-else></span>
      </el-descriptions-item>

      <el-descriptions-item label="投诉人">
        {{ detailData.complaintUserName }}
      </el-descriptions-item>

      <el-descriptions-item label="投诉部门">
        {{ detailData.complaintDeptName }}
      </el-descriptions-item>

      <el-descriptions-item label="被投诉人">
        {{ detailData.accusedComplaintUserName }}
      </el-descriptions-item>

      <el-descriptions-item label="被投诉部门">
        {{ detailData.accusedComplaintDeptName }}
      </el-descriptions-item>


      <el-descriptions-item label="处理时效">
        {{ detailData.processingEfficiency}}天
      </el-descriptions-item>

      <el-descriptions-item label="创建人">
        {{ detailData.creatorName}}
      </el-descriptions-item>

      <el-descriptions-item label="创建时间">
        {{ formatDate(detailData.createTime, 'YYYY-MM-DD HH:mm:ss') }}
      </el-descriptions-item>

      <el-descriptions-item label="ID">
        {{ detailData.id }}
      </el-descriptions-item>

      <el-descriptions-item label="流程编号">
        {{ detailData.processInstanceId}}
      </el-descriptions-item>

    </el-descriptions>
  </ContentWrap>
</template>
<script lang="ts" setup>
import { DICT_TYPE } from '@/utils/dict'
import { formatDate } from '@/utils/formatTime'
import { propTypes } from '@/utils/propTypes'
import { CustomerComplaintsApi} from '@/api/crm/customer-complaints'

defineOptions({ name: 'CustomerSuggestionDetail' })

const { query } = useRoute() // 查询参数

const props = defineProps({
  id: propTypes.number.def(undefined)
})
const detailLoading = ref(false) // 表单的加载中
const detailData = ref<any>({}) // 详情数据
const queryId = query.id as unknown as number // 从 URL 传递过来的 id 编号

/** 获得数据 */
const getInfo = async () => {
  detailLoading.value = true
  try {
    detailData.value = await CustomerComplaintsApi.getCustomerComplaints(props.id || queryId)
  } finally {
    detailLoading.value = false
  }
}
defineExpose({ open: getInfo }) // 提供 open 方法，用于打开弹窗

/** 初始化 **/
onMounted(() => {
  getInfo()
})
</script>
