<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="客户名称" prop="customerName">
        <el-input v-model="formData.customerName" placeholder="请输入客户名称" />
      </el-form-item>
      <el-form-item label="宝塔面板URL" prop="baotaUrl">
        <el-input v-model="formData.baotaUrl" placeholder="请输入宝塔面板URL" />
      </el-form-item>
      <el-form-item label="宝塔面板账号" prop="username">
        <el-input v-model="formData.username" placeholder="请输入宝塔面板账号" />
      </el-form-item>
      <el-form-item label="宝塔面板密码" prop="password">
        <el-input 
          v-model="formData.password" 
          type="password" 
          placeholder="请输入宝塔面板密码" 
          show-password 
        />
      </el-form-item>
      <el-form-item label="服务器root账号" prop="rootUsername">
        <el-input v-model="formData.rootUsername" placeholder="请输入服务器root账号" />
      </el-form-item>
      <el-form-item label="服务器root密码" prop="rootPassword">
        <el-input 
          v-model="formData.rootPassword" 
          type="password" 
          placeholder="请输入服务器root密码" 
          show-password 
        />
      </el-form-item>
      <el-form-item label="MySQL账号" prop="mysqlUsername">
        <el-input v-model="formData.mysqlUsername" placeholder="请输入MySQL账号" />
      </el-form-item>
      <el-form-item label="MySQL密码" prop="mysqlPassword">
        <el-input 
          v-model="formData.mysqlPassword" 
          type="password" 
          placeholder="请输入MySQL密码" 
          show-password 
        />
      </el-form-item>
      <el-form-item label="Redis密码" prop="redisPassword">
        <el-input 
          v-model="formData.redisPassword" 
          type="password" 
          placeholder="请输入Redis密码" 
          show-password 
        />
      </el-form-item>
      <el-form-item label="公网IP" prop="publicIp">
        <el-input v-model="formData.publicIp" placeholder="请输入公网IP" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData.remark" placeholder="请输入备注" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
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
import { InfoApi, Info } from '@/api/baota/baotainfo'

/** 客户宝塔信息 表单 */
defineOptions({ name: 'InfoForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  customerName: undefined,
  baotaUrl: undefined,
  username: undefined,
  password: undefined,
  rootUsername: undefined,
  rootPassword: undefined,
  mysqlUsername: undefined,
  mysqlPassword: undefined,
  redisPassword: undefined,
  publicIp: undefined,
  remark: undefined,
  status: undefined
})
const formRules = reactive({
  customerName: [{ required: true, message: '客户名称不能为空', trigger: 'blur' }],
  baotaUrl: [{ required: true, message: '宝塔面板URL不能为空', trigger: 'blur' }],
  username: [{ required: true, message: '宝塔面板账号不能为空', trigger: 'blur' }],
  password: [{ required: true, message: '宝塔面板密码不能为空', trigger: 'blur' }],
  rootUsername: [{ required: true, message: '服务器root账号不能为空', trigger: 'blur' }],
  rootPassword: [{ required: true, message: '服务器root密码不能为空', trigger: 'blur' }],
  mysqlUsername: [{ required: true, message: 'MySQL账号不能为空', trigger: 'blur' }],
  mysqlPassword: [{ required: true, message: 'MySQL密码不能为空', trigger: 'blur' }],
  redisPassword: [{ required: true, message: 'Redis密码不能为空', trigger: 'blur' }],
  publicIp: [{ required: true, message: '公网IP不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '状态不能为空', trigger: 'blur' }]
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
      formData.value = await InfoApi.getInfo(id)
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
    const data = formData.value as unknown as Info
    if (formType.value === 'create') {
      await InfoApi.createInfo(data)
      message.success(t('common.createSuccess'))
    } else {
      await InfoApi.updateInfo(data)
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
    customerName: undefined,
    baotaUrl: undefined,
    username: undefined,
    password: undefined,
    rootUsername: undefined,
    rootPassword: undefined,
    mysqlUsername: undefined,
    mysqlPassword: undefined,
    redisPassword: undefined,
    publicIp: undefined,
    remark: undefined,
    status: undefined
  }
  formRef.value?.resetFields()
}
</script>
