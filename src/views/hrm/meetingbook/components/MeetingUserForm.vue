<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
  >
    <el-table :data="formData" class="-mt-10px">
      <el-table-column label="序号" type="index" width="100" />
       <el-table-column label="员工ID，关联员工信息表" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.userId`" :rules="formRules.userId" class="mb-0px!">
            <el-input v-model="row.userId" placeholder="请输入员工ID，关联员工信息表" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="签到状态" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.checkinStatus`" :rules="formRules.checkinStatus" class="mb-0px!">
            <el-select v-model="row.checkinStatus" placeholder="请选择签到状态">
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MEETING_SIGN_STATUS)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
            </el-select>
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="确认情况" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.confirmStatus`" :rules="formRules.confirmStatus" class="mb-0px!">
            <el-select v-model="row.confirmStatus" placeholder="请选择确认情况">
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MEETING_CONFIRM_STATUS)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
            </el-select>
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="确认时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.confirmTime`" :rules="formRules.confirmTime" class="mb-0px!">
            <el-date-picker
              v-model="row.confirmTime"
              type="date"
              value-format="x"
              placeholder="选择确认时间"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="right" label="操作" width="60">
        <template #default="{ $index }">
          <el-button @click="handleDelete($index)" link>—</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-form>
  <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加会议参会人</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { MeetingBookApi } from '@/api/hrm/meetingbook'

const props = defineProps<{
  bookMeetingId: undefined // 会议ID，关联 hrm_book_meeting 表（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  bookMeetingId: [{ required: true, message: '会议ID，关联 hrm_book_meeting 表不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '员工ID，关联员工信息表不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.bookMeetingId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MeetingBookApi.getMeetingUserListByBookMeetingId(val)
    } finally {
      formLoading.value = false
    }
  },
  { immediate: true }
)

/** 新增按钮操作 */
const handleAdd = () => {
  const row = {
    id: undefined,
    bookMeetingId: undefined,
    userId: undefined,
    checkinStatus: undefined,
    confirmStatus: undefined,
    confirmTime: undefined
  }
  row.bookMeetingId = props.bookMeetingId
  formData.value.push(row)
}

/** 删除按钮操作 */
const handleDelete = (index) => {
  formData.value.splice(index, 1)
}

/** 表单校验 */
const validate = () => {
  return formRef.value.validate()
}

/** 表单值 */
const getData = () => {
  return formData.value
}

defineExpose({ validate, getData })
</script>