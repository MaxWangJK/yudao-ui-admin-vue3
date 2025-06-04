<template>
  <ContentWrap class="mt-10px">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
     <el-row>
        
        
        <el-col :span="8">
          <el-form-item label="需求类型" prop="requestType">
            <el-select v-model="formData.requestType" placeholder="请选择需求类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_REQUEST_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        
        <el-col :span="8">
          <el-form-item label="需求部门" prop="requestDeptId">
            <el-select v-model="formData.requestDeptId" placeholder="请选择需求部门">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMAND_DEPARTMENT)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        
        <!-- <el-col :span="8">
          <el-form-item label="工作流编号" prop="processInstanceId">
            <el-input v-model="formData.processInstanceId" placeholder="请输入工作流编号" />
          </el-form-item>
        </el-col> -->
        
        <!-- <el-col :span="8">
          <el-form-item label="审批状态" prop="auditStatus">
            <el-select v-model="formData.auditStatus" placeholder="请选择审批状态">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_AUDIT_STATUS)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col> -->
        
        <el-col :span="8">
          <el-form-item label="岗位" prop="postId">
            <!-- <el-input v-model="formData.postId" placeholder="请输入岗位id" /> -->
            <!-- <el-form-item label="岗位" prop="postIds"> -->
                <el-select v-model="formData.postId" multiple placeholder="请选择">
                  <el-option
                    v-for="item in postList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id!"
                  />
                </el-select>
              <!-- </el-form-item> -->
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工作地点" prop="workLocation">
            <el-select v-model="formData.workLocation" placeholder="请选择工作地点">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_WORK_LOCATION)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="期望到岗日期" prop="expectedOnboard">
            <!-- <el-input v-model="formData.expectedOnboard" placeholder="请输入期望到岗日期" /> -->
            <el-date-picker
              v-model="formData.expectedOnboard"
              type="date"
              value-format="YYYY-MM-DD"
              style="width:100%"
              placeholder="请选择期望到岗日期"
            />

          </el-form-item>
        </el-col>
        
        <el-col :span="8">
          <el-form-item label="需求人数" prop="requestedCount">
            <el-select v-model="formData.requestedCount"  placeholder="请选择需求人数"  >
              <el-option
                v-for="(dict, index) in statement"
                :key="index"
                :label="index + 1"
                :value="index + 1"
              />
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="需求岗位名称" prop="positionName">
            <el-input v-model="formData.positionName" placeholder="请输入需求岗位名称" />
          </el-form-item> -->
        </el-col>
        
        <el-col :span="8">
          <el-form-item label="婚姻状况" prop="maritalStatus">
            <el-select v-model="formData.maritalStatus" placeholder="请选择婚姻状况">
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
          <el-form-item label="年龄范围" prop="ageRange">
            <el-select v-model="formData.ageRange" placeholder="请选择年龄范围">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_AGE_RANGE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        
        <el-col :span="8">
          <el-form-item label="最低学历" prop="minEducation">
            <el-select v-model="formData.minEducation" placeholder="请选择最低学历">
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
          <el-form-item label="薪资水平" prop="monthlySalary">
            <el-select v-model="formData.monthlySalary" placeholder="请选择薪资水平">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MONTHLY_SALARY)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工作年限" prop="minEducation">
            <el-select v-model="formData.experience"  placeholder="请选择工作年限"  >
              <el-option
                v-for="(dict, index) in statement"
                :key="index"
                :label="index + 1"
                :value="index + 1"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="从业经验" prop="minEducation">
            <el-select v-model="formData.experience"  placeholder="请选择从业经验"  >
              <el-option
                v-for="(dict, index) in statement"
                :key="index"
                :label="index + 1"
                :value="index + 1"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="招聘形式" prop="minEducation">
            <el-input v-model="formData.experience" placeholder="请输入招聘形式" />
          </el-form-item>
        </el-col>
        
        <!-- <el-col :span="8">
          <el-form-item label="岗位年限" prop="experience">
            <el-input v-model="formData.experience" placeholder="请输入从业经验" />
          </el-form-item>
        </el-col> -->
        
     </el-row>
    </el-form>
    <div style="text-align: right" v-if="!type">
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </div>
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { RecruitmentRequestApi, RecruitmentRequestVO } from '@/api/hrm/recruitmentrequest'

/** 招聘需求申请 表单 */
defineOptions({ name: 'RecruitmentRequestForm' })
import * as PostApi from '@/api/system/post'

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const statement = ref(new Array(10).fill(null))

const postList = ref([] as PostApi.PostVO[]) // 岗位列表
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  requestType: undefined,
  requestDeptId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  postId: undefined,
  positionName: undefined,
  expectedOnboard: undefined,
  requestedCount: 1,
  ageRange: undefined,
  monthlySalary: undefined,
  minEducation: undefined,
  workLocation: undefined,
  maritalStatus: undefined,
  experience: undefined
})
const formRules = reactive({
  requestType: [{ required: true, message: '需求类型：新增需求、替换需求、储备需求不能为空', trigger: 'change' }],
  requestDeptId: [{ required: true, message: '所属部门不能为空', trigger: 'change' }],
  auditStatus: [{ required: true, message: '审批状态不能为空', trigger: 'change' }],
  postId: [{ required: true, message: '岗位不能为空', trigger: 'blur' }],
  expectedOnboard: [{ required: true, message: '期望到岗日期不能为空', trigger: 'blur' }],
  ageRange: [{ required: true, message: '年龄范围不能为空', trigger: 'blur' }],
  monthlySalary: [{ required: true, message: '薪资水平不能为空', trigger: 'blur' }],
  minEducation: [{ required: true, message: '最低学历不能为空', trigger: 'change' }],
  workLocation: [{ required: true, message: '工作地点不能为空', trigger: 'change' }]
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
      formData.value = await RecruitmentRequestApi.getRecruitmentRequest(id)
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
    const data = formData.value as unknown as RecruitmentRequestVO
    if (formType.value === 'create') {
      await RecruitmentRequestApi.createRecruitmentRequest(data)
      message.success(t('common.createSuccess'))
    } else {
      await RecruitmentRequestApi.updateRecruitmentRequest(data)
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
    requestType: undefined,
    requestDeptId: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    postId: undefined,
    positionName: undefined,
    expectedOnboard: undefined,
    requestedCount: undefined,
    ageRange: undefined,
    monthlySalary: undefined,
    minEducation: undefined,
    workLocation: undefined,
    maritalStatus: undefined,
    experience: undefined
  }
  formRef.value?.resetFields()
}

onMounted( async() => {
  // 加载岗位列表
  postList.value = await PostApi.getSimplePostList()
})
</script>