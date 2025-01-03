<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="通道层级" prop="channelHierarchy">
        <el-input v-model="formData.channelHierarchy" placeholder="请输入通道层级" />
      </el-form-item>
      <el-form-item label="岗位代码" prop="stationCode">
        <el-input v-model="formData.stationCode" placeholder="请输入岗位代码" />
      </el-form-item>
      <el-form-item label="岗位名称" prop="stationName">
        <el-input v-model="formData.stationName" placeholder="请输入岗位名称" />
      </el-form-item>
      <el-form-item label="岗位序列" prop="professionalSequence">
        <el-select v-model="formData.professionalSequence" placeholder="请选择岗位序列">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ARCB_POSITION_CATEGORY)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="比照区联社" prop="accordingToQls">
        <el-input v-model="formData.accordingToQls" placeholder="请输入比照区联社" />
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
import { StationApi, StationVO } from '@/api/arcb/salary/station'

/** 岗位配置 表单 */
defineOptions({ name: 'StationForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  channelHierarchy: undefined,
  stationCode: undefined,
  stationName: undefined,
  professionalSequence: undefined,
  accordingToQls: undefined
})
const formRules = reactive({
  channelHierarchy: [
    { required: true, message: '通道层级不能为空', trigger: 'blur' }
  ],
  stationCode: [
    { required: true, message: '岗位代码不能为空', trigger: 'blur' }
  ],
  stationName: [
    { required: true, message: '岗位名称不能为空', trigger: 'blur' }
  ],
  professionalSequence: [
    { required: true, message: '岗位序列不能为空', trigger: 'blur' },
  ],
  accordingToQls: [
    { required: true, message: '比照区联社不能为空', trigger: 'blur' }
  ]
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
      formData.value = await StationApi.getStation(id)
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
    const data = formData.value as unknown as StationVO
    if (formType.value === 'create') {
      await StationApi.createStation(data)
      message.success(t('common.createSuccess'))
    } else {
      await StationApi.updateStation(data)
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
    channelHierarchy: undefined,
    stationCode: undefined,
    stationName: undefined,
    professionalSequence: undefined,
    accordingToQls: undefined
  }
  formRef.value?.resetFields()
}
</script>