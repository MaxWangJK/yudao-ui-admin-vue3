<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="员工ID" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入员工ID" />
      </el-form-item>
      <el-form-item label="部门ID" prop="deptId">
        <el-input v-model="formData.deptId" placeholder="请输入部门ID" />
      </el-form-item>
      <el-form-item label="岗位ID" prop="postId">
        <el-input v-model="formData.postId" placeholder="请输入岗位ID" />
      </el-form-item>
      <el-form-item label="打卡状态（正常、迟到、早退、缺卡等）" prop="clockStatus">
        <el-select v-model="formData.clockStatus" placeholder="请选择打卡状态（正常、迟到、早退、缺卡等）">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.HRM_ CLOCK_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="打卡类型（正常上下班、加班）" prop="clockType">
        <el-select v-model="formData.clockType" placeholder="请选择打卡类型（正常上下班、加班）">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.HRM_CLOCK_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="打卡开始时间（上班打卡）" prop="clockInTime">
        <el-date-picker
          v-model="formData.clockInTime"
          type="date"
          value-format="x"
          placeholder="选择打卡开始时间（上班打卡）"
        />
      </el-form-item>
      <el-form-item label="打卡结束时间（下班打卡）" prop="clockOutTime">
        <el-date-picker
          v-model="formData.clockOutTime"
          type="date"
          value-format="x"
          placeholder="选择打卡结束时间（下班打卡）"
        />
      </el-form-item>
      <el-form-item label="日出勤时长（小时）" prop="attendanceDuration">
        <el-input v-model="formData.attendanceDuration" placeholder="请输入日出勤时长（小时）" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { AttendRecordApi, AttendRecordVO } from '@/api/hrm/attendrecord'

/** 考勤记录 表单 */
defineOptions({ name: 'AttendRecordForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  deptId: undefined,
  postId: undefined,
  clockStatus: undefined,
  clockType: undefined,
  clockInTime: undefined,
  clockOutTime: undefined,
  attendanceDuration: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '员工ID不能为空', trigger: 'blur' }],
  clockStatus: [{ required: true, message: '打卡状态（正常、迟到、早退、缺卡等）不能为空', trigger: 'change' }],
  clockType: [{ required: true, message: '打卡类型（正常上下班、加班）不能为空', trigger: 'change' }]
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
      formData.value = await AttendRecordApi.getAttendRecord(id)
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
    const data = formData.value as unknown as AttendRecordVO
    if (formType.value === 'create') {
      await AttendRecordApi.createAttendRecord(data)
      message.success(t('common.createSuccess'))
    } else {
      await AttendRecordApi.updateAttendRecord(data)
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
    userId: undefined,
    deptId: undefined,
    postId: undefined,
    clockStatus: undefined,
    clockType: undefined,
    clockInTime: undefined,
    clockOutTime: undefined,
    attendanceDuration: undefined
  }
  formRef.value?.resetFields()
}
</script>