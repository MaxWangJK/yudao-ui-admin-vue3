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
      <el-form-item label="项目" prop="projectId">
        <el-select
          v-model="queryParams.projectId"
          clearable
          filterable
          @keyup.enter="handleQuery"
          class="!w-240px"
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.id"
            :label="item.name"
            :value="item.id ?? ''"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="缴存日期" prop="date">
        <el-date-picker
          v-model="queryParams.date"
          value-format="YYYY-MM-DD"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="投资人/代管人"  prop="userId" label-width="120px">
        <el-select
          v-model="queryParams.userId"
          filterable
          clearable
          placeholder="请选择投资人/代管人"
          class="!w-220px"
        >
          <el-option
            v-for="user in userOptions"
            :key="user.id"
            :label="user.nickname"
            :value="user.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="投资金额" prop="investmentAmount">
        <el-input
          v-model="queryParams.investmentAmount"
          placeholder="请输入投资金额"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
          type="number"
        />
      </el-form-item>
      <el-form-item label="缴存金额" prop="saveAmount">
        <el-input
          v-model="queryParams.saveAmount"
          placeholder="请输入缴存金额"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
          type="number"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['crm:project-transaction-detail:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:project-transaction-detail:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true" show-summary :summary-method="getSummaries">
      <el-table-column label="缴存日期" align="center" prop="date" fixed="left" width="300px">
        <template #default="scope">
          {{ scope.row.date ? formatDate(scope.row.date, 'YYYY-MM-DD') : '' }}
        </template>
      </el-table-column>
      <el-table-column label="投资人/代管人" align="center" prop="userName"  />
      <el-table-column label="项目名称" align="center" prop="projectName"  min-width="260px"/>
      <el-table-column label="投资款/分红" align="center" prop="investmentAmount"  />
      <el-table-column label="缴存/支取" align="center" prop="saveAmount"  />
      <el-table-column label="相差数" align="center" prop="diff"  />
      <el-table-column label="待还投资额" align="center" prop="remainAmount"  />
      <el-table-column label="操作" align="center" fixed="right" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:project-transaction-detail:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:project-transaction-detail:delete']"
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
      @pagination="getData"
    />
  </ContentWrap>

  

  <!-- 表单弹窗：添加/修改 -->
  <ProjectTransactionDetailForm ref="formRef" @success="getData" />
</template>

<script setup lang="ts">
import download from '@/utils/download'
import { formatDate } from '@/utils/formatTime'
import * as  ProjectTransactionDetailApi from '@/api/crm/project/transaction'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'
import ProjectTransactionDetailForm from './ProjectTransactionDetailForm.vue'
import { get } from 'http'

/** CRM项目往来明细 列表 */
defineOptions({ name: 'CrmProjectTransactionDetail' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProjectTransactionDetailApi.ProjectTransactionDetailVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectId: undefined,
  date: [],
  userId: undefined,
  investmentAmount: undefined,
  saveAmount: undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const projectOptions = ref<ProjectApi.ProjectVO[]>([])
const userOptions = ref<any[]>([])
// 合计数据
const totalInvestmentAmount = ref(0)
const totalSaveAmount = ref(0)
const totalDiff = ref(0)

const getData = async () => {
  getList()
  getTotal()
};

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectTransactionDetailApi.getProjectTransactionDetailPage(queryParams)
    list.value = data.list.map(item => ({
      ...item,
      diff: (Number(item.saveAmount) || 0) - (Number(item.investmentAmount) || 0)
    }))
    total.value = data.total
  } finally {
    loading.value = false
  }
}
/** 查询列表 */
const getTotal = async () => {
  loading.value = true
  try {
    const data = await ProjectTransactionDetailApi.getProjectTransactionDetailTotal(queryParams)
    totalInvestmentAmount.value = data.totalInvestmentAmount || 0
    totalSaveAmount.value = data.totalSaveAmount || 0
    totalDiff.value = (data.totalSaveAmount || 0) - (data.totalInvestmentAmount || 0)
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getData()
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
    await ProjectTransactionDetailApi.deleteProjectTransactionDetail(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getData()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await ProjectTransactionDetailApi.exportProjectTransactionDetail(queryParams)
    download.excel(data, '往来明细.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

// 合计行方法
const getSummaries = (param: any) => {
  const sums: any[] = [];
  // 列顺序与表格一致
  sums[0] = '合计'; // 缴存日期
  sums[1] = '-';
  sums[2] = '-';
  sums[3] = totalInvestmentAmount.value;
  sums[4] = totalSaveAmount.value;
  sums[5] = totalDiff.value;
  sums[6] = '';
  return sums;
}

/** 初始化 **/
onMounted(async () => {
  await getData()
  // 获取项目列表
  projectOptions.value = await ProjectApi.getProjectSimpleList();
  // 获取用户列表
  userOptions.value = await UserApi.getSimpleUserList()
})
</script>