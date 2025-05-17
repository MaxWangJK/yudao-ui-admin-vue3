<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="补助申请ID" prop="subsidyApplicationId">
        <el-input v-model="formData.subsidyApplicationId" placeholder="请输入补助申请ID" />
      </el-form-item>
      <el-form-item label="补助类型" prop="subsidyType">
        <el-select v-model="formData.subsidyType" placeholder="请选择补助类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_SUBSIDY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="原补助金额" prop="beforeMoney">
        <el-input v-model="formData.beforeMoney" placeholder="请输入原补助金额" />
      </el-form-item>
      <el-form-item label="补助后金额" prop="afterMoney">
        <el-input v-model="formData.afterMoney" placeholder="请输入补助后金额" />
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
import { SubsidyApplyDetailApi, SubsidyApplyDetailVO } from '@/api/hrm/subsidyapplydetail'

/** 补助申请明细 表单 */
defineOptions({ name: 'SubsidyApplyDetailForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  subsidyApplicationId: undefined,
  subsidyType: undefined,
  beforeMoney: undefined,
  afterMoney: undefined
})
const formRules = reactive({
  subsidyApplicationId: [{ required: true, message: '补助申请ID不能为空', trigger: 'blur' }],
  subsidyType: [{ required: true, message: '补助类型不能为空', trigger: 'change' }],
  beforeMoney: [{ required: true, message: '原补助金额不能为空', trigger: 'blur' }],
  afterMoney: [{ required: true, message: '补助后金额不能为空', trigger: 'blur' }]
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
      formData.value = await SubsidyApplyDetailApi.getSubsidyApplyDetail(id)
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
    const data = formData.value as unknown as SubsidyApplyDetailVO
    if (formType.value === 'create') {
      await SubsidyApplyDetailApi.createSubsidyApplyDetail(data)
      message.success(t('common.createSuccess'))
    } else {
      await SubsidyApplyDetailApi.updateSubsidyApplyDetail(data)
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
    subsidyApplicationId: undefined,
    subsidyType: undefined,
    beforeMoney: undefined,
    afterMoney: undefined
  }
  formRef.value?.resetFields()
}
</script>