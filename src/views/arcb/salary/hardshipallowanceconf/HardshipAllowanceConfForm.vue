<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="岗位" prop="stationName">
        <el-select v-model="formData.stationName" placeholder="请选择岗位" style="width: 240px">
          <el-option-group
            v-for="group in stationOptions"
            :key="group.label"
            :label="group.label"
          >
            <el-option
              v-for="item in group.options"
              :key="item.value"
              :value="item.value"
              :label="`${item.label} (${getSequenceLabel(item.key)})`"
            >
              <span class="custom-option">
                <span class="label">{{ item.label }}({{ getSequenceLabel(item.key) }})</span>
                <span class="according-to-qls">比照区联社: {{ item.accordingToQls }}</span>
              </span>
            </el-option>
          </el-option-group>
        </el-select>
      </el-form-item>
      <el-form-item label="补贴金额" prop="subsidyAmount">
        <el-input v-model="formData.subsidyAmount" placeholder="请输入补贴金额"/>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import {getStrDictOptions, DICT_TYPE} from '@/utils/dict'
import {
  HardshipAllowanceConfApi,
  HardshipAllowanceConfVO
} from '@/api/arcb/salary/hardshipallowanceconf'
import {StationApi, StationVO} from '@/api/arcb/salary/station'

/** 艰苦补贴配置 表单 */
defineOptions({name: 'HardshipAllowanceConfForm'})

const {t} = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
let stationOptions = ref([])
const formData = ref({
  id: undefined,
  stationName: undefined,
  subsidyAmount: undefined,
})
const formRules = reactive({
  stationName: [{required: true, message: '岗位名称不能为空', trigger: 'blur'}],
  subsidyAmount: [{required: true, message: '补贴金额不能为空', trigger: 'blur'}],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  await getStationOptions()
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await HardshipAllowanceConfApi.getHardshipAllowanceConf(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({open}) // 提供 open 方法，用于打开弹窗

// 获取岗位下拉框
const getStationOptions = async () => {
  const response = await StationApi.getStationPage({
    pageNo: 1,
    pageSize: 100
  });
  const stationList = response.list;

  const groupedStations = stationList.reduce((acc, item: StationVO) => {
    const group = item.channelHierarchy;
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push({
      label: item.stationName,
      value: item.stationCode,
      key: item.professionalSequence,
      accordingToQls: item.accordingToQls
    });
    return acc;
  }, {} as Record<string, { label: string, value: string, key: string, accordingToQls: string }[]>);

  stationOptions.value = Object.keys(groupedStations).map(group => ({
    label: `通道层级: ${group}`,
    options: groupedStations[group].map(option => ({
      ...option,
      key: option.key,
      accordingToQls: option.accordingToQls
    }))
  }));
}

/** 根据 professionalSequence 获取序列标签 */
const getSequenceLabel = (sequence: string): string => {
  const dictOptions = getStrDictOptions(DICT_TYPE.ARCB_POSITION_CATEGORY);
  const dictOption = dictOptions.find(option => option.value === sequence);
  return dictOption ? dictOption.label : '未知序列';
}

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as HardshipAllowanceConfVO
    if (formType.value === 'create') {
      await HardshipAllowanceConfApi.createHardshipAllowanceConf(data)
      message.success(t('common.createSuccess'))
    } else {
      await HardshipAllowanceConfApi.updateHardshipAllowanceConf(data)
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
    stationName: undefined,
    subsidyAmount: undefined,
  }
  formRef.value?.resetFields()
}
</script>
<style scoped>.custom-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.label {
  white-space: normal;
  word-break: break-all;
  flex: 1;
}

.according-to-qls {
  margin-left: auto;
  text-align: right;
}
</style>