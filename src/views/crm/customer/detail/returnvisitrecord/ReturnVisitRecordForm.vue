<template>
  <Dialog title="新增" v-model="dialogVisible" width="50%">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="110px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="回访类型" prop="type">
            <el-select v-model="formData.type" placeholder="请选择回访类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FOLLOW_UP_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="回访日期" prop="returnVisitDate">
            <el-date-picker
              style="width: 100%"
              v-model="formData.returnVisitDate"
              type="date"
              value-format="x"
              placeholder="选择回访日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="回访内容" prop="content">
            <el-input v-model="formData.content" :rows="3" type="textarea" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="下次联系时间" prop="nextTime">
            <el-date-picker
              v-model="formData.nextTime"
              style="width: 100%"
              type="date"
              value-format="x"
              placeholder="选择下次联系时间"
            />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="12">
        <el-form-item label="关联的联系人编号数组" prop="contactIds">
            <el-input v-model="formData.contactIds" placeholder="请输入关联的联系人编号数组" />
          </el-form-item>
        </el-col> -->
        <el-col :span="24">
          <el-form-item label="图片" prop="picUrls">
            <UploadImgs v-model="formData.picUrls" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="附件" prop="fileUrls">
                <UploadFile v-model="formData.fileUrls" :limit="1" />

          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="关联联系人" prop="contactIds">
                <el-button @click="handleOpenContact">
                  <Icon class="mr-5px" icon="ep:plus" />
                  添加联系人
                </el-button>
                <FollowUpRecordContactForm @success="del" :contacts="formData.contacts" />
              </el-form-item>
        </el-col>
      </el-row>
        </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
  <!-- 弹窗 -->
  <ContactListModal
    ref="contactTableSelectRef"
    :customer-id="formData.bizId"
    @success="handleAddContact"
  />
</template>
<script setup lang="ts">
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { ReturnVisitRecordApi, ReturnVisitRecordVO } from '@/api/crm/customer/returnvisitrecord'
import FollowUpRecordContactForm from '../../../followup/components/FollowUpRecordContactForm.vue'
import ContactListModal from '@/views/crm/contact/components/ContactListModal.vue'

/** CRM 回访记录 表单 */
defineOptions({ name: 'ReturnVisitRecordForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  customerId: undefined,
  type: undefined,
  returnVisitDate: undefined,
  content: undefined,
  nextTime: undefined,
  picUrls: undefined,
  fileUrls: undefined,
  contactIds: undefined,
  contacts: []

})
const formRef = ref() // 表单 Ref
const formRules = reactive({
  type: [{ required: true, message: '回访类型不能为空', trigger: 'change' }],
  returnVisitDate: [{ required: true, message: '回访日期不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '回访内容不能为空', trigger: 'blur' }],
  nextTime: [{ required: true, message: '下次联系时间不能为空', trigger: 'blur' }]
})

/** 关联联系人 */
const contactTableSelectRef = ref<InstanceType<typeof ContactListModal>>()
const handleOpenContact = () => {
  contactTableSelectRef.value?.open()
}
const handleAddContact = (contactId: [], newContacts: ContactApi.ContactVO[]) => {
  newContacts.forEach((contact) => {
    if (!formData.value.contacts.some((item) => item.id === contact.id)) {
      formData.value.contacts.push(contact)
    }
  })
}

const del = (index: number) => {
  formData.value.contacts.splice(index, 1)

}
/** 打开弹窗 */
const open = async (bizType: number, bizId: number) => {
  dialogVisible.value = true
  resetForm()
  formData.value.bizType = bizType
  formData.value.bizId = bizId
  formData.value.customerId = bizId
  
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
    const data = {
      ...formData.value,
      contactIds: formData.value.contacts.map((item) => item.id),
      fileUrls: [formData.value.fileUrls]
    } as unknown as ReturnVisitRecordVO
    await ReturnVisitRecordApi.createReturnVisitRecord(data)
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
    customerId: undefined,
    type: undefined,
    returnVisitDate: undefined,
    content: undefined,
    nextTime: undefined,
    picUrls: undefined,
    fileUrls: undefined,
    contacts: []　,
    contactIds: undefined
  }
  formRef.value?.resetFields()
}
</script>