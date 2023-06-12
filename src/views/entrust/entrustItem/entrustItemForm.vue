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
      <el-form-item label="描述">
        <Editor :model-value="formData.description" height="150px" @change="change" />
      </el-form-item>
      <el-form-item label="委托类型" prop="entrustType">
        <el-select v-model="formData.entrustType" placeholder="请选择委托类型（1 销售，2 地推）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_ENTRUST_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="位置类型" prop="placeType">
        <el-select v-model="formData.placeType" placeholder="请选择位置类型（1 地摊，2 集会）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_PLACE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="时间类型" prop="timeType">
        <el-select v-model="formData.timeType" placeholder="请选择时间类型（1 早班，2 中晚，3 晚）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_TIME_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="结算类型" prop="clearType">
        <el-select v-model="formData.clearType" placeholder="请选择结算类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_CLEAR_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="性别需求" prop="genderRequire">
        <el-select v-model="formData.genderRequire" placeholder="请选择性别需求">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_GENDER_REQUIRE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="工作结束时间" prop="endTime">
        <el-date-picker
          v-model="formData.endTime"
          type="datetime"
          value-format="x"
          placeholder="选择工作结束时间"
          format="YYYY/MM/DD HH:mm:ss"
        />
      </el-form-item>
      <el-form-item label="人数需求" prop="numberRequire">
        <el-input v-model="formData.numberRequire" placeholder="请输入人数需求" />
      </el-form-item>
      <el-form-item label="性格需求标签" prop="requireTag">
        <el-checkbox-group v-model="formData.requireTag">
          <el-checkbox
            v-for="dict in getStrDictOptions(DICT_TYPE.ENT_REQUIRE_TAG)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="预计收入（单位分）" prop="projectedIncome">
        <el-input v-model="formData.projectedIncome" placeholder="请输入预计收入（每天/单位分）" />
      </el-form-item>
      <el-form-item label="押金（单位分）" prop="cashPledge">
        <el-input v-model="formData.cashPledge" placeholder="请输入押金（单位分）" />
      </el-form-item>
      <el-form-item label="委托状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_ENTRUST_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="工作开始时间" prop="startTime">
        <el-date-picker
          v-model="formData.startTime"
          type="datetime"
          value-format="x"
          placeholder="选择工作开始时间"
          format="YYYY/MM/DD HH:mm:ss"
        />
      </el-form-item>
      <el-form-item label="经度" prop="longitude">
        <el-input v-model="formData.longitude" placeholder="请输入经度" />
      </el-form-item>
      <el-form-item label="维度" prop="latitude">
        <el-input v-model="formData.latitude" placeholder="请输入维度" />
      </el-form-item>
      <el-form-item label="街道名称" prop="street">
        <el-input v-model="formData.street" placeholder="请输入街道名称" />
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
import { DICT_TYPE, getIntDictOptions, getStrDictOptions } from '@/utils/dict'
import { IDomEditor } from '@wangeditor/editor'
import * as entrustItemApi from '@/api/entrust/entrustItem'

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  title: undefined,
  description: '',
  entrustType: undefined,
  placeType: undefined,
  timeType: undefined,
  clearType: undefined,
  genderRequire: undefined,
  endTime: undefined,
  numberRequire: undefined,
  requireTag: [],
  projectedIncome: undefined,
  cashPledge: undefined,
  status: undefined,
  startTime: undefined,
  longitude: undefined,
  latitude: undefined,
  street: undefined,
  districtId: undefined,
  cityId: undefined,
  provinceId: undefined
})
const formRules = reactive({
  title: [{ required: true, message: '标题不能为空', trigger: 'blur' }],
  entrustType: [
    { required: true, message: '委托类型（1 销售，2 地推）不能为空', trigger: 'change' }
  ],
  placeType: [{ required: true, message: '位置类型（1 地摊，2 集会）不能为空', trigger: 'change' }],
  timeType: [
    { required: true, message: '时间类型（1 早班，2 中晚，3 晚）不能为空', trigger: 'change' }
  ],
  clearType: [
    {
      required: true,
      message: '结算类型（1 日结 2 周结 3 月结 4 特定结算）不能为空',
      trigger: 'change'
    }
  ],
  genderRequire: [
    {
      required: true,
      message: '性别需求 （1 男性 2 女性 3 无 4 至少一名女性 5 至少一名男性）不能为空',
      trigger: 'blur'
    }
  ],
  endTime: [{ required: true, message: '工作结束时间不能为空', trigger: 'blur' }],
  numberRequire: [{ required: true, message: '人数需求不能为空', trigger: 'blur' }],
  projectedIncome: [
    { required: true, message: '预计收入（每天/单位分）不能为空', trigger: 'blur' }
  ],
  status: [
    {
      required: true,
      message: '委托状态( 0 待发布 1 发布 2 已承接 3已完成)不能为空',
      trigger: 'blur'
    }
  ],
  startTime: [{ required: true, message: '工作开始时间不能为空', trigger: 'blur' }],
  street: [{ required: true, message: '街道名称不能为空', trigger: 'blur' }],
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
      formData.value = await entrustItemApi.getentrustItem(id)
      formData.value.requireTag = JSON.parse(formData.value.requireTag)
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
    const data = formData.value as unknown as entrustItemApi.entrustItemVO
    data.requireTag = JSON.stringify(data.requireTag)
    if (formType.value === 'create') {
      await entrustItemApi.createentrustItem(data)
      message.success(t('common.createSuccess'))
    } else {
      await entrustItemApi.updateentrustItem(data)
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
    description: '',
    entrustType: undefined,
    placeType: undefined,
    timeType: undefined,
    clearType: undefined,
    genderRequire: undefined,
    endTime: undefined,
    numberRequire: undefined,
    requireTag: [],
    projectedIncome: undefined,
    cashPledge: undefined,
    status: undefined,
    startTime: undefined,
    longitude: undefined,
    latitude: undefined,
    street: undefined,
    districtId: undefined,
    cityId: undefined,
    provinceId: undefined
  }
  formRef.value?.resetFields()
}

const change = (editor: IDomEditor) => {
  formData.value.description = editor.getHtml()
}
</script>
