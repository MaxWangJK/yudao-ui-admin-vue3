<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="通知类型（公告、新闻、制度）" prop="annoType">
        <el-select v-model="formData.annoType" placeholder="请选择通知类型（公告、新闻、制度）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_ANNO_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入标题" />
      </el-form-item>
      <el-form-item label="内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="公告类别（公告：人事任免、放假通知、其他）" prop="publishType">
        <el-select v-model="formData.publishType" placeholder="请选择公告类别（公告：人事任免、放假通知、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="署名" prop="publishName">
        <el-input v-model="formData.publishName" placeholder="请输入署名" />
      </el-form-item>
      <el-form-item label="附件" prop="attachment">
        <el-input v-model="formData.attachment" placeholder="请输入附件" />
      </el-form-item>
      <el-form-item label="发布模式（0=立即，1=定时）" prop="publishMode">
        <el-select v-model="formData.publishMode" placeholder="请选择发布模式（0=立即，1=定时）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_MODE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="计划发布时间. 立即发布时为空" prop="publishPlanTime">
        <el-date-picker
          v-model="formData.publishPlanTime"
          type="date"
          value-format="x"
          placeholder="选择计划发布时间. 立即发布时为空"
        />
      </el-form-item>
      <el-form-item label="实际发布时间" prop="publishRealTime">
        <el-date-picker
          v-model="formData.publishRealTime"
          type="date"
          value-format="x"
          placeholder="选择实际发布时间"
        />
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
      <el-form-item label="发布范围选择" prop="publishRanger">
        <el-input v-model="formData.publishRanger" placeholder="请输入发布范围选择" />
      </el-form-item>
      <el-form-item label="发布状态。已发布 未发布" prop="publishStatus">
        <el-select v-model="formData.publishStatus" placeholder="请选择发布状态。已发布 未发布">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_PUBLISH_STATUS)"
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
import { AnnouncementApi, AnnouncementVO } from '@/api/hrm/announcement'

/** 通知表（公告、新闻、制度） 表单 */
defineOptions({ name: 'AnnouncementForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  annoType: undefined,
  title: undefined,
  content: undefined,
  publishType: undefined,
  publishName: undefined,
  attachment: undefined,
  publishMode: undefined,
  publishPlanTime: undefined,
  publishRealTime: undefined,
  publishRangerType: undefined,
  publishRanger: undefined,
  publishStatus: undefined
})
const formRules = reactive({
  annoType: [{ required: true, message: '通知类型（公告、新闻、制度）不能为空', trigger: 'change' }],
  title: [{ required: true, message: '标题不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '内容不能为空', trigger: 'blur' }],
  publishName: [{ required: true, message: '署名不能为空', trigger: 'blur' }],
  publishMode: [{ required: true, message: '发布模式（0=立即，1=定时）不能为空', trigger: 'change' }]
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
      formData.value = await AnnouncementApi.getAnnouncement(id)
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
    const data = formData.value as unknown as AnnouncementVO
    if (formType.value === 'create') {
      await AnnouncementApi.createAnnouncement(data)
      message.success(t('common.createSuccess'))
    } else {
      await AnnouncementApi.updateAnnouncement(data)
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
    annoType: undefined,
    title: undefined,
    content: undefined,
    publishType: undefined,
    publishName: undefined,
    attachment: undefined,
    publishMode: undefined,
    publishPlanTime: undefined,
    publishRealTime: undefined,
    publishRangerType: undefined,
    publishRanger: undefined,
    publishStatus: undefined
  }
  formRef.value?.resetFields()
}
</script>