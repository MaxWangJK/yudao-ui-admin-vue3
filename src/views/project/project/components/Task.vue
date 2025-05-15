<template>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" align="center" prop="id" />
      <el-table-column label="任务标题" align="center" prop="taskName" />
      <el-table-column label="任务编号" align="center" prop="taskNo" width="150" />
      <el-table-column label="任务进度" align="center" prop="taskProgress">
        <template #default="scope">
          {{Math.floor(scope.row.taskProgress * 100) +'%'}}
        </template>
      </el-table-column>
      <el-table-column label="任务状态" align="center" prop="taskStateName" />
      <el-table-column label="任务负责人" align="center" prop="userId">
        <template #default="scope">
          {{getName(userOptions, scope.row.userId)}}
        </template>
      </el-table-column>
      <!-- <el-table-column label="任务优先级" align="center" prop="taskLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.TTS_TASK_LEVEL" :value="scope.row.taskLevel" />
        </template>
      </el-table-column> -->
      <el-table-column label="开始日期" align="center" prop="startDate" />
      <el-table-column label="截止日期" align="center" prop="endDate" />
      <!-- <el-table-column label="任务附件" align="center" prop="attachment" />
      <el-table-column label="任务描述" align="center" prop="taskDescribe" />
      <el-table-column label="项目Id" align="center" prop="projectId" />
      <el-table-column label="工作流编号" align="center" prop="processInstanceId" />
      <el-table-column label="审批状态" align="center" prop="auditStatus" />
      <el-table-column label="创建者" align="center" prop="creator" /> -->
      <!-- <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="更新者" align="center" prop="updater" />
      <el-table-column
        label="更新时间"
        align="center"
        prop="updateTime"
        :formatter="dateFormatter"
        width="180px"
      /> -->
      <el-table-column label="操作" align="center" min-width="120px" v-if="!type">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['task:project-task:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['task:project-task:delete']"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-row justify="center" class="mt-3"  v-if="!type">
      <el-button @click="openForm('create')" round>+ 添加</el-button>
    </el-row>
    <!-- 分页 -->
    <!-- <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    /> -->
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <ProjectTaskForm ref="formRef" @success="getList" :userOptions="userOptions" :TaskOptions="TaskOptions" />
</template>

<script setup lang="ts">
import { DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProjectTaskApi, ProjectTaskVO } from '@/api/task/task'
import ProjectTaskForm from './ProjectTaskForm.vue'
import { ProjectBonusApi, ProjectBonusVO } from '@/api/task/bonus'
import * as UserApi from '@/api/system/user'

/** 任务 列表 */
defineOptions({ name: 'ProjectTask' })
import { propTypes } from '@/utils/propTypes'

const TaskOptions = ref<UserApi.UserVO[]>([]) // 用户列表
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const props = defineProps({
  id: propTypes.number.def(undefined),
  type: propTypes.number.def(undefined),
  userId: propTypes.number.def(undefined),
  name: propTypes.number.def(undefined),
  userOptions: propTypes.object.def([]),
})
const loading = ref(true) // 列表的加载中
const list = ref<ProjectTaskVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 999,
  taskName: undefined,
  userId: undefined,
  taskLevel: undefined,
  startDate: [],
  endDate: [],
  attachment: undefined,
  taskDescribe: undefined,
  taskProgress: undefined,
  projectId: undefined,
  taskState: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  creator: undefined,
  createTime: [],
  updater: undefined,
  updateTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    queryParams.projectId = props.id
    const data = await ProjectTaskApi.getProjectTaskPage(queryParams)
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
const openForm = (type: string, taskId?: number) => {
  console.log('%csrc/views/task/components/Task.vue:149 object', 'color: #007acc;', props.name, props.id, props.userId);
  let data = {
    name: props.name,
    id: props.id,
    userId: props.userId,
    type: type,
    taskId: taskId || '',
  }
  formRef.value.open(data)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ProjectTaskApi.deleteProjectTask(id)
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
    const data = await ProjectTaskApi.exportProjectTask(queryParams)
    download.excel(data, '任务.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

const getName = (opt, val) => {
  const arr = opt.filter(v => v.id == val)
  return arr.length ? arr[0]['nickname'] : ''
}

/** 初始化 **/
onMounted(async() => {
  const data = await ProjectBonusApi.getProjectBonusPage(queryParams)
  TaskOptions.value = data.list
  getList()
})
</script>