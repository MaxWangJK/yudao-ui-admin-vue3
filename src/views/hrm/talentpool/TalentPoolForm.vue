<template>
  <ContentWrap>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-row>
        <el-col :span="24">
          <ContentWrap style="border: none;font-weight: 700">
            个人信息
          </ContentWrap>
        </el-col>
        <el-col :span="8">
          <el-form-item label="姓名" prop="realName">
            <el-input v-model="formData.realName" placeholder="请输入姓名" />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入手机号" />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="电子邮箱" prop="email">
            <el-input v-model="formData.email" placeholder="请输入电子邮箱" />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="学校" prop="school">
            <el-input v-model="formData.school" placeholder="请输入学校" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="专业" prop="major">
            <el-input v-model="formData.major" placeholder="请输入专业" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="年龄" prop="age">
            <el-input v-model="formData.age" placeholder="请输入年龄" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="最高学历" prop="highestEducation">
            <el-select v-model="formData.highestEducation" placeholder="请选择最高学历" >
              <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EDUCATION)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="性别" prop="gender">
            <el-select v-model="formData.gender" placeholder="请选择性别">
              <el-option
                v-for="dict in getStrDictOptions(DICT_TYPE.SYSTEM_USER_SEX)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
           <el-form-item label="籍贯" prop="birthPlace">
            <el-input v-model="formData.birthPlace" placeholder="请输入籍贯" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          
          <el-form-item label="婚育情况" prop="maritalStatus">
            <el-select v-model="formData.maritalStatus" placeholder="请选择婚育情况">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MARITAL_STATUS)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否内推" prop="isInternalRef">
            <el-select v-model="formData.isInternalRef" placeholder="请选择是否内推">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_INTERNAL_REF)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <ContentWrap style="border: none;font-weight: 700">
            关联招聘需求
          </ContentWrap>
        </el-col>
        <el-col :span="8">
          <el-form-item label="岗位" prop="desiredPosition">
            <el-select v-model="formData.desiredPosition" @change="changePost" placeholder="请选择">
              <el-option
                v-for="item in postList"
                :key="item.id"
                :label="item.name"
                :value="item.id!"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="意向城市" prop="desiredCity">
            <el-input v-model="formData.desiredCity" placeholder="请输入意向城市" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="部门ID" prop="deptId">
            <el-input v-model="formData.deptId" placeholder="请输入部门ID" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <ContentWrap style="border: none;font-weight: 700" v-if="formData.auditStatus == 2">
            附件资料
          </ContentWrap>
        </el-col>
         <el-col :span="24">
          <el-form-item label="简历附件" prop="deptId">
            <UploadFile v-model="formData.attachment" :limit="1" :fileType="['doc','docx', 'pdf', 'excle']"/>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="工作案例" prop="deptId">
            <UploadFile v-model="formData.attachment" :limit="1" :fileType="['doc','docx', 'pdf', 'excle']"/>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="个人照片" prop="deptId">
            <UploadImg v-model="formData.picUrls" class="min-w-80px" />
          </el-form-item>
        </el-col>
        
      </el-row>
    </el-form>
    <div style="text-align: right">
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </div>
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { TalentPoolApi, TalentPoolVO } from '@/api/hrm/talentpool'
import * as PostApi from '@/api/system/post'

/** 人才库 表单 */
defineOptions({ name: 'TalentPoolForm' })

const postList = ref([] as PostApi.PostVO[]) // 岗位列表
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  recruitmentRequestId: undefined,
  realName: undefined,
  gender: undefined,
  birthPlace: undefined,
  age: undefined,
  email: undefined,
  school: undefined,
  major: undefined,
  phone: undefined,
  birthday: undefined,
  postId: undefined,
  desiredPosition: undefined,
  desiredCity: undefined,
  highestEducation: undefined,
  personalPhoto: undefined,
  workCaseAttachment: undefined,
  resumeAttachment: undefined,
  isInternalRef: undefined,
  maritalStatus: undefined,
  deptId: undefined
})
const formRules = reactive({
  realName: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
  phone: [{ required: true, message: '手机号不能为空', trigger: 'blur' }],
  desiredPosition: [{ required: true, message: '意向岗位名称不能为空', trigger: 'blur' }],
  desiredCity: [{ required: true, message: '意向城市不能为空', trigger: 'blur' }],
  highestEducation: [{ required: true, message: '最高学历（大专、本科、硕士、博士）不能为空', trigger: 'blur' }],
  isInternalRef: [{ required: true, message: '是否内推（内部推荐、BOSS直聘、猎聘、智联招聘、脉脉、公众号）不能为空', trigger: 'change' }],
  maritalStatus: [{ required: true, message: '婚育情况（未婚、已婚未育、已婚已育）不能为空', trigger: 'change' }],
  deptId: [{ required: true, message: '部门ID不能为空', trigger: 'blur' }]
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
      formData.value = await TalentPoolApi.getTalentPool(id)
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
    const data = formData.value as unknown as TalentPoolVO
    if (!formType.value) {
      await TalentPoolApi.createTalentPool(data)
      message.success(t('common.createSuccess'))
    } else {
      await TalentPoolApi.updateTalentPool(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}
const changePost = (val) => {
  let arr = postList.value.filter( v => v.id === val)
  formData.value.psotName = arr.length ? arr[0]['name'] : ''
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    recruitmentRequestId: undefined,
    realName: undefined,
    gender: undefined,
    birthPlace: undefined,
    age: undefined,
    email: undefined,
    school: undefined,
    major: undefined,
    phone: undefined,
    birthday: undefined,
    postId: undefined,
    desiredPosition: undefined,
    desiredCity: undefined,
    highestEducation: undefined,
    personalPhoto: undefined,
    workCaseAttachment: undefined,
    resumeAttachment: undefined,
    isInternalRef: undefined,
    maritalStatus: undefined,
    deptId: undefined
  }
  formRef.value?.resetFields()
}

onMounted( async() => {
  // 加载岗位列表
  postList.value = await PostApi.getSimplePostList()
})
</script>