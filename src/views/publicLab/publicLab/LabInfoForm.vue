<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="用户姓名" prop="userName">
        <el-input v-model="formData.userName" placeholder="请输入用户姓名" />
      </el-form-item>
      <el-form-item label="用户联系方式" prop="userContact">
        <el-input v-model="formData.userContact" placeholder="请输入用户联系方式" />
      </el-form-item>
      <el-form-item label="预约日期" prop="reservationDate">
        <el-date-picker
          v-model="formData.reservationDate"
          type="date"
          value-format="x"
          placeholder="选择预约日期"
        />
      </el-form-item>
      <el-form-item label="实验室名称" prop="labName">
        <el-input v-model="formData.labName" placeholder="请输入实验室名称" />
      </el-form-item>
      <el-form-item label="预约时长（小时）" prop="reservationDuration">
        <el-input v-model="formData.reservationDuration" placeholder="请输入预约时长（小时）" />
      </el-form-item>
      <el-form-item label="预约状态（如待审核、已确认、已拒绝等）" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio label="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="审核人ID" prop="reviewerId">
        <el-input v-model="formData.reviewerId" placeholder="请输入审核人ID" />
      </el-form-item>
      <el-form-item label="审核人姓名" prop="reviewerName">
        <el-input v-model="formData.reviewerName" placeholder="请输入审核人姓名" />
      </el-form-item>
      <el-form-item label="审核意见（如有）" prop="reviewComments">
        <el-input v-model="formData.reviewComments" placeholder="请输入审核意见（如有）" />
      </el-form-item>
      <el-form-item label="预约备注（如有）" prop="reservationNotes">
        <el-input v-model="formData.reservationNotes" placeholder="请输入预约备注（如有）" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { LabInfoApi, LabInfoVO } from '@/api/publicLab/publicLab'

/** 公共实验室信 表单 */
defineOptions({ name: 'LabInfoForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userName: undefined,
  userContact: undefined,
  reservationDate: undefined,
  labName: undefined,
  reservationDuration: undefined,
  status: undefined,
  reviewerId: undefined,
  reviewerName: undefined,
  reviewComments: undefined,
  reservationNotes: undefined,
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
      formData.value = await LabInfoApi.getLabInfo(id)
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
    const data = formData.value as unknown as LabInfoVO
    if (formType.value === 'create') {
      await LabInfoApi.createLabInfo(data)
      message.success(t('common.createSuccess'))
    } else {
      await LabInfoApi.updateLabInfo(data)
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
    userName: undefined,
    userContact: undefined,
    reservationDate: undefined,
    labName: undefined,
    reservationDuration: undefined,
    status: undefined,
    reviewerId: undefined,
    reviewerName: undefined,
    reviewComments: undefined,
    reservationNotes: undefined,
  }
  formRef.value?.resetFields()
}
</script>