<template>
  <Dialog :title="dialogTitle" width="800px" v-model="dialogVisible" :append-to-body="true">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="分段编号" prop="partCode">
            <el-input v-model="formData.partCode" placeholder="请输入分段编号" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="分段名称" prop="partName">
            <el-input v-model="formData.partName" placeholder="请输入分段名称" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="分段序号" prop="partIndex">
            <el-input-number v-model="formData.partIndex" placeholder="请输入分段序号" :min="0" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="分段长度" prop="partLength">
            <el-input-number v-model="formData.partLength" placeholder="请输入分段长度" :min="0" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="分段类型" prop="partType">
            <el-select v-model="formData.partType" placeholder="请选择">
              <el-option
                v-for="dict in getStrDictOptions(DICT_TYPE.INFRA_AUTOCODE_PARTTYPE)"
                :key="dict.label"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="日期格式化" prop="dateFormat" v-if="formData.partType == 'NOWDATE'">
            <el-input v-model="formData.dateFormat" placeholder="请输入日期格式化" />
          </el-form-item>
          <el-form-item
            label="输入字符"
            prop="inputCharacter"
            v-if="formData.partType == 'INPUTCHAR'"
          >
            <el-input v-model="formData.inputCharacter" placeholder="请填写输入字符" />
          </el-form-item>
          <el-form-item label="固定字符" prop="fixCharacter" v-if="formData.partType == 'FIXCHAR'">
            <el-input v-model="formData.fixCharacter" placeholder="请输入固定字符" />
          </el-form-item>
          <el-form-item
            label="流水号起始值"
            prop="serialStartNo"
            v-if="formData.partType == 'SERIALNO'"
          >
            <el-input-number v-model="formData.serialStartNo" placeholder="请输入流水号起始值" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="流水号步长" prop="serialStep" v-if="formData.partType == 'SERIALNO'">
            <el-input-number v-model="formData.serialStep" placeholder="请输入流水号步长" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="是否循环" prop="cycleFlag" v-if="formData.partType == 'SERIALNO'">
            <el-radio-group v-model="formData.cycleFlag">
              <el-radio
                v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
                :key="dict.value"
                :value="dict.value"
              >
                {{ dict.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item
            label="循环方式"
            prop="cycleMethod"
            v-if="formData.partType == 'SERIALNO' && formData.cycleFlag == 0"
          >
            <el-select v-model="formData.cycleMethod" placeholder="请选择循环方式">
              <el-option
                v-for="dict in getStrDictOptions(DICT_TYPE.INFRA_AUTOCODE_CYCLEMETHOD)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input v-model="formData.remark" type="textarea" placeholder="请输入备注" />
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
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { AutoCodePartApi, AutoCodePartVO } from '@/api/infra/autocode/part'

/** 编码生成规则组成 表单 */
defineOptions({ name: 'AutoCodePartForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改

const props = defineProps({
  ruleId: {
    type: Number,
    required: true
  }
})

const formData = ref({
  partId: undefined,
  ruleId: props.ruleId,
  partIndex: undefined,
  partType: undefined,
  partCode: undefined,
  partName: undefined,
  partLength: undefined,
  dateFormat: undefined,
  inputCharacter: undefined,
  fixCharacter: undefined,
  serialStartNo: undefined,
  serialStep: undefined,
  serialNowNo: undefined,
  cycleFlag: undefined,
  cycleMethod: undefined,
  remark: undefined
})

const formRules = reactive({
  partCode: [{ required: true, message: '组成编码不能为空', trigger: 'blur' }],
  partName: [{ required: true, message: '组成名称不能为空', trigger: 'change' }],
  partIndex: [{ required: true, message: '组成序号不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, partId?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  if (type === 'create') {
    formData.value.ruleId = props.ruleId
  }
  // 修改时，设置数据
  if (partId) {
    formLoading.value = true
    try {
      formData.value = await AutoCodePartApi.getAutoCodePart(partId)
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
    const data = formData.value as unknown as AutoCodePartVO
    if (formType.value === 'create') {
      data.ruleId = props.ruleId
      await AutoCodePartApi.createAutoCodePart(data)
      message.success(t('common.createSuccess'))
    } else {
      await AutoCodePartApi.updateAutoCodePart(data)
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
    partId: undefined,
    ruleId: props.ruleId,
    partIndex: undefined,
    partType: undefined,
    partCode: undefined,
    partName: undefined,
    partLength: undefined,
    dateFormat: undefined,
    inputCharacter: undefined,
    fixCharacter: undefined,
    serialStartNo: undefined,
    serialStep: undefined,
    serialNowNo: undefined,
    cycleFlag: undefined,
    cycleMethod: undefined,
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
