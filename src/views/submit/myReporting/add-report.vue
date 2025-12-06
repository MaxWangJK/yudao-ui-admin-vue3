<template>
  <el-dialog
    :title="dialogTitle"
    v-model="visible"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
    >
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="标题：" prop="title">
            <el-input
              v-model="form.title"
              placeholder="请输入标题"
              style="width: 100%"
              maxlength="50"
              show-word-limit
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="部门：" prop="deptId">
            <el-select
              v-model="form.deptId"
              placeholder="请选择部门"
              style="width: 100%"
              filterable
              @change="handleDeptChange"
            >
              <el-option
                v-for="dept in deptOptions"
                :key="dept.id"
                :label="dept.name"
                :value="String(dept.id)"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="涉事人：" prop="personId">
            <el-select
              v-model="form.personId"
              placeholder="请选择涉事人"
              style="width: 100%"
              filterable
              @change="handlePersonChange"
            >
              <el-option
                v-for="item in personOptions"
                :key="item.id"
                :label="item.nickname"
                :value="String(item.id)"
              />
            </el-select>
          </el-form-item>
        </el-col>
        
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="事项：" prop="reasonId">
            <el-select
              v-model="form.reasonId"
              placeholder="请选择事项"
              style="width: 100%"
              @change="handleReasonChange"
            >
              <el-option
                v-for="item in reportTypeOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="分值：" prop="score">
            <el-input-number
              v-if="showScoreInput"
              v-model="form.userIntegralRecords[0].score"
              :min="-10"
              :max="10"
              :precision="1"
              :step="0.5"
              placeholder="请输入分值"
              style="width: 100%"
              :disabled="scoreDisabled"
            />
            <el-select
              v-if="showScoreSelect"
              v-model="form.userIntegralRecords[0].score"
              placeholder="请选择分值"
              style="width: 100%"
              :disabled="scoreDisabled"
            >
              <el-option
                v-for="score in ruleScore.scores"
                :key="score"
                :label="score"
                :value="score"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="图片：">
            <UploadImgs
              v-model="form.imageUrls"
              :limit="5"
              :file-size="10"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="备注：">
            <el-input
              v-model="form.remark"
              type="textarea"
              placeholder="请输入备注"
              :rows="3"
              resize="none"
              style="width: 100%"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button 
          @click="handleClose" 
          size="large" 
          style="width: 100px;"
          :disabled="submitLoading"
        >
          取消
        </el-button>
        <el-button 
          type="primary" 
          @click="submitForm" 
          size="large" 
          style="width: 100px;"
          :loading="submitLoading"
        >
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { useRewardsPunishReasonStore } from '@/store/modules/rewardsPunishReason'
import { useDeptStore } from '@/store/modules/dept'
import { UploadImgs } from '@/components/UploadFile'
import type { MyReportDTO, SaveParams, UserIntegralRecord, RuleScoreResponse } from '@/api/submit/myReporting/types'
import { createMyReport, updateMyReport, getRuleScore } from '@/api/submit/myReporting'
import { getUserPage } from '@/api/system/user'
import { enumsType } from '@/store/static'

// Props
interface Props {
  dialogVisible: boolean
  optType: 'add' | 'edit'
  formData?: MyReportDTO
}

const props = withDefaults(defineProps<Props>(), {
  dialogVisible: false,
  optType: 'add',
  formData: () => ({})
})

// Emits
const emit = defineEmits<{
  (e: 'update:dialogVisible', value: boolean): void
  (e: 'success'): void
}>()

// Store
const rewardsPunishReasonStore = useRewardsPunishReasonStore()
const deptStore = useDeptStore()

// 计算属性
const deptOptions = computed(() => deptStore.getDeptList)

// 响应式数据
const submitLoading = ref<boolean>(false)
const personLoading = ref<boolean>(false)
const dialogTitle = ref<string>('新增上报')
const formRef = ref<FormInstance>()
const visible = ref<boolean>(props.dialogVisible)

// 监听弹窗显示状态变化
watch(
  () => visible.value,
  (newVal) => {
    emit('update:dialogVisible', newVal)
  }
)

// 监听父组件传入的dialogVisible变化
watch(
  () => props.dialogVisible,
  (newVal) => {
    visible.value = newVal
  }
)

const personOptions = ref<any[]>([])
const reportTypeOptions = ref<any[]>([])

// 分值相关状态
const ruleScore = ref<RuleScoreResponse>({ type: '', scores: [] })
const showScoreInput = ref(true)
const showScoreSelect = ref(false)
const scoreDisabled = ref(true)

// 表单初始值
const getInitialForm = (): SaveParams => ({
  id: undefined,
  title: '',
  deptId: '',
  deptName: '',
  reasonId: '',
  personName: '',
  personId: '',
  remark: '',
  content: '',
  imageUrls: [],
  userIntegralRecords: [{
    userId: '',
    userName: '',
    score: null
  }],
  comments: []
})

const form = reactive<SaveParams>(getInitialForm())

// 表单验证规则
const rules = reactive<FormRules>({
  title: [
    { required: true, message: '标题不能为空', trigger: 'blur' },
    { min: 1, max: 50, message: '标题长度在 1 到 50 个字符', trigger: 'blur' }
  ],
  deptId: [{ required: true, message: '部门不能为空', trigger: 'change' }],
  reasonId: [{ required: true, message: '事项不能为空', trigger: 'change' }],
  personId: [{ required: true, message: '涉事人不能为空', trigger: 'change' }],
  'userIntegralRecords[0].score': [{ required: true, message: '分值不能为空', trigger: 'blur' }]
})

// 监听弹窗显示状态
watch(visible, (newVal) => {
  if (newVal) {
    dialogTitle.value = props.optType === 'add' ? '新增上报' : '编辑上报'
    
    // 加载事项类型
    loadReportTypes()
    
    if (props.optType === 'edit' && props.formData) {
      // 编辑模式下填充表单数据
      // 确保userIntegralRecords只保留一条记录
      const integralRecord = props.formData.userIntegralRecords && props.formData.userIntegralRecords.length > 0 
        ? props.formData.userIntegralRecords[0] 
        : { userId: '', userName: '', score: null }
        
      // 过滤评论数据，只保留后端需要的字段
      const filteredComments = (props.formData.comments || []).map(comment => ({
        comment: comment.comment,
        createUserName: comment.createUserName
      }));
      
      Object.assign(form, {
        id: props.formData.id,
        title: props.formData.title,
        deptId: String(props.formData.deptId),
        deptName: props.formData.deptName,
        reasonId: String(props.formData.reportType || props.formData.reasonId),
        personName: props.formData.personName,
        personId: String(props.formData.personId),
        remark: props.formData.remark,
        imageUrls: props.formData.imageUrls || [],
        userIntegralRecords: [integralRecord],
        comments: filteredComments
      })
      
      // 加载部门用户
      if (form.deptId) {
        loadPersonOptions(form.deptId)
      }
    } else {
      // 新增模式下重置表单
      Object.assign(form, getInitialForm())
    }
  }
}, { immediate: true })

// 加载事项类型
const loadReportTypes = async () => {
  try {
    // 确保数据已加载
    if (!rewardsPunishReasonStore.getIsSetRewardsPunishReason) {
      await rewardsPunishReasonStore.setRewardsPunishReasonAction()
    }
    reportTypeOptions.value = rewardsPunishReasonStore.getRewardsPunishReasonList
  } catch (error) {
    console.error('加载事项类型失败:', error)
    reportTypeOptions.value = []
  }
}

// 加载部门用户
const loadPersonOptions = async (deptId: string | number) => {
  if (!deptId) {
    personOptions.value = []
    return
  }
  
  personLoading.value = true
  try {
    const response = await getUserPage({
      pageNo: 1,
      pageSize: 100,
      deptId
    })
    personOptions.value = response.list || []
  } catch (error) {
    console.error('获取部门用户失败:', error)
    ElMessage.error('获取部门用户失败')
    personOptions.value = []
  } finally {
    personLoading.value = false
    
    // 加载完成后，检查是否有已选的涉事人，如果有则自动填充名称
    if (form.personId) {
      const selectedPerson = personOptions.value.find(item => String(item.id) === form.personId)
      if (selectedPerson) {
        form.personName = selectedPerson.nickname
        form.userIntegralRecords[0].userId = Number(form.personId!) || ''
        form.userIntegralRecords[0].userName = form.personName
      }
    }
  }
}

// 加载分值规则
const loadScore = async () => {
  if (!form.personId || !form.reasonId) {
    return
  }
  
  scoreDisabled.value = true
  try {
    const response = await getRuleScore(form.reasonId, form.personId)
    ruleScore.value = response
    
    switch (ruleScore.value.type) {
      case 'MANUAL_VALUE':
        form.userIntegralRecords[0].score = null
        showScoreSelect.value = false
        showScoreInput.value = true
        break
      case 'FIXED_VALUE':
      case 'CALC_VALUE':
        showScoreSelect.value = false
        showScoreInput.value = true
        form.userIntegralRecords[0].score = ruleScore.value.scores[0] || null
        break
      case 'CHOOSE_VALUE':
        showScoreSelect.value = true
        showScoreInput.value = false
        form.userIntegralRecords[0].score = null
        break
      default:
        showScoreSelect.value = false
        showScoreInput.value = true
    }
  } catch (error) {
    console.error('加载分值规则失败:', error)
    form.userIntegralRecords[0].score = null
    showScoreSelect.value = false
    showScoreInput.value = true
  } finally {
    scoreDisabled.value = false
  }
}

// 涉事人变更处理
const handlePersonChange = () => {
  const selectedPerson = personOptions.value.find(item => String(item.id) === form.personId)
  if (selectedPerson) {
    form.personName = selectedPerson.nickname
    form.userIntegralRecords[0].userId = Number(form.personId!) || ''
    form.userIntegralRecords[0].userName = form.personName
  }
  loadScore()
}

// 部门变更处理
const handleDeptChange = async () => {
  // 清除已选涉事人
  form.personId = ''
  form.personName = ''
  form.userIntegralRecords[0].userId = ''
  form.userIntegralRecords[0].userName = ''
  
  // 填充部门名称
  const selectedDept = deptOptions.value.find(dept => String(dept.id) === form.deptId)
  if (selectedDept) {
    form.deptName = selectedDept.name
  } else {
    form.deptName = ''
  }
  
  await loadPersonOptions(form.deptId)
  loadScore()
}

// 事项变更处理
const handleReasonChange = () => {
  loadScore()
}

// 关闭弹窗
const handleClose = () => {
  visible.value = false
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.optType === 'add') {
          await createMyReport(form)
          ElMessage.success('新增成功')
        } else {
          await updateMyReport(form)
          ElMessage.success('修改成功')
        }
        emit('success')
        handleClose()
      } catch (error: any) {
        console.error('提交失败:', error)
        ElMessage.error(error.msg || '操作失败')
      } finally {
        submitLoading.value = false
      }
    }
  })
}
</script>