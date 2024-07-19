<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <Form ref="formRef" :schema="allSchemas.formSchema" :rules="rules" v-loading="formLoading">
     <template #orderNum="form">
        <el-input
          v-model="form.orderNum"
          type="number"
          placeholder="请设置序号"
          clearable
        />
      </template>
      <template #value="form">
        <el-input v-if="form.type !== '2'" :disabled="['3','4','5'].includes(form.type)" v-model="form.value" placeholder="请输入设置值" />
         <el-select
          v-else
          v-model="form.value"
          placeholder="请选择日期格式"
        >
          <el-option
            v-for="dict in getDictOptions(DICT_TYPE.CODING_RULES_DATE_FORMAT)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </template>
      <template #len="form">
        <el-input
          v-model="form.len"
          type="number"
          placeholder="请设置长度"
          :disabled="form.type === '1' || form.type === '2'"
          clearable
        />
      </template>
      <template #initial="form">
        <el-input
          v-model="form.initial"
          type="number"
          placeholder="请设置起始值"
          :disabled="form.type === '1' || form.type === '2'"
          clearable
        />
      </template>
      <template #stepSize="form">
        <el-input
          v-model="form.stepSize"
          type="number"
          placeholder="请设置步长"
          :disabled="form.type === '1' || form.type === '2'"
          clearable
        />
      </template>
      <template #fillKey="form">
        <el-input
          v-model="form.fillKey"
          type="number"
          placeholder="请设置补位符"
          :disabled="form.type === '1' || form.type === '2'"
          clearable
        />
      </template>
    </Form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import * as CodingRulesDetailsApi from '@/api/system/codingrules/details'
import { rules, allSchemas } from './codingRulesDetails.data'
import { DICT_TYPE, getDictOptions, getIntDictOptions } from '@/utils/dict'
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const route = useRoute()

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      const data = await CodingRulesDetailsApi.getCodingRulesDetails(id)
      formRef.value.setValues(data)
      console.log(formRef.value);
      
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
  const valid = await formRef.value.getElFormRef().validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    formRef.value.formModel.ruleId = route.query.id
    const data = formRef.value.formModel as CodingRulesDetailsApi.CodingRulesDetailsVO
    if (formType.value === 'create') {
      await CodingRulesDetailsApi.createCodingRulesDetails(data)
      message.success(t('common.createSuccess'))
    } else {
      await CodingRulesDetailsApi.updateCodingRulesDetails(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}
</script>
