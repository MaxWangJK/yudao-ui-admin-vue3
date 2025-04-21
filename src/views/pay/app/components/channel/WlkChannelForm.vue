<template>
  <div>
    <Dialog v-model="dialogVisible" :title="dialogTitle" width="800px">
      <el-form
        ref="formRef"
        v-loading="formLoading"
        :model="formData"
        :rules="formRules"
        label-width="120px"
      >
        <el-form-item label="渠道费率" label-width="180px" prop="feeRate">
          <el-input
            v-model="formData.feeRate"
            :style="{ width: '100%' }"
            clearable
            placeholder="请输入渠道费率"
          >
            <template #append>%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="请求地址前缀" label-width="180px" prop="config.prefixUrl">
          <el-input
            v-model="formData.config.prefixUrl"
            :style="{ width: '100%' }"
            clearable
            placeholder="请输入请求地址前缀"
          />
        </el-form-item>
        <el-form-item label="公众号APPID" label-width="180px" prop="config.wxAppId">
          <el-input
            v-model="formData.config.wxAppId"
            :style="{ width: '100%' }"
            clearable
            placeholder="请输入公众号APPID"
          />
        </el-form-item>
        <el-form-item label-width="180px">
          <a
            href="https://pay.weixin.qq.com/index.php/extend/merchant_appid/mapay_platform/account_manage"
            target="_blank"
          >
            前往微信商户平台查看 APPID
          </a>
        </el-form-item>
        <el-form-item label="服务商编号" label-width="180px" prop="config.isvNo">
          <el-input v-model="formData.config.isvNo" :style="{ width: '100%' }" placeholder="请输入服务商编号" />
        </el-form-item>
        <el-form-item label="银行编号" label-width="180px" prop="config.bankCode">
          <el-input v-model="formData.config.bankCode" :style="{ width: '100%' }" placeholder="请输入银行编号" />
        </el-form-item>
        <el-form-item label="商户号" label-width="180px" prop="config.bankMerNo">
          <el-input v-model="formData.config.bankMerNo" :style="{ width: '100%' }" placeholder="请输入商户号" />
        </el-form-item>
        <el-form-item label="门店号" label-width="180px" prop="config.bankShopNo">
          <el-input v-model="formData.config.bankShopNo" :style="{ width: '100%' }" placeholder="请输入门店号" />
        </el-form-item>
        <el-form-item label="签名Key" label-width="180px" prop="config.signKey">
            <el-input v-model="formData.config.signKey" clearable placeholder="请输入签名Key" />
          </el-form-item>    
          <el-form-item label="系统公钥" label-width="180px" prop="config.sysPublicKey">
            <el-input v-model="formData.config.sysPublicKey" clearable placeholder="请输入系统公钥" />
          </el-form-item>
          <el-form-item label="系统私钥" label-width="180px" prop="config.platPrivateKey">
            <el-input v-model="formData.config.platPrivateKey" clearable placeholder="请输入系统私钥" />
          </el-form-item>
          <el-form-item label="平台公钥" label-width="180px" prop="config.platPublicKey">
            <el-input v-model="formData.config.platPublicKey" clearable placeholder="请输入平台公钥" />
          </el-form-item>
          <el-form-item label="MAC密钥" label-width="180px" prop="config.macKey">
            <el-input v-model="formData.config.macKey" clearable placeholder="请输入MAC密钥" />
          </el-form-item>
          <el-form-item label="机构号" label-width="180px" prop="config.macKey">
            <el-input v-model="formData.config.bankOrgNo" clearable placeholder="请输入机构号" />
          </el-form-item>
          <el-form-item label="渠道状态" label-width="180px" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio
              v-for="dict in getDictOptions(DICT_TYPE.COMMON_STATUS)"
              :key="parseInt(dict.value)"
              :value="parseInt(dict.value)"
            >
              {{ dict.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" label-width="180px" prop="remark">
          <el-input v-model="formData.remark" :style="{ width: '100%' }" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </template>
    </Dialog>
  </div>
</template>
<script lang="ts" setup>
import { CommonStatusEnum } from '@/utils/constants'
import { DICT_TYPE, getDictOptions } from '@/utils/dict'
import * as ChannelApi from '@/api/pay/channel'

defineOptions({ name: 'WlkChannelForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formData = ref<any>({
  appId: '',
  code: '',
  status: undefined,
  feeRate: undefined,
  remark: '',
  config: {
    appId: '',
    mchId: '',
    apiVersion: '',
    mchKey: '',
    keyContent: '',
    privateKeyContent: '',
    certSerialNo: '',
    apiV3Key: '',
    bank_shop_no: ''
  }
})
const formRules = {
  feeRate: [{ required: true, message: '请输入渠道费率', trigger: 'blur' }],
  status: [{ required: true, message: '渠道状态不能为空', trigger: 'blur' }],
  'config.mchId': [{ required: true, message: '请传入商户号', trigger: 'blur' }],
  'config.appId': [{ required: true, message: '请输入公众号APPID', trigger: 'blur' }],
  'config.apiVersion': [{ required: true, message: 'API版本不能为空', trigger: 'blur' }],
  'config.mchKey': [{ required: true, message: '请输入商户密钥', trigger: 'blur' }],
  'config.keyContent': [
    { required: true, message: '请上传 apiclient_cert.p12 证书', trigger: 'blur' }
  ],
  'config.privateKeyContent': [
    { required: true, message: '请上传 apiclient_key.pem 证书', trigger: 'blur' }
  ],
  'config.certSerialNo': [{ required: true, message: '请输入证书序列号', trigger: 'blur' }],
  'config.apiV3Key': [{ required: true, message: '请上传 api V3 密钥值', trigger: 'blur' }],
  'config.bank_shop_no': [{ required: false, message: '请输入门店号', trigger: 'blur' }]
}
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (appId, code) => {
  dialogVisible.value = true
  formLoading.value = true
  resetForm(appId, code)
  // 加载数据
  try {
    const data = await ChannelApi.getChannel(appId, code)
    if (data && data.id) {
      formData.value = data
      formData.value.config = JSON.parse(data.config)
    }
    dialogTitle.value = !formData.value.id ? '创建支付渠道' : '编辑支付渠道'
  } finally {
    formLoading.value = false
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    const data = { ...formData.value } as unknown as ChannelApi.ChannelVO
    data.config = JSON.stringify(formData.value.config)
    if (!data.id) {
      await ChannelApi.createChannel(data)
      message.success(t('common.createSuccess'))
    } else {
      await ChannelApi.updateChannel(data)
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
const resetForm = (appId, code) => {
  formData.value = {
    appId: appId,
    code: code,
    status: CommonStatusEnum.ENABLE,
    feeRate: undefined,
    remark: '',
    config: {
      appId: '',
      mchId: '',
      apiVersion: '',
      mchKey: '',
      keyContent: '',
      privateKeyContent: '',
      certSerialNo: '',
      bank_shop_no: '',
      apiV3Key: ''
    }
  }
  formRef.value?.resetFields()
}

/**
 * apiclient_cert.p12、apiclient_key.pem 上传前的校验
 */
const fileBeforeUpload = (file, fileAccept) => {
  let format = '.' + file.name.split('.')[1]
  if (format !== fileAccept) {
    message.error('请上传指定格式"' + fileAccept + '"文件')
    return false
  }
  let isRightSize = file.size / 1024 / 1024 < 2
  if (!isRightSize) {
    message.error('文件大小超过 2MB')
  }
  return isRightSize
}

const p12FileBeforeUpload = (file) => {
  fileBeforeUpload(file, '.p12')
}

const pemFileBeforeUpload = (file) => {
  fileBeforeUpload(file, '.pem')
}

/**
 * 读取 apiclient_key.pem 到 privateKeyContent 字段
 */
const privateKeyContentUpload = async (event) => {
  const readFile = new FileReader()
  readFile.onload = (e: any) => {
    formData.value.config.privateKeyContent = e.target.result
  }
  readFile.readAsText(event.file)
}

/**
 * 读取 apiclient_cert.p12 到 keyContent 字段
 */
const keyContentUpload = async (event) => {
  const readFile = new FileReader()
  readFile.onload = (e: any) => {
    formData.value.config.keyContent = e.target.result.split(',')[1]
  }
  readFile.readAsDataURL(event.file) // 读成 base64
}
</script>
