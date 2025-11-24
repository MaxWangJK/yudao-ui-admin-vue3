<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="配置类型" prop="configType">
            <el-select
              v-model="formData.configType"
              placeholder="请选择配置类型"
              class="!w-full"
            >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_CHECKPOINT)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="管理规则" prop="name">
            <el-input 
              v-model="formData.name" 
              placeholder="请输入管理规则" 
              :maxlength="12"
              show-word-limit
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="是否必填" prop="isRequired">
            <el-radio-group v-model="formData.isRequired">
              <el-radio
                v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
                :key="String(dict.value)"
                :label="dict.value"
              >
                {{ dict.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="答案类型" prop="type">
            <el-select v-model="formData.type" placeholder="请选择答案类型" class="!w-full">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_DATA_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 选项内容：只有单选或多选时才显示 -->
      <el-row :gutter="20" v-if="formData.type === 3 || formData.type === 4">
        <el-col :span="24">
          <el-form-item label="选项内容" prop="options">
            <div class="options-container">
              <div
                v-for="(_, index) in optionsList"
                :key="index"
                class="option-item"
              >
                <el-input
                  v-model="optionsList[index]"
                  :placeholder="`请输入选项 ${index + 1}`"
                  class="option-input"
                />
                <el-button
                  type="danger"
                  :icon="Delete"
                  circle
                  size="small"
                  @click="removeOption(index)"
                  :disabled="optionsList.length <= 1"
                  class="option-delete-btn"
                />
              </div>
              <el-button
                type="primary"
                :icon="Plus"
                plain
                @click="addOption"
                class="add-option-btn"
              >
                添加选项
              </el-button>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="排序序号" prop="sortOrder">
            <el-input-number
              v-model="formData.sortOrder"
              placeholder="请输入排序序号"
              :min="0"
              class="!w-full"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio
                v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
                :key="dict.value"
                :label="dict.value"
              >
                {{ dict.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="formData.remark"
              type="textarea"
              :rows="3"
              placeholder="请输入备注"
              resize="both"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import * as ProjectInspectionDataApi from '@/api/crm/project/inspection/data'
import { Plus, Delete } from '@element-plus/icons-vue'

/** 项目巡检内容 表单 */
defineOptions({ name: 'ProjectInspectionDataForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref<Partial<ProjectInspectionDataApi.ProjectInspectionDataVO>>({
  id: undefined,
  configType: undefined,
  name: undefined,
  isRequired: undefined,
  type: undefined,
  options: undefined,
  sortOrder: undefined,
  status: undefined,
  remark: undefined,
})
const formRules = reactive({
  configType: [{ required: true, message: '巡检配置类型不能为空', trigger: 'change' }],
  name: [
    { required: true, message: '管理规则不能为空', trigger: 'blur' },
    { max: 12, message: '管理规则不能超过12个字符', trigger: 'blur' }
  ],
  isRequired: [{ required: true, message: '是否必填不能为空', trigger: 'blur' }],
  type: [{ required: true, message: '类型不能为空', trigger: 'change' }],
  options: [
    {
      validator: (_rule: any, _value: any, callback: any) => {
        if (formData.value.type === 3 || formData.value.type === 4) {
          if (!optionsList.value || optionsList.value.length === 0) {
            callback(new Error('选项内容不能为空'))
          } else if (optionsList.value.some((opt: string) => !opt || !opt.trim())) {
            callback(new Error('选项内容不能为空'))
          } else {
            callback()
          }
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  sortOrder: [{ required: true, message: '排序序号不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '状态不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

// 选项列表
const optionsList = ref<string[]>([''])

/** 解析选项字符串为数组 */
const parseOptions = (options: string | undefined): string[] => {
  if (!options) return ['']
  
  // 如果已经是数组格式（从后端返回）
  if (Array.isArray(options)) {
    return options.length > 0 ? options : ['']
  }
  
  // 如果是字符串格式
  if (typeof options === 'string') {
    // 尝试解析 JSON 字符串
    try {
      const parsed = JSON.parse(options)
      if (Array.isArray(parsed)) {
        return parsed.length > 0 ? parsed : ['']
      }
    } catch (e) {
      // 不是 JSON，按逗号分隔
    }
    
    // 按逗号分隔
    const items = options.split(',').map(opt => opt.trim()).filter(opt => opt)
    return items.length > 0 ? items : ['']
  }
  
  return ['']
}

/** 将选项数组转换为字符串 */
const optionsToString = (options: string[]): string => {
  const filtered = options.filter(opt => opt && opt.trim())
  return filtered.length > 0 ? filtered.join(',') : ''
}

/** 添加选项 */
const addOption = () => {
  optionsList.value.push('')
}

/** 删除选项 */
const removeOption = (index: number) => {
  if (optionsList.value.length > 1) {
    optionsList.value.splice(index, 1)
  }
}

// 监听选项列表变化，同步到 formData
watch(
  optionsList,
  (newVal) => {
    const optionsStr = optionsToString(newVal)
    // 如果选项为空，设置为空字符串（因为 API 定义 options 是 string 类型）
    formData.value.options = optionsStr
  },
  { deep: true }
)

// 监听类型变化，重置选项列表
watch(
  () => formData.value.type,
  (newType) => {
    if (newType === 3 || newType === 4) {
      // 如果当前选项为空或只有一个空项，保持一个空项
      if (!formData.value.options || optionsList.value.length === 0) {
        optionsList.value = ['']
      } else {
        // 解析现有选项
        optionsList.value = parseOptions(formData.value.options)
      }
    } else {
      // 非单选/多选类型，清空选项
      optionsList.value = ['']
      formData.value.options = ''
    }
  }
)

// 监听 formData.options 变化（从外部设置数据时）
watch(
  () => formData.value.options,
  (newOptions) => {
    if (formData.value.type === 3 || formData.value.type === 4) {
      optionsList.value = parseOptions(newOptions)
    }
  },
  { immediate: true }
)

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      const data = await ProjectInspectionDataApi.getProjectInspectionData(id)
      formData.value = data
      // 初始化选项列表
      if (data.type === 3 || data.type === 4) {
        optionsList.value = parseOptions(data.options)
      }
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 同步选项数据
  if (formData.value.type === 3 || formData.value.type === 4) {
    const optionsStr = optionsToString(optionsList.value)
    // 如果选项为空，设置为空字符串（因为 API 定义 options 是 string 类型）
    formData.value.options = optionsStr
  } else {
    // 非单选/多选类型，清空选项
    formData.value.options = ''
  }
  
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ProjectInspectionDataApi.ProjectInspectionDataVO
    if (formType.value === 'create') {
      await ProjectInspectionDataApi.createProjectInspectionData(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectInspectionDataApi.updateProjectInspectionData(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    configType: undefined,
    name: undefined,
    isRequired: undefined,
    type: undefined,
    options: undefined,
    sortOrder: undefined,
    status: undefined,
    remark: undefined,
  }
  optionsList.value = ['']
  formRef.value?.resetFields()
}
</script>

<style scoped lang="scss">
.options-container {
  width: 100%;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  
  .option-input {
    flex: 1;
  }
  
  .option-delete-btn {
    flex-shrink: 0;
  }
}

.add-option-btn {
  width: 100%;
  margin-top: 8px;
}
</style>