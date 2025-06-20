<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item label="场地名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入场地名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="地区" prop="areaId">
        <el-cascader
          v-model="queryParams.areaId"
          :options="areaList"
          :props="defaultProps"
          class="!w-200px"
          clearable
          filterable
          placeholder="请选择地区"
        />
      </el-form-item>
      <el-form-item label="场地状态" prop="siteStatus">
        <el-select
          v-model="queryParams.siteStatus"
          placeholder="请选择场地状态"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_STATION_SITE_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="责任人">
        <el-select
          v-model="queryParams.ownerUserId"
          filterable
          remote
          clearable
          placeholder="请选择"
          style="width: 150px"
        >
          <el-option
            v-for="user in userOptions"
            :key="user.id"
            :label="user.nickname"
            :value="user.id"
          />
         </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['crm:station-site:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:station-site:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="场地名称" fixed="left" align="center" prop="name"  width="250px">
        <template #default="scope">
          <el-link :underline="false" type="primary" @click="openDetail(scope.row.id)">
            {{ scope.row.name }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" label="地区" prop="areaId" width="200px" >
        <template #default="scope">
          <span>{{ scope.row.areaName || '暂无' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="推荐人" align="center" prop="recommenderName" width="150px"/>
      <el-table-column label="可建充电枪数" align="center" prop="estimatedPiles" width="150px"/>
      <el-table-column label="场地类型" align="center" prop="siteType" width="150px">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_STATION_SITE_TYPE" :value="scope.row.siteType" width="150px"/>
        </template>
      </el-table-column>
        <el-table-column label="场地状态" align="center" prop="siteStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_STATION_SITE_STATUS" :value="scope.row.siteStatus" />
        </template>
      </el-table-column>
      <el-table-column label="未跟进天数" align="center" prop="lastFollowTime"  width="150px">
        <template #default="scope">
          <span>{{ scope.row.lastFollowTime ?? '无' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="责任人" align="center" prop="ownerUserName" width="150px" />
      <el-table-column label="操作" fixed="right"  align="center" min-width="150px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:station-site:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:station-site:delete']"
          >
            删除
          </el-button>
          <!-- <el-button
            link
            type="success"
            @click="openMapDialog(scope.row)"
          >
            查看选点
          </el-button> -->
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
    <!-- 地图弹窗 -->
    <el-dialog v-model="mapDialogVisible" title="获取经纬度" append-to-body>
      <IFrame class="h-609px" :src="tencentLbsUrl" />
    </el-dialog>
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <StationSiteForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import download from '@/utils/download'
import { StationSiteApi, StationSiteVO } from '@/api/crm/stationsite'
import StationSiteForm from './StationSiteForm.vue'
import * as AreaApi from '@/api/system/area'
import { defaultProps } from '@/utils/tree'
import * as UserApi from '@/api/system/user'

/** 场地信息 列表 */
defineOptions({ name: 'CrmStationSite' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<StationSiteVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  name: undefined,
  areaId: undefined,
  ownerUserId:  undefined,
  siteStatus: undefined,
  createTime: [],
})
const userOptions = ref<any[]>([])
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const areaList = ref([])
const mapDialogVisible = ref(false)
const tencentLbsUrl = ref('')
const currentRow = ref<any>(null)
const TENCENT_MAP_KEY = import.meta.env.VITE_APP_TENCENT_MAP_KEY // 你的腾讯地图key

/** 打开场地信息详情 */
const { currentRoute, push } = useRouter()
const openDetail = (id: number) => {
  push({ name: 'CrmStationSiteDetail', params: { id } })
}

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await StationSiteApi.getStationSitePage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryParams.ownerUserId = undefined
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await StationSiteApi.deleteStationSite(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await StationSiteApi.exportStationSite(queryParams)
    download.excel(data, '场地信息.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 地图弹窗相关操作 */
const openMapDialog = (row: any) => {
  currentRow.value = row
  // 拼接带初始点的 url
  
  let url = `https://apis.map.qq.com/tools/locpicker?type=1&key=${TENCENT_MAP_KEY}&referer=myapp`
  if (row.locationLat && row.locationLng) {
    url += `&coord=${row.locationLat},${row.locationLng}`
  }
  tencentLbsUrl.value = url
  mapDialogVisible.value = true
}

watch(mapDialogVisible, (val) => {
  if (!val) {
    tencentLbsUrl.value = '' // 关闭时重置，避免缓存
  }
})


/** 监听路由变化更新列表 */
watch(
  () => currentRoute.value,
  () => {
    getList()
  }
)


onMounted(() => {
  // 获得用户列表
  UserApi.getSimpleUserList().then(res => {
    userOptions.value = res
  })
  getList()
  AreaApi.getAreaTree().then(res => {
    areaList.value = res
  })
})
</script>