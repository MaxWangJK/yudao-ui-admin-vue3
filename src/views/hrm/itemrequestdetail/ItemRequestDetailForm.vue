<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="物品申请ID（关联 hrm_item_request）" prop="itemRequestId">
        <el-input v-model="formData.itemRequestId" placeholder="请输入物品申请ID（关联 hrm_item_request）" />
      </el-form-item>
      <el-form-item label="物品管理ID（关联 hrm_item）" prop="itemId">
        <el-input v-model="formData.itemId" placeholder="请输入物品管理ID（关联 hrm_item）" />
      </el-form-item>
      <el-form-item label="领用数量" prop="requestCount">
        <el-input v-model="formData.requestCount" placeholder="请输入领用数量" />
      </el-form-item>
      <el-form-item label="申请说明" prop="instructions">
        <el-input v-model="formData.instructions" placeholder="请输入申请说明" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ItemRequestDetailApi, ItemRequestDetailVO } from '@/api/hrm/itemrequestdetail'

/** 物品申请明细 表单 */
defineOptions({ name: 'ItemRequestDetailForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  itemRequestId: undefined,
  itemId: undefined,
  requestCount: undefined,
  instructions: undefined
})
const formRules = reactive({
  itemRequestId: [{ required: true, message: '物品申请ID（关联 hrm_item_request）不能为空', trigger: 'blur' }],
  itemId: [{ required: true, message: '物品管理ID（关联 hrm_item）不能为空', trigger: 'blur' }],
  requestCount: [{ required: true, message: '领用数量不能为空', trigger: 'blur' }]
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
      formData.value = await ItemRequestDetailApi.getItemRequestDetail(id)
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
    const data = formData.value as unknown as ItemRequestDetailVO
    if (formType.value === 'create') {
      await ItemRequestDetailApi.createItemRequestDetail(data)
      message.success(t('common.createSuccess'))
    } else {
      await ItemRequestDetailApi.updateItemRequestDetail(data)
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
    itemRequestId: undefined,
    itemId: undefined,
    requestCount: undefined,
    instructions: undefined
  }
  formRef.value?.resetFields()
}
</script>