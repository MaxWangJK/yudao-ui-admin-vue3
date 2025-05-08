<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="会议室ID" prop="meetingRoomId">
        <el-input v-model="formData.meetingRoomId" placeholder="请输入会议室ID" />
      </el-form-item>
      <el-form-item label="会议名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入会议名称" />
      </el-form-item>
      <el-form-item label="会议开始时间" prop="startTime">
        <el-date-picker
          v-model="formData.startTime"
          type="date"
          value-format="x"
          placeholder="选择会议开始时间"
        />
      </el-form-item>
      <el-form-item label="会议结束时间" prop="endTime">
        <el-date-picker
          v-model="formData.endTime"
          type="date"
          value-format="x"
          placeholder="选择会议结束时间"
        />
      </el-form-item>
      <el-form-item label="会议内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="会议提醒（字典：5分钟,10分钟,15分钟,30分钟,60分钟,前一天）" prop="tip">
        <el-select v-model="formData.tip" placeholder="请选择会议提醒（字典：5分钟,10分钟,15分钟,30分钟,60分钟,前一天）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MEETING_NOTICE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="状态：取消预订、已预订" prop="status">
        <el-select v-model="formData.status" placeholder="请选择状态：取消预订、已预订">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MEETING_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="部门ID" prop="deptId">
        <el-input v-model="formData.deptId" placeholder="请输入部门ID" />
      </el-form-item>
      <el-form-item label="创建者ID（提交人与领用人可能不同）" prop="createUserId">
        <el-input v-model="formData.createUserId" placeholder="请输入创建者ID（提交人与领用人可能不同）" />
      </el-form-item>
      <el-form-item label="更新者ID" prop="updateUserId">
        <el-input v-model="formData.updateUserId" placeholder="请输入更新者ID" />
      </el-form-item>
      <el-form-item label="删除标记：1-正常，-1-已删除" prop="deletedFlag">
        <el-input v-model="formData.deletedFlag" placeholder="请输入删除标记：1-正常，-1-已删除" />
      </el-form-item>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="会议参会人" name="meetingUser">
        <MeetingUserForm ref="meetingUserFormRef" :book-meeting-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { MeetingBookApi, MeetingBookVO } from '@/api/hrm/meetingbook'
import MeetingUserForm from './components/MeetingUserForm.vue'

/** 会议室预约 表单 */
defineOptions({ name: 'MeetingBookForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  meetingRoomId: undefined,
  name: undefined,
  startTime: undefined,
  endTime: undefined,
  content: undefined,
  tip: undefined,
  status: undefined,
  deptId: undefined,
  createUserId: undefined,
  updateUserId: undefined,
  deletedFlag: undefined
})
const formRules = reactive({
  meetingRoomId: [{ required: true, message: '会议室ID不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '会议名称不能为空', trigger: 'blur' }],
  startTime: [{ required: true, message: '会议开始时间不能为空', trigger: 'blur' }],
  endTime: [{ required: true, message: '会议结束时间不能为空', trigger: 'blur' }],
  deptId: [{ required: true, message: '部门ID不能为空', trigger: 'blur' }],
  createUserId: [{ required: true, message: '创建者ID（提交人与领用人可能不同）不能为空', trigger: 'blur' }],
  updateUserId: [{ required: true, message: '更新者ID不能为空', trigger: 'blur' }],
  deletedFlag: [{ required: true, message: '删除标记：1-正常，-1-已删除不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('meetingUser')
const meetingUserFormRef = ref()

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
      formData.value = await MeetingBookApi.getMeetingBook(id)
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
    await meetingUserFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'meetingUser'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as MeetingBookVO
    // 拼接子表的数据
    data.meetingUsers = meetingUserFormRef.value.getData()
    if (formType.value === 'create') {
      await MeetingBookApi.createMeetingBook(data)
      message.success(t('common.createSuccess'))
    } else {
      await MeetingBookApi.updateMeetingBook(data)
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
    meetingRoomId: undefined,
    name: undefined,
    startTime: undefined,
    endTime: undefined,
    content: undefined,
    tip: undefined,
    status: undefined,
    deptId: undefined,
    createUserId: undefined,
    updateUserId: undefined,
    deletedFlag: undefined
  }
  formRef.value?.resetFields()
}
</script>