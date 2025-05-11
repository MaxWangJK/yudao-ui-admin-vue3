<template>
  <el-row class="mb-10px" justify="end">
  
  <el-button
          @click="openForm"
          class="ml-5px"
        >
          <Icon class="mr-5px" icon="ep:edit" />
      写回访
        </el-button>
  </el-row>
  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="编号" align="center" prop="id" />
      <el-table-column label="数据编号" align="center" prop="customerId" />
      <el-table-column label="回访类型" align="center" prop="type" width="100">
      <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_FOLLOW_UP_TYPE" :value="scope.row.type" />
        </template>
      </el-table-column>

      <el-table-column label="回访日期" width="180px" :formatter="dateFormatter" align="center" prop="returnVisitDate" />
      <el-table-column label="回访内容" align="center" prop="content" />
      <el-table-column
        label="下次联系时间"
        align="center"
        prop="nextTime"
        :formatter="dateFormatter"
        width="180px" />
      <el-table-column label="图片" align="center" prop="picUrls">
        <template #default="scope">
          <el-link
            v-if="scope.row.picUrls"
            :underline="false"
            type="primary"
            @click="previewPic(scope.row.picUrls)"
          >
            预览
          </el-link>
          <span v-else>无附件</span>
        </template>
      </el-table-column>
      <el-table-column label="附件" align="center" prop="fileUrls">
        <template #default="scope">
          <el-link
            v-if="scope.row.fileUrls"
            :underline="false"
            type="primary"
            @click="previewFile(scope.row.fileUrls)"
          >
            预览
          </el-link>
          <span v-else>无附件</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="关联的联系人编号数组" align="center" prop="contactIds" /> -->
      <el-table-column label="创建者" align="center" prop="creator" >
        <template #default="scope">
          {{getName(userOptions, scope.row.creator)}}
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="更新者" align="center" prop="updater">
        <template #default="scope">
          {{getName(userOptions, scope.row.updater)}}
        </template>
      </el-table-column>
      <el-table-column
        label="更新时间"
        align="center"
        prop="updateTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" fixed="right" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
          >
            删除
          </el-button>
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
  </ContentWrap>
    <el-image-viewer
        v-if="show"
        :url-list="urlList"
        show-progress
        @close="show = false"
      />

  <!-- 表单弹窗：添加/修改 -->
  <ReturnVisitRecordForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import * as UserApi from '@/api/system/user'
import download from '@/utils/download'
import { ReturnVisitRecordApi, ReturnVisitRecordVO } from '@/api/crm/customer/returnvisitrecord'
import ReturnVisitRecordForm from './ReturnVisitRecordForm.vue'

/** CRM 回访记录 列表 */
defineOptions({ name: 'ReturnVisitRecord' })
const props = defineProps<{
  bizType: number
  bizId: number
}>()
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表
const show = ref(false)
const urlList = ref([])
const loading = ref(true) // 列表的加载中
const list = ref<ReturnVisitRecordVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  customerId: undefined,
  type: undefined,
  returnVisitDate: [],
  content: undefined,
  nextTime: [],
  picUrls: undefined,
  fileUrls: undefined,
  contactIds: undefined,
  creator: undefined,
  createTime: [],
  updater: undefined,
  updateTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    // queryParams.bizType = props.bizType
    queryParams.customerId = props.bizId
    const data = await ReturnVisitRecordApi.getReturnVisitRecordPage(queryParams)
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
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = () => {
  formRef.value.open(props.bizType, props.bizId)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ReturnVisitRecordApi.deleteReturnVisitRecord(id)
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
    const data = await ReturnVisitRecordApi.exportReturnVisitRecord(queryParams)
    download.excel(data, 'CRM 回访记录.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}
const router = useRouter() // 路由

const previewPic = (val) => {
  show.value = true
  urlList.value = val.split(',')
}

const previewFile = (fileUrls) => {
  
  
  // // 假设 fileUrls 是一个字符串，包含文件的完整 URL
  if (!fileUrls) {
    message.error('没有附件');
    return;
  }

  // 检查文件类型
  const fileExtension = fileUrls.split('.').pop().toLowerCase();
  router.push({
    name: 'FileTemplatePreview',
    query: {
      src: encodeURIComponent(fileUrls),
      type: fileExtension
    }
  })
};
const getName = (opt, val) => {
  const arr = opt.filter(v => v.id == val)
  return arr.length ? arr[0]['nickname'] : ''
}

/** 初始化 **/
onMounted(async() => {
  getList()
  // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
})
</script>