<!-- 某个记录的跟进记录列表，目前主要用于 CRM 客户、商机等详情界面 -->
<template>
  <!-- 搜索栏 -->
  <el-form :inline="true" :model="queryParams" class="mb-10px">
    <el-form-item  v-if="queryParams.bizType === BizTypeEnum.CRM_CUSTOMER" :label="bizLabel + '人'">
      <el-select
        v-model="queryParams.creator"
        filterable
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
        <el-form-item  v-if="queryParams.bizType === BizTypeEnum.CRM_STATION_SITE" label="责任人">
      <el-select
        v-model="queryParams.ownerUserId"
        filterable
        clearable
        placeholder="请选择责任人"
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
    <el-form-item  v-if="queryParams.bizType === BizTypeEnum.CRM_CUSTOMER"  :label="bizLabel + '方式'">
      <el-select v-model="queryParams.type" :placeholder="'请选择' + bizLabel + '方式'" clearable style="width: 150px">
        <el-option v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FOLLOW_UP_TYPE)" :key="dict.value" :label="dict.label" :value="dict.value" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-button v-hasPermi="['crm:follow-up-record:query']" type="primary" @click="handleQuery">
        <Icon icon="ep:search" class="mr-5px" />搜索
      </el-button>
      <el-button @click="resetQuery">
        <Icon icon="ep:refresh" class="mr-5px" />重置
      </el-button>
      <el-button v-if="queryParams.bizId !== undefined" v-hasPermi="['crm:follow-up-record:create']" @click="openForm('create')">
        <Icon icon="ep:plus" class="mr-5px" />添加{{ bizLabel }}
      </el-button>
    </el-form-item>
  </el-form>
  

  <!-- 跟进记录时间线 -->
  <el-timeline>
    <el-timeline-item
      v-for="(item, index) in list"
      :key="item.id || index"
      :timestamp="formatDate(item.createTime)"
      placement="top"
    >
      <span>{{ bizLabel }}人：</span>{{ item.creatorName }}
      <span v-if="queryParams.bizId === undefined  && Array.isArray(item.customer) && item.customer.length > 0 && item.customer[0].name" style="margin-left: 8px;  display: inline-flex; align-items: center;">
        <span>客户名称：</span>
        <el-link :underline="false" type="primary" @click="openCustomerDetail(item.customer[0].id)">
          {{ item.customer[0].name }}
        </el-link>
      </span>
      <span v-if="queryParams.bizId === undefined  && Array.isArray(item.stationSite) && item.stationSite.length > 0 && item.stationSite[0].name" style="margin-left: 8px; display: inline-flex; align-items: center;">
        <span>场地名称：</span>
        <el-link :underline="false" type="primary" @click="openStationDetail(item.stationSite[0].id)">
          {{ item.stationSite[0].name }}
        </el-link>
      </span>

      <template #timestamp>
        <div style="color:#999;font-size:13px;margin-bottom:2px;">{{ bizLabel }}时间</div>
        <span>{{ formatDate(item.createTime) }}</span>
      </template>
      <div class="el-timeline-right-content">
        <div class="followup-meta  mb-5px">
          <template v-if="item.contacts && item.contacts.length">
            <span class="meta-label">联系人：</span>
            <el-link
              v-for="contact in item.contacts"
              :key="contact.id"
              :underline="false"
              type="primary"
              @click="openContactDetail(contact.id)"
              class="ml-5px"
            >
              {{ contact.name }}
            </el-link>
            <span style="margin: 0 8px;"> </span>
          </template>
          <span  v-if="queryParams.bizType === BizTypeEnum.CRM_CUSTOMER"  class="meta-label">{{ bizLabel }}方式：</span><dict-tag :type="DICT_TYPE.CRM_FOLLOW_UP_TYPE" :value="item.type" class="mr-10px" />
        </div>
        <!-- 操作按钮统一放右上角 -->
        <div class="followup-action-btns">
          <el-button v-hasPermi="['crm:follow-up-record:update']" link class="followup-action-btn edit" @click="openForm('update', item.id)">
            <Icon icon="ep:edit" class="mr-3px" /> 编辑
          </el-button>
          <el-button v-hasPermi="['crm:follow-up-record:delete']" link class="followup-action-btn delete" @click="handleDelete(item.id)">
            <Icon icon="ep:delete" class="mr-3px" /> 删除
          </el-button>
        </div>
        <span class="follow-row" v-if="!/<[a-z][\s\S]*>/i.test(item.content)">{{ bizLabel }}内容：{{ item.content }}</span>
        <div class="follow-row" v-else v-html="bizLabel + '内容：' + item.content"></div>
        <!-- 图片直接展示 -->
        <div v-if="item.picUrls && item.picUrls.length" class="followup-img-list follow-row mt-10px">
          <el-image
            v-for="url in item.picUrls"
            :key="url"
            :src="url"
            style="width: 120px; height: 120px; object-fit: contain; border: 1px solid #eee; border-radius: 4px; margin-right: 8px;"
            :preview-src-list="item.picUrls"
          />
        </div>
        <!-- 附件链接展示 -->
        <div v-if="item.fileUrls && item.fileUrls.length" class="followup-file-list follow-row mt-5px">
          <span style="font-weight: bold;">附件:</span>
          <el-link
            v-for="url in item.fileUrls"
            :key="url"
            :href="url"
            target="_blank"
            type="primary"
            style="margin-right: 12px;"
          >
            {{ url.substring(url.lastIndexOf('/')+1) }}
          </el-link>
        </div>
      </div>
      <template #dot>
        <span style="background-color: #67C23A;" class="dot-node-style">
          {{ item.creatorName ? item.creatorName[0] : '' }}
        </span>
      </template>
    </el-timeline-item>
  </el-timeline>
  <!-- 分页 -->
  <Pagination
    v-model:limit="queryParams.pageSize"
    v-model:page="queryParams.pageNo"
    :total="total"
    @pagination="getList"
  />

  <!-- 表单弹窗：添加/修改 -->
  <FollowUpRecordForm ref="formRef" @success="getList" />
</template>

<script lang="ts" setup>
import { formatDate } from '@/utils/formatTime'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { FollowUpRecordApi, FollowUpRecordVO } from '@/api/crm/followup'
import FollowUpRecordForm from './FollowUpRecordForm.vue'
import { BizTypeEnum } from '@/api/crm/permission'
import * as UserApi from '@/api/system/user'
import { defaultProps } from '@/utils/tree'

const userOptions = ref<any[]>([])


/** 跟进记录列表 */
defineOptions({ name: 'FollowUpRecord' })

const props = defineProps<{
  bizType: number
  bizId?: number // bizId 可选
}>()
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<FollowUpRecordVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  bizType: 0,
  bizId: undefined as number | undefined,
  content: '',
  type: undefined,
  creator: undefined as number | undefined, // 跟进人
  ownerUserId: undefined as number | undefined // 责任人
})

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await FollowUpRecordApi.getFollowUpRecordPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 添加/修改操作 */
const formRef = ref<InstanceType<typeof FollowUpRecordForm>>()
// 支持编辑和新增
const openForm = (type: 'create' | 'update', id?: number) => {
    formRef.value?.open(type,  props.bizType, props.bizId, id)

  
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await FollowUpRecordApi.deleteFollowUpRecord(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

const bizLabel = computed(() => {
  switch (queryParams.bizType) {
    case BizTypeEnum.CRM_CUSTOMER:
      return '跟进'
    case BizTypeEnum.CRM_STATION_SITE:
      return '记录'
    default:
      return '跟进'
  }
})

/** 打开联系人详情 */
const { push } = useRouter()
const openContactDetail = (id: number) => {
  push({ name: 'CrmContactDetail', params: { id } })
}

/** 打开商机详情 */
const openBusinessDetail = (id: number) => {
  push({ name: 'CrmBusinessDetail', params: { id } })
}
/** 打开场地信息详情 */
const openStationDetail = (id: number) => {
  push({ name: 'CrmStationSiteDetail', params: { id } })
}

/** 打开客户详情 */
const openCustomerDetail = (id: number) => {
  push({ name: 'CrmCustomerDetail', params: { id } })
}


/** 文件查看弹窗 */
const fileDialogVisible = ref(false)
const fileDialogList = ref<string[]>([])
const fileDialogType = ref<'图片' | '附件'>('图片')
const fileDialogTitle = computed(() => fileDialogType.value === '图片' ? '查看图片' : '查看附件')

function openFileDialog(list: string[], type: '图片' | '附件') {
  fileDialogList.value = list
  fileDialogType.value = type
  fileDialogVisible.value = true
}

const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}
const resetQuery = () => {
  queryParams.content = ''
  queryParams.creator = undefined
  queryParams.type = undefined
  queryParams.ownerUserId = undefined
  queryParams.pageNo = 1
  queryParams.pageSize = 10
  handleQuery()
}

onMounted(async () => {
  // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
    queryParams.bizType = props.bizType
    queryParams.bizId = props.bizId
    getList()
})
</script>

<style lang="scss" scoped>
// 时间线样式参考 OperateLogV2
:deep(.el-timeline)  {
  margin: 10px 0 0 30px;
}
:deep(.el-timeline-item__wrapper) {
  position: relative;
  top: 0;
}
:deep(.el-timeline-item__timestamp) {
  position: static !important;
  display: block;
  margin-bottom: 4px;
  color: #999;
  font-size: 13px;
  left: unset;
  top: unset;
  text-align: left;
}
:deep(.el-timeline-right-content) {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 30px;
  padding: 10px;
  background-color: #fff;
  border-radius: 4px;
  margin-bottom: 8px;
  position: relative;
}

.followup-img-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.followup-file-list {
  margin-top: 5px;
}
.followup-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 5px;
}
.follow-row {
  margin-bottom: 5px;
  color: #333;
  font-size: 14px;
}
.dot-node-style {
  position: absolute;
  left: 0px;
  display: flex;
  width: 20px;
  height: 20px;
  font-size: 10px;
  color: #fff;
  border-radius: 50%;
  justify-content: center;
  align-items: center;
}
.meta-label {
  margin-right: 4px;
  font-weight: bold;
}
.followup-delete-btn {
  color: #f56c6c !important;
  font-weight: bold;
  font-size: 14px;
  transition: background 0.2s, color 0.2s;
  border: none;
  background: #fef0f0;
  border-radius: 4px;
  padding: 2px 10px;
  margin: 10px 0 0 0;
  &:hover {
    background: #fef0f0;
    color: #c0392b !important;
  }
  .icon {
    font-size: 15px;
    vertical-align: middle;
  }
}

.followup-action-btns {
  position: absolute;
  top: 10px;
  right: 16px;
  display: flex;
  gap: 8px;
  z-index: 2;
}
.followup-action-btn {
  font-weight: bold;
  font-size: 14px;
  border: none;
  background: transparent;
  border-radius: 4px;
  padding: 2px 10px;
  transition: background 0.2s, color 0.2s;
  box-shadow: none;
  &.edit {
    color: #409eff !important;
    &:hover {
      color: #337ecc !important;
      background: #ecf5ff;
    }
  }
  &.delete {
    color: #f56c6c !important;
    &:hover {
      color: #c0392b !important;
      background: #fef0f0;
    }
  }
  .icon {
    font-size: 15px;
    vertical-align: middle;
  }

}
</style>
