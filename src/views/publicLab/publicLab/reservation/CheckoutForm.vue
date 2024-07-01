<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <div v-html="formData.checkout" style="padding: 20px;" v-if="formData.state>0"></div>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
      v-if="formData.state===0"
    >
      <!-- <el-row gutter="20">
        <el-col :span="6">
        <el-form-item label="实验室名称" prop="labName">
          <el-select v-model="formData.labName" placeholder="请选择实验室">
            <el-option v-for="dict in getStrDictOptions(DICT_TYPE.LAB_NAME)" :key="dict.value"
                       :label="dict.label" :value="dict.value" />
          </el-select>
        </el-form-item>
        </el-col>
        <el-col :span="6">
        <el-form-item label="实验设备" prop="equipment">
          <el-select v-model="formData.equipment" placeholder="请选择实验设备">
            <el-option v-for="dict in getStrDictOptions(DICT_TYPE.EQUIPMENT)" :key="dict.value"
                       :label="dict.label" :value="dict.value" />
          </el-select>
        </el-form-item>
        </el-col>
        <el-col :span="6">
        <el-form-item label="用户姓名" prop="userName">
          <el-input v-model="formData.userName" placeholder="请输入用户姓名" />
        </el-form-item>
        </el-col>
        <el-col :span="6">
        <el-form-item label="用户联系方式" prop="userContact">
          <el-input v-model="formData.userContact" placeholder="请输入用户联系方式" />
        </el-form-item>
        </el-col>
        <el-col :span="6">
        <el-form-item label="预约开始时间" prop="reservationDate">
          <el-date-picker
            v-model="formData.reservationDate"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="选择预约开始时间"
            class="!w-260px"
          />
        </el-form-item>
        </el-col>
        <el-col :span="6">
        <el-form-item label="预约结束时间" prop="reservationTime">
          <el-date-picker
            v-model="formData.reservationTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="选择预约结束时间"
            class="!w-260px"
          />
        </el-form-item>
        </el-col>
        <el-col :span="6">
        <el-form-item label="参与人员" prop="joinPeople">
          <el-input v-model="formData.joinPeople" placeholder="请输入参与人员" />
        </el-form-item>
        </el-col> -->
        <!-- <el-col :span="6">
        <el-form-item label="备注" prop="reservationNotes">
          <el-input v-model="formData.reservationNotes" placeholder="请输入备注" />
        </el-form-item>
        </el-col> -->
      <!-- </el-row> -->
      <el-form-item label="归还信息" prop="checkout">
        <Editor v-model="formData.checkout" height="150px" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading" v-if="formData.state===0">确 定</el-button>
      <el-button @click="dialogVisible = false" v-if="formData.state===0">取 消</el-button>
      <el-button @click="dialogVisible = false" v-if="formData.state===1">关 闭</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { Api, VO } from '@/api/publicLab/publicLab';
import {CACHE_KEY, useCache} from "@/hooks/web/useCache";
import {DICT_TYPE, getStrDictOptions} from "@/utils/dict";
const { wsCache } = useCache()
const user = wsCache.get(CACHE_KEY.USER).user
/** 公共实验室信 表单 */
defineOptions({ name: 'Form' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  // userName: user.nickname,
  // userContact: undefined,
  // reservationDate: undefined,
  // reservationTime: undefined,
  // labName: undefined,
  // joinPeople: undefined,
  // equipment: undefined,
  // reservationNotes: undefined,
  // deptId: undefined,
  // deptName: undefined,
  // revision: undefined,
  checkout: '',
  state: 1,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

const isEditorDisabled = computed(() => formData.value.state === 1);

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = type
  formType.value = 'update'
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await Api.get(id)
      if (formData.value.checkout === null) {
        formData.value.checkout = '' 
      }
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
    formData.value.state = 1
    const data = formData.value as unknown as VO
    if (formType.value === 'create') {
      await Api.create(data)
      message.success(t('common.createSuccess'))
    } else {
      await Api.update(data)
      message.success(t('common.checkoutSuccess'))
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
    // userName: undefined,
    // userContact: undefined,
    // reservationDate: undefined,
    // reservationTime: undefined,
    // labName: undefined,
    // joinPeople: undefined,
    // equipment: undefined,
    // reservationNotes: undefined,
    // deptId: undefined,
    // deptName: undefined,
    // revision: undefined,
    checkout: '',
    state: 0,
  }
  formRef.value?.resetFields()
}
</script>
