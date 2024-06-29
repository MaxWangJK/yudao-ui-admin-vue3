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
      <el-form-item label="项目编号" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-150px"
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
      <el-form-item label="项目负责人" prop="projectLeader" label-width="90">
        <el-input
          v-model="queryParams.projectLeader"
          placeholder="请输入项目负责人"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="变更年度" prop="year">
        <el-date-picker
          v-model="queryParams.year"
          placeholder="请选择变更年度"
          type="year"
          value-format="YYYY"
          clearable
          @keyup.enter="handleQuery"
          class="!w-150px"
        />
      </el-form-item>
<!--      <el-form-item label="变更类型" prop="changeType">
        <el-select
          v-model="queryParams.changeType"
          placeholder="请选择变更类型"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.CHANGE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>-->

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
        <el-button type="primary" plain @click="handleInsert">
          <Icon icon="ep:plus" class="mr-5px" /> 新增1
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
<!--      <el-table-column label="主键Id" align="center" prop="id" />
      <el-table-column label="任务书Id" align="center" prop="contractId" />-->
      <el-table-column type="selection" width="30"/>
      <el-table-column label="序号" align="center" width="80" type="index"/>
      <el-table-column label="项目编号" align="center" width="100" prop="projectCode" />
      <el-table-column label="项目名称" align="center" width="240" prop="projectName" />
      <el-table-column label="项目负责人" align="center" width="100" prop="projectLeader" />
      <el-table-column label="牵头单位" align="center" width="200" prop="undertakingUnitName" />
<!--      <el-table-column label="项目负责人Id" align="center" prop="projectLeaderId" />-->
      <el-table-column label="变更年度" align="center" width="100" prop="year" />
      <el-table-column label="变更类型" align="center" width="150" prop="changeType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CHANGE_TYPE" :value="scope.row.changeType" />
        </template>
      </el-table-column>
<!--      <el-table-column label="主管部门ID" align="center" prop="competentDeptId" />-->
      <el-table-column label="主管部门" align="center" width="150" prop="competentDeptName" />
<!--      <el-table-column label="主管工程师ID" align="center" prop="managerId" />-->
      <el-table-column label="主管工程师" align="center" width="150" prop="managerName" />
<!--      <el-table-column label="维护单位名称" align="center" prop="maintenanceUnitName" />
      <el-table-column label="维护单位ID" align="center" prop="maintenanceUnitId" />-->
<!--      <el-table-column label="牵头单位ID" align="center" prop="undertakingUnitId" />-->
      <el-table-column label="审核单位" align="center" width="150" prop="reviewUnitName" />
<!--      <el-table-column label="审核单位ID" align="center" prop="reviewUnitId" />-->
      <el-table-column label="状态" align="center" width="100" prop="state" />

      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" fixed="right" width="150">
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

  <Dialog title="选择任务书" v-model="dialogVisible">
    <ContentWrap>
      <el-table v-loading="loading1" :data="list1" :stripe="true" :show-overflow-tooltip="true" highlight-current-row>
        <el-table-column align="center" width="65">
          <template #default="scope">
            <el-checkbox :label="scope.row.id" v-model="currentRowValue" @change="handleCurrentChange(scope.row)">
              &nbsp;
            </el-checkbox>
          </template>
        </el-table-column>
        <el-table-column label="项目编号" align="center" prop="projectCode" />
        <el-table-column label="项目名称" align="center" prop="projectName" />
        <el-table-column label="项目负责人" align="center" prop="projectLeaderName" />
        <el-table-column label="审核状态" align="center" prop="state" />
      </el-table>
      <Pagination :total="total1" v-model:page="queryParams1.pageNo" v-model:limit="queryParams1.pageSize"
                  @pagination="getList1" />
    </ContentWrap>
    <template #footer>
      <el-button :disabled="!currentRow" type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>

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
const dialogVisible = ref(false) // 弹窗的是否展示
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<MainVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数

const loading1 = ref(true) // 列表的加载中
const list1 = ref<MainVO[]>([]) // 在研任务书列表的数据
const total1 = ref(0) // 列表的总页数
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
  changeType: undefined,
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

/** 选中行 */
const currentRowValue = ref(undefined) // 选中行的 value
const currentRow = ref(undefined) // 选中行
const handleCurrentChange = (row) => {
  currentRow.value = row.id
}
const queryParams1 = reactive({
  pageNo: 1,
  pageSize: 10,
  projectName: undefined,
  projectLeader: undefined,
  projectCode: undefined,
  technicalField: undefined,
  year: undefined,
})
const submitForm = async () => {
  try {
    await MainApi.generateChange({ ids: currentRow.value })
    message.success("生成成功")
  } finally {
    // 关闭弹窗
    currentRow.value = undefined
    currentRowValue.value = undefined
    dialogVisible.value = false
  }
}
/** 查询在研合同*/
const handleInsert = async () => {
  currentRowValue.value = undefined
  dialogVisible.value = true
  getList1()
}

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

const getList1 = async () => {
  loading1.value = true
  try {
    const data = await MainApi.getListPage(queryParams1)
    list1.value = data.list
    total1.value = data.total
  } finally {
    loading1.value = false
  }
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
