<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row gutter="20">
          <el-form-item label="合同id" prop="contractId" v-if="false">
            <el-input v-model="formData.contractId" placeholder="请输入合同id" />
          </el-form-item>
        <el-col :span="6">
          <el-form-item label="专利名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入专利名称" class="!w-240px" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="专利号" prop="number">
            <el-input v-model="formData.number" placeholder="请输入专利号" class="!w-240px" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="专利类型" prop="patentType">
            <el-select v-model="formData.patentType" placeholder="请选择专利类型" class="!w-240px">
              <el-option
                v-for="dict in getStrDictOptions(DICT_TYPE.PATENT_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="关联合同编号" prop="contractCode">
            <el-input v-model="formData.contractCode" placeholder="请输入关联的合同编号" class="!w-240px" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="申请日" prop="filingDate">
            <el-date-picker
              v-model="formData.filingDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择申请日"
              class="!w-240px"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="公开日" prop="publicationDate">
            <el-date-picker
              v-model="formData.publicationDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择公开日"
              class="!w-240px"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="授权日" prop="grantDate">
            <el-date-picker
              v-model="formData.grantDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择授权日"
              class="!w-240px"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="相关技术领域" prop="relatedTechArea">
            <el-input v-model="formData.relatedTechArea" placeholder="请输入相关技术领域" class="!w-240px" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="专利权人" prop="patenteeName">
            <el-input v-model="formData.patenteeName" placeholder="请输入专利权人姓名或公司名称" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="法律状态" prop="legalStatus">
            <el-radio-group v-model="formData.legalStatus">
              <el-radio
                v-for="dict in getStrDictOptions(DICT_TYPE.LEGAL_STATUS)"
                :key="dict.value"
                :label="dict.value"
              >
                {{ dict.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="技术效果" prop="technicalEffect">
            <el-input v-model="formData.technicalEffect" type="textarea" :autosize="{minRows:4,maxRows:8}" placeholder="请输入技术效果" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="发明人信息" name="info">
        <InfoForm ref="infoFormRef" :patents-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { MainApi, MainVO } from '@/api/patents/patents'
import InfoForm from './components/InfoForm.vue'

/** 专利信息 表单 */
defineOptions({ name: 'MainForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  contractId: undefined,
  contractCode: undefined,
  name: undefined,
  number: undefined,
  inventorName: undefined,
  filingDate: undefined,
  publicationDate: undefined,
  grantDate: undefined,
  patentType: undefined,
  patenteeName: undefined,
  relatedTechArea: undefined,
  technicalEffect: undefined,
  legalStatus: undefined,
})
const formRules = reactive({
  name: [{ required: true, message: '专利名称不能为空', trigger: 'blur' }],

})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('info')
const infoFormRef = ref()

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
      formData.value = await MainApi.getMain(id)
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
    await infoFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'info'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as MainVO
    // 拼接子表的数据
    data.infos = infoFormRef.value.getData()
    if (formType.value === 'create') {
      await MainApi.createMain(data)
      message.success(t('common.createSuccess'))
    } else {
      await MainApi.updateMain(data)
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
    contractId: undefined,
    contractCode: undefined,
    name: undefined,
    number: undefined,
    inventorName: undefined,
    filingDate: undefined,
    publicationDate: undefined,
    grantDate: undefined,
    patentType: undefined,
    patenteeName: undefined,
    relatedTechArea: undefined,
    technicalEffect: undefined,
    legalStatus: undefined,
  }
  formRef.value?.resetFields()
}
</script>
