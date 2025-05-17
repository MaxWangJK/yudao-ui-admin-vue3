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
      <el-form-item label="通知类型（公告、新闻、制度）" prop="annoType">
        <el-select
          v-model="queryParams.annoType"
          placeholder="请选择通知类型（公告、新闻、制度）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_ANNO_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="公告类别（公告：人事任免、放假通知、其他）" prop="publishType">
        <el-select
          v-model="queryParams.publishType"
          placeholder="请选择公告类别（公告：人事任免、放假通知、其他）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="署名" prop="publishName">
        <el-input
          v-model="queryParams.publishName"
          placeholder="请输入署名"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="附件" prop="attachment">
        <el-input
          v-model="queryParams.attachment"
          placeholder="请输入附件"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="发布模式（0=立即，1=定时）" prop="publishMode">
        <el-select
          v-model="queryParams.publishMode"
          placeholder="请选择发布模式（0=立即，1=定时）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_MODE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="计划发布时间. 立即发布时为空" prop="publishPlanTime">
        <el-date-picker
          v-model="queryParams.publishPlanTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="实际发布时间" prop="publishRealTime">
        <el-date-picker
          v-model="queryParams.publishRealTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="发布范围类型 1公司 2部门 3人员" prop="publishRangerType">
        <el-select
          v-model="queryParams.publishRangerType"
          placeholder="请选择发布范围类型 1公司 2部门 3人员"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_RANGER_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="发布范围选择" prop="publishRanger">
        <el-input
          v-model="queryParams.publishRanger"
          placeholder="请输入发布范围选择"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="发布状态。已发布 未发布" prop="publishStatus">
        <el-select
          v-model="queryParams.publishStatus"
          placeholder="请选择发布状态。已发布 未发布"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['hrm:announcement:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:announcement:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="唯一主键" align="center" prop="id" />
      <el-table-column label="通知类型（公告、新闻、制度）" align="center" prop="annoType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_ANNO_TYPE" :value="scope.row.annoType" />
        </template>
      </el-table-column>
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="内容" align="center" prop="content" />
      <el-table-column label="公告类别（公告：人事任免、放假通知、其他）" align="center" prop="publishType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_PUBLISH_TYPE" :value="scope.row.publishType" />
        </template>
      </el-table-column>
      <el-table-column label="署名" align="center" prop="publishName" />
      <el-table-column label="附件" align="center" prop="attachment" />
      <el-table-column label="发布模式（0=立即，1=定时）" align="center" prop="publishMode">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_PUBLISH_MODE" :value="scope.row.publishMode" />
        </template>
      </el-table-column>
      <el-table-column
        label="计划发布时间. 立即发布时为空"
        align="center"
        prop="publishPlanTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="实际发布时间"
        align="center"
        prop="publishRealTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="发布范围类型 1公司 2部门 3人员" align="center" prop="publishRangerType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_PUBLISH_RANGER_TYPE" :value="scope.row.publishRangerType" />
        </template>
      </el-table-column>
      <el-table-column label="发布范围选择" align="center" prop="publishRanger" />
      <el-table-column label="发布状态。已发布 未发布" align="center" prop="publishStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_PUBLISH_STATUS" :value="scope.row.publishStatus" />
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['hrm:announcement:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:announcement:delete']"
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

  <!-- 表单弹窗：添加/修改 -->
  <AnnouncementForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { AnnouncementApi, AnnouncementVO } from '@/api/hrm/announcement'
import AnnouncementForm from './AnnouncementForm.vue'

/** 通知表（公告、新闻、制度） 列表 */
defineOptions({ name: 'Announcement' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<AnnouncementVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  annoType: undefined,
  title: undefined,
  content: undefined,
  publishType: undefined,
  publishName: undefined,
  attachment: undefined,
  publishMode: undefined,
  publishPlanTime: [],
  publishRealTime: [],
  publishRangerType: undefined,
  publishRanger: undefined,
  publishStatus: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await AnnouncementApi.getAnnouncementPage(queryParams)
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
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await AnnouncementApi.deleteAnnouncement(id)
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
    const data = await AnnouncementApi.exportAnnouncement(queryParams)
    download.excel(data, '通知表（公告、新闻、制度）.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>