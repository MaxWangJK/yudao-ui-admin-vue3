<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
    <el-form-item label="模块" prop="moduleName">
        <el-select
          v-model="formData.moduleName"
          placeholder="选择文件所属模块"
          clearable
          class="!w-240px"
        >
        <el-option
          v-for="dict in getStrDictOptions('module_type')"
          :key="dict.value"
          :label="dict.label"
          :value="dict.value"
        />
        </el-select>
      </el-form-item>
      <el-form-item label="阶段" prop="stage">
        <el-input v-model="formData.stage" placeholder="请输入阶段" />
      </el-form-item>
      <el-form-item label="乐观锁" prop="revision">
        <el-input v-model="formData.revision" placeholder="请输入乐观锁" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ModuleApi, ModuleVO } from '@/api/infra/module'
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'

/** 模块-阶段管理 表单 */
defineOptions({ name: 'ModuleForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  moduleName: undefined,
  stage: undefined,
  revision: undefined
})
const formRules = reactive({
  moduleName: [{ required: true, message: '模块名称不能为空', trigger: 'blur' }]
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
      formData.value = await ModuleApi.getModule(id)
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
    const data = formData.value as unknown as ModuleVO
    if (formType.value === 'create') {
      await ModuleApi.createModule(data)
      message.success(t('common.createSuccess'))
    } else {
      await ModuleApi.updateModule(data)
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
    moduleName: undefined,
    stage: undefined,
    revision: undefined
  }
  formRef.value?.resetFields()
}
</script>