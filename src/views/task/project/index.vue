<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="90px"
    >
      
      <el-form-item label="项目名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目类型" prop="projectType">
        <el-select v-model="queryParams.projectType" clearable class="!w-240px" placeholder="请选择项目类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.TTS_PROJECT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目级别" prop="projectLevel">
        <el-select v-model="queryParams.projectLevel" clearable class="!w-240px" placeholder="请输入项目级别">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.TTS_PROJECT_LEVEL)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
      </el-form-item>
      
      <el-form-item label="项目负责人" prop="userId">
        <el-select
          v-model="queryParams.userId"
          placeholder="请选择项目负责人"
          filterable
          class="!w-240px"
          clearable
        >
          <el-option
            v-for="item in userOptions"
            :key="item.id"
            :label="item.nickname"
            :value="item.id"
          />
        </el-select>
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
      <el-form-item label="项目日期" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          class="!w-240px"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm()"
          v-hasPermi="['tts:project:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['tts:project:export']"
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
      <el-table-column label="项目编号" align="center" prop="projectCode" width="150" />
      <el-table-column label="项目名称" align="center" prop="name" />
      <el-table-column label="项目级别" align="center" prop="projectLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.TTS_PROJECT_LEVEL" :value="scope.row.projectLevel" />
        </template>
      </el-table-column>
      <el-table-column label="项目类型" align="center" prop="projectType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.TTS_PROJECT_TYPE" :value="scope.row.projectType" />
        </template>
      </el-table-column>
      <el-table-column label="项目负责人" align="center" prop="userId" width="120">
        <template #default="scope">
          {{getName(userOptions, scope.row.userId)}}
        </template>
      </el-table-column>
      <el-table-column label="项目开始日期" align="center" prop="startDate" width="170" />
      <el-table-column label="项目结束日期" align="center" prop="endDate" width="170" />
      <el-table-column label="项目附件" align="center" prop="attachment">
         <template #default="scope">
          <el-link
            v-if="scope.row.attachment"
            :underline="false"
            type="primary"
            @click="previewFile(scope.row.attachment)"
          >
            预览
          </el-link>
          <span v-else>无附件</span>
        </template>
      </el-table-column>
      <el-table-column label="立项奖金评估" align="center" prop="bonusEvaluation" width="120">
        <template #default="scope">
          {{scope.row.bonusEvaluation ? '是' : '否'}}
        </template>
      </el-table-column>
      <el-table-column label="立项奖金金额" align="center" prop="bonusAmount" width="120" />
      <el-table-column label="奖金发放日期" align="center" prop="bonusIssueDate" width="170" />
      <el-table-column label="项目背景" align="center" prop="background" />
      <el-table-column label="项目简介" align="center" prop="introduction" />
      <el-table-column label="项目预期成果" align="center" prop="expectation" width="120" />
      <el-table-column label="项目进度" align="center" prop="progress" />
      <el-table-column label="工作流编号" align="center" prop="processInstanceId" width="140" />
      <el-table-column label="审批状态" align="center" prop="auditStatus" width="110">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" />
        </template>
      </el-table-column>
      <el-table-column label="创建者" align="center" prop="creator" >
        <template #default="scope">
          {{getName(userOptions, scope.row.creator)}}
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="更新者" align="center" prop="updater">
        <template #default="scope">
          {{getName(userOptions, scope.row.updater)}}
        </template>
      </el-table-column>
      <el-table-column
        label="更新时间"
        align="center"
        prop="updateTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" fixed="right" width="190px">
        <template #default="scope">
          <div style="display:flex">
            <!-- <el-button
              link
              type="primary"
              @click="openFormEdit(scope.row)"
              v-if="scope.row.auditStatus === 2"
              v-hasPermi="['task:project:update']"
            >
              编辑
            </el-button> -->
            <el-button
             v-if="scope.row.auditStatus !== 0"
              link
              type="primary"
              @click="handleProcessDetail(scope.row)"
            >
              进度
            </el-button>
            <el-button
              link
              type="primary"
              @click="openFormDetail(scope.row)"
              
            >
              详情
            </el-button>
            <!-- <el-button
              link
              v-if="scope.row.auditStatus === 0"
              type="danger"
              @click="handleDelete(scope.row.id)"
              v-hasPermi="['task:project:delete']"
            >
              删除
            </el-button> -->
            <el-dropdown
              v-if="scope.row.auditStatus === 2"
              @command="(command) => handleCommand(command, scope.row)"
              v-hasPermi="[
                'tts:project:create',
                'tts:project:addUser',
                'tts:project:update'
              ]"
            >
              <el-button type="primary" link><Icon icon="ep:d-arrow-right" /> 更多</el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    command="openFormEdit"
                    v-if="checkPermi(['task:project:update']) && scope.row.auditStatus === 2"
                  >
                    编辑
                  </el-dropdown-item>
                  <el-dropdown-item
                    command="handleAddTask"
                    v-if="checkPermi(['task:project:create']) && scope.row.auditStatus === 2"
                  >
                    新增任务
                  </el-dropdown-item>
                  <el-dropdown-item
                    command="handleAddUser"
                    v-if="checkPermi(['task:project:addUser']) && scope.row.auditStatus === 2"
                  >
                    新增成员
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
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
  <ProjectTaskForm ref="taskRef" @success="getList" :userOptions="userOptions" />
  <ProjectBonusForm ref="bonusRef" @success="getList" :userOptions="userOptions" :id="projectId" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProjectApi, ProjectVO } from '@/api/task/project'
import ProjectTaskForm from './components/ProjectTaskForm.vue'
import ProjectBonusForm from './components/ProjectBonusForm.vue'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { checkPermi } from '@/utils/permission'
import * as UserApi from '@/api/system/user'

/** 项目管理 列表 */
defineOptions({ name: 'Project' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表
const projectId = ref('')
const loading = ref(true) // 列表的加载中
const list = ref<ProjectVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectCode: undefined,
  name: undefined,
  projectLevel: undefined,
  projectType: undefined,
  userId: undefined,
  attachment: undefined,
  bonusEvaluation: undefined,
  bonusAmount: undefined,
  bonusIssueDate: [],
  background: undefined,
  introduction: undefined,
  expectation: undefined,
  progress: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  creator: undefined,
  createTime: [],
  updater: undefined,
  updateTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 操作分发 */
const handleCommand = (command: string, row: UserApi.UserVO) => {
  switch (command) {
    case 'handleAddTask':
      handleAddTask(row)
      break
    case 'handleAddUser':
      openAddUserForm(row)
      break
    case 'openFormEdit':
      openFormEdit(row)
      break
    case 'handleDelete':
      handleDelete(row.id)
      break
    default:
      break
  }
}

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectApi.getProjectPage(queryParams)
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
const router = useRouter() // 路由
const formRef = ref()
const openForm = (row) => {
  // formRef.value.open(type, id)
  router.push({ name: 'ProProAdd' })
}
// 编辑
const openFormEdit =  (row: Object) => {
  router.push({ name: 'ProProEdit', query: { id: row.id} })
}
const openFormDetail = (row: Object) => {
  router.push({ name: 'ProProDetail', query: { id: row.id} })
}

/** 查看审批 */
const handleProcessDetail = (row) => {
  router.push({ name: 'BpmProcessInstanceDetail', query: { id: row.processInstanceId } })
}
const bonusRef = ref()
const taskRef = ref()

const openAddUserForm = (row) => {
  projectId.value = row.id
  bonusRef.value.open(row)
}

//预览
const previewFile = (fileUrls) => {
  // // 假设 fileUrls 是一个字符串，包含文件的完整 URL
  if (!fileUrls) {
    message.error('没有附件');
    return;
  }

  // 检查文件类型
  const fileExtension = fileUrls.split('.').pop().toLowerCase();
  router.push({
    name: 'FileTemplatePreview',
    query: {
      src: encodeURIComponent(fileUrls),
      type: fileExtension
    }
  })
};

const handleAddTask = (row) => {
  row.type = 'create'
  taskRef.value.open(row)
}
/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ProjectApi.deleteProject(id)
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
    const data = await ProjectApi.exportProject(queryParams)
    download.excel(data, '项目管理.xls')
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
   // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
  getList()
})
onActivated(()=>{
  getList()
})
</script>