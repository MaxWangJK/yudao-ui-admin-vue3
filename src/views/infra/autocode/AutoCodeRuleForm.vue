<template>
  <Dialog :title="dialogTitle" width="500px" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="规则编码" prop="ruleCode">
        <el-input v-model="formData.ruleCode" placeholder="请输入规则编码" />
      </el-form-item>
      <el-form-item label="规则名称" prop="ruleName">
        <el-input v-model="formData.ruleName" placeholder="请输入规则名称" />
      </el-form-item>
      <el-form-item label="描述" prop="ruleDesc">
        <el-input v-model="formData.ruleDesc" placeholder="请输入描述" />
      </el-form-item>
      <el-form-item label="最大长度" prop="maxLength">
        <el-input-number v-model="formData.maxLength" controls-position="right" :min="0" />
      </el-form-item>
      <el-form-item label="是否补齐" prop="isPadded">
        <el-radio-group v-model="formData.isPadded">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="补齐字符" prop="paddedChar" v-if="formData.isPadded == 0">
        <el-input v-model="formData.paddedChar" placeholder="请输入补齐字符" />
      </el-form-item>
      <el-form-item label="补齐方式" prop="paddedMethod" v-if="formData.isPadded == 0">
        <el-radio-group v-model="formData.paddedMethod" placeholder="请输入补齐方式">
          <el-radio label="L">左补齐</el-radio>
          <el-radio label="R">右补齐</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否启用" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
            :key="dict.value"
            :value="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData.remark" type="textarea" placeholder="请输入备注" />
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
import { CommonStatusEnum } from '@/utils/constants'
import { AutoCodeRuleApi, AutoCodeRuleVO } from '@/api/infra/autocode/rule'

/** 编码生成规则 表单 */
defineOptions({ name: 'AutoCodeRuleForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改

const formData = ref({
  ruleId: undefined,
  ruleCode: undefined,
  ruleName: undefined,
  ruleDesc: undefined,
  maxLength: undefined,
  isPadded: CommonStatusEnum.DISABLE,
  paddedChar: undefined,
  paddedMethod: undefined,
  status: CommonStatusEnum.ENABLE,
  remark: undefined
})

const formRules = reactive({
  ruleCode: [{ required: true, message: '规则编码不能为空', trigger: 'blur' }],
  ruleName: [{ required: true, message: '规则名称不能为空', trigger: 'blur' }],
  isPadded: [{ required: true, message: '是否补齐不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '是否启用不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, ruleId?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (ruleId) {
    formLoading.value = true
    try {
      formData.value = await AutoCodeRuleApi.getAutoCodeRule(ruleId)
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
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as AutoCodeRuleVO
    if (formType.value === 'create') {
      await AutoCodeRuleApi.createAutoCodeRule(data)
      message.success(t('common.createSuccess'))
    } else {
      await AutoCodeRuleApi.updateAutoCodeRule(data)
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
    ruleId: undefined,
    ruleCode: undefined,
    ruleName: undefined,
    ruleDesc: undefined,
    maxLength: undefined,
    isPadded: CommonStatusEnum.DISABLE,
    paddedChar: undefined,
    paddedMethod: undefined,
    status: CommonStatusEnum.ENABLE,
    remark: undefined
  }
  formRef.value?.resetFields()
}

/** 监听 Enter 键触发提交表单 */
onMounted(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      submitForm()
    }
  }
  window.addEventListener('keydown', handleKeyDown)
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', handleKeyDown)
  })
})
</script>
