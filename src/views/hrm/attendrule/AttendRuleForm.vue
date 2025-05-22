<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="规则名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入规则名称" />
      </el-form-item>
      <el-form-item label="是否允许加班" prop="isOvertimeAllowed">
        <el-radio-group v-model="formData.isOvertimeAllowed">
          <el-radio
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="下班多少分钟后算加班" prop="overtimeStartAfter">
        <el-input v-model="formData.overtimeStartAfter" placeholder="请输入下班多少分钟后算加班" />
      </el-form-item>
      <el-form-item label="休息日打卡规则：1交替一次 2交替多次" prop="restDayMode">
        <el-select v-model="formData.restDayMode" placeholder="请选择休息日打卡规则：1交替一次 2交替多次">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_REST_DAY_MODE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="法定假日是否需要打卡" prop="holidayPunchRequired">
        <el-radio-group v-model="formData.holidayPunchRequired">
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
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="考勤班次" name="attendShift">
        <AttendShiftForm ref="attendShiftFormRef" :rule-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="考勤关系" name="userAttendRelation">
        <UserAttendRelationForm ref="userAttendRelationFormRef" :rule-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { AttendRuleApi, AttendRuleVO } from '@/api/hrm/attendrule'
import AttendShiftForm from './components/AttendShiftForm.vue'
import UserAttendRelationForm from './components/UserAttendRelationForm.vue'

/** 考勤规则 表单 */
defineOptions({ name: 'AttendRuleForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  name: undefined,
  isOvertimeAllowed: undefined,
  overtimeStartAfter: undefined,
  restDayMode: undefined,
  holidayPunchRequired: undefined
})
const formRules = reactive({
  name: [{ required: true, message: '规则名称不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('attendShift')
const attendShiftFormRef = ref()
const userAttendRelationFormRef = ref()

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
      formData.value = await AttendRuleApi.getAttendRule(id)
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
    await attendShiftFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'attendShift'
    return
  }
  try {
    await userAttendRelationFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'userAttendRelation'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as AttendRuleVO
    // 拼接子表的数据
    data.attendShifts = attendShiftFormRef.value.getData()
    data.userAttendRelations = userAttendRelationFormRef.value.getData()
    if (formType.value === 'create') {
      await AttendRuleApi.createAttendRule(data)
      message.success(t('common.createSuccess'))
    } else {
      await AttendRuleApi.updateAttendRule(data)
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
    isOvertimeAllowed: undefined,
    overtimeStartAfter: undefined,
    restDayMode: undefined,
    holidayPunchRequired: undefined
  }
  formRef.value?.resetFields()
}
</script>