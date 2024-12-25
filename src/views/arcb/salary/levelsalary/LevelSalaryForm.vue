<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="职级" prop="level">
        <el-input v-model="formData.level" placeholder="请输入职级" />
      </el-form-item>
      <el-form-item label="档位1" prop="gear1">
        <el-input v-model="formData.gear1" placeholder="请输入档位1" />
      </el-form-item>
      <el-form-item label="档位2" prop="gear2">
        <el-input v-model="formData.gear2" placeholder="请输入档位2" />
      </el-form-item>
      <el-form-item label="档位3" prop="gear3">
        <el-input v-model="formData.gear3" placeholder="请输入档位3" />
      </el-form-item>
      <el-form-item label="档位4" prop="gear4">
        <el-input v-model="formData.gear4" placeholder="请输入档位4" />
      </el-form-item>
      <el-form-item label="档位5" prop="gear5">
        <el-input v-model="formData.gear5" placeholder="请输入档位5" />
      </el-form-item>
      <el-form-item label="档位6" prop="gear6">
        <el-input v-model="formData.gear6" placeholder="请输入档位6" />
      </el-form-item>
      <el-form-item label="档位7" prop="gear7">
        <el-input v-model="formData.gear7" placeholder="请输入档位7" />
      </el-form-item>
      <el-form-item label="档位8" prop="gear8">
        <el-input v-model="formData.gear8" placeholder="请输入档位8" />
      </el-form-item>
      <el-form-item label="档位9" prop="gear9">
        <el-input v-model="formData.gear9" placeholder="请输入档位9" />
      </el-form-item>
      <el-form-item label="档位10" prop="gear10">
        <el-input v-model="formData.gear10" placeholder="请输入档位10" />
      </el-form-item>
      <el-form-item label="档位11" prop="gear11">
        <el-input v-model="formData.gear11" placeholder="请输入档位11" />
      </el-form-item>
      <el-form-item label="档位12" prop="gear12">
        <el-input v-model="formData.gear12" placeholder="请输入档位12" />
      </el-form-item>
      <el-form-item label="档位13" prop="gear13">
        <el-input v-model="formData.gear13" placeholder="请输入档位13" />
      </el-form-item>
      <el-form-item label="档差" prop="gearDiff">
        <el-input v-model="formData.gearDiff" placeholder="请输入档差" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { LevelSalaryApi, LevelSalaryVO } from '@/api/arcb/salary/levelsalary'

/** 基本工资档级 表单 */
defineOptions({ name: 'LevelSalaryForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  level: undefined,
  gear1: undefined,
  gear2: undefined,
  gear3: undefined,
  gear4: undefined,
  gear5: undefined,
  gear6: undefined,
  gear7: undefined,
  gear8: undefined,
  gear9: undefined,
  gear10: undefined,
  gear11: undefined,
  gear12: undefined,
  gear13: undefined,
  gearDiff: undefined,
})
const formRules = reactive({
  level: [{ required: true, message: '职级不能为空', trigger: 'blur' }],
  gear1: [{ required: true, message: '档位1不能为空', trigger: 'blur' }],
  gear2: [{ required: true, message: '档位2不能为空', trigger: 'blur' }],
  gear3: [{ required: true, message: '档位3不能为空', trigger: 'blur' }],
  gear4: [{ required: true, message: '档位4不能为空', trigger: 'blur' }],
  gear5: [{ required: true, message: '档位5不能为空', trigger: 'blur' }],
  gear6: [{ required: true, message: '档位6不能为空', trigger: 'blur' }],
  gear7: [{ required: true, message: '档位7不能为空', trigger: 'blur' }],
  gear8: [{ required: true, message: '档位8不能为空', trigger: 'blur' }],
  gear9: [{ required: true, message: '档位9不能为空', trigger: 'blur' }],
  gear10: [{ required: true, message: '档位10不能为空', trigger: 'blur' }],
  gear11: [{ required: true, message: '档位11不能为空', trigger: 'blur' }],
  gear12: [{ required: true, message: '档位12不能为空', trigger: 'blur' }],
  gear13: [{ required: true, message: '档位13不能为空', trigger: 'blur' }],
  gearDiff: [{ required: true, message: '档差不能为空', trigger: 'blur' }],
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
      formData.value = await LevelSalaryApi.getLevelSalary(id)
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
    const data = formData.value as unknown as LevelSalaryVO
    if (formType.value === 'create') {
      await LevelSalaryApi.createLevelSalary(data)
      message.success(t('common.createSuccess'))
    } else {
      await LevelSalaryApi.updateLevelSalary(data)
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
    level: undefined,
    gear1: undefined,
    gear2: undefined,
    gear3: undefined,
    gear4: undefined,
    gear5: undefined,
    gear6: undefined,
    gear7: undefined,
    gear8: undefined,
    gear9: undefined,
    gear10: undefined,
    gear11: undefined,
    gear12: undefined,
    gear13: undefined,
    gearDiff: undefined,
  }
  formRef.value?.resetFields()
}
</script>
