<template>
  <StationSiteDetailsHeader :station-site="stationSite" :loading="loading" />
  <el-col>
    <el-tabs>
      <el-tab-pane  label="评审记录"> <!-- v-if="checkPermi(['crm:follow-up-record:query'])" -->
        <FollowUpList :biz-id="stationSite.id" :biz-type="BizTypeEnum.CRM_STATION_SITE" />
      </el-tab-pane>
    </el-tabs>
    <!-- <el-tabs>
      <el-tab-pane label="操作日志">
        <OperateLogV2 :log-list="logList" />
      </el-tab-pane>
      <el-tab-pane label="附件">
        <div>附件内容</div>
      </el-tab-pane>
    </el-tabs> -->
  </el-col>
</template>
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'
import { StationSiteVO, StationSiteApi } from '@/api/crm/stationsite'
import StationSiteDetailsHeader from './StationSiteDetailsHeader.vue'
import type { OperateLogVO } from '@/api/system/operatelog'
import { getOperateLogPage } from '@/api/crm/operateLog'
import { BizTypeEnum } from '@/api/crm/permission'
import { useTagsViewStore } from '@/store/modules/tagsView'
import { checkPermi } from "@/utils/permission"; // 权限判断函数
import FollowUpList from '@/views/crm/followup/components/FollowUpList.vue'


const route = useRoute()
const stationSiteId = ref<number>()
const loading = ref(true)
const stationSite = ref<StationSiteVO>({} as StationSiteVO)
const message = useMessage() // 消息弹窗
const fileUrl = ref() // 文件URL
const { delView } = useTagsViewStore() // 视图操作
const { push, currentRoute } = useRouter() // 路由


defineOptions({ name: 'CrmStationSiteDetail' })

/** 获取操作日志 */
const logList = ref<OperateLogVO[]>([]) // 操作日志列表
const getOperateLog = async () => {
  if (!stationSiteId.value) {
    return
  }
  const data = await getOperateLogPage({
    bizType: BizTypeEnum.CRM_CUSTOMER,
    bizId: stationSiteId.value
  })
  logList.value = data.list
}

const getStationSite = async () => {
  loading.value = true
  try {
    stationSiteId.value = Number(route.params.id)
    stationSite.value = await StationSiteApi.getStationSite(stationSiteId.value)
    await getOperateLog()
    
  } finally {
    loading.value = false
  }
}

const close = () => {
  delView(unref(currentRoute))
  push({ name: 'CrmStaionSite' })
}

/** 初始化 */
const { params } = useRoute()
onMounted(() => {
  if (!params.id) {
    message.warning('参数错误，场地信息不能为空！')
    close()
    return
  }
  stationSiteId.value = Number(params.id)
  getStationSite()
})
</script>
