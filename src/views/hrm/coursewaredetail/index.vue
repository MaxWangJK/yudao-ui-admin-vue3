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
      <el-form-item label="课件ID，关联courseware表" prop="coursewareId">
        <el-input
          v-model="queryParams.coursewareId"
          placeholder="请输入课件ID，关联courseware表"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="题目" prop="question">
        <el-input
          v-model="queryParams.question"
          placeholder="请输入题目"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="题目类型（选择、填空、论述）" prop="questionType">
        <el-select
          v-model="queryParams.questionType"
          placeholder="请选择题目类型（选择、填空、论述）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_QUESTION_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="答案" prop="answer">
        <el-input
          v-model="queryParams.answer"
          placeholder="请输入答案"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="选择题选项A" prop="optionA">
        <el-input
          v-model="queryParams.optionA"
          placeholder="请输入选择题选项A"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="选择题选项B" prop="optionB">
        <el-input
          v-model="queryParams.optionB"
          placeholder="请输入选择题选项B"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="选择题选项C" prop="optionC">
        <el-input
          v-model="queryParams.optionC"
          placeholder="请输入选择题选项C"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="选择题选项D" prop="optionD">
        <el-input
          v-model="queryParams.optionD"
          placeholder="请输入选择题选项D"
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
          v-hasPermi="['hrm:courseware-detail:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:courseware-detail:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="课件ID，关联courseware表" align="center" prop="coursewareId" />
      <el-table-column label="题目" align="center" prop="question" />
      <el-table-column label="题目类型（选择、填空、论述）" align="center" prop="questionType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_QUESTION_TYPE" :value="scope.row.questionType" />
        </template>
      </el-table-column>
      <el-table-column label="答案" align="center" prop="answer" />
      <el-table-column label="选择题选项A" align="center" prop="optionA" />
      <el-table-column label="选择题选项B" align="center" prop="optionB" />
      <el-table-column label="选择题选项C" align="center" prop="optionC" />
      <el-table-column label="选择题选项D" align="center" prop="optionD" />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['hrm:courseware-detail:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:courseware-detail:delete']"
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
  <CoursewareDetailForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import download from '@/utils/download'
import { CoursewareDetailApi, CoursewareDetailVO } from '@/api/hrm/coursewaredetail'
import CoursewareDetailForm from './CoursewareDetailForm.vue'

/** 课件详情 列表 */
defineOptions({ name: 'CoursewareDetail' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<CoursewareDetailVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  coursewareId: undefined,
  question: undefined,
  questionType: undefined,
  answer: undefined,
  optionA: undefined,
  optionB: undefined,
  optionC: undefined,
  optionD: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CoursewareDetailApi.getCoursewareDetailPage(queryParams)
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
    await CoursewareDetailApi.deleteCoursewareDetail(id)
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
    const data = await CoursewareDetailApi.exportCoursewareDetail(queryParams)
    download.excel(data, '课件详情.xls')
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