<template>
  <ContentWrap>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      
      <!-- <el-form-item label="工作流编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item> -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="证明类型" prop="certificateType">
            <el-select v-model="formData.certificateType" placeholder="请选择证明类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_CERTIFICATE_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
           </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="申请日期" prop="applicationDate">
            <el-date-picker
            style="width:100%"
              v-model="formData.applicationDate"
              type="date"
              value-format="x"
              placeholder="选择申请日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请人" prop="userId">
            <el-input v-model="formData.userId" placeholder="请输入申请人ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所在部门" prop="">
            <el-input v-model="formData.reason" placeholder="请输入申请事由" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="身份证号" prop="">
            <el-input v-model="formData.reason" placeholder="请输入申请事由" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所属岗位" prop="">
            <el-input v-model="formData.reason" placeholder="请输入申请事由" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请事由" prop="reason">
            <el-input v-model="formData.reason" placeholder="请输入申请事由" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { CertificateRequestApi, CertificateRequestVO } from '@/api/hrm/certificaterequest'

/** 人事证明申请 表单 */
defineOptions({ name: 'CertificateRequestForm' })
import * as UserApi from '@/api/system/user'
import { propTypes } from '@/utils/propTypes'
import { useUserStore } from '@/store/modules/user'
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const props = defineProps({
  id: propTypes.number.def(undefined),
})
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  certificateType: undefined,
  applicationDate: undefined,
  reason: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '申请人ID不能为空', trigger: 'blur' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'blur' }],
  certificateType: [{ required: true, message: '证明类型（在职证明、实习证明）不能为空', trigger: 'change' }],
  applicationDate: [{ required: true, message: '申请日期不能为空', trigger: 'blur' }],
  reason: [{ required: true, message: '申请事由不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (id?: number) => {
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await CertificateRequestApi.getCertificateRequest(id)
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
    const data = formData.value as unknown as CertificateRequestVO
    if (!formType.value) {
      await CertificateRequestApi.createCertificateRequest(data)
      message.success(t('common.createSuccess'))
    } else {
      await CertificateRequestApi.updateCertificateRequest(data)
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
    userId: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    certificateType: undefined,
    applicationDate: undefined,
    reason: undefined
  }
  formRef.value?.resetFields()
}

/** 初始化 **/
const route = useRoute();
onMounted(async() => {
  formType.value = props.id ||  route.query.id;

  if (formType.value) {
    open(formType.value)
  } else {
    formData.value.userId = useUserStore().getUser.id
  }
  // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
})
</script>