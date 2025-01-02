<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="身份证号" prop="idNo">
        <el-input v-model="formData.idNo" placeholder="请输入身份证号" />
      </el-form-item>
      <el-form-item label="月份" prop="month">
        <el-input v-model="formData.month" placeholder="请输入月份" />
      </el-form-item>
      <el-form-item label="考勤状态" prop="attendStatus">
        <el-radio-group v-model="formData.attendStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="天数" prop="attendDays">
        <el-input v-model="formData.attendDays" placeholder="请输入天数" />
      </el-form-item>
      <el-form-item label="扣款" prop="deduction">
        <el-input v-model="formData.deduction" placeholder="请输入扣款" />
      </el-form-item>
      <el-form-item label="备注" prop="note">
        <el-input v-model="formData.note" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { AttendanceApi, AttendanceVO } from '@/api/arcb/salary/attendance'

/** 特殊考勤 表单 */
defineOptions({ name: 'AttendanceForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  idNo: undefined,
  month: undefined,
  attendStatus: undefined,
  attendDays: undefined,
  deduction: undefined,
  note: undefined,
})
const formRules = reactive({
  idNo: [{ required: true, message: '身份证号不能为空', trigger: 'blur' }],
  month: [{ required: true, message: '月份不能为空', trigger: 'blur' }],
  attendStatus: [{ required: true, message: '考勤状态不能为空', trigger: 'blur' }],
  attendDays: [{ required: true, message: '天数不能为空', trigger: 'blur' }],
  deduction: [{ required: true, message: '扣款不能为空', trigger: 'blur' }],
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
      formData.value = await AttendanceApi.getAttendance(id)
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
    const data = formData.value as unknown as AttendanceVO
    if (formType.value === 'create') {
      await AttendanceApi.createAttendance(data)
      message.success(t('common.createSuccess'))
    } else {
      await AttendanceApi.updateAttendance(data)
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
    idNo: undefined,
    month: undefined,
    attendStatus: undefined,
    attendDays: undefined,
    deduction: undefined,
    note: undefined,
  }
  formRef.value?.resetFields()
}
</script>