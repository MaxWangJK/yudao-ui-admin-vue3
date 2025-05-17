<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等" prop="careType">
        <el-select v-model="formData.careType" placeholder="请选择关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_CARA_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知主题" prop="noticeTitle">
        <el-input v-model="formData.noticeTitle" placeholder="请输入通知主题" />
      </el-form-item>
      <el-form-item label="发布范围类型 1公司 2部门 3人员" prop="publishRangerType">
        <el-select v-model="formData.publishRangerType" placeholder="请选择发布范围类型 1公司 2部门 3人员">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_RANGER_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="发送时间方式（字典）：前一天、当天、后一天" prop="releaseMethod">
        <el-select v-model="formData.releaseMethod" placeholder="请选择发送时间方式（字典）：前一天、当天、后一天">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELEASE_METHOD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="发布范围选择" prop="publishRanger">
        <el-input v-model="formData.publishRanger" placeholder="请输入发布范围选择" />
      </el-form-item>
      <el-form-item label="发布时间" prop="releaseTime">
        <el-date-picker
          v-model="formData.releaseTime"
          type="date"
          value-format="x"
          placeholder="选择发布时间"
        />
      </el-form-item>
      <el-form-item label="发布日期/节日日期" prop="releaseDate">
        <el-date-picker
          v-model="formData.releaseDate"
          type="date"
          value-format="x"
          placeholder="选择发布日期/节日日期"
        />
      </el-form-item>
      <el-form-item label="通知方式（字典）：邮件、短信、系统通知" prop="noticeMethod">
        <el-select v-model="formData.noticeMethod" placeholder="请选择通知方式（字典）：邮件、短信、系统通知">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_NOTICE_METHOD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知内容" prop="noticeContent">
        <Editor v-model="formData.noticeContent" height="150px" />
      </el-form-item>
      <el-form-item label="入职关怀日期类型" prop="employmentDateType">
        <el-select v-model="formData.employmentDateType" placeholder="请选择入职关怀日期类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOYMENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="入职关怀发送通知" prop="employmentNoticeType">
        <el-select v-model="formData.employmentNoticeType" placeholder="请选择入职关怀发送通知">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOYMENT_NOTICE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="自定义通知类型" prop="diyType">
        <el-select v-model="formData.diyType" placeholder="请选择自定义通知类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_DIY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="自定义事件名称" prop="diyEventType">
        <el-select v-model="formData.diyEventType" placeholder="请选择自定义事件名称">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_DIY_EVENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
import { CareNoticeApi, CareNoticeVO } from '@/api/hrm/carenotice'

/** 关怀通知 表单 */
defineOptions({ name: 'CareNoticeForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  careType: undefined,
  noticeTitle: undefined,
  publishRangerType: undefined,
  releaseMethod: undefined,
  publishRanger: undefined,
  releaseTime: undefined,
  releaseDate: undefined,
  noticeMethod: undefined,
  noticeContent: undefined,
  employmentDateType: undefined,
  employmentNoticeType: undefined,
  diyType: undefined,
  diyEventType: undefined
})
const formRules = reactive({
  careType: [{ required: true, message: '关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等不能为空', trigger: 'change' }],
  noticeTitle: [{ required: true, message: '通知主题不能为空', trigger: 'blur' }],
  releaseMethod: [{ required: true, message: '发送时间方式（字典）：前一天、当天、后一天不能为空', trigger: 'change' }],
  releaseTime: [{ required: true, message: '发布时间不能为空', trigger: 'blur' }],
  noticeMethod: [{ required: true, message: '通知方式（字典）：邮件、短信、系统通知不能为空', trigger: 'change' }],
  noticeContent: [{ required: true, message: '通知内容不能为空', trigger: 'blur' }]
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
      formData.value = await CareNoticeApi.getCareNotice(id)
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
    const data = formData.value as unknown as CareNoticeVO
    if (formType.value === 'create') {
      await CareNoticeApi.createCareNotice(data)
      message.success(t('common.createSuccess'))
    } else {
      await CareNoticeApi.updateCareNotice(data)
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
    careType: undefined,
    noticeTitle: undefined,
    publishRangerType: undefined,
    releaseMethod: undefined,
    publishRanger: undefined,
    releaseTime: undefined,
    releaseDate: undefined,
    noticeMethod: undefined,
    noticeContent: undefined,
    employmentDateType: undefined,
    employmentNoticeType: undefined,
    diyType: undefined,
    diyEventType: undefined
  }
  formRef.value?.resetFields()
}
</script>