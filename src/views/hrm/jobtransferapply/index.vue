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
      <el-form-item label="员工档案ID" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入员工档案ID"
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
      <el-form-item label="调岗类型" prop="applyType">
        <el-select
          v-model="queryParams.applyType"
          placeholder="请选择调岗类型"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_APPLY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="调岗原因" prop="applyReason">
        <el-select
          v-model="queryParams.applyReason"
          placeholder="请选择调岗原因"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_APPLY_REASON)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="调动前部门" prop="beforeDeptId">
        <el-input
          v-model="queryParams.beforeDeptId"
          placeholder="请输入调动前部门"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动前职级" prop="beforePostLevel">
        <el-input
          v-model="queryParams.beforePostLevel"
          placeholder="请输入调动前职级"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动前档级" prop="beforeGradeLevel">
        <el-input
          v-model="queryParams.beforeGradeLevel"
          placeholder="请输入调动前档级"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动前薪资" prop="beforeSalary">
        <el-input
          v-model="queryParams.beforeSalary"
          placeholder="请输入调动前薪资"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动前岗位" prop="beforePostId">
        <el-input
          v-model="queryParams.beforePostId"
          placeholder="请输入调动前岗位"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="申请说明" prop="applyInfo">
        <el-input
          v-model="queryParams.applyInfo"
          placeholder="请输入申请说明"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动后部门" prop="afterDeptId">
        <el-input
          v-model="queryParams.afterDeptId"
          placeholder="请输入调动后部门"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动后薪资" prop="afterSalary">
        <el-input
          v-model="queryParams.afterSalary"
          placeholder="请输入调动后薪资"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动后职级" prop="afterPostLevel">
        <el-input
          v-model="queryParams.afterPostLevel"
          placeholder="请输入调动后职级"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动前档级" prop="afterGradeLevel">
        <el-input
          v-model="queryParams.afterGradeLevel"
          placeholder="请输入调动前档级"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动后岗位" prop="afterPostId">
        <el-input
          v-model="queryParams.afterPostId"
          placeholder="请输入调动后岗位"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="调动后岗位名称" prop="afterPostName">
        <el-input
          v-model="queryParams.afterPostName"
          placeholder="请输入调动后岗位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="生效日期" prop="effectiverDate">
        <el-date-picker
          v-model="queryParams.effectiverDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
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
          v-hasPermi="['hrm:job-transfer-apply:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:job-transfer-apply:export']"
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
      <el-table-column label="员工档案ID" align="center" prop="userId" />
      <el-table-column label="工作流编号" align="center" prop="processInstanceId" />
      <el-table-column label="审批状态" align="center" prop="auditStatus" />
      <el-table-column label="调岗类型" align="center" prop="applyType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_APPLY_TYPE" :value="scope.row.applyType" />
        </template>
      </el-table-column>
      <el-table-column label="调岗原因" align="center" prop="applyReason">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_APPLY_REASON" :value="scope.row.applyReason" />
        </template>
      </el-table-column>
      <el-table-column label="调动前部门" align="center" prop="beforeDeptId" />
      <el-table-column label="调动前职级" align="center" prop="beforePostLevel" />
      <el-table-column label="调动前档级" align="center" prop="beforeGradeLevel" />
      <el-table-column label="调动前薪资" align="center" prop="beforeSalary" />
      <el-table-column label="调动前岗位" align="center" prop="beforePostId" />
      <el-table-column label="申请说明" align="center" prop="applyInfo" />
      <el-table-column label="调动后部门" align="center" prop="afterDeptId" />
      <el-table-column label="调动后薪资" align="center" prop="afterSalary" />
      <el-table-column label="调动后职级" align="center" prop="afterPostLevel" />
      <el-table-column label="调动前档级" align="center" prop="afterGradeLevel" />
      <el-table-column label="调动后岗位" align="center" prop="afterPostId" />
      <el-table-column label="调动后岗位名称" align="center" prop="afterPostName" />
      <el-table-column label="生效日期" align="center" prop="effectiverDate" />
      <el-table-column label="附件" align="center" prop="attachment" />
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
            v-hasPermi="['hrm:job-transfer-apply:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:job-transfer-apply:delete']"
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
  <JobTransferApplyForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { JobTransferApplyApi, JobTransferApplyVO } from '@/api/hrm/jobtransferapply'
import JobTransferApplyForm from './JobTransferApplyForm.vue'

/** 调岗申请 列表 */
defineOptions({ name: 'JobTransferApply' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<JobTransferApplyVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  userId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  applyType: undefined,
  applyReason: undefined,
  beforeDeptId: undefined,
  beforePostLevel: undefined,
  beforeGradeLevel: undefined,
  beforeSalary: undefined,
  beforePostId: undefined,
  applyInfo: undefined,
  afterDeptId: undefined,
  afterSalary: undefined,
  afterPostLevel: undefined,
  afterGradeLevel: undefined,
  afterPostId: undefined,
  afterPostName: undefined,
  effectiverDate: [],
  attachment: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await JobTransferApplyApi.getJobTransferApplyPage(queryParams)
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
    await JobTransferApplyApi.deleteJobTransferApply(id)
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
    const data = await JobTransferApplyApi.exportJobTransferApply(queryParams)
    download.excel(data, '调岗申请.xls')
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