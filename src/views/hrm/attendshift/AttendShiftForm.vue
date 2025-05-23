<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="所属考勤规则" prop="ruleId">
        <el-input v-model="formData.ruleId" placeholder="请输入所属考勤规则" />
      </el-form-item>
      <el-form-item label="班次名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入班次名称" />
      </el-form-item>
      <el-form-item label="班次类型：1固定班次 2轮班制（三班倒）" prop="shiftType">
        <el-select v-model="formData.shiftType" placeholder="请选择班次类型：1固定班次 2轮班制（三班倒）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_SHIFT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否包含休息时段" prop="restIncluded">
        <el-radio-group v-model="formData.restIncluded">
          <el-radio
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { AttendShiftApi, AttendShiftVO } from '@/api/hrm/attendshift'

/** 考勤班次 表单 */
defineOptions({ name: 'AttendShiftForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  ruleId: undefined,
  name: undefined,
  shiftType: undefined,
  restIncluded: undefined
})
const formRules = reactive({
  ruleId: [{ required: true, message: '所属考勤规则不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '班次名称不能为空', trigger: 'blur' }]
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
      formData.value = await AttendShiftApi.getAttendShift(id)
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
    const data = formData.value as unknown as AttendShiftVO
    if (formType.value === 'create') {
      await AttendShiftApi.createAttendShift(data)
      message.success(t('common.createSuccess'))
    } else {
      await AttendShiftApi.updateAttendShift(data)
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
    name: undefined,
    shiftType: undefined,
    restIncluded: undefined
  }
  formRef.value?.resetFields()
}
</script>