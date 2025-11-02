<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    label-width="120px"
    v-loading="formLoading"
  >
    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane v-for="tab in tabs" :key="tab.key" :label="tab.label" :name="tab.key">
        <div class="tab-content">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="启用" :prop="`${tab.key}.enabled`">
                <el-switch
                  v-model="formData[tab.key].enabled"
                  active-text="启用"
                  inactive-text="禁用"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="管理方" :prop="`${tab.key}.management`">
                <el-input
                  v-model="formData[tab.key].management"
                  placeholder="请输入管理方"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人" :prop="`${tab.key}.contact`">
                <el-input
                  v-model="formData[tab.key].contact"
                  placeholder="请输入联系人"
                  clearable
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系电话" :prop="`${tab.key}.phone`">
                <el-input
                  v-model="formData[tab.key].phone"
                  placeholder="请输入联系电话"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="责任人" :prop="`${tab.key}.responsiblePersonId`">
                <el-select
                  v-model="formData[tab.key].responsiblePersonId"
                  placeholder="请选择责任人"
                  clearable
                  filterable
                  class="!w-full"
                >
                  <el-option
                    v-for="item in userList"
                    :key="item.id"
                    :label="item.nickname"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="巡检周期" :prop="`${tab.key}.cycle`">
                <Crontab
                  v-model="formData[tab.key].cycle"
                  placeholder="请输入或选择Cron表达式"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="备注" :prop="`${tab.key}.remark`">
                <el-input
                  v-model="formData[tab.key].remark"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入备注"
                  resize="both"
                  clearable
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-tab-pane>
    </el-tabs>
  </el-form>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { Crontab } from '@/components/Crontab'
import * as UserApi from '@/api/system/user'
import * as ProjectInspectionConfigApi from '@/api/crm/project/inspection'
import * as ProjectInspectionCheckpointApi from '@/api/crm/project/inspection/checkpoint'

defineProps<{
  disabled?: boolean
}>()

const emit = defineEmits<{
  submit: [data: any]
}>()

const formLoading = ref(false)
const activeTab = ref('')
const formRef = ref()
const userList = ref<UserApi.UserVO[]>([]) // 用户列表

// 动态显示的 tabs（根据查询结果）
const tabs = ref<Array<{ key: string; label: string; id: number }>>([])

// 初始化表单数据
const formData = ref<Record<string, any>>({})

// 表单验证规则
const formRules = ref({})

// 加载检查点列表并生成标签页
const loadCheckpointList = async () => {
  try {
    const response = await ProjectInspectionCheckpointApi.getProjectInspectionCheckpointSimpleList()
    const checkpointList = response.data || []
    
    // 根据查询结果生成标签页，按 sort 排序
    tabs.value = checkpointList
      .slice() // 创建副本以避免修改原数组
      .sort((a, b) => (a.sort || 0) - (b.sort || 0)) // 先按 sort 排序
      .map((item: ProjectInspectionCheckpointApi.ProjectInspectionCheckpointVO) => ({
        key: String(item.id), // 使用 id 作为 key
        label: item.configName, // 使用 configName 作为标签名称
        id: item.id
      }))
    
    // 如果有标签页，默认选中第一个
    if (tabs.value.length > 0) {
      activeTab.value = tabs.value[0].key
    }
    
    // 初始化表单数据
    initFormData()
  } catch (error) {
    console.error('加载检查点列表失败:', error)
    ElMessage.error('加载检查点列表失败')
  }
}

// 初始化数据 - 在组件创建时立即初始化
const initFormData = () => {
  tabs.value.forEach(tab => {
    formData.value[tab.key] = {
      enabled: false,
      management: '', // 管理方
      contact: '', // 联系人
      phone: '', // 联系电话
      responsiblePersonId: undefined, // 责任人ID
      cycle: '0 0 0 * * ?', // 默认cron表达式：每天零点
      remark: '' // 备注
    }
  })
}

// 重置表单
const resetForm = () => {
  formRef.value?.resetFields()
  initFormData()
}

/** 打开表单并加载数据 */
const open = async (projectId?: number) => {
  resetForm()
  formLoading.value = true
  try {
    // 先加载检查点列表，生成标签页
    await loadCheckpointList()
    
      })
    }
  } catch (error) {
    console.error('加载配置数据失败:', error)
    ElMessage.error('加载配置数据失败')
  } finally {
    formLoading.value = false
  }
}

// 提交表单
const submitForm = async () => {
  try {
    // 验证表单
    const valid = await formRef.value?.validate()
    if (!valid) {
      return
    }
    
    // 只提交启用状态的配置
    const submitData: any = {}
    tabs.value.forEach(tab => {
      if (formData.value[tab.key]?.enabled) {
        submitData[tab.key] = {
          enabled: formData.value[tab.key].enabled,
          management: formData.value[tab.key].management,
          contact: formData.value[tab.key].contact,
          phone: formData.value[tab.key].phone,
          responsiblePersonId: formData.value[tab.key].responsiblePersonId,
          cycle: formData.value[tab.key].cycle,
          remark: formData.value[tab.key].remark
        }
      }
    })
    
    formLoading.value = true
    emit('submit', submitData)
    ElMessage.success('提交成功')
  } catch (error) {
    console.error('表单验证失败:', error)
  } finally {
    formLoading.value = false
  }
}

/** 初始化，加载用户列表和检查点列表 */
onMounted(async () => {
  userList.value = await UserApi.getSimpleUserList()
  await loadCheckpointList()
})

// 暴露方法和属性供父组件调用
defineExpose({
  open,
  submitForm,
  resetForm,
  formData,
  formRules,
  formRef
})
</script>

<style scoped lang="scss">
.tab-content {
  padding: 20px;
  
  .el-form-item {
    margin-bottom: 22px;
  }
}

// 优化选项卡标签样式
:deep(.el-tabs__header) {
  margin-bottom: 20px;
}

:deep(.el-tabs__item) {
  font-size: 14px;
  font-weight: 500;
  padding: 12px 20px;
  color: #606266;
  border-radius: 6px 6px 0 0;
  transition: all 0.3s ease;
  
  &:hover {
    color: #409eff;
    background-color: #f5f7fa;
  }
  
  &.is-active {
    color: #409eff;
    font-weight: 600;
    background-color: #fff;
  }
}

:deep(.el-tabs__item.is-active::before) {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #409eff;
}

:deep(.el-tabs__nav-wrap::after) {
  background-color: #e4e7ed;
}

:deep(.el-tabs--border-card > .el-tabs__header .el-tabs__item) {
  &.is-active {
    color: #409eff;
    background-color: #fff;
    border: 1px solid #e4e7ed;
    border-bottom: 2px solid #409eff;
  }
  
  &:not(.is-active) {
    border: 1px solid transparent;
    border-bottom: 1px solid #e4e7ed;
    background-color: #f5f7fa;
    
    &:hover {
      background-color: #ecf5ff;
      border-color: #b3d8ff;
      color: #409eff;
    }
  }
}

:deep(.el-tabs__content) {
  min-height: 300px;
  padding: 20px;
  background-color: #fff;
}

:deep(.el-tabs--border-card) {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>

