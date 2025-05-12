<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="180px"
      v-loading="formLoading"
    >
      <el-form-item label="平台名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入平台名称" />
      </el-form-item>
      <el-form-item label="对接模式" prop="dockingMode">
        <el-select v-model="formData.dockingMode" placeholder="请选择对接模式">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.DOCKING_MODE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="技术对接人力（小时）" prop="dockingHours">
        <el-input v-model="formData.dockingHours" placeholder="请输入技术对接人力（小时）" />
      </el-form-item>
      <el-form-item label="单点登录" prop="singleSignOn">
        <el-radio-group v-model="formData.singleSignOn">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.SYNCHRONIZATION_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="架构同步" prop="architectureSynchronization">
        <el-radio-group v-model="formData.architectureSynchronization">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.SYNCHRONIZATION_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="出差单同步" prop="businessTripSynchronization">
        <el-radio-group v-model="formData.businessTripSynchronization">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.SYNCHRONIZATION_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="订单同步" prop="orderSynchronization">
        <el-radio-group v-model="formData.orderSynchronization">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.SYNCHRONIZATION_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="账单同步" prop="billSynchronization">
        <el-radio-group v-model="formData.billSynchronization">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.SYNCHRONIZATION_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="审批/消息同步" prop="approvalMessageSynchronization">
        <el-radio-group v-model="formData.approvalMessageSynchronization">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.SYNCHRONIZATION_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="对接产品类型" prop="dockingProductSynchronization">
        <el-select v-model="formData.dockingProductSynchronization" placeholder="请选择对接产品类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.MATCHING_PRODUCT_TYPES)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="进度" prop="progress">
        <el-select v-model="formData.progress" placeholder="请选择进度">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROGRESS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" prop="notes">
        <el-input v-model="formData.notes" type="textarea" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { TechnicalDockingChecklistApi, TechnicalDockingChecklistVO } from '@/api/crm/technicaldockingchecklist'

/** 技术对接清单 表单 */
defineOptions({ name: 'TechnicalDockingChecklistForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  name: undefined,
  dockingMode: undefined,
  dockingHours: undefined,
  singleSignOn: undefined,
  architectureSynchronization: undefined,
  businessTripSynchronization: undefined,
  orderSynchronization: undefined,
  billSynchronization: undefined,
  approvalMessageSynchronization: undefined,
  dockingProductSynchronization: undefined,
  progress: undefined,
  notes: undefined,
})
const formRules = reactive({
  name: [{ required: true, message: '平台名称不能为空', trigger: 'blur' }],
  dockingMode: [{ required: true, message: '对接模式不能为空', trigger: 'change' }],
  dockingHours: [{ required: true, message: '技术对接人力（小时）不能为空', trigger: 'blur' }],
  singleSignOn: [{ required: true, message: '单点登录不能为空', trigger: 'blur' }],
  architectureSynchronization: [{ required: true, message: '架构同步不能为空', trigger: 'blur' }],
  businessTripSynchronization: [{ required: true, message: '出差单同步不能为空', trigger: 'blur' }],
  orderSynchronization: [{ required: true, message: '订单同步不能为空', trigger: 'blur' }],
  billSynchronization: [{ required: true, message: '账单同步不能为空', trigger: 'blur' }],
  approvalMessageSynchronization: [{ required: true, message: '审批/消息同步不能为空', trigger: 'blur' }],
  dockingProductSynchronization: [{ required: true, message: '对接产品类型不能为空', trigger: 'change' }],
  progress: [{ required: true, message: '进度不能为空', trigger: 'change' }],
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
      formData.value = await TechnicalDockingChecklistApi.getTechnicalDockingChecklist(id)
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
    const data = formData.value as unknown as TechnicalDockingChecklistVO
    if (formType.value === 'create') {
      await TechnicalDockingChecklistApi.createTechnicalDockingChecklist(data)
      message.success(t('common.createSuccess'))
    } else {
      await TechnicalDockingChecklistApi.updateTechnicalDockingChecklist(data)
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
    name: undefined,
    dockingMode: undefined,
    dockingHours: undefined,
    singleSignOn: undefined,
    architectureSynchronization: undefined,
    businessTripSynchronization: undefined,
    orderSynchronization: undefined,
    billSynchronization: undefined,
    approvalMessageSynchronization: undefined,
    dockingProductSynchronization: undefined,
    progress: undefined,
    notes: undefined,
  }
  formRef.value?.resetFields()
}
</script>
