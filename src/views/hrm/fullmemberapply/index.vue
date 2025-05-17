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
      <el-form-item label="员工档案ID（关联hrm_user_infor）" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入员工档案ID（关联hrm_user_infor）"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input
          v-model="queryParams.processInstanceId"
          placeholder="请输入工作流编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-select
          v-model="queryParams.auditStatus"
          placeholder="请选择审批状态"
          clearable
          class="!w-240px"
        >
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="转正日期" prop="confirmationDate">
        <el-date-picker
          v-model="queryParams.confirmationDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="是否转正（1：是，0：否）" prop="isConfirmed">
        <el-select
          v-model="queryParams.isConfirmed"
          placeholder="请选择是否转正（1：是，0：否）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="申请日期" prop="applicationDate">
        <el-date-picker
          v-model="queryParams.applicationDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="转正申请说明" prop="applicationNote">
        <el-input
          v-model="queryParams.applicationNote"
          placeholder="请输入转正申请说明"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="工作业绩评分" prop="workPerformanceScore">
        <el-input
          v-model="queryParams.workPerformanceScore"
          placeholder="请输入工作业绩评分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="出勤情况评分" prop="attendanceScore">
        <el-input
          v-model="queryParams.attendanceScore"
          placeholder="请输入出勤情况评分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="团队协作评分" prop="teamworkScore">
        <el-input
          v-model="queryParams.teamworkScore"
          placeholder="请输入团队协作评分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="能力表现评分" prop="abilityPerformanceScore">
        <el-input
          v-model="queryParams.abilityPerformanceScore"
          placeholder="请输入能力表现评分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="本人签字" prop="eSignature">
        <el-input
          v-model="queryParams.eSignature"
          placeholder="请输入本人签字"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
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
          v-hasPermi="['hrm:full-member-apply:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:full-member-apply:export']"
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
      <el-table-column label="员工档案ID（关联hrm_user_infor）" align="center" prop="userId" />
      <el-table-column label="工作流编号" align="center" prop="processInstanceId" />
      <el-table-column label="审批状态" align="center" prop="auditStatus" />
      <el-table-column label="转正日期" align="center" prop="confirmationDate" />
      <el-table-column label="是否转正（1：是，0：否）" align="center" prop="isConfirmed">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.isConfirmed" />
        </template>
      </el-table-column>
      <el-table-column label="申请日期" align="center" prop="applicationDate" />
      <el-table-column label="转正申请说明" align="center" prop="applicationNote" />
      <el-table-column label="工作业绩评分" align="center" prop="workPerformanceScore" />
      <el-table-column label="出勤情况评分" align="center" prop="attendanceScore" />
      <el-table-column label="团队协作评分" align="center" prop="teamworkScore" />
      <el-table-column label="能力表现评分" align="center" prop="abilityPerformanceScore" />
      <el-table-column label="本人签字" align="center" prop="eSignature" />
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
            v-hasPermi="['hrm:full-member-apply:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:full-member-apply:delete']"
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
  <FullMemberApplyForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { FullMemberApplyApi, FullMemberApplyVO } from '@/api/hrm/fullmemberapply'
import FullMemberApplyForm from './FullMemberApplyForm.vue'

/** 转正申请 列表 */
defineOptions({ name: 'FullMemberApply' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<FullMemberApplyVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  userId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  confirmationDate: [],
  isConfirmed: undefined,
  applicationDate: [],
  applicationNote: undefined,
  workPerformanceScore: undefined,
  attendanceScore: undefined,
  teamworkScore: undefined,
  abilityPerformanceScore: undefined,
  eSignature: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await FullMemberApplyApi.getFullMemberApplyPage(queryParams)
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
    await FullMemberApplyApi.deleteFullMemberApply(id)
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
    const data = await FullMemberApplyApi.exportFullMemberApply(queryParams)
    download.excel(data, '转正申请.xls')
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