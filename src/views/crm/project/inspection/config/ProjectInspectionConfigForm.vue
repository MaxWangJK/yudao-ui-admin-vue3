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
          <el-form-item label="项目名称" prop="projectId">
            <el-select
              v-model="formData.projectId"
              placeholder="请选择项目名称"
              class="!w-full"
              filterable
            >
              <el-option
                v-for="item in projectList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="配置类型" prop="configType">
            <el-select
              v-model="formData.configType"
              placeholder="请选择配置类型"
              class="!w-full"
              filterable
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
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="巡检频率" prop="frequency">
            <Crontab
              v-model="formData.frequency"
              placeholder="请输入或选择Cron表达式"
              style="width: 100%"
              :shortcuts="cronShortcuts"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="管理方" prop="managementParty">
            <el-input
              v-model="formData.managementParty"
              placeholder="请输入管理方"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系人" prop="contactPerson">
            <el-input
              v-model="formData.contactPerson"
              placeholder="请输入联系人"
              clearable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="联系电话" prop="contactPhone">
            <el-input
              v-model="formData.contactPhone"
              placeholder="请输入联系电话"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="负责人" prop="responsiblePersonId">
            <el-select
              v-model="formData.responsiblePersonId"
              placeholder="请选择负责人"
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
              clearable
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
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { Crontab } from '@/components/Crontab'
import * as ProjectInspectionConfigApi from '@/api/crm/project/inspection'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'

/** 项目巡检配置 表单 */
defineOptions({ name: 'ProjectInspectionConfigForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const projectList = ref<ProjectApi.ProjectVO[]>([]) // 项目列表
const userList = ref<UserApi.UserVO[]>([]) // 用户列表
const formData = ref({
  projectId: undefined,
  configType: undefined,
  frequency: undefined,
  managementParty: undefined,
  contactPerson: undefined,
  contactPhone: undefined,
  responsiblePersonId: undefined,
  status: undefined,
  remark: undefined,
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目名称不能为空', trigger: 'change' }],
  configType: [{ required: true, message: '配置类型不能为空', trigger: 'blur' }],
  frequency: [{ required: true, message: '巡检频率不能为空', trigger: 'blur' }],
  responsiblePersonId: [{ required: true, message: '负责人不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '状态不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** Cron 表达式快捷选项 */
const cronShortcuts = [
  { text: '每周一', value: '0 0 0 ? * 2' },
  { text: '每周六', value: '0 0 0 ? * 7' },
  { text: '每月', value: '0 0 0 1 * ?' },
  { text: '每季度', value: '0 0 0 1 1/3 ?' }
]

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
      formData.value = await ProjectInspectionConfigApi.getProjectInspectionConfig(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 初始化，加载项目列表和用户列表 */
onMounted(async () => {
  projectList.value = await ProjectApi.getProjectSimpleList()
  userList.value = await UserApi.getSimpleUserList()
})

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ProjectInspectionConfigApi.ProjectInspectionConfigVO
    if (formType.value === 'create') {
      await ProjectInspectionConfigApi.createProjectInspectionConfig(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectInspectionConfigApi.updateProjectInspectionConfig(data)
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
    projectId: undefined,
    configType: undefined,
    frequency: undefined,
    managementParty: undefined,
    contactPerson: undefined,
    contactPhone: undefined,
    responsiblePersonId: undefined,
    status: undefined,
    remark: undefined,
  }
  formRef.value?.resetFields()
}
</script>