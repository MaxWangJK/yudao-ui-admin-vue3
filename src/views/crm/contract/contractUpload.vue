<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="50%">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="144px"
      v-loading="formLoading"
    >
    <el-row>
      <el-col :span="24">
        <el-form-item label="上传文件" prop="contractFileUrl">
              <UploadFile v-model="formData.contractFileUrl" :limit="1" />

          <!-- <el-input v-model="formData.businessLicense" placeholder="请输入营业执照文件路径" /> -->
        </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'

/** 组织机构 表单 */
defineOptions({ name: 'OrganizationsForm' })
import * as ContractApi from '@/api/crm/contract'

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  contractFileUrl: undefined
})
const formRules = reactive({
  contractFileUrl: [{ required: true, message: '文件上传不能为空', trigger: 'change' }],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('上传文件')
  formType.value = id
  resetForm()
  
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
    const data = formData.value as unknown as OrganizationsVO
    data.customerId = formType.value
      await ContractApi.contractUpload(data)
      message.success(t('common.createSuccess'))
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
    contractFileUrl: undefined,
  }
  formRef.value?.resetFields()
}
</script>