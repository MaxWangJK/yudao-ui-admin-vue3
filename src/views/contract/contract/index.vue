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
      <el-form-item label="合同编号" prop="code">
        <el-input
          v-model="queryParams.code"
          placeholder="请输入合同编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="任务名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入任务名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="所属技术领域" prop="technicalField">
        <el-select
          v-model="queryParams.technicalField"
          placeholder="请选择所属技术领域"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.TECHNICAL_FIELD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="计划类型名称" prop="planName">
        <el-select
          v-model="queryParams.planName"
          placeholder="请选择计划类型名称"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.PLAN_ID)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="年度" prop="year">
        <el-input
          v-model="queryParams.year"
          placeholder="请输入年度"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="负责人姓名" prop="director">
        <el-input
          v-model="queryParams.director"
          placeholder="请输入负责人姓名"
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
      <el-form-item label="承担单位名称" prop="undertakingUnitName">
        <el-input
          v-model="queryParams.undertakingUnitName"
          placeholder="请输入承担单位名称"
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
      <el-form-item label="状态" prop="state">
        <el-input
          v-model="queryParams.state"
          placeholder="请输入状态"
          clearable
          @keyup.enter="handleQuery"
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
          v-hasPermi="['contract:main:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['contract:main:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="合同编号" align="center" prop="code" />
      <el-table-column label="任务名称" align="center" prop="name" />
      <el-table-column label="所属技术领域" align="center" prop="technicalField">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.TECHNICAL_FIELD" :value="scope.row.technicalField" />
        </template>
      </el-table-column>
      <el-table-column label="计划类型Id" align="center" prop="planId" />
      <el-table-column label="计划类型名称" align="center" prop="planName">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.PLAN_ID" :value="scope.row.planName" />
        </template>
      </el-table-column>
      <el-table-column label="年度" align="center" prop="year" />
      <el-table-column label="开始时间" align="center" prop="beginDate" />
      <el-table-column label="结束时间" align="center" prop="endDate" />
      <el-table-column label="负责人Id" align="center" prop="directorId" />
      <el-table-column label="负责人姓名" align="center" prop="director" />
      <el-table-column label="负责人性别" align="center" prop="gender" />
      <el-table-column label="年龄" align="center" prop="age" />
      <el-table-column label="学历" align="center" prop="education">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.EDUCATION" :value="scope.row.education" />
        </template>
      </el-table-column>
      <el-table-column label="所学专业" align="center" prop="major">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.MAJOR" :value="scope.row.major" />
        </template>
      </el-table-column>
      <el-table-column label="从事专业" align="center" prop="engagMajor">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.MAJOR" :value="scope.row.engagMajor" />
        </template>
      </el-table-column>
      <el-table-column label="职务（职称）" align="center" prop="position" />
      <el-table-column label="电话" align="center" prop="phoneNo" />
      <el-table-column label="邮箱" align="center" prop="email" />
      <el-table-column label="传真" align="center" prop="fax" />
      <el-table-column label="邮编" align="center" prop="postalCode" />
      <el-table-column label="通讯地址" align="center" prop="address" />
      <el-table-column label="主要业绩" align="center" prop="achievement" />
      <el-table-column label="主管部门ID" align="center" prop="competentDeptId" />
      <el-table-column label="主管部门" align="center" prop="competentDeptName" />
      <el-table-column label="主管工程师ID" align="center" prop="managerId" />
      <el-table-column label="主管工程师" align="center" prop="managerName" />
      <el-table-column label="维护单位名称" align="center" prop="maintenanceUnitName" />
      <el-table-column label="承担单位名称" align="center" prop="undertakingUnitName" />
      <el-table-column label="审核单位名称" align="center" prop="reviewUnitName" />
      <el-table-column label="状态" align="center" prop="state" />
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
            v-hasPermi="['contract:main:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['contract:main:delete']"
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
import { MainApi, MainVO } from '@/api/contract/contract'
import MainForm from './MainForm.vue'

/** 合同（任务书）信息主 列表 */
defineOptions({ name: 'ContractMain' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<MainVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  code: undefined,
  name: undefined,
  technicalField: undefined,
  planName: undefined,
  year: undefined,
  director: undefined,
  competentDeptName: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  undertakingUnitName: undefined,
  reviewUnitName: undefined,
  state: undefined,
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
    download.excel(data, '合同（任务书）信息主.xls')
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
