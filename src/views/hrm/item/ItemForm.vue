<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="物品编码" prop="itemCode">
        <el-input v-model="formData.itemCode" placeholder="请输入物品编码" />
      </el-form-item>
      <el-form-item label="物品分类（办公用品、办公设备等）" prop="itemCategory">
        <el-select v-model="formData.itemCategory" placeholder="请选择物品分类（办公用品、办公设备等）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_ITEM_CATEGORY)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="物品名称" prop="itemName">
        <el-input v-model="formData.itemName" placeholder="请输入物品名称" />
      </el-form-item>
      <el-form-item label="目前库存数量" prop="itemCount">
        <el-input v-model="formData.itemCount" placeholder="请输入目前库存数量" />
      </el-form-item>
      <el-form-item label="规格" prop="itemType">
        <el-select v-model="formData.itemType" placeholder="请选择规格">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_ITEM_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData.remark" placeholder="请输入备注" />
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
import { ItemApi, ItemVO } from '@/api/hrm/item'

/** 物品管理 表单 */
defineOptions({ name: 'ItemForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  itemCode: undefined,
  itemCategory: undefined,
  itemName: undefined,
  itemCount: undefined,
  itemType: undefined,
  remark: undefined
})
const formRules = reactive({
  itemCategory: [{ required: true, message: '物品分类（办公用品、办公设备等）不能为空', trigger: 'change' }],
  itemName: [{ required: true, message: '物品名称不能为空', trigger: 'blur' }],
  itemCount: [{ required: true, message: '目前库存数量不能为空', trigger: 'blur' }]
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
      formData.value = await ItemApi.getItem(id)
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
    const data = formData.value as unknown as ItemVO
    if (formType.value === 'create') {
      await ItemApi.createItem(data)
      message.success(t('common.createSuccess'))
    } else {
      await ItemApi.updateItem(data)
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
    itemCode: undefined,
    itemCategory: undefined,
    itemName: undefined,
    itemCount: undefined,
    itemType: undefined,
    remark: undefined
  }
  formRef.value?.resetFields()
}
</script>