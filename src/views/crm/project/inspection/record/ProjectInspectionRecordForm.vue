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
              clearable
              filterable
              class="!w-full"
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
          <el-form-item label="巡检日期" prop="inspectionDate">
            <el-date-picker
              v-model="formData.inspectionDate"
              type="datetime"
              value-format="x"
              placeholder="选择巡检日期时间"
              class="!w-full"
              editable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="巡检人" prop="ownerUserId">
            <el-select
              v-model="formData.ownerUserId"
              placeholder="请选择巡检人"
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
        <el-col :span="12">
          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_INSPECTION_RECORD_STATUS)"
                :key="dict.value"
                :label="dict.value"
              >
                {{ dict.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="结论" prop="overallStatus">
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
        </el-col>
      </el-row> -->
      <!-- <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="巡检内容" prop="summary">
            <el-input
              v-model="formData.summary"
              type="textarea"
              :rows="3"
              placeholder="请输入巡检内容"
              resize="both"
            />
          </el-form-item>
        </el-col>
      </el-row> -->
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
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { formatDate } from '@/utils/formatTime'
import * as ProjectInspectionRecordApi from '@/api/crm/project/inspection/record'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'

/** 巡检记录 表单 */
defineOptions({ name: 'ProjectInspectionRecordForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  inspectionDate: undefined,
  ownerUserId: undefined,
  overallStatus: undefined,
  summary: undefined,
  remark: undefined,
  status: undefined,
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目名称不能为空', trigger: 'change' }],
  inspectionDate: [{ required: true, message: '巡检日期不能为空', trigger: 'blur' }],
  ownerUserId: [{ required: true, message: '巡检人不能为空', trigger: 'change' }],
  status: [{ required: true, message: '状态不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const projectList = ref<ProjectApi.ProjectVO[]>([]) // 项目列表
const userList = ref<UserApi.UserVO[]>([]) // 用户列表

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 加载项目列表和用户列表
  projectList.value = await ProjectApi.getProjectSimpleList()
  userList.value = await UserApi.getSimpleUserList()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      const data = await ProjectInspectionRecordApi.getProjectInspectionRecord(id)
      formData.value = data
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    // 确保 status 和 overallStatus 字段正确传递
    const data = {
      ...formData.value,
      status: formData.value.status,
      overallStatus: formData.value.overallStatus
    } as unknown as ProjectInspectionRecordApi.ProjectInspectionRecordVO
    
    if (formType.value === 'create') {
      await ProjectInspectionRecordApi.createProjectInspectionRecord(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectInspectionRecordApi.updateProjectInspectionRecord(data)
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
    projectId: undefined,
    inspectionDate: undefined,
    ownerUserId: undefined,
    overallStatus: undefined,
    summary: undefined,
    remark: undefined,
    status: undefined,
  }
  formRef.value?.resetFields()
}
</script>