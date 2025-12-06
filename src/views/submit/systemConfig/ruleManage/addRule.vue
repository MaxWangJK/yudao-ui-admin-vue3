<template>
  <el-dialog 
    :title="dialogTitle" 
    :model-value="modelValue"
    :before-close="handleClose"
    :close-on-click-modal="false"
    @update:model-value="emit('update:modelValue', $event)"
    width="600px"
  >
    <el-form 
      size="default" 
      @submit.prevent 
      :model="entity" 
      ref="addForm" 
      :rules="rules" 
      class="member"
      label-width="100px"
    >
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="标题：" prop="title">
            <el-input 
              :maxlength="50" 
              size="default" 
              class="fw" 
              v-model="entity.title" 
              placeholder="请输入标题"
              clearable
              :disabled="isView"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="事项：" prop="reasonId">
            <el-select 
              v-model="entity.reasonId" 
              filterable 
              placeholder="请选择事项" 
              clearable
              :disabled="isView"
            >
              <el-option
                v-for="item in enums['REWARDS_PUNISH_REASON']"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        
        <el-col :span="12">
          <el-form-item label="规则类型：" prop="type">
            <el-select 
              v-model="entity.type" 
              filterable 
              placeholder="请选择规则类型" 
              clearable 
              @change="initScore"
              :disabled="isView"
            >
              <el-option
                v-for="(item, index) in integralRuleTypeEnum"
                :key="index"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" v-if="entity.type === 'FIXED_VALUE'">
        <el-col :span="12">
          <el-form-item label="分值：">
            <el-input-number 
              size="default" 
              class="fw" 
              v-model="entity.score" 
              :precision="1" 
              :step="0.5" 
              :min="-10" 
              :max="10" 
              placeholder="请输入分值"
              :disabled="isView"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" v-if="entity.type === 'CHOOSE_VALUE'">
        <el-col :span="24">
          <el-form-item label="分值范围：">
            <div class="score-range">
              <div class="score-range-value" v-for="(item, index) in entity.scoreRange" :key="index">
                <el-input-number 
                  size="default" 
                  class="fw" 
                  v-model="item.value" 
                  :precision="1" 
                  :step="0.5" 
                  :min="-10" 
                  :max="10"
                  placeholder="请输入分值" 
                  :disabled="isView"
                />
                <i v-if="index === 0 && !isView" @click="addUserScore">
                  <el-icon class="icon-opera" color="green">
                    <CirclePlus />
                  </el-icon>
                </i>
                <i v-else-if="!isView" @click="removeUserScore(index)">
                  <el-icon class="icon-opera" color="#eb333d">
                    <Remove />
                  </el-icon>
                </i>
              </div>
            </div>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" v-if="entity.type === 'CALC_VALUE'">
        <el-col :span="24">
          <el-form-item label="公式(SQL)：" prop="formula">
            <el-input 
              type="textarea"
              maxlength="1000"
              :autosize="{ minRows: 3, maxRows: 6 }"
              size="default"
              class="fw"
              v-model="entity.formula"
              placeholder="请输入SQL公式"
              :disabled="isView"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <template #footer v-if="!isView">
      <span class="dialog-footer">
        <el-button @click="handleClose" size="small">取消</el-button>
        <el-button type="primary" size="small" @click="submitForm" :loading="loading">
          确定
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue'
import { CirclePlus, Remove } from '@element-plus/icons-vue'
import { createIntegralRule, updateIntegralRule } from '@/api/submit/systemConfig/ruleManage'
import { ElMessage } from 'element-plus'
import type { IntegralRule } from '@/api/submit/systemConfig/ruleManage/types'
import { useRewardsPunishReasonStore } from '@/store/modules/rewardsPunishReason'

// Props
const props = defineProps<{
  modelValue: boolean,
  optType: string,
  viewData: IntegralRule
}>()

// Emits
const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'handle-close', refresh: boolean): void
}>()

// 组件状态
const addForm = ref()
const loading = ref(false)

// 获取奖惩原因store实例
const rewardsPunishReasonStore = useRewardsPunishReasonStore()

// 从store获取奖惩原因列表
const rewardsPunishReasonList = computed(() => 
  rewardsPunishReasonStore.getRewardsPunishReasonList
)

// 计算属性
const isView = computed(() => props.optType === 'view')
const dialogTitle = computed(() => {
  switch (props.optType) {
    case 'add': return '新建规则'
    case 'edit': return '修改规则'
    case 'view': return '规则详情'
    default: return '规则'
  }
})

// 表单数据
const entity = reactive({
  id: '',
  title: '',
  reasonId: '',
  type: '',
  score: 0,
  scoreRange: [] as { value: number }[],
  formula: '',
})

// 表单验证规则
const rules = reactive({
  title: [
    { required: true, message: '请输入标题', trigger: 'blur' }
  ],
  reasonId: [
    { required: true, message: '请选择事项', trigger: 'change' }
  ],
  type: [
    { required: true, message: '请选择规则类型', trigger: 'change' }
  ],
  formula: [
    { required: true, message: '请输入公式', trigger: 'blur' }
  ]
})

// 枚举数据 - 从rewardsPunishReasonStore获取
const enums = reactive({
  REWARDS_PUNISH_REASON: rewardsPunishReasonList.value
})

// 监听对话框显示状态，确保奖惩原因数据加载完成
watch(() => props.modelValue, async (newVal) => {
  if (newVal) {
    if (!rewardsPunishReasonStore.getIsSetRewardsPunishReason) {
      await rewardsPunishReasonStore.setRewardsPunishReasonAction()
    }
    enums.REWARDS_PUNISH_REASON = rewardsPunishReasonList.value
  }
})

// 规则类型枚举
const integralRuleTypeEnum = [
  {code: 'FIXED_VALUE', name: '固定分值'},
  {code: 'MANUAL_VALUE', name: '手工分值'},
  {code: 'CALC_VALUE', name: '动态计算分值'},
  {code: 'CHOOSE_VALUE', name: '选择分值'}
]

// 监听 modelValue 变化来初始化表单
watch(() => props.modelValue, (val) => {
  if (val) {
    if (props.optType !== 'add') {
      initializeFormData()
    } else {
      resetForm()
    }
  }
}, { immediate: true })

// 初始化表单数据
const initializeFormData = () => {
  const data = props.viewData
  entity.id = data.id || ''
  entity.title = data.title || ''
  entity.reasonId = data.reasonId || ''
  entity.type = data.type || ''
  entity.score = Number(data.score) || 0
  entity.formula = data.formula || ''
  
  if (data.scoreRange) {
    if (Array.isArray(data.scoreRange)) {
      entity.scoreRange = data.scoreRange.map(item => ({ value: Number(item) || 0 }))
    } else if (typeof data.scoreRange === 'string' && data.scoreRange.trim()) {
      entity.scoreRange = data.scoreRange.split(',').map(item => ({ 
        value: Number(item.trim()) || 0 
      }))
    } else {
      entity.scoreRange = []
    }
  } else {
    entity.scoreRange = []
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(entity, {
    id: '',
    title: '',
    reasonId: '',
    type: '',
    score: 0,
    scoreRange: [],
    formula: '',
  })
  addForm.value?.clearValidate()
}

// 移除分值范围项
const removeUserScore = (index: number) => {
  entity.scoreRange.splice(index, 1)
}

// 添加分值范围项
const addUserScore = () => {
  entity.scoreRange.push({ value: 0 })
}

// 切换规则类型时初始化分值相关字段
const initScore = () => {
  entity.score = 0
  entity.scoreRange = []
  entity.formula = ''
  
  if (entity.type === 'CHOOSE_VALUE') {
    entity.scoreRange.push({ value: 0 })
  }
}

// 对话框关闭处理
const handleClose = () => {
  addForm.value?.clearValidate()
  emit('update:modelValue', false)
  emit('handle-close', false)
}

// 提交表单
const submitForm = async () => {
  if (!addForm.value) return
  
  try {
    await addForm.value.validate()
    loading.value = true
    
    // 构建 params
    const params: any = {
      id: entity.id,
      title: entity.title.trim(),
      reasonId: entity.reasonId,
      type: entity.type,
    }

    switch (entity.type) {
      case 'FIXED_VALUE':
        params.score = Number(entity.score) || 0
        break
      case 'CHOOSE_VALUE':
        const scoreValues = entity.scoreRange.map(item => Number(item.value) || 0)
        const uniqueScores = [...new Set(scoreValues)].filter(value => !isNaN(value))
        params.scoreRange = uniqueScores.join(',')
        break
      case 'CALC_VALUE':
        params.formula = entity.formula.trim()
        break
    }

    // 发起请求 - 直接调用，不检查响应格式
    if (entity.id) {
      await updateIntegralRule(params)
      ElMessage.success('修改成功')
    } else {
      await createIntegralRule(params)
      ElMessage.success('新增成功')
    }
    
    // 关闭弹窗
    emit('update:modelValue', false)
    emit('handle-close', true)
    
  } catch (error: any) {
    console.error('提交失败:', error)
    const errorMsg = error?.message || error?.msg || (entity.id ? '修改失败' : '新增失败')
    ElMessage.error(errorMsg)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.score-range {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.score-range-value {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-opera {
  cursor: pointer;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.member {
  padding: 10px 0;
}

:deep(.el-input-number) {
  width: 100%;
}

:deep(.el-form-item__label) {
  font-weight: 500;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>