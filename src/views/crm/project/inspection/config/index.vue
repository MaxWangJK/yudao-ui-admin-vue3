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
          placeholder="请选择项目名称"
          clearable
          filterable
          @keyup.enter="handleQuery"
          class="!w-240px"
        >
          <el-option
            v-for="item in projectList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="配置类型" prop="configType">
        <el-select
          v-model="queryParams.configType"
          placeholder="请选择配置类型"
          clearable
          filterable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_CHECKPOINT)"
            :key="String(dict.value)"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="负责人" prop="responsiblePersonId">
        <el-select
          v-model="queryParams.responsiblePersonId"
          placeholder="请选择负责人"
          clearable
          filterable
          @keyup.enter="handleQuery"
          class="!w-240px"
        >
          <el-option
            v-for="item in userList"
            :key="item.id"
            :label="item.nickname"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择状态"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
            :key="String(dict.value)"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['crm:project-inspection-config:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:project-inspection-config:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="项目名称" align="center" min-width="300">
        <template #default="{ row }">
          {{ getProjectName(row.projectId) }}
        </template>
      </el-table-column>
      <el-table-column label="配置类型" align="center" prop="configType" min-width="120" >
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PROJECT_INSPECTION_CHECKPOINT" :value="scope.row.configType" />
        </template>
      </el-table-column>
      <el-table-column label="巡检频率" align="center" prop="frequency" min-width="350">
        <template #default="{ row }">
          {{ row.frequency ? cronToChinese(row.frequency) : '-' }}
        </template>
      </el-table-column>
      <el-table-column label="管理方" align="center" prop="managementParty" min-width="120">
        <template #default="{ row }">
          {{ row.managementParty || '-' }}
        </template>
      </el-table-column>
      <el-table-column label="联系人" align="center" prop="contactPerson" min-width="100">
        <template #default="{ row }">
          {{ row.contactPerson || '-' }}
        </template>
      </el-table-column>
      <el-table-column label="联系电话" align="center" prop="contactPhone" min-width="120">
        <template #default="{ row }">
          {{ row.contactPhone || '-' }}
        </template>
      </el-table-column>
      <el-table-column label="负责人" align="center" prop="responsiblePersonId" min-width="100">
        <template #default="{ row }">
          {{ getUserName(row.responsiblePersonId) }}
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status" min-width="80">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.COMMON_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:project-inspection-config:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:project-inspection-config:delete']"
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
  <ProjectInspectionConfigForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import download from '@/utils/download'
import { cronToChinese } from '@/utils/cron'
import * as ProjectInspectionConfigApi from '@/api/crm/project/inspection'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'
import ProjectInspectionConfigForm from './ProjectInspectionConfigForm.vue'

/** 项目巡检配置 列表 */
defineOptions({ name: 'CrmProjectInspectionConfig' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProjectInspectionConfigApi.ProjectInspectionConfigVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectId: undefined,
  responsiblePersonId: undefined,
  configType: undefined,
  status: undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const projectList = ref<ProjectApi.ProjectVO[]>([]) // 项目列表
const userList = ref<UserApi.UserVO[]>([]) // 用户列表

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectInspectionConfigApi.getProjectInspectionConfigPage(queryParams)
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
    await ProjectInspectionConfigApi.deleteProjectInspectionConfig(id)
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
    const data = await ProjectInspectionConfigApi.exportProjectInspectionConfig(queryParams)
    download.excel(data, '项目巡检配置.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 获取项目名称 */
const getProjectName = (projectId: number | undefined) => {
  if (!projectId) return ''
  const project = projectList.value.find(item => item.id === projectId)
  return project?.name || ''
}

/** 获取用户名称 */
const getUserName = (userId: number | string | undefined) => {
  if (!userId && userId !== 0) return ''
  // 处理类型不匹配问题：responsiblePersonId可能是字符串，需要转换为数字进行比较
  const userIdNum = typeof userId === 'string' ? Number(userId) : userId
  // 避免NaN的情况
  if (isNaN(userIdNum as number)) return String(userId)
  const user = userList.value.find(item => item.id === userIdNum)
  return user?.nickname || String(userId)
}

/** 初始化 **/
onMounted(async () => {
  // 先加载项目列表和用户列表
  projectList.value = await ProjectApi.getProjectSimpleList()
  userList.value = await UserApi.getSimpleUserList()
  // 再加载列表数据
  await getList()
})
</script>