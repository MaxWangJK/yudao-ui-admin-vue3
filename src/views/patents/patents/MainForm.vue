<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="合同id" prop="contractId">
        <el-input v-model="formData.contractId" placeholder="请输入合同id" />
      </el-form-item>
      <el-form-item label="合同编号" prop="contractCode">
        <el-input v-model="formData.contractCode" placeholder="请输入合同编号" />
      </el-form-item>
      <el-form-item label="专利名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入专利名称" />
      </el-form-item>
      <el-form-item label="专利号" prop="number">
        <el-input v-model="formData.number" placeholder="请输入专利号" />
      </el-form-item>
      <el-form-item label="发明人姓名" prop="inventorName">
        <el-input v-model="formData.inventorName" placeholder="请输入发明人姓名" />
      </el-form-item>
      <el-form-item label="申请日期" prop="filingDate">
        <el-date-picker
          v-model="formData.filingDate"
          type="date"
          value-format="x"
          placeholder="选择申请日期"
        />
      </el-form-item>
      <el-form-item label="公开日期" prop="publicationDate">
        <el-date-picker
          v-model="formData.publicationDate"
          type="date"
          value-format="x"
          placeholder="选择公开日期"
        />
      </el-form-item>
      <el-form-item label="授权日期" prop="grantDate">
        <el-date-picker
          v-model="formData.grantDate"
          type="date"
          value-format="x"
          placeholder="选择授权日期"
        />
      </el-form-item>
      <el-form-item label="专利类型（如发明、实用新型、外观设计等）" prop="patentType">
        <el-select v-model="formData.patentType" placeholder="请选择专利类型（如发明、实用新型、外观设计等）">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.PATENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="专利权人姓名或公司名称" prop="patenteeName">
        <el-input v-model="formData.patenteeName" placeholder="请输入专利权人姓名或公司名称" />
      </el-form-item>
      <el-form-item label="相关技术领域" prop="relatedTechArea">
        <el-input v-model="formData.relatedTechArea" placeholder="请输入相关技术领域" />
      </el-form-item>
      <el-form-item label="技术效果" prop="technicalEffect">
        <el-input v-model="formData.technicalEffect" placeholder="请输入技术效果" />
      </el-form-item>
      <el-form-item label="法律状态（如审查中、已授权、无效等）" prop="legalStatus">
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
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="专利信息" name="info">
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
  contractId: [{ required: true, message: '合同id不能为空', trigger: 'blur' }],
  contractCode: [{ required: true, message: '合同编号不能为空', trigger: 'blur' }],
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