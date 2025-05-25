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
        <el-col :span="12">
          <el-form-item label="机构名称" prop="orgName">
            <el-input v-model="formData.orgName" placeholder="请输入机构名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="工作地址" prop="workplace">
            <el-input v-model="formData.workplace" placeholder="请输入工作地址" />
          </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="企业微信凭证" prop="corpId">
          <el-input v-model="formData.corpId" placeholder="请输入企业微信凭证" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="企业微信凭证密钥" prop="corpSecret">
          <el-input v-model="formData.corpSecret" placeholder="请输入企业微信凭证密钥" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="主体名称" prop="subjectName">
          <el-input v-model="formData.subjectName" placeholder="请输入主体名称" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="统一信用代码" prop="creditCode">
          <el-input v-model="formData.creditCode" placeholder="请输入统一信用代码" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="法人代表" prop="legalRepresentative">
          <el-input v-model="formData.legalRepresentative" placeholder="请输入法人代表" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="注册地址" prop="registeredAddress">
          <el-input v-model="formData.registeredAddress" placeholder="请输入注册地址" />
        </el-form-item>
      </el-col>
      
      <el-col :span="12">
        <el-form-item label="银行账号" prop="bankAccount">
          <el-input v-model="formData.bankAccount" placeholder="请输入银行账号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="合作类型" prop="partnerType">
          <el-select v-model="formData.partnerType" clearable placeholder="请选择合作类型">
            <el-option
              v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PARTNER_TYPE1)"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="开户行" prop="bankName">
          <el-input v-model="formData.bankName" placeholder="请输入开户行" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="营业执照文件路径" prop="businessLicense">
            <UploadImg v-model="formData.businessLicense" />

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
import { OrganizationsApi, OrganizationsVO } from '@/api/system/organizations'
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'

/** 组织机构 表单 */
defineOptions({ name: 'OrganizationsForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  orgName: undefined,
  workplace: undefined,
  corpId: undefined,
  corpSecret: undefined,
  subjectName: undefined,
  creditCode: undefined,
  legalRepresentative: undefined,
  registeredAddress: undefined,
  bankName: undefined,
  bankAccount: undefined,
  businessLicense: undefined
})
const formRules = reactive({
  orgName: [{ required: true, message: '机构名称不能为空', trigger: 'blur' }],
  corpId: [{ required: true, message: '企业微信凭证不能为空', trigger: 'blur' }],
  corpSecret: [{ required: true, message: '企业微信凭证密钥不能为空', trigger: 'blur' }],
  subjectName: [{ required: true, message: '主体名称不能为空', trigger: 'blur' }],
  creditCode: [{ required: true, message: '统一信用代码不能为空', trigger: 'blur' }],
  legalRepresentative: [{ required: true, message: '法人代表不能为空', trigger: 'blur' }],
  registeredAddress: [{ required: true, message: '注册地址不能为空', trigger: 'blur' }],
  bankAccount: [{ required: true, message: '银行账号不能为空', trigger: 'blur' }],
  partnerType: [{ required: true, message: '合作类型不能为空', trigger: 'blur' }],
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
      formData.value = await OrganizationsApi.getOrganizations(id)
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
    const data = formData.value as unknown as OrganizationsVO
    if (formType.value === 'create') {
      await OrganizationsApi.createOrganizations(data)
      message.success(t('common.createSuccess'))
    } else {
      await OrganizationsApi.updateOrganizations(data)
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
    orgName: undefined,
    workplace: undefined,
    corpId: undefined,
    corpSecret: undefined,
    subjectName: undefined,
    creditCode: undefined,
    legalRepresentative: undefined,
    registeredAddress: undefined,
    bankName: undefined,
    bankAccount: undefined,
    businessLicense: undefined
  }
  formRef.value?.resetFields()
}
</script>