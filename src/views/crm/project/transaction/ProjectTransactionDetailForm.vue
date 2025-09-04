<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
  <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="项目" prop="projectId">
            <el-select
              v-model="formData.projectId"
              filterable
              placeholder="请选择关联项目"
              class="!w-100%"
            >
              <el-option
                v-for="item in projectOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="缴存日期" prop="date">
            <el-date-picker
              v-model="formData.date"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择缴存日期"
              style="width: 100%"
              popper-class="full-width-datepicker"
            />
          </el-form-item>
        </el-col>
      </el-row>
  <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="投资人"  prop="userId">
            <el-select
              v-model="formData.userId"
              filterable
              clearable
              placeholder="请选择用户"
            >
              <el-option
                v-for="user in userOptions"
                :key="user.id"
                :label="user.nickname"
                :value="user.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="投资金额" prop="investmentAmount">
            <el-input v-model="formData.investmentAmount" placeholder="请输入投资金额" type="number" @input="onAmountInput('investmentAmount')" />
          </el-form-item>
        </el-col>
      </el-row>
  <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="缴存金额" prop="saveAmount">
            <el-input v-model="formData.saveAmount" placeholder="请输入缴存金额" type="number" @input="onAmountInput('saveAmount')" />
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
const validateProjectRequired = (_: any, __: any, callback: any) => {
  const userId = formData.value.userId;
  const projectId = formData.value.projectId;
  if (userId !== 1 && userId !== '1') {
    if (projectId === undefined || projectId === '' || projectId === null) {
      callback(new Error('请选择项目'));
      return;
    }
  }
  callback();
};
import * as  ProjectTransactionDetailApi from '@/api/crm/project/transaction'
import * as ProjectApi from '@/api/crm/project'
import * as UserApi from '@/api/system/user'

/** CRM项目往来明细 表单 */
defineOptions({ name: 'ProjectTransactionDetailForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  date: undefined,
  userId: undefined,
  investmentAmount: undefined,
  saveAmount: undefined,
})
const validateAmountExclusive = (_: any, __: any, callback: any) => {
  const investment = formData.value.investmentAmount;
  const save = formData.value.saveAmount;
  if ((investment === undefined || investment === '' || investment === null) && (save === undefined || save === '' || save === null)) {
    callback(new Error('投资金额和缴存金额必须填写一个'));
  } else if ((investment !== undefined && investment !== '' && investment !== null) && (save !== undefined && save !== '' && save !== null)) {
    callback(new Error('投资金额和缴存金额只能填写一个'));
  } else {
    callback();
  }
};

const formRules = reactive({
  date: [{ required: true, message: '缴存日期不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '投资人不能为空', trigger: 'blur' }],
  projectId: [{ validator: validateProjectRequired, trigger: 'blur' }],
  investmentAmount: [{ validator: validateAmountExclusive, trigger: 'blur' }],
  saveAmount: [{ validator: validateAmountExclusive, trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const projectOptions = ref<ProjectApi.ProjectVO[]>([])
const userOptions = ref<any[]>([])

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
      formData.value = await ProjectTransactionDetailApi.getProjectTransactionDetail(id)
    } finally {
      formLoading.value = false
    }
  }
  // 获取项目列表
  projectOptions.value = await ProjectApi.getProjectSimpleList();
  // 获取用户列表
  userOptions.value = await UserApi.getSimpleUserList()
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
    const data = formData.value as unknown as ProjectTransactionDetailApi.ProjectTransactionDetailVO
    if (formType.value === 'create') {
      await ProjectTransactionDetailApi.createProjectTransactionDetail(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectTransactionDetailApi.updateProjectTransactionDetail(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 金额输入控制两位小数 */
const onAmountInput = (field: 'investmentAmount' | 'saveAmount') => {
  let val = formData.value[field]
  if (val !== undefined && val !== null) {
    // 只允许数字和最多两位小数
    const strVal = String(val).replace(/^(\d+)(\.\d{0,2})?.*$/, '$1$2')
    formData.value[field] = strVal as any
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    projectId: undefined,
    date: undefined,
    userId: undefined,
    investmentAmount: undefined,
    saveAmount: undefined,
  }
  formRef.value?.resetFields()
}
</script>