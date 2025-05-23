<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="所属考勤规则ID" prop="ruleId">
        <el-input v-model="formData.ruleId" placeholder="请输入所属考勤规则ID" />
      </el-form-item>
      <el-form-item label="调度类型：1=按天，2=按周，3=按月" prop="scheduleType">
        <el-select v-model="formData.scheduleType" placeholder="请选择调度类型：1=按天，2=按周，3=按月">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="调度下标：日(从1开始)，周(1~7)，月(1~12)" prop="dayIndex">
        <el-input v-model="formData.dayIndex" placeholder="请输入调度下标：日(从1开始)，周(1~7)，月(1~12)" />
      </el-form-item>
      <el-form-item label="班次ID（为空表示休息）" prop="shiftId">
        <el-input v-model="formData.shiftId" placeholder="请输入班次ID（为空表示休息）" />
      </el-form-item>
      <el-form-item label="是否工作日（true 表示需打卡）" prop="isWorkingDay">
        <el-radio-group v-model="formData.isWorkingDay">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="备注说明" prop="remarks">
        <el-input v-model="formData.remarks" placeholder="请输入备注说明" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { AttendScheduleConfigApi, AttendScheduleConfigVO } from '@/api/hrm/attendscheduleconfig'

/** 考勤排班调度配置 表单 */
defineOptions({ name: 'AttendScheduleConfigForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  ruleId: undefined,
  scheduleType: undefined,
  dayIndex: undefined,
  shiftId: undefined,
  isWorkingDay: undefined,
  remarks: undefined
})
const formRules = reactive({
  ruleId: [{ required: true, message: '所属考勤规则ID不能为空', trigger: 'blur' }],
  scheduleType: [{ required: true, message: '调度类型：1=按天，2=按周，3=按月不能为空', trigger: 'change' }],
  dayIndex: [{ required: true, message: '调度下标：日(从1开始)，周(1~7)，月(1~12)不能为空', trigger: 'blur' }],
  isWorkingDay: [{ required: true, message: '是否工作日（true 表示需打卡）不能为空', trigger: 'blur' }]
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
      formData.value = await AttendScheduleConfigApi.getAttendScheduleConfig(id)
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
    const data = formData.value as unknown as AttendScheduleConfigVO
    if (formType.value === 'create') {
      await AttendScheduleConfigApi.createAttendScheduleConfig(data)
      message.success(t('common.createSuccess'))
    } else {
      await AttendScheduleConfigApi.updateAttendScheduleConfig(data)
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
    ruleId: undefined,
    scheduleType: undefined,
    dayIndex: undefined,
    shiftId: undefined,
    isWorkingDay: undefined,
    remarks: undefined
  }
  formRef.value?.resetFields()
}
</script>