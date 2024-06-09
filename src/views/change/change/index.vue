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
      <el-form-item label="任务书Id" prop="contractId">
        <el-input
          v-model="queryParams.contractId"
          placeholder="请输入任务书Id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目负责人" prop="projectLeader">
        <el-input
          v-model="queryParams.projectLeader"
          placeholder="请输入项目负责人"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目负责人Id" prop="projectLeaderId">
        <el-input
          v-model="queryParams.projectLeaderId"
          placeholder="请输入项目负责人Id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目编号" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="变更年度" prop="year">
        <el-input
          v-model="queryParams.year"
          placeholder="请输入变更年度"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="变更类型;1:延长期限；2:调整经费；3:调整负责人；4:调整设备；5:其他" prop="chengeType">
        <el-select
          v-model="queryParams.chengeType"
          placeholder="请选择变更类型;1:延长期限；2:调整经费；3:调整负责人；4:调整设备；5:其他"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.CHENGE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="主管部门ID" prop="competentDeptId">
        <el-input
          v-model="queryParams.competentDeptId"
          placeholder="请输入主管部门ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="主管部门" prop="competentDeptName">
        <el-input
          v-model="queryParams.competentDeptName"
          placeholder="请输入主管部门"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="主管工程师ID" prop="managerId">
        <el-input
          v-model="queryParams.managerId"
          placeholder="请输入主管工程师ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="主管工程师" prop="managerName">
        <el-input
          v-model="queryParams.managerName"
          placeholder="请输入主管工程师"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="维护单位名称" prop="maintenanceUnitName">
        <el-input
          v-model="queryParams.maintenanceUnitName"
          placeholder="请输入维护单位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="维护单位ID" prop="maintenanceUnitId">
        <el-input
          v-model="queryParams.maintenanceUnitId"
          placeholder="请输入维护单位ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="承担单位名称" prop="undertakingUnitName">
        <el-input
          v-model="queryParams.undertakingUnitName"
          placeholder="请输入承担单位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="承担单位ID" prop="undertakingUnitId">
        <el-input
          v-model="queryParams.undertakingUnitId"
          placeholder="请输入承担单位ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="审核单位名称" prop="reviewUnitName">
        <el-input
          v-model="queryParams.reviewUnitName"
          placeholder="请输入审核单位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="审核单位ID" prop="reviewUnitId">
        <el-input
          v-model="queryParams.reviewUnitId"
          placeholder="请输入审核单位ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-input
          v-model="queryParams.state"
          placeholder="请输入状态"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="乐观锁" prop="revision">
        <el-input
          v-model="queryParams.revision"
          placeholder="请输入乐观锁"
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
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['change:main:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['change:main:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="主键Id" align="center" prop="id" />
      <el-table-column label="任务书Id" align="center" prop="contractId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="项目负责人" align="center" prop="projectLeader" />
      <el-table-column label="项目负责人Id" align="center" prop="projectLeaderId" />
      <el-table-column label="项目编号" align="center" prop="projectCode" />
      <el-table-column label="变更前" align="center" prop="bfChange" />
      <el-table-column label="变更后" align="center" prop="afChange" />
      <el-table-column label="详细原因及具体举措" align="center" prop="detailReasons" />
      <el-table-column label="变更年度" align="center" prop="year" />
      <el-table-column label="变更类型;1:延长期限；2:调整经费；3:调整负责人；4:调整设备；5:其他" align="center" prop="chengeType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CHENGE_TYPE" :value="scope.row.chengeType" />
        </template>
      </el-table-column>
      <el-table-column label="主管部门ID" align="center" prop="competentDeptId" />
      <el-table-column label="主管部门" align="center" prop="competentDeptName" />
      <el-table-column label="主管工程师ID" align="center" prop="managerId" />
      <el-table-column label="主管工程师" align="center" prop="managerName" />
      <el-table-column label="维护单位名称" align="center" prop="maintenanceUnitName" />
      <el-table-column label="维护单位ID" align="center" prop="maintenanceUnitId" />
      <el-table-column label="承担单位名称" align="center" prop="undertakingUnitName" />
      <el-table-column label="承担单位ID" align="center" prop="undertakingUnitId" />
      <el-table-column label="审核单位名称" align="center" prop="reviewUnitName" />
      <el-table-column label="审核单位ID" align="center" prop="reviewUnitId" />
      <el-table-column label="状态" align="center" prop="state" />
      <el-table-column label="乐观锁" align="center" prop="revision" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['change:main:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['change:main:delete']"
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
  <MainForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { MainApi, MainVO } from '@/api/change/change'
import MainForm from './MainForm.vue'

/** 变更申请 列表 */
defineOptions({ name: 'ChangeMain' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<MainVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  contractId: undefined,
  projectName: undefined,
  projectLeader: undefined,
  projectLeaderId: undefined,
  projectCode: undefined,
  bfChange: undefined,
  afChange: undefined,
  detailReasons: undefined,
  year: undefined,
  chengeType: undefined,
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  maintenanceUnitId: undefined,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  reviewUnitName: undefined,
  reviewUnitId: undefined,
  state: undefined,
  revision: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await MainApi.getMainPage(queryParams)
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
    await MainApi.deleteMain(id)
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
    const data = await MainApi.exportMain(queryParams)
    download.excel(data, '变更申请.xls')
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