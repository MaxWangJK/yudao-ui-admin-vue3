<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="任务书Id" prop="contractId" v-if="false">
        <el-input v-model="formData.contractId" placeholder="请输入任务书Id" />
      </el-form-item>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="项目名称" prop="projectName">
            <el-input v-model="formData.projectName" placeholder="请输入项目名称" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目编号" prop="projectCode">
            <el-input v-model="formData.projectCode" placeholder="请输入项目编号" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
        <el-form-item label="项目负责人" prop="projectLeader">
          <el-input v-model="formData.projectLeader" placeholder="请输入项目负责人" />
        </el-form-item>
        </el-col>
        <el-form-item label="项目负责人Id" prop="projectLeaderId" v-if="false">
          <el-input v-model="formData.projectLeaderId" placeholder="请输入项目负责人Id" />
        </el-form-item>
        <el-col :span="8">
          <el-form-item label="牵头单位" prop="undertakingUnitName">
            <el-input v-model="formData.undertakingUnitName" placeholder="请输入牵头单位名称" />
          </el-form-item>
        </el-col>
        <el-form-item label="牵头单位ID" prop="undertakingUnitId" v-if="false">
          <el-input v-model="formData.undertakingUnitId" placeholder="请输入牵头单位ID" />
        </el-form-item>
        <el-col :span="12">
          <el-form-item label="变更前" prop="bfChange">
            <el-input v-model="formData.bfChange" type="textarea" :autosize="{minRows:8, maxRows:10}" placeholder="请输入变更前的内容" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="变更后" prop="afChange">
            <el-input v-model="formData.afChange" type="textarea" :autosize="{minRows:8, maxRows:10}" placeholder="请输入变更后的内容" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="详细原因及具体举措" prop="detailReasons">
            <el-input v-model="formData.detailReasons" type="textarea" :autosize="{minRows:4, maxRows:8}" placeholder="请输入详细原因及具体举措" />
          </el-form-item>
        </el-col>
         <el-form-item label="变更类型" prop="changeType">
<!--          <el-select v-model="formData.chengeType" placeholder="请选择变更类型">
            <el-option
              v-for="dict in getStrDictOptions(DICT_TYPE.CHENGE_TYPE)"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>-->
           <el-checkbox-group v-model="formData.chengeType" placeholder="请选择变更类型">
             <el-checkbox
               v-for="dict in getStrDictOptions(DICT_TYPE.CHANGE_TYPE)"
               :label="dict.label"
               :key="dict.value"
             />
           </el-checkbox-group>
        </el-form-item>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { MainApi, MainVO } from '@/api/change/change'

/** 变更申请 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  contractId: undefined,
  projectName: undefined,
  projectLeader: undefined,
  projectLeaderId: undefined,
  projectCode: undefined,
  bfChange: undefined,
  afChange: undefined,
  detailReasons: undefined,
  year: undefined,
  chengeType: undefined,
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  maintenanceUnitId: undefined,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  reviewUnitName: undefined,
  reviewUnitId: undefined,
  state: undefined,
  revision: undefined,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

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
      formData.value = await MainApi.getMain(id)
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
    const data = formData.value as unknown as MainVO
    if (formType.value === 'create') {
      await MainApi.createMain(data)
      message.success(t('common.createSuccess'))
    } else {
      await MainApi.updateMain(data)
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
    contractId: undefined,
    projectName: undefined,
    projectLeader: undefined,
    projectLeaderId: undefined,
    projectCode: undefined,
    bfChange: undefined,
    afChange: undefined,
    detailReasons: undefined,
    year: undefined,
    chengeType: undefined,
    competentDeptId: undefined,
    competentDeptName: undefined,
    managerId: undefined,
    managerName: undefined,
    maintenanceUnitName: undefined,
    maintenanceUnitId: undefined,
    undertakingUnitName: undefined,
    undertakingUnitId: undefined,
    reviewUnitName: undefined,
    reviewUnitId: undefined,
    state: undefined,
    revision: undefined,
  }
  formRef.value?.resetFields()
}
</script>
