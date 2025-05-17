<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="用户登录账号IDsys_user表" prop="acctId">
        <el-input v-model="formData.acctId" placeholder="请输入用户登录账号IDsys_user表" />
      </el-form-item>
      <el-form-item label="员工编号" prop="userNo">
        <el-input v-model="formData.userNo" placeholder="请输入员工编号" />
      </el-form-item>
      <el-form-item label="员工姓名" prop="realName">
        <el-input v-model="formData.realName" placeholder="请输入员工姓名" />
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="formData.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="formData.email" placeholder="请输入邮箱" />
      </el-form-item>
      <el-form-item label="入职日期" prop="employmentDate">
        <el-date-picker
          v-model="formData.employmentDate"
          type="date"
          value-format="x"
          placeholder="选择入职日期"
        />
      </el-form-item>
      <el-form-item label="转正日期" prop="regularizationDate">
        <el-date-picker
          v-model="formData.regularizationDate"
          type="date"
          value-format="x"
          placeholder="选择转正日期"
        />
      </el-form-item>
      <el-form-item label="岗位Id" prop="postId">
        <el-input v-model="formData.postId" placeholder="请输入岗位Id" />
      </el-form-item>
      <el-form-item label="职级" prop="postLevel">
        <el-select v-model="formData.postLevel" placeholder="请选择职级">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_POST_RANK)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="档级" prop="gradeLevel">
        <el-select v-model="formData.gradeLevel" placeholder="请选择档级">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_GRADE_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="聘用形式（全职、见习、实习、劳务、联创、其他）" prop="employType">
        <el-select v-model="formData.employType" placeholder="请选择聘用形式（全职、见习、实习、劳务、联创、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="试用开始日期" prop="trialStartDate">
        <el-date-picker
          v-model="formData.trialStartDate"
          type="date"
          value-format="x"
          placeholder="选择试用开始日期"
        />
      </el-form-item>
      <el-form-item label="试用结束日期" prop="trialEndDate">
        <el-date-picker
          v-model="formData.trialEndDate"
          type="date"
          value-format="x"
          placeholder="选择试用结束日期"
        />
      </el-form-item>
      <el-form-item label="试用期限（月）" prop="probationPeriod">
        <el-input v-model="formData.probationPeriod" placeholder="请输入试用期限（月）" />
      </el-form-item>
      <el-form-item label="合同开始日期" prop="contractStartDate">
        <el-date-picker
          v-model="formData.contractStartDate"
          type="date"
          value-format="x"
          placeholder="选择合同开始日期"
        />
      </el-form-item>
      <el-form-item label="合同结束日期" prop="contractEndDate">
        <el-date-picker
          v-model="formData.contractEndDate"
          type="date"
          value-format="x"
          placeholder="选择合同结束日期"
        />
      </el-form-item>
      <el-form-item label="合同期限（年）" prop="contractTerm">
        <el-input v-model="formData.contractTerm" placeholder="请输入合同期限（年）" />
      </el-form-item>
      <el-form-item label="性别（男、女、其他）" prop="gender">
        <el-select v-model="formData.gender" placeholder="请选择性别（男、女、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.SYSTEM_USER_SEX)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="年龄" prop="age">
        <el-input v-model="formData.age" placeholder="请输入年龄" />
      </el-form-item>
      <el-form-item label="简历附件" prop="resume">
        <el-input v-model="formData.resume" placeholder="请输入简历附件" />
      </el-form-item>
      <el-form-item label="形象照" prop="workPhoto">
        <el-input v-model="formData.workPhoto" placeholder="请输入形象照" />
      </el-form-item>
      <el-form-item label="身份证人像" prop="idCardFaceSide">
        <el-input v-model="formData.idCardFaceSide" placeholder="请输入身份证人像" />
      </el-form-item>
      <el-form-item label="身份证国徽" prop="idCardNationalEmblemSide">
        <el-input v-model="formData.idCardNationalEmblemSide" placeholder="请输入身份证国徽" />
      </el-form-item>
      <el-form-item label="现住址" prop="currentAddress">
        <el-input v-model="formData.currentAddress" placeholder="请输入现住址" />
      </el-form-item>
      <el-form-item label="身份证号" prop="idCardNumber">
        <el-input v-model="formData.idCardNumber" placeholder="请输入身份证号" />
      </el-form-item>
      <el-form-item label="出生日期" prop="birthDate">
        <el-date-picker
          v-model="formData.birthDate"
          type="date"
          value-format="x"
          placeholder="选择出生日期"
        />
      </el-form-item>
      <el-form-item label="发证机关" prop="issuingAuthority">
        <el-input v-model="formData.issuingAuthority" placeholder="请输入发证机关" />
      </el-form-item>
      <el-form-item label="民族（56个民族）" prop="nation">
        <el-select v-model="formData.nation" placeholder="请选择民族（56个民族）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_NATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="户口扫描件" prop="householdRegistrationScan">
        <el-input v-model="formData.householdRegistrationScan" placeholder="请输入户口扫描件" />
      </el-form-item>
      <el-form-item label="户籍类型（农村、城镇）" prop="householdType">
        <el-select v-model="formData.householdType" placeholder="请选择户籍类型（农村、城镇）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_HOUSEHOLD_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="户籍地" prop="householdAddress">
        <el-input v-model="formData.householdAddress" placeholder="请输入户籍地" />
      </el-form-item>
      <el-form-item label="政治面貌（共青团员、中共预备党员、中共党员、群众、其他）" prop="politicalStatus">
        <el-select v-model="formData.politicalStatus" placeholder="请选择政治面貌（共青团员、中共预备党员、中共党员、群众、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_POLITICAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="婚姻状况（未婚、已婚未育、已婚已育）" prop="maritalStatus">
        <el-select v-model="formData.maritalStatus" placeholder="请选择婚姻状况（未婚、已婚未育、已婚已育）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MARITAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="关系1（父母、夫妻、兄弟、姊妹、朋友、其他）" prop="relationship1">
        <el-select v-model="formData.relationship1" placeholder="请选择关系1（父母、夫妻、兄弟、姊妹、朋友、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELATIONSHIP)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="联系人姓名1" prop="contactName1">
        <el-input v-model="formData.contactName1" placeholder="请输入联系人姓名1" />
      </el-form-item>
      <el-form-item label="联系手机号1" prop="contactPhone1">
        <el-input v-model="formData.contactPhone1" placeholder="请输入联系手机号1" />
      </el-form-item>
      <el-form-item label="关系2（父母、夫妻、兄弟、姊妹、朋友、其他）" prop="relationship2">
        <el-select v-model="formData.relationship2" placeholder="请选择关系2（父母、夫妻、兄弟、姊妹、朋友、其他）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELATIONSHIP)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="联系人姓名2" prop="contactName2">
        <el-input v-model="formData.contactName2" placeholder="请输入联系人姓名2" />
      </el-form-item>
      <el-form-item label="联系手机号2" prop="contactPhone2">
        <el-input v-model="formData.contactPhone2" placeholder="请输入联系手机号2" />
      </el-form-item>
      <el-form-item label="工商银行开户支行" prop="bankBranch">
        <el-input v-model="formData.bankBranch" placeholder="请输入工商银行开户支行" />
      </el-form-item>
      <el-form-item label="工资卡卡号" prop="salaryCardNumber">
        <el-input v-model="formData.salaryCardNumber" placeholder="请输入工资卡卡号" />
      </el-form-item>
      <el-form-item label="账户名与本人关系（父亲、母亲）" prop="accountRelationship">
        <el-select v-model="formData.accountRelationship" placeholder="请选择账户名与本人关系（父亲、母亲）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELATIONSHIP)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="敬老费银行卡户名" prop="pensionCardHolder">
        <el-input v-model="formData.pensionCardHolder" placeholder="请输入敬老费银行卡户名" />
      </el-form-item>
      <el-form-item label="敬老费银行账号" prop="pensionAccountNumber">
        <el-input v-model="formData.pensionAccountNumber" placeholder="请输入敬老费银行账号" />
      </el-form-item>
      <el-form-item label="敬老费开户行网点" prop="pensionBankBranch">
        <el-input v-model="formData.pensionBankBranch" placeholder="请输入敬老费开户行网点" />
      </el-form-item>
      <el-form-item label="五险缴纳情况（未缴纳过、已缴纳过）" prop="insuranceStatus">
        <el-radio-group v-model="formData.insuranceStatus">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_INSURANCE_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="1寸白底照（当未缴纳五险一金，需要上传）" prop="oneInchPhoto">
        <el-input v-model="formData.oneInchPhoto" placeholder="请输入1寸白底照（当未缴纳五险一金，需要上传）" />
      </el-form-item>
      <el-form-item label="离职证明扫描件" prop="resignationCertScan">
        <el-input v-model="formData.resignationCertScan" placeholder="请输入离职证明扫描件" />
      </el-form-item>
      <el-form-item label="最高学历" prop="highestEducation">
        <el-input v-model="formData.highestEducation" placeholder="请输入最高学历" />
      </el-form-item>
      <el-form-item label="学制类型（全日制、非全日制）" prop="educationSystemType">
        <el-select v-model="formData.educationSystemType" placeholder="请选择学制类型（全日制、非全日制）">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EDUCATION_SYSTEM_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="学历扫描件" prop="educationCertificateScan">
        <el-input v-model="formData.educationCertificateScan" placeholder="请输入学历扫描件" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="部门ID" prop="deptId">
        <el-input v-model="formData.deptId" placeholder="请输入部门ID" />
      </el-form-item>
    </el-form>
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName">
      <el-tab-pane label="教育信息" name="userEducationInfo">
        <UserEducationInfoForm ref="userEducationInfoFormRef" :user-id="formData.id" />
      </el-tab-pane>
      <el-tab-pane label="工作经历信息" name="userWorkInfo">
        <UserWorkInfoForm ref="userWorkInfoFormRef" :user-id="formData.id" />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { UserApi, UserVO } from '@/api/hrm/user'
import UserEducationInfoForm from './components/UserEducationInfoForm.vue'
import UserWorkInfoForm from './components/UserWorkInfoForm.vue'

/** 员工档案信息 表单 */
defineOptions({ name: 'UserForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  acctId: undefined,
  userNo: undefined,
  realName: undefined,
  phone: undefined,
  email: undefined,
  employmentDate: undefined,
  regularizationDate: undefined,
  postId: undefined,
  postLevel: undefined,
  gradeLevel: undefined,
  employType: undefined,
  trialStartDate: undefined,
  trialEndDate: undefined,
  probationPeriod: undefined,
  contractStartDate: undefined,
  contractEndDate: undefined,
  contractTerm: undefined,
  gender: undefined,
  age: undefined,
  resume: undefined,
  workPhoto: undefined,
  idCardFaceSide: undefined,
  idCardNationalEmblemSide: undefined,
  currentAddress: undefined,
  idCardNumber: undefined,
  birthDate: undefined,
  issuingAuthority: undefined,
  nation: undefined,
  householdRegistrationScan: undefined,
  householdType: undefined,
  householdAddress: undefined,
  politicalStatus: undefined,
  maritalStatus: undefined,
  relationship1: undefined,
  contactName1: undefined,
  contactPhone1: undefined,
  relationship2: undefined,
  contactName2: undefined,
  contactPhone2: undefined,
  bankBranch: undefined,
  salaryCardNumber: undefined,
  accountRelationship: undefined,
  pensionCardHolder: undefined,
  pensionAccountNumber: undefined,
  pensionBankBranch: undefined,
  insuranceStatus: undefined,
  oneInchPhoto: undefined,
  resignationCertScan: undefined,
  highestEducation: undefined,
  educationSystemType: undefined,
  educationCertificateScan: undefined,
  status: undefined,
  deptId: undefined
})
const formRules = reactive({
  userNo: [{ required: true, message: '员工编号不能为空', trigger: 'blur' }],
  realName: [{ required: true, message: '员工姓名不能为空', trigger: 'blur' }],
  phone: [{ required: true, message: '手机号不能为空', trigger: 'blur' }],
  postId: [{ required: true, message: '岗位Id不能为空', trigger: 'blur' }],
  employType: [{ required: true, message: '聘用形式（全职、见习、实习、劳务、联创、其他）不能为空', trigger: 'change' }],
  gender: [{ required: true, message: '性别（男、女、其他）不能为空', trigger: 'change' }],
  resume: [{ required: true, message: '简历附件不能为空', trigger: 'blur' }],
  workPhoto: [{ required: true, message: '形象照不能为空', trigger: 'blur' }],
  idCardFaceSide: [{ required: true, message: '身份证人像不能为空', trigger: 'blur' }],
  idCardNationalEmblemSide: [{ required: true, message: '身份证国徽不能为空', trigger: 'blur' }],
  currentAddress: [{ required: true, message: '现住址不能为空', trigger: 'blur' }],
  idCardNumber: [{ required: true, message: '身份证号不能为空', trigger: 'blur' }],
  householdRegistrationScan: [{ required: true, message: '户口扫描件不能为空', trigger: 'blur' }],
  relationship1: [{ required: true, message: '关系1（父母、夫妻、兄弟、姊妹、朋友、其他）不能为空', trigger: 'change' }],
  contactName1: [{ required: true, message: '联系人姓名1不能为空', trigger: 'blur' }],
  contactPhone1: [{ required: true, message: '联系手机号1不能为空', trigger: 'blur' }],
  bankBranch: [{ required: true, message: '工商银行开户支行不能为空', trigger: 'blur' }],
  salaryCardNumber: [{ required: true, message: '工资卡卡号不能为空', trigger: 'blur' }],
  accountRelationship: [{ required: true, message: '账户名与本人关系（父亲、母亲）不能为空', trigger: 'change' }],
  pensionCardHolder: [{ required: true, message: '敬老费银行卡户名不能为空', trigger: 'blur' }],
  pensionAccountNumber: [{ required: true, message: '敬老费银行账号不能为空', trigger: 'blur' }],
  pensionBankBranch: [{ required: true, message: '敬老费开户行网点不能为空', trigger: 'blur' }],
  insuranceStatus: [{ required: true, message: '五险缴纳情况（未缴纳过、已缴纳过）不能为空', trigger: 'blur' }],
  oneInchPhoto: [{ required: true, message: '1寸白底照（当未缴纳五险一金，需要上传）不能为空', trigger: 'blur' }],
  educationSystemType: [{ required: true, message: '学制类型（全日制、非全日制）不能为空', trigger: 'change' }],
  educationCertificateScan: [{ required: true, message: '学历扫描件不能为空', trigger: 'blur' }],
  deptId: [{ required: true, message: '部门ID不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('userEducationInfo')
const userEducationInfoFormRef = ref()
const userWorkInfoFormRef = ref()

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
      formData.value = await UserApi.getUser(id)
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
  // 校验子表单
  try {
    await userEducationInfoFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'userEducationInfo'
    return
  }
  try {
    await userWorkInfoFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'userWorkInfo'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as UserVO
    // 拼接子表的数据
    data.userEducationInfos = userEducationInfoFormRef.value.getData()
    data.userWorkInfos = userWorkInfoFormRef.value.getData()
    if (formType.value === 'create') {
      await UserApi.createUser(data)
      message.success(t('common.createSuccess'))
    } else {
      await UserApi.updateUser(data)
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
    acctId: undefined,
    userNo: undefined,
    realName: undefined,
    phone: undefined,
    email: undefined,
    employmentDate: undefined,
    regularizationDate: undefined,
    postId: undefined,
    postLevel: undefined,
    gradeLevel: undefined,
    employType: undefined,
    trialStartDate: undefined,
    trialEndDate: undefined,
    probationPeriod: undefined,
    contractStartDate: undefined,
    contractEndDate: undefined,
    contractTerm: undefined,
    gender: undefined,
    age: undefined,
    resume: undefined,
    workPhoto: undefined,
    idCardFaceSide: undefined,
    idCardNationalEmblemSide: undefined,
    currentAddress: undefined,
    idCardNumber: undefined,
    birthDate: undefined,
    issuingAuthority: undefined,
    nation: undefined,
    householdRegistrationScan: undefined,
    householdType: undefined,
    householdAddress: undefined,
    politicalStatus: undefined,
    maritalStatus: undefined,
    relationship1: undefined,
    contactName1: undefined,
    contactPhone1: undefined,
    relationship2: undefined,
    contactName2: undefined,
    contactPhone2: undefined,
    bankBranch: undefined,
    salaryCardNumber: undefined,
    accountRelationship: undefined,
    pensionCardHolder: undefined,
    pensionAccountNumber: undefined,
    pensionBankBranch: undefined,
    insuranceStatus: undefined,
    oneInchPhoto: undefined,
    resignationCertScan: undefined,
    highestEducation: undefined,
    educationSystemType: undefined,
    educationCertificateScan: undefined,
    status: undefined,
    deptId: undefined
  }
  formRef.value?.resetFields()
}
</script>