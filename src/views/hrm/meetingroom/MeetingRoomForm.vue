<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="会议室名称" prop="roomName">
        <el-input v-model="formData.roomName" placeholder="请输入会议室名称" />
      </el-form-item>
      <el-form-item label="所在工作地点（全局字典）" prop="location">
        <el-select v-model="formData.location" placeholder="请选择所在工作地点（全局字典）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MEETING_ADDRESS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="具体位置" prop="address">
        <el-input v-model="formData.address" placeholder="请输入具体位置" />
      </el-form-item>
      <el-form-item label="可容纳人数" prop="capacity">
        <el-input v-model="formData.capacity" placeholder="请输入可容纳人数" />
      </el-form-item>
      <el-form-item label="会议室设备" prop="equipment">
        <el-input v-model="formData.equipment" placeholder="请输入会议室设备" />
      </el-form-item>
      <el-form-item label="会议室备注" prop="remarks">
        <el-input v-model="formData.remarks" placeholder="请输入会议室备注" />
      </el-form-item>
      <el-form-item label="会议室图片" prop="picture">
        <el-input v-model="formData.picture" placeholder="请输入会议室图片" />
      </el-form-item>
      <el-form-item label="状态：可预订、不可预订" prop="status">
        <el-select v-model="formData.status" placeholder="请选择状态：可预订、不可预订">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MEETING_BOOK_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { MeetingRoomApi, MeetingRoomVO } from '@/api/hrm/meetingroom'

/** 会议室管理 表单 */
defineOptions({ name: 'MeetingRoomForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  roomName: undefined,
  location: undefined,
  address: undefined,
  capacity: undefined,
  equipment: undefined,
  remarks: undefined,
  picture: undefined,
  status: undefined,
  createUserId: undefined,
  updateUserId: undefined,
  deletedFlag: undefined
})
const formRules = reactive({
  roomName: [{ required: true, message: '会议室名称不能为空', trigger: 'blur' }],
  location: [{ required: true, message: '所在工作地点（全局字典）不能为空', trigger: 'change' }],
  address: [{ required: true, message: '具体位置不能为空', trigger: 'blur' }],
  capacity: [{ required: true, message: '可容纳人数不能为空', trigger: 'blur' }],
  equipment: [{ required: true, message: '会议室设备不能为空', trigger: 'blur' }],
  createUserId: [{ required: true, message: '创建者ID（提交人与领用人可能不同）不能为空', trigger: 'blur' }],
  updateUserId: [{ required: true, message: '更新者ID不能为空', trigger: 'blur' }],
  deletedFlag: [{ required: true, message: '删除标记：1-正常，-1-已删除不能为空', trigger: 'blur' }]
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
      formData.value = await MeetingRoomApi.getMeetingRoom(id)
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
    const data = formData.value as unknown as MeetingRoomVO
    if (formType.value === 'create') {
      await MeetingRoomApi.createMeetingRoom(data)
      message.success(t('common.createSuccess'))
    } else {
      await MeetingRoomApi.updateMeetingRoom(data)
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
    roomName: undefined,
    location: undefined,
    address: undefined,
    capacity: undefined,
    equipment: undefined,
    remarks: undefined,
    picture: undefined,
    status: undefined,
    createUserId: undefined,
    updateUserId: undefined,
    deletedFlag: undefined
  }
  formRef.value?.resetFields()
}
</script>