<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="150px"
      v-loading="formLoading"
    >
      <el-form-item label="姓名" prop="empName">
        <el-input v-model="formData.empName" placeholder="请输入姓名"/>
      </el-form-item>
      <el-form-item label="身份证号" prop="idNo">
        <el-input v-model="formData.idNo" placeholder="请输入身份证号"/>
      </el-form-item>
      <el-form-item label="工号" prop="empNo">
        <el-input v-model="formData.empNo" placeholder="请输入工号"/>
      </el-form-item>
      <el-form-item label="岗位" prop="station">
        <el-select v-model="formData.station" placeholder="请选择岗位" style="width: 240px">
          <el-option-group
            v-for="group in stationOptions"
            :key="group.label"
            :label="group.label"
          >
            <el-option
              v-for="item in group.options"
              :key="item.value"
              :value="item.value"
            >
              <span class="custom-option">
                <span class="label">{{ item.label }}({{ getSequenceLabel(item.key) }})</span>
                <span class="according-to-qls">比照区联社: {{ item.accordingToQls }}</span>
              </span>
            </el-option>
          </el-option-group>
        </el-select>
      </el-form-item>
      <el-form-item label="银行卡号" prop="bankNo">
        <el-input v-model="formData.bankNo" placeholder="请输入银行卡号"/>
      </el-form-item>
      <el-form-item label="所属机构" prop="orgNo">
        <el-select
          v-model="formData.orgNo"
          placeholder="请选择所属机构"
          size="large"
          style="width: 240px"
          clearable
        >
          <el-option
            v-for="item in deptOptions"
            :key="item.orgNo"
            :label="item.name"
            :value="item.orgNo"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="企业年金帐号" prop="annuityNo">
        <el-input v-model="formData.annuityNo" placeholder="请输入企业年金帐号"/>
      </el-form-item>
      <el-form-item label="社保账号" prop="socialSecurityNo">
        <el-input v-model="formData.socialSecurityNo" placeholder="请输入社保账号"/>
      </el-form-item>
      <el-form-item label="养老金帐号" prop="pensionNo">
        <el-input v-model="formData.pensionNo" placeholder="请输入养老金帐号"/>
      </el-form-item>
      <el-form-item label="住房公积金账号" prop="housingFundNo">
        <el-input v-model="formData.housingFundNo" placeholder="请输入住房公积金账号"/>
      </el-form-item>
      <el-form-item label="参加工作时间" prop="workTime">
        <el-date-picker
          v-model="formData.workTime"
          type="date"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          placeholder="选择参加工作时间"
        />
      </el-form-item>
      <el-form-item label="员工状态" prop="empStatus">
        <el-radio-group v-model="formData.empStatus">
          <el-radio
            v-for="dict in getStrDictOptions(DICT_TYPE.ARCB_EMP_STATUS)"
            :key="dict.value"
            :value="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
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
import {EmployeeApi, EmployeeVO} from '@/api/arcb/salary/employee'
import {StationApi, StationVO} from '@/api/arcb/salary/station'
import {getDeptPage} from "@/api/system/dept";

/** 员工花名册 表单 */
defineOptions({name: 'EmployeeForm'})

const {t} = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
let stationOptions = ref([])
let deptOptions = ref([])
const formData = ref({
  id: undefined,
  empName: undefined,
  idNo: undefined,
  empNo: undefined,
  station: undefined,
  bankNo: undefined,
  orgNo: undefined,
  annuityNo: undefined,
  socialSecurityNo: undefined,
  pensionNo: undefined,
  housingFundNo: undefined,
  workTime: undefined,
  empStatus: undefined,
})
const formRules = reactive({
  empName: [{required: true, message: '姓名不能为空', trigger: 'blur'}],
  idNo: [{required: true, message: '身份证号不能为空', trigger: 'blur'},
    {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
      message: '请输入有效的身份证号',
      trigger: 'blur'
    }],
  empNo: [{required: true, message: '工号不能为空', trigger: 'blur'},
    { pattern: /^\d{6}$/, message: '工号必须是6位数字', trigger: 'blur' }],
  station: [{required: true, message: '岗位不能为空', trigger: 'blur'}],
  bankNo: [{required: true, message: '银行卡号不能为空', trigger: 'blur'}],
  orgNo: [{required: true, message: '所属机构不能为空', trigger: 'blur'}],
  annuityNo: [{required: true, message: '企业年金帐号不能为空', trigger: 'blur'}],
  socialSecurityNo: [{required: true, message: '社保账号不能为空', trigger: 'blur'}],
  pensionNo: [{required: true, message: '养老金帐号不能为空', trigger: 'blur'}],
  housingFundNo: [{required: true, message: '住房公积金账号不能为空', trigger: 'blur'}],
  workTime: [{required: true, message: '参加工作时间不能为空', trigger: 'blur'}],
  empStatus: [{required: true, message: '员工状态不能为空', trigger: 'blur'}],
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  await getStationOptions()
  await getOrgNo()
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      // formData.value = await EmployeeApi.getEmployee(id)
      const employeeData = await EmployeeApi.getEmployee(id)
      // 处理 workTime 数组
      if (Array.isArray(employeeData.workTime)) {
        const [year, month, day] = employeeData.workTime
        employeeData.workTime = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      }
      formData.value = employeeData
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({open}) // 提供 open 方法，用于打开弹窗

// 获取岗位下拉框
// const getStationOptions = async () => {
//   stationOptions.value = (await StationApi.getStationPage({
//     pageNo: 1,
//     pageSize: 100
//   })).list.map((item: StationVO) => {
//     return {
//       label: item.stationName,
//       value: item.stationCode
//     }
//   })
// }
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
  switch (sequence) {
    case '0':
      return '管理序列';
    case '1':
      return '专业序列';
    case '2':
      return '非领导职务';
    default:
      return '未知序列';
  }
}

const getOrgNo = async () => {
  getDeptPage({
    pageNo: 1,
    pageSize: 200
  }).then(res => {
    deptOptions.value = res
  })
}

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as EmployeeVO
    if (formType.value === 'create') {
      await EmployeeApi.createEmployee(data)
      message.success(t('common.createSuccess'))
    } else {
      await EmployeeApi.updateEmployee(data)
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
    empName: undefined,
    idNo: undefined,
    empNo: undefined,
    station: undefined,
    bankNo: undefined,
    orgNo: undefined,
    annuityNo: undefined,
    socialSecurityNo: undefined,
    pensionNo: undefined,
    housingFundNo: undefined,
    workTime: undefined,
    empStatus: undefined,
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