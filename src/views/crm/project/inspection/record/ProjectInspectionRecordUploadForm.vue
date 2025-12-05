<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" :width="800" :scroll="true" :max-height="600">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      v-loading="formLoading"
    >
      <el-form-item label="项目名称" prop="projectId">
        <el-input v-model="projectName" disabled />
      </el-form-item>
      <el-form-item label="巡检日期" prop="inspectionDate">
        <el-input v-model="inspectionDate" disabled />
      </el-form-item>
      <el-form-item label="巡检人" prop="ownerUserId">
        <el-input v-model="ownerUserIdName" disabled />
      </el-form-item>
      
      <!-- 按配置类型分组显示巡检内容字段 -->
      <template v-for="group in groupedInspectionData" :key="group.configType">
        <!-- 分组标题 -->
        <el-divider>
          <span style="font-weight: bold; font-size: 16px;">
            {{ getConfigTypeName(group.configType) }}
          </span>
        </el-divider>
        
        <!-- 分组下的表单项 -->
        <template v-for="item in group.items" :key="item.id">
          <el-form-item
            :prop="`data_${item.id}`"
            :rules="getFieldRules(item)"
            class="inspection-form-item"
          >
            <template #label>
              <div class="form-label-wrapper">
                <el-tooltip
                  :content="item.name"
                  placement="top"
                  :disabled="!item.name || item.name.length <= 30"
                >
                  <span class="form-label-text">{{ item.name }}</span>
                </el-tooltip>
              </div>
            </template>
            <!-- 文本类型 -->
            <el-input
              v-if="item.type === 1"
              v-model="formData[`data_${item.id}`]"
              :placeholder="`请输入${item.name}`"
              clearable
            />
            <!-- 数字类型 -->
            <el-input-number
              v-else-if="item.type === 2"
              v-model="formData[`data_${item.id}`]"
              :placeholder="`请输入${item.name}`"
              class="!w-full"
              :min="0"
              :precision="2"
            />
            <!-- 单选类型 -->
            <el-radio-group
              v-else-if="item.type === 3"
              v-model="formData[`data_${item.id}`]"
              class="radio-group-flex"
            >
              <el-radio
                v-for="option in getOptions(item.options)"
                :key="option"
                :label="option"
                class="radio-item"
              >
                {{ option }}
              </el-radio>
            </el-radio-group>
            <!-- 多选类型 -->
            <el-checkbox-group
              v-else-if="item.type === 4"
              v-model="formData[`data_${item.id}`]"
              class="checkbox-group-flex"
            >
              <el-checkbox
                v-for="option in getOptions(item.options)"
                :key="option"
                :label="option"
                class="checkbox-item"
              >
                {{ option }}
              </el-checkbox>
            </el-checkbox-group>
            <!-- 日期类型 -->
            <el-date-picker
              v-else-if="item.type === 5"
              v-model="formData[`data_${item.id}`]"
              type="date"
              value-format="YYYY-MM-DD"
              :placeholder="`请选择${item.name}`"
              class="!w-full"
            />
            <!-- 图片类型 -->
            <UploadImg
              v-else-if="item.type === 6"
              v-model="formData[`data_${item.id}`]"
            />
            <!-- 文件类型 -->
            <UploadFile
              v-else-if="item.type === 7"
              v-model="formData[`data_${item.id}`]"
              :limit="1"
              :file-size="20"
              :file-type="['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt']"
            />
            <!-- 备注显示在输入框下方 -->
            <div v-if="item.remark" class="form-content-remark">
              {{ item.remark }}
            </div>
          </el-form-item>
        </template>
      </template>
      
      <!-- 巡检结论 -->
      <el-divider>
        <span style="font-weight: bold; font-size: 16px;">巡检结论</span>
      </el-divider>
      <el-form-item label="巡检结论" prop="overallStatus" :rules="[{ required: true, message: '请选择巡检结论', trigger: 'change' }]">
        <el-radio-group v-model="formData.overallStatus">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_OVERALL_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <!-- 备注 -->
      <el-divider>
          <span style="font-weight: bold; font-size: 16px;">备注</span>
        </el-divider>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="formData.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入备注信息"
            maxlength="500"
            show-word-limit
            clearable
          />
        </el-form-item>
      </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import * as ProjectInspectionRecordApi from '@/api/crm/project/inspection/record'
import * as ProjectInspectionDataApi from '@/api/crm/project/inspection/data'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'
import UploadImg from '@/components/UploadFile/src/UploadImg.vue'
import UploadFile from '@/components/UploadFile/src/UploadFile.vue'
import { getDictLabel, getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { formatDate } from '@/utils/formatTime'
import { useUserStore } from '@/store/modules/user'

/** 巡检记录填报 表单 */
defineOptions({ name: 'ProjectInspectionRecordUploadForm' })

const message = useMessage() // 消息弹窗
const userStore = useUserStore() // 用户store

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('巡检填报') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中
const formRef = ref() // 表单 Ref
const inspectionDataList = ref<ProjectInspectionDataApi.ProjectInspectionDataVO[]>([]) // 巡检内容列表
const projectList = ref<ProjectApi.ProjectVO[]>([]) // 项目列表
const userList = ref<UserApi.UserVO[]>([]) // 用户列表
const projectName = ref('') // 项目名称
const inspectionDate = ref('') // 巡检日期
const ownerUserIdName = ref('') // 巡检人名称（显示当前用户）
const recordId = ref<number | undefined>(undefined) // 记录ID
const originalRecord = ref<ProjectInspectionRecordApi.ProjectInspectionRecordVO | null>(null) // 原始记录数据

const formData = ref<Record<string, any>>({}) // 表单数据
const formRules = ref<Record<string, any>>({}) // 表单验证规则

/** 按配置类型分组的巡检数据 */
const groupedInspectionData = computed(() => {
  const groups: Record<number, ProjectInspectionDataApi.ProjectInspectionDataVO[]> = {}
  
  // 按 configType 分组
  inspectionDataList.value.forEach((item) => {
    const configType = item.configType
    if (!groups[configType]) {
      groups[configType] = []
    }
    groups[configType].push(item)
  })
  
  // 获取字典选项（已按字典排序）
  const dictOptions = getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_CHECKPOINT)
  
  // 创建 configType 到字典索引的映射
  const configTypeOrderMap = new Map<number, number>()
  dictOptions.forEach((dict, index) => {
    configTypeOrderMap.set(dict.value, index)
  })
  
  // 转换为数组并按字典顺序排序
  const groupedArray = Object.keys(groups).map(configType => ({
    configType: Number(configType),
    items: groups[Number(configType)].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
  }))
  
  // 按照字典中的顺序排序
  return groupedArray.sort((a, b) => {
    const orderA = configTypeOrderMap.get(a.configType)
    const orderB = configTypeOrderMap.get(b.configType)
    
    // 如果都在字典中，按字典顺序排序
    if (orderA !== undefined && orderB !== undefined) {
      return orderA - orderB
    }
    // 如果只有一个在字典中，在字典中的排在前面
    if (orderA !== undefined) {
      return -1
    }
    if (orderB !== undefined) {
      return 1
    }
    // 如果都不在字典中，按 configType 数值排序
    return a.configType - b.configType
  })
})

/** 获取配置类型名称 */
const getConfigTypeName = (configType: number): string => {
  const name = getDictLabel(DICT_TYPE.CRM_PROJECT_INSPECTION_CHECKPOINT, configType)
  return name || `配置类型 ${configType}`
}

/** 解析选项内容 */
const getOptions = (options: string | string[] | undefined): string[] => {
  if (!options) return []
  
  // 如果已经是数组格式，直接返回
  if (Array.isArray(options)) {
    return options.filter(opt => opt !== null && opt !== undefined && opt !== '')
  }
  
  // 如果是字符串格式
  if (typeof options === 'string') {
    // 尝试解析 JSON 字符串格式，如 '["1","2","3"]'
    try {
      const parsed = JSON.parse(options)
      if (Array.isArray(parsed)) {
        return parsed.map(opt => String(opt)).filter(opt => opt !== '')
      }
    } catch (e) {
      // 如果不是 JSON 格式，按逗号分隔处理
    }
    
    // 按逗号分隔处理
    return options.split(',').map(opt => opt.trim()).filter(opt => opt !== '')
  }
  
  return []
}

/** 获取字段验证规则 */
const getFieldRules = (item: ProjectInspectionDataApi.ProjectInspectionDataVO) => {
  const rules: any[] = []
  if (item.isRequired) {
    rules.push({
      required: true,
      message: `${item.name}不能为空`,
      trigger: item.type === 3 || item.type === 4 ? 'change' : 'blur'
    })
  }
  return rules
}

/** 打开弹窗 */
const open = async (record: ProjectInspectionRecordApi.ProjectInspectionRecordVO) => {
  dialogVisible.value = true
  formLoading.value = true
  
  try {
    // 检查巡检日期：只有巡检日期的年月日 <= 当前年月日才能填报
    if (record.inspectionDate) {
      const inspectionDate = new Date(record.inspectionDate)
      inspectionDate.setHours(0, 0, 0, 0)
      const currentDate = new Date()
      currentDate.setHours(0, 0, 0, 0)
      
      // 如果巡检日期是未来日期，不能填报
      if (inspectionDate > currentDate) {
        message.warning('只有巡检日期的年月日小于等于当前年月日才能填报')
        dialogVisible.value = false
        return
      }
    }
    
    // 检查记录中是否有 configType
    if (!record.configType || !Array.isArray(record.configType) || record.configType.length === 0) {
      message.warning('该巡检记录没有配置巡检类型')
      dialogVisible.value = false
      return
    }
    
    // 加载项目列表和用户列表
    projectList.value = await ProjectApi.getProjectSimpleList()
    userList.value = await UserApi.getSimpleUserList()
    
    // 保存原始记录数据
    originalRecord.value = record
    recordId.value = record.id
    const project = projectList.value.find(p => p.id === record.projectId)
    projectName.value = project?.name || ''
    
    // 巡检人显示当前登录用户名称
    ownerUserIdName.value = userStore.user.nickname || '当前用户'
    
    // 格式化巡检日期时间
    if (record.inspectionDate) {
      const date = new Date(record.inspectionDate)
      inspectionDate.value = formatDate(date, 'YYYY-MM-DD HH:mm:ss')
    }
    
    // 根据 record.configType 查询巡检内容
    const inspectionDataListResult = await ProjectInspectionDataApi.getProjectInspectionDataList(record.configType)
    
    if (!inspectionDataListResult || inspectionDataListResult.length === 0) {
      message.warning('没有找到对应的巡检内容')
      dialogVisible.value = false
      return
    }
    
    // 设置巡检内容列表（不需要在这里排序，分组时会排序）
    inspectionDataList.value = inspectionDataListResult
    
    // 初始化表单数据和验证规则
    formData.value = {
      remark: originalRecord.value?.remark || '', // 初始化备注字段
      overallStatus: originalRecord.value?.overallStatus // 初始化巡检结论
    }
    formRules.value = {}
    
    inspectionDataList.value.forEach((item) => {
      const fieldKey = `data_${item.id}`
      // 初始化字段值
      if (item.type === 4) {
        // 多选类型初始化为数组
        formData.value[fieldKey] = []
      } else {
        formData.value[fieldKey] = undefined
      }
      // 设置验证规则
      formRules.value[fieldKey] = getFieldRules(item)
    })
  } catch (error) {
    console.error('打开填报表单失败:', error)
    message.error('获取巡检内容失败，请稍后重试')
    dialogVisible.value = false
  } finally {
    formLoading.value = false
  }
}

defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  try {
    await formRef.value.validate()
  } catch (error: any) {
    // 验证失败时，查找所有未填写的必填项并显示友好提示
    const invalidFields: string[] = []
    inspectionDataList.value.forEach((item) => {
      if (item.isRequired) {
        const fieldKey = `data_${item.id}`
        const value = formData.value[fieldKey]
        // 检查值是否为空
        const isEmpty = value === undefined || 
                       value === null || 
                       value === '' || 
                       (Array.isArray(value) && value.length === 0)
        if (isEmpty) {
          invalidFields.push(item.name)
        }
      }
    })
    
    // 如果有未填写的必填项，显示提示
    if (invalidFields.length > 0) {
      const fieldNames = invalidFields.join('、')
      message.warning(`请填写以下必填项：${fieldNames}`)
      // 滚动到第一个未填写的字段
      const firstInvalidField = inspectionDataList.value.find(item => 
        item.isRequired && invalidFields.includes(item.name)
      )
      if (firstInvalidField) {
        const fieldKey = `data_${firstInvalidField.id}`
        await formRef.value.validateField(fieldKey)
      }
    } else {
      // 如果没有找到未填写的必填项，可能是其他验证错误，显示通用提示
      message.warning('请检查表单填写是否完整')
    }
    return
  }
  
  // 提交请求
  formLoading.value = true
  try {
    if (!recordId.value || !originalRecord.value) {
      message.error('记录信息不完整')
      return
    }
    
    // 构建分组数据（用于后端处理，使用ID作为键）
    const summaryData: Record<number, Record<number, any>> = {}
    
    // 构建易读的总结数据（用于人类阅读，使用名称作为键，包含字段类型信息和备注）
    const readableSummaryData: Record<string, Array<{ name: string; value: any; type: number; remark?: string }>> = {}
    
    // 按配置类型分组收集表单数据
    groupedInspectionData.value.forEach((group) => {
      const groupData: Record<number, any> = {}
      const readableGroupData: Array<{ name: string; value: any; type: number; remark?: string }> = []
      const configTypeName = getConfigTypeName(group.configType)
      
      group.items.forEach((item) => {
        const fieldKey = `data_${item.id}`
        const value = formData.value[fieldKey]
        
        // 处理多选类型
        if (item.type === 4 && Array.isArray(value)) {
          // 多选类型：只有当数组不为空时才提交
          if (value.length > 0) {
            groupData[item.id] = value.join(',')
            readableGroupData.push({
              name: item.name,
              value: value.join('、'), // 使用中文顿号分隔，更易读
              type: item.type,
              remark: item.remark // 添加备注
            })
          }
        } else if (value !== undefined && value !== null && value !== '') {
          // 其他类型：有值才提交
          groupData[item.id] = value
          readableGroupData.push({
            name: item.name,
            value: value,
            type: item.type,
            remark: item.remark // 添加备注
          })
        }
      })
      
      // 只有当分组有数据时才添加
      if (Object.keys(groupData).length > 0) {
        summaryData[group.configType] = groupData
        readableSummaryData[configTypeName] = readableGroupData
      }
    })
    
    // 构建JSON格式的总结数据（结构化数据，便于前端渲染）
    const summaryJson = JSON.stringify(readableSummaryData)
    
    // 判断填报日期是否大于巡检日期
    const currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0) // 只比较日期，忽略时间
    
    let inspectionDateObj: Date | null = null
    if (originalRecord.value.inspectionDate) {
      inspectionDateObj = new Date(originalRecord.value.inspectionDate)
      inspectionDateObj.setHours(0, 0, 0, 0)
    }
    
    // 如果填报日期大于巡检日期，状态改为3（逾期填报），否则为2（已填报）
    let recordStatus = 2
    if (inspectionDateObj && currentDate > inspectionDateObj) {
      recordStatus = 3
    }
    
    // 构建更新数据
    // 注意：status 在 API 定义中是 boolean，但实际后端使用数字类型（通过字典可以确认）
    // summary 字段存储易读的文本格式，同时保留原始数据用于后端处理（如果需要的话）
    const updateData: any = {
      id: recordId.value,
      projectId: originalRecord.value.projectId,
      inspectionDate: originalRecord.value.inspectionDate,
      ownerUserId: originalRecord.value.ownerUserId,
      overallStatus: formData.value.overallStatus, // 使用表单中选择的巡检结论
      summary: summaryJson || JSON.stringify(summaryData), // 使用JSON格式存储结构化数据
      remark: formData.value.remark || '', // 使用表单中填写的备注
      status: recordStatus // 根据填报日期和巡检日期比较结果设置状态（recordStatus的值通过status字段传递）
    }
    
    // 调用更新 API
    await ProjectInspectionRecordApi.updateProjectInspectionRecord(updateData)
    
    message.success('填报成功')
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } catch (error) {
    console.error('提交失败:', error)
    message.error('提交失败，请稍后重试')
  } finally {
    formLoading.value = false
  }
}
</script>

<style scoped lang="scss">
.radio-group-flex,
.checkbox-group-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

:deep(.el-radio),
:deep(.el-checkbox) {
  margin-right: 0 !important;
  white-space: nowrap;
  
  .el-radio__label,
  .el-checkbox__label {
    padding-left: 8px;
    font-size: 14px;
  }
}

.inspection-form-item {
  margin-bottom: 22px;
  
  :deep(.el-form-item__label) {
    line-height: 1.6;
    word-break: break-word;
    white-space: normal;
    padding-right: 12px;
    width: 200px !important;
    min-width: 200px;
    vertical-align: top;
    padding-top: 8px;
  }
  
  :deep(.el-form-item__content) {
    line-height: 1.6;
  }
  
  .form-label-wrapper {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    
    .form-label-text {
      display: inline-block;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: middle;
      font-weight: 500;
    }
  }

  .form-content-remark {
    font-size: 12px;
    color: #606266;
    line-height: 1.6;
    word-break: break-word;
    white-space: normal;
    margin-top: 8px;
    padding: 8px 12px;
    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
    border-radius: 6px;
    border-left: 3px solid #409EFF;
    box-shadow: 0 1px 3px rgba(64, 158, 255, 0.1);
    width: 100%;
    box-sizing: border-box;
    
    &::before {
      content: '💡';
      margin-right: 6px;
      font-size: 14px;
    }
  }
}
</style>

