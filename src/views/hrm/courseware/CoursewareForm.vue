<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="课件名称" prop="coursewareName">
        <el-input v-model="formData.coursewareName" placeholder="请输入课件名称" />
      </el-form-item>
      <el-form-item label="作者" prop="author">
        <el-input v-model="formData.author" placeholder="请输入作者" />
      </el-form-item>
      <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="课程类型" prop="courseType">
        <el-select v-model="formData.courseType" placeholder="请选择课程类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_COURSE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="适合学习的部门. 逗号分隔的部门id" prop="suitableDept">
        <el-input v-model="formData.suitableDept" placeholder="请输入适合学习的部门. 逗号分隔的部门id" />
      </el-form-item>
      <el-form-item label="课件内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="视频附件" prop="videoAttachment">
        <el-input v-model="formData.videoAttachment" placeholder="请输入视频附件" />
      </el-form-item>
      <el-form-item label="课件大纲" prop="outline">
        <el-input v-model="formData.outline" placeholder="请输入课件大纲" />
      </el-form-item>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="课件详情" name="coursewareDetail">
        <CoursewareDetailForm ref="coursewareDetailFormRef" :courseware-id="formData.id" />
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
import { CoursewareApi, CoursewareVO } from '@/api/hrm/courseware'
import CoursewareDetailForm from './components/CoursewareDetailForm.vue'

/** 课件 表单 */
defineOptions({ name: 'CoursewareForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  coursewareName: undefined,
  author: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  courseType: undefined,
  suitableDept: undefined,
  content: undefined,
  videoAttachment: undefined,
  outline: undefined
})
const formRules = reactive({
  coursewareName: [{ required: true, message: '课件名称不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('coursewareDetail')
const coursewareDetailFormRef = ref()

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
      formData.value = await CoursewareApi.getCourseware(id)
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
    await coursewareDetailFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'coursewareDetail'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as CoursewareVO
    // 拼接子表的数据
    data.coursewareDetails = coursewareDetailFormRef.value.getData()
    if (formType.value === 'create') {
      await CoursewareApi.createCourseware(data)
      message.success(t('common.createSuccess'))
    } else {
      await CoursewareApi.updateCourseware(data)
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
    coursewareName: undefined,
    author: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    courseType: undefined,
    suitableDept: undefined,
    content: undefined,
    videoAttachment: undefined,
    outline: undefined
  }
  formRef.value?.resetFields()
}
</script>