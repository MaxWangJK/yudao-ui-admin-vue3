<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="领用人ID" prop="applicantId">
        <el-input v-model="formData.applicantId" placeholder="请输入领用人ID" />
      </el-form-item>
      <el-form-item label="申请日期" prop="requestDate">
        <el-date-picker
          v-model="formData.requestDate"
          type="date"
          value-format="x"
          placeholder="选择申请日期"
        />
      </el-form-item>
      <el-form-item label="领用人电子签名" prop="eSignature">
        <el-input v-model="formData.eSignature" placeholder="请输入领用人电子签名" />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="物品申请明细" name="itemRequestDetail">
        <ItemRequestDetailForm ref="itemRequestDetailFormRef" :item-request-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ItemRequestApi, ItemRequestVO } from '@/api/hrm/itemrequest'
import ItemRequestDetailForm from './components/ItemRequestDetailForm.vue'

/** 物品申请 表单 */
defineOptions({ name: 'ItemRequestForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  applicantId: undefined,
  requestDate: undefined,
  eSignature: undefined,
  processInstanceId: undefined,
  auditStatus: undefined
})
const formRules = reactive({
  applicantId: [{ required: true, message: '领用人ID不能为空', trigger: 'blur' }],
  requestDate: [{ required: true, message: '申请日期不能为空', trigger: 'blur' }],
  eSignature: [{ required: true, message: '领用人电子签名不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('itemRequestDetail')
const itemRequestDetailFormRef = ref()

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
      formData.value = await ItemRequestApi.getItemRequest(id)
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
  // 校验子表单
  try {
    await itemRequestDetailFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'itemRequestDetail'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ItemRequestVO
    // 拼接子表的数据
    data.itemRequestDetails = itemRequestDetailFormRef.value.getData()
    if (formType.value === 'create') {
      await ItemRequestApi.createItemRequest(data)
      message.success(t('common.createSuccess'))
    } else {
      await ItemRequestApi.updateItemRequest(data)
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
    applicantId: undefined,
    requestDate: undefined,
    eSignature: undefined,
    processInstanceId: undefined,
    auditStatus: undefined
  }
  formRef.value?.resetFields()
}
</script>