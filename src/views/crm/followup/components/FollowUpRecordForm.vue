<!-- 跟进记录的添加表单 -->
<template>
  <Dialog v-model="dialogVisible" :title="`添加${bizLabel}记录`" width="70%" :closeOnClickModal="false">
    <el-form
      ref="formRef"
      v-loading="formLoading"
      :model="formData"
      :rules="formRules"
      label-width="120px"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item  v-if="formData.bizType === BizTypeEnum.CRM_CUSTOMER"  :label="`${bizLabel}方式`" prop="type">
            <el-select v-model="formData.type" :placeholder="`请选择${bizLabel}`">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FOLLOW_UP_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12" v-if="formData.bizType == BizTypeEnum.CRM_CUSTOMER">
          <el-form-item label="选择联系人" prop="contactIds">
            <el-select v-model="contactId" filterable  placeholder="请选择联系人"  @change="val => console.log('contactIds changed:', val)">
              <el-option v-for="item in contactOptions" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item :label="`${bizLabel}内容`" prop="content">
            <Editor v-model="formData.content" height="300px" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="附件" prop="fileUrls">
            <UploadFile v-model="formData.fileUrls" class="min-w-80px" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script lang="ts" setup>
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { FollowUpRecordApi, FollowUpRecordVO } from '@/api/crm/followup'
import { BizTypeEnum } from '@/api/crm/permission'
import * as ContactApi from '@/api/crm/contact'
import { F } from 'dist-test/assets/form-create-DBMZ6B7Y'

defineOptions({ name: 'FollowUpRecordForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const contactId = ref()
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
// 修正表单数据类型声明，允许动态赋值
interface FollowUpFormData {
  id?: number; // 添加id字段以支持修改操作
  bizType?: number;
  bizId?: number;
  type?: number;
  content?: string;
  nextTime?: any;
  picUrls?: string[];
  fileUrls?: string[];
  businesses?: any[];
  contacts?: any[];
  contactIds?: number[];
}
const formData = ref<FollowUpFormData>({
  id: undefined, // 添加id字段以支持修改操作
  bizType: undefined,
  bizId: undefined,
  type: undefined,
  content: '',
  nextTime: undefined,
  picUrls: [],
  fileUrls: [],
  businesses: [],
  contacts: [],
  contactIds: [],
})

const formRef = ref() // 表单 Ref

const bizLabel = computed(() => {
  switch (formData.value.bizType) {
    case BizTypeEnum.CRM_CUSTOMER:
      return '跟进'
    case BizTypeEnum.CRM_STATION_SITE:
      return '记录'
    default:
      return '跟进'
  }
})

const formRules = reactive({
  type: [
    {
      required: computed(() => formData.value.bizType === BizTypeEnum.CRM_CUSTOMER),
      message: `${bizLabel.value}方式不能为空`,
      trigger: 'change'
    }
  ],
  content: [{ required: true, message: `${bizLabel.value}内容不能为空`, trigger: 'blur' }],
  contactIds: [{ required: computed(() => formData.value.bizType === BizTypeEnum.CRM_CUSTOMER ), message: `${bizLabel.value}人不能为空`, trigger: 'change' }]
})

const contactOptions = ref<ContactApi.ContactVO[]>([])
const formType = ref('') // 表单的类型：create - 新增；update - 修改

watch(
  () => formData.value.bizId,
  async (val) => {
    if (formData.value.bizType === BizTypeEnum.CRM_CUSTOMER && val) {
      // 获取客户下联系人
      const res = await ContactApi.getContactPageByCustomer({ customerId: val, pageSize: 100 })
      contactOptions.value = res.list || []
      // 只在修改时默认选中第一个
      if (formType.value === 'update' && contactOptions.value.length > 0) {
        formData.value.contactIds = [contactOptions.value[0].id]
        contactId.value = contactOptions.value[0].id
      }
    } else {
      contactOptions.value = []
      formData.value.contactIds = []
    }
  },
  { immediate: true }
)

/** 打开弹窗 */
const open = async (type: string, bizType: number, bizId: number, id?: number) => {
  console.log(formData.value)
  dialogVisible.value = true
  resetForm()
  formType.value = type
  formData.value.bizType = bizType
  formData.value.bizId = bizId
  formData.value.id = id || undefined // 如果有传入id则赋值，否则保持为undefined

  if (formType.value === 'update') {
    if (id === undefined || id === null) {
      message.warning(t('记录ID不能为空'))
      return
    }
    formLoading.value = true
    try {
      const data = await FollowUpRecordApi.getFollowUpRecord(id)
      Object.assign(formData.value, data)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗


/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
// 提交时contactIds直接提交
const submitForm = async () => {
  await formRef.value.validate()
  formLoading.value = true
  try {
    // 保证contactIds始终为数组

    let contactIds = Array.isArray(formData.value.contactIds) ? formData.value.contactIds : []
    if (!Array.isArray(contactIds)) {
      contactIds = contactIds.length > 0 ? [contactIds[0]] : []
    }
    
    const data = {
      ...formData.value,
      contactIds,
      businessIds: (formData.value.businesses || []).map((item: any) => item.id)
    } as unknown as FollowUpRecordVO

    if (formType.value === 'create') {
      await FollowUpRecordApi.createFollowUpRecord(data)
      message.success(t('common.createSuccess'))
    } else {
      await FollowUpRecordApi.updateFollowUpRecord(data)
      message.success(t('common.updateSuccess'))
    }
    
    message.success(t('common.createSuccess'))
    dialogVisible.value = false
    emit('success')
  } finally {
    formLoading.value = false
  }
}



/** 重置表单 */
const resetForm = () => {
  formRef.value?.resetFields()
  formData.value = {
    bizId: undefined,
    bizType: undefined,
    type: undefined,
    content: '',
    nextTime: undefined,
    picUrls: [],
    fileUrls: [],
    businesses: [],
    contacts: [],
    contactIds: [],
    contactId: undefined
  }
}
</script>
