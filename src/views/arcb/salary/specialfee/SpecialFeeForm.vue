<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="身份证号" prop="idNo">
        <el-input v-model="formData.idNo" placeholder="请输入身份证号" />
      </el-form-item>
      <el-form-item label="月份" prop="month">
        <el-input v-model="formData.month" placeholder="请输入月份" />
      </el-form-item>
      <el-form-item label="费用名称" prop="feeName">
        <el-select v-model="formData.feeName" placeholder="请选择费用名称">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ARCB_SPECIAL_COST_NAME)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="费用金额" prop="feeAmount">
        <el-input v-model="formData.feeAmount" placeholder="请输入费用金额" />
      </el-form-item>
      <el-form-item label="费用类型" prop="feeType">
        <el-select v-model="formData.feeType" placeholder="请选择费用类型">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ARCB_SPECIAL_COST_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" prop="note">
        <el-input v-model="formData.note" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { SpecialFeeApi, SpecialFeeVO } from '@/api/arcb/salary/specialfee'

/** 特殊费用项目 表单 */
defineOptions({ name: 'SpecialFeeForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  idNo: undefined,
  month: undefined,
  feeName: undefined,
  feeAmount: undefined,
  feeType: undefined,
  note: undefined,
})
const formRules = reactive({
  idNo: [{ required: true, message: '身份证号不能为空', trigger: 'blur' }],
  month: [{ required: true, message: '月份不能为空', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        const regex = /^\d{6}$/; // 匹配6位数字，如202412
        if (!regex.test(value)) {
          const currentYear = new Date().getFullYear();
          const currentMonth = String(new Date().getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1，并确保是两位数
          const currentYearMonth = `${currentYear}${currentMonth}`;

          callback(new Error(`请输入正确的年月格式，如${currentYearMonth}`));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }],
  feeName: [{ required: true, message: '费用名称不能为空', trigger: 'change' }],
  feeAmount: [{ required: true, message: '费用金额不能为空', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        const regex = /^\d+(\.\d{1,2})?$/; // 匹配数字，可保留一位或两位小数
        if (!regex.test(value)) {
          callback(new Error('请输入正确的费用金额，保留两位小数'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }],
  feeType: [{ required: true, message: '费用类型不能为空', trigger: 'change' }],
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
      formData.value = await SpecialFeeApi.getSpecialFee(id)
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
    const data = formData.value as unknown as SpecialFeeVO
    if (formType.value === 'create') {
      await SpecialFeeApi.createSpecialFee(data)
      message.success(t('common.createSuccess'))
    } else {
      await SpecialFeeApi.updateSpecialFee(data)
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
    idNo: undefined,
    month: undefined,
    feeName: undefined,
    feeAmount: undefined,
    feeType: undefined,
    note: undefined,
  }
  formRef.value?.resetFields()
}
</script>