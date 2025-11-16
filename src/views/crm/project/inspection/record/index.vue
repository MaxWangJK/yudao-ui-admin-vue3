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
      <el-form-item label="巡检日期" prop="inspectionDate">
        <el-date-picker
          v-model="queryParams.inspectionDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="巡检人" prop="inspector">
        <el-select
          v-model="queryParams.inspector"
          placeholder="请选择巡检人"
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
      <el-form-item label="结论" prop="overallStatus">
        <el-select
          v-model="queryParams.overallStatus"
          placeholder="请选择结论"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_OVERALL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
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
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_STATUS)"
            :key="dict.value"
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
          v-hasPermi="['crm:project-inspection-record:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:project-inspection-record:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="项目名称" align="center" prop="projectId">
        <template #default="scope">
          {{ getProjectName(scope.row.projectId) }}
        </template>
      </el-table-column>
      <el-table-column
        label="巡检日期"
        align="center"
        prop="inspectionDate"
        :formatter="dateFormatter2"
        width="120"
      />
      <el-table-column label="巡检人" align="center" prop="inspector">
        <template #default="scope">
          {{ getUserName(scope.row.inspector) }}
        </template>
      </el-table-column>
      <!-- <el-table-column label="备注" align="center" prop="remark" /> -->
      <el-table-column label="状态" align="center" prop="status">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="结论" align="center" prop="overallStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_OVERALL_STATUS" :value="scope.row.overallStatus" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            v-if="canShowUploadButton(scope.row)"
            link
            type="success"
            @click="handleUpload(scope.row)"
          >
            填报
          </el-button>
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:project-inspection-record:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:project-inspection-record:delete']"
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
  <ProjectInspectionRecordForm ref="formRef" @success="getList" />
  <!-- 填报表单弹窗 -->
  <ProjectInspectionRecordUploadForm ref="uploadFormRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter2 } from '@/utils/formatTime'
import download from '@/utils/download'
import * as ProjectInspectionRecordApi from '@/api/crm/project/inspection/record'
import * as ProjectInspectionConfigApi from '@/api/crm/project/inspection'
import * as ProjectInspectionDataApi from '@/api/crm/project/inspection/data'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'
import { useUserStore } from '@/store/modules/user'
import ProjectInspectionRecordForm from './ProjectInspectionRecordForm.vue'
import ProjectInspectionRecordUploadForm from './ProjectInspectionRecordUploadForm.vue'

/** 巡检记录 列表 */
defineOptions({ name: 'CrmProjectInspectionRecord' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProjectInspectionRecordApi.ProjectInspectionRecordVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectId: undefined,
  inspectionDate: [],
  inspector: undefined,
  overallStatus: undefined,
  status: undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const projectList = ref<ProjectApi.ProjectVO[]>([]) // 项目列表
const userList = ref<UserApi.UserVO[]>([]) // 用户列表
const userStore = useUserStore() // 用户store
const uploadFormRef = ref() // 填报表单Ref

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectInspectionRecordApi.getProjectInspectionRecordPage(queryParams)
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
    await ProjectInspectionRecordApi.deleteProjectInspectionRecord(id)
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
    const data = await ProjectInspectionRecordApi.exportProjectInspectionRecord(queryParams)
    download.excel(data, '巡检记录.xls')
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
  // 处理类型不匹配问题：inspector可能是字符串，需要转换为数字进行比较
  const userIdNum = typeof userId === 'string' ? Number(userId) : userId
  // 避免NaN的情况
  if (isNaN(userIdNum as number)) return String(userId)
  const user = userList.value.find(item => item.id === userIdNum)
  return user?.nickname || String(userId)
}

/** 判断是否为管理员（有所有权限或超级管理员角色） */
const isAdmin = () => {
  const allPermission = '*:*:*'
  const superAdminRole = 'super_admin'
  const permissions = userStore.permissions
  const roles = userStore.roles || []
  
  // 检查是否有所有权限
  if (permissions && permissions.has(allPermission)) {
    return true
  }
  
  // 检查是否为超级管理员
  if (roles.includes(superAdminRole)) {
    return true
  }
  
  return false
}

/** 判断是否可以看到填报按钮 */
const canShowUploadButton = (row: ProjectInspectionRecordApi.ProjectInspectionRecordVO) => {
  // 1. 只有未填报（status != 2）才显示
  if (row.status === 2) {
    return false
  }
  
  // 2. 只有巡检人或者管理员才能看到
  const inspectorIdNum = typeof row.inspector === 'string' ? Number(row.inspector) : row.inspector
  const currentUserId = userStore.user.id
  
  // 是巡检人
  if (currentUserId === inspectorIdNum) {
    return true
  }
  
  // 是管理员
  if (isAdmin()) {
    return true
  }
  
  return false
}

/** 填报按钮操作 */
const handleUpload = async (row: ProjectInspectionRecordApi.ProjectInspectionRecordVO) => {
  try {
    // 根据项目ID和巡检人ID查询配置，获取configType列表
    const inspectorIdNum = typeof row.inspector === 'string' ? Number(row.inspector) : row.inspector
    const configParams = {
      projectId: row.projectId,
      responsiblePersonId: inspectorIdNum,
      status: 0, // 只查询启用状态的配置
      pageNo: 1,
      pageSize: 99, // 获取所有配置
    }
    const configData = await ProjectInspectionConfigApi.getProjectInspectionConfigPage(configParams)
    
    if (!configData.list || configData.list.length === 0) {
      message.warning('该巡检人没有配置巡检项目')
      return
    }
    
    // 提取所有configType（去重）
    const configTypes = Array.from(
      new Set(
        configData.list
          .map((config: ProjectInspectionConfigApi.ProjectInspectionConfigVO) => config.configType)
          .filter((type: number | undefined) => type !== undefined)
      )
    ) as number[]
    
    if (configTypes.length === 0) {
      message.warning('该巡检人没有配置巡检类型')
      return
    }
    
    // 根据configType查询巡检内容
    const inspectionDataList = await ProjectInspectionDataApi.getProjectInspectionDataList(configTypes)
    
    if (!inspectionDataList || inspectionDataList.length === 0) {
      message.warning('没有找到对应的巡检内容')
      return
    }
    
    // 打开填报表单
    uploadFormRef.value.open(row, inspectionDataList)
  } catch (error) {
    console.error('获取巡检配置失败:', error)
    message.error('获取巡检配置失败，请稍后重试')
  }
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