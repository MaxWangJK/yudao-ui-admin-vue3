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
      <el-form-item label="需求类型：新增需求、替换需求、储备需求" prop="requestType">
        <el-select
          v-model="queryParams.requestType"
          placeholder="请选择需求类型：新增需求、替换需求、储备需求"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_REQUEST_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="所属部门" prop="requestDeptId">
        <el-input
          v-model="queryParams.requestDeptId"
          placeholder="请输入所属部门"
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
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_AUDIT_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="岗位id" prop="postId">
        <el-input
          v-model="queryParams.postId"
          placeholder="请输入岗位id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="需求岗位名称" prop="positionName">
        <el-input
          v-model="queryParams.positionName"
          placeholder="请输入需求岗位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="期望到岗日期" prop="expectedOnboard">
        <el-input
          v-model="queryParams.expectedOnboard"
          placeholder="请输入期望到岗日期"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="需求人数" prop="requestedCount">
        <el-input
          v-model="queryParams.requestedCount"
          placeholder="请输入需求人数"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="年龄范围，如：18-25，25-35，30-45" prop="ageRange">
        <el-input
          v-model="queryParams.ageRange"
          placeholder="请输入年龄范围，如：18-25，25-35，30-45"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="最低学历：1=高中，2=大专，3=本科，4=硕士，5=博士" prop="minEducation">
        <el-select
          v-model="queryParams.minEducation"
          placeholder="请选择最低学历：1=高中，2=大专，3=本科，4=硕士，5=博士"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EDUCATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="工作地点" prop="workLocation">
        <el-select
          v-model="queryParams.workLocation"
          placeholder="请选择工作地点"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_WORK_LOCATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="婚姻状况：未婚、已婚、离异、丧偶" prop="maritalStatus">
        <el-select
          v-model="queryParams.maritalStatus"
          placeholder="请选择婚姻状况：未婚、已婚、离异、丧偶"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MARITAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="从业经验" prop="experience">
        <el-input
          v-model="queryParams.experience"
          placeholder="请输入从业经验"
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
          v-hasPermi="['hrm:recruitment-request:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:recruitment-request:export']"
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
      <el-table-column label="需求类型：新增需求、替换需求、储备需求" align="center" prop="requestType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_REQUEST_TYPE" :value="scope.row.requestType" />
        </template>
      </el-table-column>
      <el-table-column label="所属部门" align="center" prop="requestDeptId" />
      <el-table-column label="工作流编号" align="center" prop="processInstanceId" />
      <el-table-column label="审批状态" align="center" prop="auditStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" />
        </template>
      </el-table-column>
      <el-table-column label="岗位id" align="center" prop="postId" />
      <el-table-column label="需求岗位名称" align="center" prop="positionName" />
      <el-table-column label="期望到岗日期" align="center" prop="expectedOnboard" />
      <el-table-column label="需求人数" align="center" prop="requestedCount" />
      <el-table-column label="年龄范围，如：18-25，25-35，30-45" align="center" prop="ageRange" />
      <el-table-column label="薪资（月），如：4k-7k，5k-8k，10k-15k" align="center" prop="monthlySalary" />
      <el-table-column label="最低学历：1=高中，2=大专，3=本科，4=硕士，5=博士" align="center" prop="minEducation">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_EDUCATION" :value="scope.row.minEducation" />
        </template>
      </el-table-column>
      <el-table-column label="工作地点" align="center" prop="workLocation">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_WORK_LOCATION" :value="scope.row.workLocation" />
        </template>
      </el-table-column>
      <el-table-column label="婚姻状况：未婚、已婚、离异、丧偶" align="center" prop="maritalStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_MARITAL_STATUS" :value="scope.row.maritalStatus" />
        </template>
      </el-table-column>
      <el-table-column label="从业经验" align="center" prop="experience" />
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
            v-hasPermi="['hrm:recruitment-request:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:recruitment-request:delete']"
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
  <RecruitmentRequestForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { RecruitmentRequestApi, RecruitmentRequestVO } from '@/api/hrm/recruitmentrequest'
import RecruitmentRequestForm from './RecruitmentRequestForm.vue'

/** 招聘需求申请 列表 */
defineOptions({ name: 'RecruitmentRequest' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<RecruitmentRequestVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  requestType: undefined,
  requestDeptId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  postId: undefined,
  positionName: undefined,
  expectedOnboard: undefined,
  requestedCount: undefined,
  ageRange: undefined,
  monthlySalary: undefined,
  minEducation: undefined,
  workLocation: undefined,
  maritalStatus: undefined,
  experience: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await RecruitmentRequestApi.getRecruitmentRequestPage(queryParams)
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
    await RecruitmentRequestApi.deleteRecruitmentRequest(id)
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
    const data = await RecruitmentRequestApi.exportRecruitmentRequest(queryParams)
    download.excel(data, '招聘需求申请.xls')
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