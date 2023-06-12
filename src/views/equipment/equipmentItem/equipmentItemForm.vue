<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入标题" />
      </el-form-item>
      <el-form-item label="图片">
        <UploadImg v-model="formData.picUrl" />
      </el-form-item>
      <el-form-item label="设备类型（1 推车 2 桌子 3 椅子）" prop="equipmentType">
        <el-select
          v-model="formData.equipmentType"
          placeholder="请选择设备类型（1 推车 2 桌子 3 椅子）"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_EQUIPMENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="损坏赔偿（单位分）" prop="compensate">
        <el-input v-model="formData.compensate" placeholder="请输入损坏赔偿（单位分）" />
      </el-form-item>
      <el-form-item label="设备价格（单位分）" prop="price">
        <el-input v-model="formData.price" placeholder="请输入设备价格（单位分）" />
      </el-form-item>
      <el-form-item
        label="委托状态( 0 损坏 1待分配 2已分配  3已租出  4已回收 5维修中  )"
        prop="status"
      >
        <el-radio-group v-model="formData.status">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_EQUIPMENT_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="入库时间" prop="saveTime">
        <el-date-picker
          v-model="formData.saveTime"
          type="date"
          value-format="x"
          placeholder="选择入库时间"
        />
      </el-form-item>
      <el-form-item label="损毁时间" prop="destroyTime">
        <el-date-picker
          v-model="formData.destroyTime"
          type="date"
          value-format="x"
          placeholder="选择损毁时间"
        />
      </el-form-item>
      <el-form-item label="区id" prop="districtId">
        <el-input v-model="formData.districtId" placeholder="请输入区id" />
      </el-form-item>
      <el-form-item label="市id" prop="cityId">
        <el-input v-model="formData.cityId" placeholder="请输入市id" />
      </el-form-item>
      <el-form-item label="省id" prop="provinceId">
        <el-input v-model="formData.provinceId" placeholder="请输入省id" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import * as equipmentItemApi from '@/api/equipment/equipmentItem'

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  title: undefined,
  picUrl: undefined,
  equipmentType: undefined,
  compensate: undefined,
  price: undefined,
  status: undefined,
  saveTime: undefined,
  destroyTime: undefined,
  districtId: undefined,
  cityId: undefined,
  provinceId: undefined
})
const formRules = reactive({
  title: [{ required: true, message: '标题不能为空', trigger: 'blur' }],
  equipmentType: [
    { required: true, message: '设备类型（1 推车 2 桌子 3 椅子）不能为空', trigger: 'change' }
  ],
  compensate: [{ required: true, message: '损坏赔偿（单位分）不能为空', trigger: 'blur' }],
  price: [{ required: true, message: '设备价格（单位分）不能为空', trigger: 'blur' }],
  status: [
    {
      required: true,
      message: '委托状态( 0 损坏 1待分配 2已分配  3已租出  4已回收 5维修中  )不能为空',
      trigger: 'blur'
    }
  ],
  saveTime: [{ required: true, message: '入库时间不能为空', trigger: 'blur' }],
  districtId: [{ required: true, message: '区id不能为空', trigger: 'blur' }],
  cityId: [{ required: true, message: '市id不能为空', trigger: 'blur' }],
  provinceId: [{ required: true, message: '省id不能为空', trigger: 'blur' }]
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
      formData.value = await equipmentItemApi.getequipmentItem(id)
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
    const data = formData.value as unknown as equipmentItemApi.equipmentItemVO
    if (formType.value === 'create') {
      await equipmentItemApi.createequipmentItem(data)
      message.success(t('common.createSuccess'))
    } else {
      await equipmentItemApi.updateequipmentItem(data)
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
    title: undefined,
    picUrl: undefined,
    equipmentType: undefined,
    compensate: undefined,
    price: undefined,
    status: undefined,
    saveTime: undefined,
    destroyTime: undefined,
    districtId: undefined,
    cityId: undefined,
    provinceId: undefined
  }
  formRef.value?.resetFields()
}
</script>
