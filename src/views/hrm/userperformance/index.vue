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
      <el-form-item label="员工档案ID（关联 hrm_user_infor）" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入员工档案ID（关联 hrm_user_infor）"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="考核月份（格式：YYYY-MM）" prop="assessmentMonth">
        <el-input
          v-model="queryParams.assessmentMonth"
          placeholder="请输入考核月份（格式：YYYY-MM）"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="绩效等级" prop="performanceLevel">
        <el-select
          v-model="queryParams.performanceLevel"
          placeholder="请选择绩效等级"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PERFORMANCE_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="考核得分合计" prop="assessmentScoreTotal">
        <el-input
          v-model="queryParams.assessmentScoreTotal"
          placeholder="请输入考核得分合计"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="考勤得分" prop="attendanceScore">
        <el-input
          v-model="queryParams.attendanceScore"
          placeholder="请输入考勤得分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="业绩考核得分" prop="performanceAssessmentScore">
        <el-input
          v-model="queryParams.performanceAssessmentScore"
          placeholder="请输入业绩考核得分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="行为考核得分" prop="behaviorAssessmentScore">
        <el-input
          v-model="queryParams.behaviorAssessmentScore"
          placeholder="请输入行为考核得分"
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
          v-hasPermi="['hrm:user-performance:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:user-performance:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="唯一主键" align="center" prop="id" />
      <el-table-column label="员工档案ID（关联 hrm_user_infor）" align="center" prop="userId" />
      <el-table-column label="考核月份（格式：YYYY-MM）" align="center" prop="assessmentMonth" />
      <el-table-column label="绩效等级" align="center" prop="performanceLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_PERFORMANCE_LEVEL" :value="scope.row.performanceLevel" />
        </template>
      </el-table-column>
      <el-table-column label="考核得分合计" align="center" prop="assessmentScoreTotal" />
      <el-table-column label="考勤得分" align="center" prop="attendanceScore" />
      <el-table-column label="业绩考核得分" align="center" prop="performanceAssessmentScore" />
      <el-table-column label="行为考核得分" align="center" prop="behaviorAssessmentScore" />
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
            v-hasPermi="['hrm:user-performance:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:user-performance:delete']"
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
  <UserPerformanceForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { UserPerformanceApi, UserPerformanceVO } from '@/api/hrm/userperformance'
import UserPerformanceForm from './UserPerformanceForm.vue'

/** 员工绩效 列表 */
defineOptions({ name: 'UserPerformance' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<UserPerformanceVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  userId: undefined,
  assessmentMonth: undefined,
  performanceLevel: undefined,
  assessmentScoreTotal: undefined,
  attendanceScore: undefined,
  performanceAssessmentScore: undefined,
  behaviorAssessmentScore: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await UserPerformanceApi.getUserPerformancePage(queryParams)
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
    await UserPerformanceApi.deleteUserPerformance(id)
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
    const data = await UserPerformanceApi.exportUserPerformance(queryParams)
    download.excel(data, '员工绩效.xls')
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