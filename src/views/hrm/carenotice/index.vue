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
      <el-form-item label="关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等" prop="careType">
        <el-select
          v-model="queryParams.careType"
          placeholder="请选择关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_CARA_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知主题" prop="noticeTitle">
        <el-input
          v-model="queryParams.noticeTitle"
          placeholder="请输入通知主题"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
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
      <el-form-item label="发送时间方式（字典）：前一天、当天、后一天" prop="releaseMethod">
        <el-select
          v-model="queryParams.releaseMethod"
          placeholder="请选择发送时间方式（字典）：前一天、当天、后一天"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELEASE_METHOD)"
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
      <el-form-item label="发布时间" prop="releaseTime">
        <el-date-picker
          v-model="queryParams.releaseTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="发布日期/节日日期" prop="releaseDate">
        <el-date-picker
          v-model="queryParams.releaseDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="通知方式（字典）：邮件、短信、系统通知" prop="noticeMethod">
        <el-select
          v-model="queryParams.noticeMethod"
          placeholder="请选择通知方式（字典）：邮件、短信、系统通知"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_NOTICE_METHOD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="入职关怀日期类型" prop="employmentDateType">
        <el-select
          v-model="queryParams.employmentDateType"
          placeholder="请选择入职关怀日期类型"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOYMENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="入职关怀发送通知" prop="employmentNoticeType">
        <el-select
          v-model="queryParams.employmentNoticeType"
          placeholder="请选择入职关怀发送通知"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOYMENT_NOTICE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="自定义通知类型" prop="diyType">
        <el-select
          v-model="queryParams.diyType"
          placeholder="请选择自定义通知类型"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_DIY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="自定义事件名称" prop="diyEventType">
        <el-select
          v-model="queryParams.diyEventType"
          placeholder="请选择自定义事件名称"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_DIY_EVENT_TYPE)"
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
          v-hasPermi="['hrm:care-notice:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:care-notice:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="主键，自动递增" align="center" prop="id" />
      <el-table-column label="关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等" align="center" prop="careType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_CARA_TYPE" :value="scope.row.careType" />
        </template>
      </el-table-column>
      <el-table-column label="通知主题" align="center" prop="noticeTitle" />
      <el-table-column label="发布范围类型 1公司 2部门 3人员" align="center" prop="publishRangerType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_PUBLISH_RANGER_TYPE" :value="scope.row.publishRangerType" />
        </template>
      </el-table-column>
      <el-table-column label="发送时间方式（字典）：前一天、当天、后一天" align="center" prop="releaseMethod">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_RELEASE_METHOD" :value="scope.row.releaseMethod" />
        </template>
      </el-table-column>
      <el-table-column label="发布范围选择" align="center" prop="publishRanger" />
      <el-table-column label="发布时间" align="center" prop="releaseTime" />
      <el-table-column label="发布日期/节日日期" align="center" prop="releaseDate" />
      <el-table-column label="通知方式（字典）：邮件、短信、系统通知" align="center" prop="noticeMethod">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_NOTICE_METHOD" :value="scope.row.noticeMethod" />
        </template>
      </el-table-column>
      <el-table-column label="通知内容" align="center" prop="noticeContent" />
      <el-table-column label="入职关怀日期类型" align="center" prop="employmentDateType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_EMPLOYMENT_TYPE" :value="scope.row.employmentDateType" />
        </template>
      </el-table-column>
      <el-table-column label="入职关怀发送通知" align="center" prop="employmentNoticeType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_EMPLOYMENT_NOTICE_TYPE" :value="scope.row.employmentNoticeType" />
        </template>
      </el-table-column>
      <el-table-column label="自定义通知类型" align="center" prop="diyType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_DIY_TYPE" :value="scope.row.diyType" />
        </template>
      </el-table-column>
      <el-table-column label="自定义事件名称" align="center" prop="diyEventType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_DIY_EVENT_TYPE" :value="scope.row.diyEventType" />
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
            v-hasPermi="['hrm:care-notice:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:care-notice:delete']"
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
  <CareNoticeForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { CareNoticeApi, CareNoticeVO } from '@/api/hrm/carenotice'
import CareNoticeForm from './CareNoticeForm.vue'

/** 关怀通知 列表 */
defineOptions({ name: 'CareNotice' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<CareNoticeVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  careType: undefined,
  noticeTitle: undefined,
  publishRangerType: undefined,
  releaseMethod: undefined,
  publishRanger: undefined,
  releaseTime: [],
  releaseDate: [],
  noticeMethod: undefined,
  noticeContent: undefined,
  employmentDateType: undefined,
  employmentNoticeType: undefined,
  diyType: undefined,
  diyEventType: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CareNoticeApi.getCareNoticePage(queryParams)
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
    await CareNoticeApi.deleteCareNotice(id)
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
    const data = await CareNoticeApi.exportCareNotice(queryParams)
    download.excel(data, '关怀通知.xls')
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