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
      <el-form-item label="关联项目ID" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请输入关联项目ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="结算周期(如:2023-Q1)" prop="settlementPeriod">
        <el-input
          v-model="queryParams.settlementPeriod"
          placeholder="请输入结算周期(如:2023-Q1)"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="结算日期" prop="settlementDate">
        <el-date-picker
          v-model="queryParams.settlementDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="实际营收" prop="actualRevenue">
        <el-input
          v-model="queryParams.actualRevenue"
          placeholder="请输入实际营收"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="政府补贴收入" prop="governmentSubsidy">
        <el-input
          v-model="queryParams.governmentSubsidy"
          placeholder="请输入政府补贴收入"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="其他项目收入" prop="otherIncome">
        <el-input
          v-model="queryParams.otherIncome"
          placeholder="请输入其他项目收入"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="总收入" prop="totalIncome">
        <el-input
          v-model="queryParams.totalIncome"
          placeholder="请输入总收入"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="收入备注" prop="incomeRemark">
        <el-input
          v-model="queryParams.incomeRemark"
          placeholder="请输入收入备注"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="电费成本" prop="electricityCost">
        <el-input
          v-model="queryParams.electricityCost"
          placeholder="请输入电费成本"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="场地租金" prop="venueRent">
        <el-input
          v-model="queryParams.venueRent"
          placeholder="请输入场地租金"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目押金" prop="venueDeposit">
        <el-input
          v-model="queryParams.venueDeposit"
          placeholder="请输入项目押金"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目推介费" prop="projectPromotion">
        <el-input
          v-model="queryParams.projectPromotion"
          placeholder="请输入项目推介费"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="设备更新购置费" prop="equipmentUpgrade">
        <el-input
          v-model="queryParams.equipmentUpgrade"
          placeholder="请输入设备更新购置费"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="管理费用" prop="managementCost">
        <el-input
          v-model="queryParams.managementCost"
          placeholder="请输入管理费用"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="税收" prop="taxCost">
        <el-input
          v-model="queryParams.taxCost"
          placeholder="请输入税收"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="总支出" prop="totalExpenses">
        <el-input
          v-model="queryParams.totalExpenses"
          placeholder="请输入总支出"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="净利润" prop="netProfit">
        <el-input
          v-model="queryParams.netProfit"
          placeholder="请输入净利润"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="支出备注" prop="expenseRemark">
        <el-input
          v-model="queryParams.expenseRemark"
          placeholder="请输入支出备注"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="结算状态" prop="settlementStatus">
        <el-select
          v-model="queryParams.settlementStatus"
          placeholder="请选择结算状态"
          clearable
          class="!w-240px"
        >
          <el-option label="请选择字典生成" value="" />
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
          v-hasPermi="['crm:project-settlement:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:project-settlement:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="结算记录ID" align="center" prop="id" />
      <el-table-column label="关联项目ID" align="center" prop="projectId" />
      <el-table-column label="结算周期(如:2023-Q1)" align="center" prop="settlementPeriod" />
      <el-table-column label="结算日期" align="center" prop="settlementDate" />
      <el-table-column label="实际营收" align="center" prop="actualRevenue" />
      <el-table-column label="政府补贴收入" align="center" prop="governmentSubsidy" />
      <el-table-column label="其他项目收入" align="center" prop="otherIncome" />
      <el-table-column label="总收入" align="center" prop="totalIncome" />
      <el-table-column label="收入备注" align="center" prop="incomeRemark" />
      <el-table-column label="电费成本" align="center" prop="electricityCost" />
      <el-table-column label="场地租金" align="center" prop="venueRent" />
      <el-table-column label="项目押金" align="center" prop="venueDeposit" />
      <el-table-column label="项目推介费" align="center" prop="projectPromotion" />
      <el-table-column label="设备更新购置费" align="center" prop="equipmentUpgrade" />
      <el-table-column label="管理费用" align="center" prop="managementCost" />
      <el-table-column label="税收" align="center" prop="taxCost" />
      <el-table-column label="总支出" align="center" prop="totalExpenses" />
      <el-table-column label="净利润" align="center" prop="netProfit" />
      <el-table-column label="支出备注" align="center" prop="expenseRemark" />
      <el-table-column label="结算状态" align="center" prop="settlementStatus" />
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
            v-hasPermi="['crm:project-settlement:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:project-settlement:delete']"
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
  <ProjectSettlementForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProjectSettlementApi, ProjectSettlementVO } from '@/api/crm/project'
import ProjectSettlementForm from './ProjectSettlementForm.vue'

/** 项目利润结算 列表 */
defineOptions({ name: 'CrmProjectSettlement' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProjectSettlementVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectId: undefined,
  settlementPeriod: undefined,
  settlementDate: [],
  actualRevenue: undefined,
  governmentSubsidy: undefined,
  otherIncome: undefined,
  totalIncome: undefined,
  incomeRemark: undefined,
  electricityCost: undefined,
  venueRent: undefined,
  venueDeposit: undefined,
  projectPromotion: undefined,
  equipmentUpgrade: undefined,
  managementCost: undefined,
  taxCost: undefined,
  totalExpenses: [],
  netProfit: undefined,
  expenseRemark: undefined,
  settlementStatus: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectSettlementApi.getProjectSettlementPage(queryParams)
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
    await ProjectSettlementApi.deleteProjectSettlement(id)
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
    const data = await ProjectSettlementApi.exportProjectSettlement(queryParams)
    download.excel(data, '项目利润结算.xls')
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