<template>
  <el-dialog
    :title="optType === 'approve' ? '审批' : 'Dialog'"
    :model-value="dialogVisible"
    :close-on-click-modal="false"
    width="600px"
    @update:model-value="handleDialogUpdate"
  >
    <el-form size="default" @submit.prevent :model="entity" ref="formRef" :rules="rules" class="member" label-position="top">
      <!-- 基础信息区域 -->
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="标题" class="labelTop">
            <el-input 
              size="default" 
              class="fw" 
              v-model="entity.title" 
              disabled 
              placeholder="-" 
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="部门" class="labelTop">
            <el-input 
              v-model="entity.deptName" 
              disabled 
              placeholder="-" 
              :suffix-icon="Check"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="涉事人" class="labelTop">
            <el-input 
              v-model="entity.personName" 
              disabled 
              placeholder="-" 
              :suffix-icon="Check"
              clearable
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="事项" class="labelTop">
            <el-input 
              v-model="entity.reason.name" 
              disabled 
              placeholder="-" 
              :suffix-icon="Check"
              clearable
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="备注" class="labelTop">
            <el-input
              type="textarea"
              maxlength="1000"
              :autosize="{ minRows: 2, maxRows: 4 }"
              class="fw"
              v-model="entity.remark"
              disabled
              placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 分值设置区域 -->
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="分值" class="labelTop new-label" required>
            <div class="score-instruction">
              <el-text size="small" type="info">请为相关人员进行分值设置（-10到10分，支持0.5分间隔）</el-text>
            </div>
            <div v-for="(item, index) in entity.userIntegralRecords" :key="index" class="res-item">
              <el-select
                v-model="item.userName"
                filterable
                placeholder="请选择用户"
                clearable
                :disabled="index === 0"
                class="user-select"
                @change="handleUserChange(index, $event)"
              >
                <el-option
                  v-for="user in persons"
                  :key="user.id"
                  :label="user.name"
                  :value="user.id"
                />
              </el-select>
              
              <!-- 带加减按钮的分值输入 -->
              <div class="score-control">
                <el-button
                  @click="decreaseScore(index)"
                  :disabled="item.score <= -10"
                  class="score-btn decrease-btn"
                  size="small"
                >
                  -
                </el-button>
                <el-input
                  size="default"
                  class="score-input"
                  v-model="item.score"
                  type="number"
                  :min="-10"
                  :max="10"
                  :step="0.5"
                  @change="handleScoreChange(item, index)"
                  @blur="handleScoreBlur(item, index, true)"
                />
                <el-button
                  @click="increaseScore(index)"
                  :disabled="item.score >= 10"
                  class="score-btn increase-btn"
                  size="small"
                >
                  +
                </el-button>
              </div>
              
              <!-- 操作按钮 -->
              <div class="action-icons">
                <el-icon
                  v-if="index === 0"
                  @click="addUserScore"
                  class="action-icon add-icon"
                  title="添加人员"
                >
                  <CirclePlus />
                </el-icon>
                <el-icon
                  v-else
                  @click="removeUserScore(index)"
                  class="action-icon remove-icon"
                  title="移除"
                >
                  <Remove />
                </el-icon>
              </div>
            </div>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 审批结论 -->
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="审批结论" class="labelTop" prop="action">
            <el-select 
              v-model="entity.action" 
              filterable 
              placeholder="请选择" 
              clearable
              class="action-select"
            >
              <el-option
                v-for="item in approveActions"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 审批意见 -->
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="审批意见" class="labelTop">
            <el-input
              type="textarea"
              maxlength="500"
              :autosize="{ minRows: 2, maxRows: 4 }"
              class="fw"
              v-model="entity.comment"
              placeholder="请输入审批意见"
              clearable
              show-word-limit
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 底部按钮 -->
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit" :loading="submitting">
          确定
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { CirclePlus, Remove, Check } from '@element-plus/icons-vue'
import { useUserListStore } from '@/store/modules/userList'
import { useDeptStore } from '@/store/modules/dept'
import { useRewardsPunishReasonStore } from '@/store/modules/rewardsPunishReason'
import type { FormInstance, FormRules } from 'element-plus'
import type { MyReportDTO } from '@/api/submit/myReporting/types'
import { approveMyReport } from '@/api/submit/myApprove'

// Props
const props = defineProps<{
  dialogVisible: boolean
  optType: 'approve' | 'view'
  formData: MyReportDTO
}>()

// Emits
const emit = defineEmits<{
  'update:dialogVisible': [value: boolean]
  success: []
}>()

// Store
const userListStore = useUserListStore()
const deptStore = useDeptStore()
const rewardsPunishReasonStore = useRewardsPunishReasonStore()

// Ref
const formRef = ref<FormInstance>()
const submitting = ref(false)

// 表单数据
const entity = reactive({
  id: '',
  title: '',
  deptId: '',
  deptName: '',
  personId: '',
  personName: '',
  reason: {
    id: '',
    name: ''
  },
  userIntegralRecords: [{
    userId: '',
    userName: '',
    score: 0
  }],
  remark: '',
  comment: '',
  action: '',
  status: 'AUDIT'
})

// 表单验证规则
const rules = reactive<FormRules>({
  action: [
    { required: true, message: '请选择审批结论', trigger: 'blur' }
  ]
})

// 计算属性
const persons = computed(() => {
  return userListStore.getUserList?.map(user => ({
    id: user.id,
    name: user.nickname || user.realName || user.username
  })) || []
})

const deptOptions = computed(() => {
  return deptStore.getDeptList || []
})

const reasonOptions = computed(() => {
  return rewardsPunishReasonStore.getRewardsPunishReasonList || []
})

const approveActions = computed(() => [
  { code: 'PASS', name: '通过' },
  { code: 'REFUSE', name: '驳回' }
])

// 增加分数
const increaseScore = (index: number) => {
  const currentScore = entity.userIntegralRecords[index].score
  const newScore = Math.min(currentScore + 0.5, 10)
  entity.userIntegralRecords[index].score = newScore
  validateScore(entity.userIntegralRecords[index], index, true)
}

// 减少分数
const decreaseScore = (index: number) => {
  const currentScore = entity.userIntegralRecords[index].score
  const newScore = Math.max(currentScore - 0.5, -10)
  entity.userIntegralRecords[index].score = newScore
  validateScore(entity.userIntegralRecords[index], index, true)
}

// 验证分值
const validateScore = (item: any, index: number, showMessage: boolean = false) => {
  let score = item.score
  
  // 确保是数字
  if (typeof score !== 'number') {
    score = parseFloat(score)
    if (isNaN(score)) score = 0
    item.score = score
  }
  
  // 检查范围
  if (score < -10) {
    item.score = -10
    if (showMessage) {
      ElMessage.warning('分值不能小于-10')
    }
    return
  }
  
  if (score > 10) {
    item.score = 10
    if (showMessage) {
      ElMessage.warning('分值不能大于10')
    }
    return
  }
  
  // 检查是否为 0.5 的倍数
  if (score !== 0) {
    const remainder = (score * 10) % 5
    if (Math.abs(remainder) > 0.01 && Math.abs(remainder) < 4.99) {
      // 自动修正为最接近的 0.5 倍数
      const correctedScore = Math.round(score * 2) / 2
      item.score = correctedScore
      
      if (showMessage) {
        ElMessage.warning({
          message: `分值必须是0.5的倍数，已自动调整为 ${correctedScore}`,
          duration: 2000
        })
      }
    }
  }
}

// 处理对话框显示状态更新
const handleDialogUpdate = (visible: boolean) => {
  emit('update:dialogVisible', visible)
}

// 添加用户分值行
const addUserScore = () => {
  entity.userIntegralRecords.push({
    userId: '',
    userName: '',
    score: 0
  })
}

// 删除用户分值行
const removeUserScore = (index: number) => {
  if (entity.userIntegralRecords.length > 1) {
    entity.userIntegralRecords.splice(index, 1)
  }
}

// 用户选择变化处理
const handleUserChange = (index: number, userId: string) => {
  if (userId) {
    const user = persons.value.find(u => u.id === userId)
    if (user) {
      entity.userIntegralRecords[index].userName = user.name
      entity.userIntegralRecords[index].userId = userId
    }
  } else {
    entity.userIntegralRecords[index].userName = ''
    entity.userIntegralRecords[index].userId = ''
  }
}

// 分值变化处理
const handleScoreChange = (item: any, index: number) => {
  validateScore(item, index, false)
}

// 分值失去焦点处理
const handleScoreBlur = (item: any, index: number, showMessage: boolean = false) => {
  validateScore(item, index, showMessage)
}

// 关闭弹窗
const cancel = () => {
  emit('update:dialogVisible', false)
}

// 提交审批
const submit = async () => {
  if (!formRef.value) return

  submitting.value = true
  try {
    await formRef.value.validate(async (valid) => {
      if (valid) {
        // 验证分值项数据
        const invalidRecords = entity.userIntegralRecords.filter(item => !item.userId)
        if (invalidRecords.length > 0) {
          ElMessage.error('请为所有分值项选择用户')
          submitting.value = false
          return
        }

        // 检查是否有重复用户
        const userIds = entity.userIntegralRecords.map(item => item.userId)
        const uniqueUserIds = [...new Set(userIds)]
        if (userIds.length !== uniqueUserIds.length) {
          ElMessage.error('请勿选择重复的用户')
          submitting.value = false
          return
        }

        // 检查分值是否是0.5的倍数
        const invalidScores = entity.userIntegralRecords.filter((item: any) => {
          if (item.score === 0 || item.score === 0.0) return false
          const remainder = Math.abs((item.score * 10) % 5)
          return remainder > 0.01 && remainder < 4.99
        })
        
        if (invalidScores.length > 0) {
          ElMessage.error('分值必须是0.5的倍数')
          submitting.value = false
          return
        }

        try {
          // 构建请求参数
          const params = {
            action: entity.action,
            comment: entity.comment || '',
            userIntegralRecords: entity.userIntegralRecords.map(item => ({
              userId: item.userId,
              userName: item.userName,
              score: item.score
            }))
          }

          // 调用审批接口
          await approveMyReport({ reportId: entity.id, ...params })

          ElMessage.success('审批成功')
          emit('success')
          emit('update:dialogVisible', false)
        } catch (error: any) {
          console.error('审批失败:', error)
          ElMessage.error(error.msg || '审批失败，请重试')
        }
      }
    })
  } finally {
    submitting.value = false
  }
}

// 监听props变化
watch(
  () => props.formData,
  (newVal) => {
    if (newVal && newVal.id) {
      // 检查部门字段
      const deptName = newVal.deptName || (newVal as any).depthName || ''
      const deptId = newVal.deptId || (newVal as any).depthId || ''
      
      // 1. 设置基础字段
      Object.assign(entity, {
        id: newVal.id || '',
        title: newVal.title || '',
        deptId: deptId,
        deptName: deptName,
        personId: newVal.personId || '',
        personName: newVal.personName || '',
        remark: newVal.remark || '',
        comment: '',
        action: '',
        status: newVal.status || 'AUDIT'
      })
      
      // 2. 设置事项字段
      let reasonName = ''
      let reasonId = ''
      
      // 尝试从多个来源获取事项信息
      if (newVal.reason && typeof newVal.reason === 'object') {
        reasonId = newVal.reason.id || ''
        reasonName = newVal.reason.name || ''
      } else if ((newVal as any).reasonName) {
        // 备选：reasonName 字段
        reasonName = (newVal as any).reasonName
        reasonId = newVal.reasonId || ''
      } else if (newVal.reasonId) {
        reasonId = newVal.reasonId
        const reasonOption = reasonOptions.value.find(r => r.id === reasonId)
        reasonName = reasonOption?.name || ''
      }
      
      entity.reason = {
        id: reasonId,
        name: reasonName || '-'
      }
      
      // 3. 设置积分记录
      if (newVal.userIntegralRecords && Array.isArray(newVal.userIntegralRecords) && newVal.userIntegralRecords.length > 0) {
        // 使用原始积分记录
        entity.userIntegralRecords = newVal.userIntegralRecords.map(item => ({
          userId: item.userId || '',
          userName: item.userName || '',
          score: item.score || 0
        }))
      } else {
        // 创建默认积分记录
        entity.userIntegralRecords = [{
          userId: newVal.personId || '',
          userName: newVal.personName || '',
          score: 0
        }]
      }
    }
  },
  { deep: true, immediate: true }
)

// 监听对话框显示状态
watch(
  () => props.dialogVisible,
  (newVal) => {
    if (!newVal) {
      // 弹窗关闭时重置表单
      setTimeout(() => {
        Object.assign(entity, {
          id: '',
          title: '',
          deptId: '',
          deptName: '',
          personId: '',
          personName: '',
          reason: { id: '', name: '' },
          userIntegralRecords: [{ userId: '', userName: '', score: 0 }],
          remark: '',
          comment: '',
          action: '',
          status: 'AUDIT'
        })
      }, 300)
    }
  }
)

// 初始化
onMounted(async () => {
  // 确保部门数据已加载
  if (!deptStore.getIsSetDept) {
    await deptStore.setDeptInfoAction()
  }
  // 确保人员数据已加载
  if (!userListStore.getIsSetUserList) {
    await userListStore.setUserListAction()
  }
  // 确保奖惩原因数据已加载
  if (!rewardsPunishReasonStore.getIsSetRewardsPunishReason) {
    await rewardsPunishReasonStore.setRewardsPunishReasonAction()
  }
})
</script>

<style scoped>
.member {
  width: 100%;
  margin-bottom: 20px;
}

.labelTop {
  margin-bottom: 16px;
}

.labelTop :deep(.el-form-item__label) {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.fw {
  width: 100%;
}

.score-instruction {
  margin-bottom: 12px;
}

.new-label {
  .res-item {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    padding: 12px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #e4e7ed;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .user-select {
      flex: 1;
      min-width: 200px;
    }
    
    /* 带加减按钮的分值输入 */
    .score-control {
      flex: 0 0 160px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    
    .score-btn {
      width: 32px;
      height: 32px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: bold;
      border-radius: 4px;
    }
    
    .decrease-btn {
      color: #f56c6c;
      border-color: #fde2e2;
      background-color: #fef0f0;
    }
    
    .decrease-btn:hover {
      background-color: #fde2e2;
      border-color: #f56c6c;
    }
    
    .increase-btn {
      color: #67c23a;
      border-color: #e1f3d8;
      background-color: #f0f9eb;
    }
    
    .increase-btn:hover {
      background-color: #e1f3d8;
      border-color: #67c23a;
    }
    
    .score-input {
      flex: 1;
      text-align: center;
    }
    
    .score-input :deep(.el-input__inner) {
      text-align: center;
      font-weight: 500;
    }
    
    /* 操作图标样式 */
    .action-icons {
      flex: 0 0 40px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    .action-icon {
      width: 28px;
      height: 28px;
      cursor: pointer;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      font-size: 18px;
    }
    
    .add-icon {
      color: #67c23a;
      background-color: #f0f9eb;
      border: 1px solid #e1f3d8;
    }
    
    .add-icon:hover {
      background-color: #e1f3d8;
      transform: scale(1.1);
      box-shadow: 0 2px 4px rgba(103, 194, 58, 0.2);
    }
    
    .remove-icon {
      color: #f56c6c;
      background-color: #fef0f0;
      border: 1px solid #fde2e2;
    }
    
    .remove-icon:hover {
      background-color: #fde2e2;
      transform: scale(1.1);
      box-shadow: 0 2px 4px rgba(245, 108, 108, 0.2);
    }
  }
}

.action-select {
  width: 100%;
}

.status-display {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eee;
  text-align: center;
}

.status-display .el-tag {
  font-size: 14px;
  padding: 8px 16px;
}

:deep(.el-input.is-disabled .el-input__wrapper) {
  background-color: #f5f7fa;
  cursor: not-allowed;
}

:deep(.el-textarea.is-disabled .el-textarea__inner) {
  background-color: #f5f7fa;
  cursor: not-allowed;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>