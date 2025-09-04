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
      <el-form-item label="项目名称" prop="projectId">
        <el-select
          v-model="queryParams.projectId"
          class="!w-240px"
          placeholder="请选择项目名称"
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in projectList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="统计月份" prop="statMonth">
        <el-date-picker
          v-model="queryParams.statMonth"
          type="month"
          placeholder="选择月"
          :value-format="'YYYYMM'"
          clearable
          @keyup.enter="handleQuery"
          class="!w-120px"
        />
      </el-form-item>
      <el-form-item label="单枪充电量" prop="perGunCharging" label-width="90px">
        <el-input-number
          v-model="queryParams.perGunCharging[0]"
          :precision="2"
          class="!w-90px mr-8px"
          :controls="false"
          placeholder="最小值"
        />
        <span style="margin: 0 8px;">-</span>
        <el-input-number
          v-model="queryParams.perGunCharging[1]"
          :precision="2"
          class="!w-90px"
          :controls="false"
          placeholder="最大值"
        />
      </el-form-item>
      <el-form-item label="单枪服务费" prop="perGunProfit" label-width="90px">
        <el-input-number
          v-model="queryParams.perGunProfit[0]"
          :precision="2"
          class="!w-90px mr-8px"
          :controls="false"
          placeholder="最小值"
        />
        <span style="margin: 0 8px;">-</span>
        <el-input-number
          v-model="queryParams.perGunProfit[1]"
          :precision="2"
          class="!w-90px"
          :controls="false"
          placeholder="最大值"
        />
      </el-form-item>
      <el-form-item label="度电服务费" prop="electricityServiceFee" label-width="90px">
        <el-input-number
          v-model="queryParams.electricityServiceFee[0]"
          :precision="2"
          class="!w-90px mr-8px"
          :controls="false"
          placeholder="最小值"
        />
        <span style="margin: 0 8px;">-</span>
        <el-input-number
          v-model="queryParams.electricityServiceFee[1]"
          :precision="2"
          class="!w-90px"
          :controls="false"
          placeholder="最大值"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['crm:project-monthly-stat:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:project-monthly-stat:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
        <el-button plain type="warning" @click="openSummaryDialog">
          <Icon class="mr-5px" icon="ep:view" />
          历史轴
        </el-button>
        <el-button plain type="primary" @click="openCompareDialog">
          <Icon class="mr-5px" icon="ep:rank" />
          场站PK
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table 
      v-loading="loading" 
      :data="list" 
      :stripe="true" 
      :show-overflow-tooltip="true"
      @sort-change="handleSortChange"
      >
      {{ SCOPE.row }}
      <el-table-column label="项目名称" align="center" prop="name" fixed="left" min-width="200px"/>
      <el-table-column label="枪数" align="center" prop="estimatedPiles" width="100px"/>
      <el-table-column label="统计月份" align="center" prop="statMonth" sortable="custom" width="160px"/>
      <el-table-column label="总充电量（度）" align="center" prop="chargingQuantity" sortable="custom"  width="160px"/>
      <el-table-column label="总营收（元）" align="center" prop="totalIncome" sortable="custom" width="160px"/>
      <el-table-column label="总电费（元）" align="center" prop="totalElectricityCost" sortable="custom" width="160px"/>
      <el-table-column label="总服务费（元）" align="center" prop="grossProfit" sortable="custom" width="160px"/>
      <el-table-column label="毛利率(%)" align="center" prop="grossProfitRate" sortable="custom" width="160px"/>
      <el-table-column label="单枪充电量（度）" align="center" prop="perGunCharging" sortable="custom" width="160px"/>
      <el-table-column label="单枪服务费（元）" align="center" prop="perGunProfit" sortable="custom" width="160px"/>
      <el-table-column label="度电服务费（元）" align="center" prop="electricityServiceFee" sortable="custom" width="160px"/>
      <el-table-column label="操作" align="center" fixed="right" min-width="120px">
        <template #default="scope">
          <!-- {{ scope.row }} -->
          <el-button
            link
            type="success"
            @click="syncData(scope.row)"
            v-hasPermi="['crm:project-monthly-stat:update']"
          >
            同步
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:project-monthly-stat:delete']"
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
  <ProjectMonthlyStatForm ref="formRef" @success="getList" />
  <Dialog v-model="summaryDialogVisible" title="项目月度汇总图" width="80%" destroy-on-close>
    <ProjectMonthlyChart />
  </Dialog>
  <Dialog v-model="compareDialogVisible" title="场站PK对比图" width="80%" destroy-on-close>
    <ProjectCompareChart />
  </Dialog>
</template>

<script setup lang="ts">
import download from '@/utils/download'
import * as ProjectMonthlyStatApi from '@/api/crm/project/monthly'
import * as ProjectApi from '@/api/crm/project'
import ProjectMonthlyStatForm from './ProjectMonthlyStatForm.vue'
import ProjectMonthlyChart from '../component/ProjectMonthlyChart.vue'
import ProjectCompareChart from '../component/ProjectCompareChart.vue'

const compareDialogVisible = ref(false)
const openCompareDialog = () => {
  compareDialogVisible.value = true
}
const summaryDialogVisible = ref(false)
const openSummaryDialog = () => {
  summaryDialogVisible.value = true
}

/** 项目月度统计 列表 */
defineOptions({ name: 'ProjectMonthlyStat' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProjectMonthlyStatApi.ProjectMonthlyStatVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectId: undefined,
  statMonth: undefined,
  perGunCharging: [],
  perGunProfit:  [],
  electricityServiceFee:  [],
  sortingFields: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const projectList = ref() // 项目列表

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const params = queryParams as unknown as ProjectMonthlyStatApi.ProjectMonthlyStatVO
    const data = await ProjectMonthlyStatApi.getProjectMonthlyStatPage(params)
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
    await ProjectMonthlyStatApi.deleteProjectMonthlyStat(id)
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
    const data = await ProjectMonthlyStatApi.exportProjectMonthlyStat(queryParams)
    download.excel(data, '项目月度统计.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 同步数据操作 */
const syncData = async (row: ProjectMonthlyStatApi.ProjectMonthlyStatVO) => {
  try {
    // 同步的二次确认
    await message.confirm('是否确认同步数据？')
    // 发起同步
    await ProjectMonthlyStatApi.syncProjectMonthlyStat(row)
    message.success(t('同步成功'))
    // 刷新列表
    await getList()
  } catch {
  }
}

const handleSortChange = ({ prop, order }) => {
  // 只允许单列排序，清空原有排序
  if (!prop || !order) {
    queryParams.sortingFields = [];
  } else {
    queryParams.sortingFields = [{
      field: prop,
      order: order === 'ascending' ? 'asc' : 'desc'
    }];
  }
  queryParams.pageNo = 1;
  getList();
}

/** 初始化 **/
onMounted(async () => {
  
  await getList()
  // 获取项目列表
  projectList.value = await ProjectApi.getProjectSimpleList()
})
</script>