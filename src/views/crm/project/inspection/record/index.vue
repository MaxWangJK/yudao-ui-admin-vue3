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

  <!-- 标签页 -->
  <ContentWrap>
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <!-- 时间轴页面 -->
      <el-tab-pane label="时间轴" name="timeline">
        <div v-loading="loading" class="timeline-container">
          <el-timeline v-if="list.length > 0">
            <el-timeline-item
              v-for="item in list"
              :key="item.id"
              :timestamp="formatDateForTimeline(item.updateTime)"
              placement="top"
              :color="getTimelineColor(item.status)"
            >
              <el-card 
                :class="['timeline-card', getCardStatusClass(item.overallStatus)]" 
                shadow="hover"
              >
                <div class="card-header">
                  <div class="card-title">
                    <span class="project-name">{{ getProjectName(item.projectId) }}</span>
                  </div>
                </div>
                <div class="card-content">
                  <div class="card-info">
                    <div class="info-item">
                      <span class="info-label">巡检人：</span>
                      <span class="info-value">{{ getUserName(item.inspector) }}</span>
                    </div>
                    <div v-if="item.inspectionDate" class="info-item">
                      <span class="info-label">计划完成时间：</span>
                      <span class="info-value">{{ formatDateForDisplay(item.inspectionDate) }}</span>
                    </div>
                    <div class="card-actions">
                      <!-- <el-button
                        v-if="canShowUploadButton(item)"
                        link
                        type="success"
                        size="small"
                        @click="handleUpload(item)"
                      >
                        填报
                      </el-button> -->
                      <el-button
                        link
                        type="primary"
                        size="small"
                        @click="openForm('update', item.id)"
                        v-hasPermi="['crm:project-inspection-record:update']"
                      >
                        编辑
                      </el-button>
                      <el-button
                        link
                        type="danger"
                        size="small"
                        @click="handleDelete(item.id)"
                        v-hasPermi="['crm:project-inspection-record:delete']"
                      >
                        删除
                      </el-button>
                    </div>
                  </div>
                  <div v-if="item.summary" class="card-summary">
                    <span class="summary-label">巡检内容：</span>
                    <div class="summary-content-wrapper">
                      <template v-if="getParsedSummary(item.summary)">
                        <div 
                          v-for="(groupData, configTypeName) in getParsedSummary(item.summary)" 
                          :key="configTypeName"
                          class="summary-group"
                        >
                          <div class="summary-group-title">{{ configTypeName }}</div>
                          <div 
                            v-for="field in groupData" 
                            :key="`${configTypeName}-${field.name}`"
                            class="summary-field"
                          >
                            <span class="field-name">{{ field.name }}：</span>
                            <span v-if="field.type === 6" class="field-value-image">
                              <img 
                                :src="getFileUrl(field.value)" 
                                @click="previewImage(field.value)"
                                class="inspection-thumbnail"
                                alt="巡检图片"
                              />
                            </span>
                            <a 
                              v-else-if="field.type === 7" 
                              :href="getFileUrl(field.value)" 
                              target="_blank"
                              class="field-value-file"
                            >
                              📎 {{ field.value.split('/').pop() }}
                            </a>
                            <span v-else class="field-value-text">{{ field.value }}</span>
                          </div>
                        </div>
                      </template>
                      <div v-else class="summary-text">{{ item.summary }}</div>
                    </div>
                  </div>
                  <div v-if="item.status || item.overallStatus" class="card-status">
                    <span class="status-label">状态：</span>
                    <dict-tag
                      v-if="item.status"
                      :type="DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_STATUS"
                      :value="item.status"
                    />
                    <span v-if="item.overallStatus" class="overall-status-label" style="margin-left: 16px;">巡检结论：</span>
                    <dict-tag
                      v-if="item.overallStatus"
                      :type="DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_OVERALL_STATUS"
                      :value="item.overallStatus"
                    />
                  </div>
                  <div v-if="item.remark" class="card-remark">
                    <span class="remark-label">备注：</span>
                    <span class="remark-content">{{ item.remark }}</span>
                  </div>
                </div>
              </el-card>
            </el-timeline-item>
          </el-timeline>
          <el-empty v-else description="暂无数据" />
          <!-- 分页 -->
          <div class="pagination-wrapper">
            <Pagination
              :total="total"
              v-model:page="queryParams.pageNo"
              v-model:limit="queryParams.pageSize"
              @pagination="getList"
            />
          </div>
        </div>
      </el-tab-pane>

      <!-- 已巡检表格页面 -->
      <el-tab-pane label="已巡检" name="table">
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
            :formatter="dateFormatter"
            width="180"
          />
          <el-table-column label="巡检人" align="center" prop="inspector">
            <template #default="scope">
              {{ getUserName(scope.row.inspector) }}
            </template>
          </el-table-column>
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
      </el-tab-pane>
      
      <!-- 逾期巡检表格页面 -->
      <el-tab-pane label="逾期巡检" name="tableOverdue">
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
            :formatter="dateFormatter"
            width="180"
          />
          <el-table-column label="巡检人" align="center" prop="inspector">
            <template #default="scope">
              {{ getUserName(scope.row.inspector) }}
            </template>
          </el-table-column>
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
      </el-tab-pane>
       <!-- 未巡检表格页面 -->
       <el-tab-pane label="未巡检" name="tableUninspected">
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
            :formatter="dateFormatter"
            width="180"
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
      </el-tab-pane>
    </el-tabs>
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <ProjectInspectionRecordForm ref="formRef" @success="getList" />
  <!-- 填报表单弹窗 -->
  <ProjectInspectionRecordUploadForm ref="uploadFormRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter, formatDate } from '@/utils/formatTime'
import download from '@/utils/download'
import * as ProjectInspectionRecordApi from '@/api/crm/project/inspection/record'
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
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const projectList = ref<ProjectApi.ProjectVO[]>([]) // 项目列表
const userList = ref<UserApi.UserVO[]>([]) // 用户列表
const userStore = useUserStore() // 用户store
const uploadFormRef = ref() // 填报表单Ref
const activeTab = ref('timeline') // 当前激活的标签页


/** 格式化日期显示 */
const formatDateForTimeline = (date: string | Date | undefined) => {
  if (!date) return ''
  return formatDate(new Date(date), 'YYYY-MM-DD HH:mm:ss')
}

/** 格式化日期显示（用于预计巡检日期等） */
const formatDateForDisplay = (date: string | Date | undefined) => {
  if (!date) return ''
  return formatDate(new Date(date), 'YYYY-MM-DD HH:mm:ss')
}

/** 根据状态获取时间线颜色 */
const getTimelineColor = (status: number | undefined) => {
  if (status === undefined) return '#409EFF'
  // 根据状态返回不同颜色
  // 可以根据实际的状态值调整颜色
  switch (status) {
    case 0:
      return '#909399' // 灰色 - 未开始
    case 1:
      return '#E6A23C' // 橙色 - 进行中
    case 2:
      return '#67C23A' // 绿色 - 已完成
    default:
      return '#409EFF' // 蓝色 - 默认
  }
}

/** 标签页切换处理 */
const handleTabChange = () => {
  // 切换标签页时，重置分页并重新加载数据
  queryParams.pageNo = 1
  getList()
}

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    // 根据当前标签页设置查询条件
    const params: any = { ...queryParams }
    
    if (activeTab.value === 'timeline'){
      // 时间轴标签页使用按更新时间分页的接口
      params.status = [2, 3]
      const data = await ProjectInspectionRecordApi.getProjectInspectionRecordPageByUpdateTime(params)
      list.value = data.list
      total.value = data.total
      return
    } else if (activeTab.value === 'table') {
      // 已巡检：status = 2（已填报）
      params.status = 2
    } else if (activeTab.value === 'tableOverdue') {
      // 逾期巡检：status = 3（逾期填报）
      params.status = 3
    } else if (activeTab.value === 'tableUninspected') {
      // 未巡检：status != 2 且 status != 3（未填报）
      // 尝试传递 statusNotIn 参数给后端，让后端过滤
      // 如果后端不支持，可以尝试传递可能的未巡检状态值 [0, 1]，或者移除该参数让后端返回所有数据
      // 注意：如果后端不支持排除查询，需要后端添加支持，否则分页总数会不准确
      params.statusNotIn = [2, 3]
      // 或者可以尝试：params.status = [0, 1] （如果知道未巡检的状态值）
    }
    
    const data = await ProjectInspectionRecordApi.getProjectInspectionRecordPage(params)
    
    // 如果后端支持 statusNotIn 或 status 数组，直接使用后端返回的数据
    if (activeTab.value === 'tableUninspected') {
      // 前端二次过滤确保数据正确（防止后端不支持 statusNotIn）
      const filteredList = data.list.filter(item => item.status !== 2 && item.status !== 3)
      list.value = filteredList
      
      // 检查后端是否已经过滤了数据
      // 如果过滤后列表长度等于原列表长度，说明后端已经过滤，使用后端返回的 total
      // 否则说明后端未过滤，需要重新计算 total（这种情况需要后端支持，否则无法准确计算）
      if (filteredList.length === data.list.length) {
        // 后端已经过滤，使用后端返回的 total
        total.value = data.total
      } else {
        // 后端未过滤，说明后端不支持 statusNotIn
        // 这种情况下无法准确计算 total，需要后端支持或者获取所有数据
        // 临时方案：使用原 total 减去当前页过滤掉的数量，但这不准确
        // 更好的方案是让后端支持 statusNotIn 参数
        total.value = Math.max(0, data.total - (data.list.length - filteredList.length))
      }
    } else {
      list.value = data.list
      total.value = data.total
    }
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
  if (row.status === 2 || row.status === 3) {
    return false
  }
  
  // 2. 检查巡检日期：只有巡检日期的年月日 <= 当前年月日才能填报
  if (row.inspectionDate) {
    const inspectionDate = new Date(row.inspectionDate)
    inspectionDate.setHours(0, 0, 0, 0)
    const currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)
    
    // 如果巡检日期是未来日期，不能填报
    if (inspectionDate > currentDate) {
      return false
    }
  }
  
  // 3. 只有巡检人或者管理员才能看到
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
  // 直接打开填报表单，组件内部会根据 row.configType 查询表单内容
  uploadFormRef.value.open(row)
}


/** 解析巡检内容数据 */
const parseSummaryData = (summary: string) => {
  if (!summary) return null
  try {
    // 先尝试直接解析
    let data: any = summary
    if (typeof summary === 'string') {
      // 尝试解析JSON（可能已经是JSON字符串）
      try {
        data = JSON.parse(summary)
        // 如果解析后还是字符串，说明是双重编码，再解析一次
        if (typeof data === 'string') {
          data = JSON.parse(data)
        }
      } catch (e) {
        // 如果解析失败，说明不是JSON格式，返回null
        return null
      }
    }
    
    // 检查是否是新的JSON格式（包含type字段的数组）
    if (typeof data === 'object' && !Array.isArray(data) && data !== null) {
      const result: Record<string, Array<{ name: string; value: any; type: number }>> = {}
      Object.keys(data).forEach((key) => {
        const value = data[key]
        // 检查是否是数组，且数组元素包含type字段
        if (Array.isArray(value) && value.length > 0) {
          // 检查第一个元素是否是对象且包含type字段
          const firstItem = value[0]
          if (typeof firstItem === 'object' && firstItem !== null && 'type' in firstItem && 'name' in firstItem) {
            result[key] = value
          }
        }
      })
      return Object.keys(result).length > 0 ? result : null
    }
    return null
  } catch (e) {
    console.error('解析巡检内容失败:', e, summary)
    return null
  }
}

/** 获取解析后的巡检内容（用于模板） */
const getParsedSummary = (summary: string) => {
  return parseSummaryData(summary)
}

/** 获取文件完整URL */
const getFileUrl = (url: string): string => {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }
  const baseURL = import.meta.env.VITE_BASE_URL || ''
  return baseURL ? `${baseURL}${url.startsWith('/') ? '' : '/'}${url}` : url
}

/** 预览图片 */
const previewImage = (imageUrl: string) => {
  window.open(getFileUrl(imageUrl), '_blank')
}

/** 根据巡检结论获取卡片状态class */
const getCardStatusClass = (overallStatus: number | undefined) => {
  if (overallStatus === 5) {
    return 'card-status-danger' // 红色背景
  } else if (overallStatus === 4) {
    return 'card-status-warning' // 黄色背景
  }
  return ''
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

<style lang="scss" scoped>
.timeline-container {
  padding: 20px 0;
  
  .timeline-card {
    margin-bottom: 20px;
    transition: all 0.3s;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    // 巡检结论为5时，红色背景提示
    &.card-status-danger {
      background-color: #fef0f0;
      border-left: 4px solid #f56c6c;
      
      &:hover {
        background-color: #fde2e2;
        box-shadow: 0 4px 12px rgba(245, 108, 108, 0.2);
      }
    }
    
    // 巡检结论为4时，黄色背景提示
    &.card-status-warning {
      background-color: #fdf6ec;
      border-left: 4px solid #e6a23c;
      
      &:hover {
        background-color: #faecd8;
        box-shadow: 0 4px 12px rgba(230, 162, 60, 0.2);
      }
    }
    
    .card-header {
      margin-bottom: 12px;
      
      .card-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        
        .project-name {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
        }
        
        .card-tags {
          display: flex;
          gap: 8px;
        }
      }
    }
    
    .card-content {
      .card-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
        flex-wrap: wrap;
        gap: 10px;
        
        .info-item {
          .info-label {
            color: #909399;
            margin-right: 4px;
          }
          
          .info-value {
            color: #303133;
          }
        }
        
        .card-actions {
          display: flex;
          gap: 8px;
        }
      }
      
      .card-summary,
      .card-status,
      .card-overall-status,
      .card-remark {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid #ebeef5;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
        
        .summary-label,
        .status-label,
        .overall-status-label,
        .remark-label {
          color: #909399;
          margin-right: 4px;
        }
        
        .summary-content-wrapper {
          margin-top: 8px;
          max-width: 100%;
          
          .summary-group {
            margin-bottom: 16px;
            
            &:last-child {
              margin-bottom: 0;
            }
            
            .summary-group-title {
              font-size: 14px;
              font-weight: 600;
              color: #0f70d1;
              margin-bottom: 8px;
              padding-bottom: 6px;
              border-bottom: 1px solid #e4e7ed;
            }
            
            .summary-field {
              display: flex;
              align-items: flex-start;
              margin-bottom: 8px;
              font-size: 13px;
              line-height: 1.6;
              
              &:last-child {
                margin-bottom: 0;
              }
              
              .field-name {
                font-weight: 500;
                color: #606266;
                margin-right: 8px;
                flex-shrink: 0;
                min-width: 80px;
              }
              
              .field-value-text {
                color: #303133;
                word-break: break-word;
                flex: 1;
              }
              
              .field-value-image {
                display: inline-block;
                
                .inspection-thumbnail {
                  max-width: 120px;
                  max-height: 120px;
                  border-radius: 4px;
                  border: 1px solid #e4e7ed;
                  padding: 2px;
                  cursor: pointer;
                  transition: all 0.3s;
                  
                  &:hover {
                    transform: scale(1.05);
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
                  }
                }
              }
              
              .field-value-file {
                color: #409EFF;
                text-decoration: none;
                padding: 2px 8px;
                border: 1px solid #409EFF;
                border-radius: 4px;
                display: inline-block;
                transition: all 0.3s;
                
                &:hover {
                  background-color: #409EFF;
                  color: #fff;
                }
              }
            }
          }
          
          .summary-text {
            color: #606266;
            line-height: 1.6;
            white-space: pre-wrap;
            word-break: break-word;
          }
        }
        
        .remark-content {
          color: #606266;
          line-height: 1.6;
        }
      }
    }
  }
  
  .pagination-wrapper {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }
}

:deep(.el-timeline) {
  padding-left: 0;
  
  .el-timeline-item {
    padding-bottom: 20px;
    
    .el-timeline-item__timestamp {
      color: #909399;
      font-size: 14px;
    }
  }
}
</style>