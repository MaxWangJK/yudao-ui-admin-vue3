<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="岗位关联ID" prop="postId">
        <el-input v-model="formData.postId" placeholder="请输入岗位关联ID" />
      </el-form-item>
      <el-form-item label="考核类型" prop="assessType">
        <el-select v-model="formData.assessType" placeholder="请选择考核类型">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.HRM_ASSESS_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="考核名称" prop="assessName">
        <el-input v-model="formData.assessName" placeholder="请输入考核名称" />
      </el-form-item>
      <el-form-item label="考核详情" prop="assessDetail">
        <el-input v-model="formData.assessDetail" placeholder="请输入考核详情" />
      </el-form-item>
      <el-form-item label="分数分值" prop="score">
        <el-input v-model="formData.score" placeholder="请输入分数分值" />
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
import { PostAssessmentApi, PostAssessmentVO } from '@/api/system/postassessment'

/** 职位考核信息 表单 */
defineOptions({ name: 'PostAssessmentForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  postId: undefined,
  assessType: undefined,
  assessName: undefined,
  assessDetail: undefined,
  score: undefined
})
const formRules = reactive({
  postId: [{ required: true, message: '岗位关联ID不能为空', trigger: 'blur' }],
  assessName: [{ required: true, message: '考核名称不能为空', trigger: 'blur' }]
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
      formData.value = await PostAssessmentApi.getPostAssessment(id)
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
    const data = formData.value as unknown as PostAssessmentVO
    if (formType.value === 'create') {
      await PostAssessmentApi.createPostAssessment(data)
      message.success(t('common.createSuccess'))
    } else {
      await PostAssessmentApi.updatePostAssessment(data)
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
    postId: undefined,
    assessType: undefined,
    assessName: undefined,
    assessDetail: undefined,
    score: undefined
  }
  formRef.value?.resetFields()
}
</script>