<!-- 某个记录的跟进记录列表，目前主要用于 CRM 客户、商机等详情界面 -->
<template>
  <!-- 操作栏 -->
  <el-row class="mb-10px" justify="end">
    <el-button @click="openForm">
      <Icon class="mr-5px" icon="ep:edit" />
      写跟进
    </el-button>
  </el-row>
  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :show-overflow-tooltip="true" :stripe="true">
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="创建时间"
        prop="createTime"
        width="180px"
      />
      <el-table-column align="center" label="跟进人" prop="creatorName" />
      <el-table-column align="center" label="跟进类型" prop="type">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_FOLLOW_UP_TYPE" :value="scope.row.type" />
        </template>
      </el-table-column>
      <el-table-column align="center" label="跟进内容" prop="content" />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="下次联系时间"
        prop="nextTime"
        width="180px"
      />
      <el-table-column
        align="center"
        label="关联联系人"
        prop="contactIds"
        v-if="bizType === BizTypeEnum.CRM_CUSTOMER"
      >
        <template #default="scope">
          <el-link
            v-for="contact in scope.row.contacts"
            :key="`key-${contact.id}`"
            :underline="false"
            type="primary"
            @click="openContactDetail(contact.id)"
            class="ml-5px"
          >
            {{ contact.name }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" label="图片/附件">
        <template #default="scope">
          <el-button link type="primary" v-if="scope.row.picUrls && scope.row.picUrls.length" @click="openFileDialog(scope.row.picUrls, '图片')">查看图片</el-button>
          <el-button link type="primary" v-if="scope.row.fileUrls && scope.row.fileUrls.length" @click="openFileDialog(scope.row.fileUrls, '附件')">查看附件</el-button>
        </template>
      </el-table-column>
      <el-table-column align="center" label="操作">
        <template #default="scope">
          <el-button link type="danger" @click="handleDelete(scope.row.id)"> 删除 </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      v-model:limit="queryParams.pageSize"
      v-model:page="queryParams.pageNo"
      :total="total"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <FollowUpRecordForm ref="formRef" @success="getList" />

  <!-- 文件查看弹窗 -->
  <el-dialog v-model="fileDialogVisible" :title="fileDialogTitle" width="600px">
    <div v-if="fileDialogType === '图片'">
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">
        <el-image v-for="url in fileDialogList" :key="url" :src="url" style="width: 120px; height: 120px; object-fit: contain; border: 1px solid #eee; border-radius: 4px;" :preview-src-list="fileDialogList" />
      </div>
    </div>
    <div v-else>
      <el-link v-for="url in fileDialogList" :key="url" :href="url" target="_blank" type="primary" style="display: block; margin-bottom: 8px;">{{ url.substring(url.lastIndexOf('/')+1) }}</el-link>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import { dateFormatter } from '@/utils/formatTime'
import { DICT_TYPE } from '@/utils/dict'
import { FollowUpRecordApi, FollowUpRecordVO } from '@/api/crm/followup'
import FollowUpRecordForm from './FollowUpRecordForm.vue'
import { BizTypeEnum } from '@/api/crm/permission'

/** 跟进记录列表 */
defineOptions({ name: 'FollowUpRecord' })
const props = defineProps<{
  bizType: number
  bizId: number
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
  bizId: 0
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
const openForm = () => {
  formRef.value?.open(props.bizType, props.bizId)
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

/** 打开联系人详情 */
const { push } = useRouter()
const openContactDetail = (id: number) => {
  push({ name: 'CrmContactDetail', params: { id } })
}

/** 打开商机详情 */
const openBusinessDetail = (id: number) => {
  push({ name: 'CrmBusinessDetail', params: { id } })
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

watch(
  () => props.bizId,
  () => {
    queryParams.bizType = props.bizType
    queryParams.bizId = props.bizId
    getList()
  }
)
</script>
