<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    label-width="100px"
    v-loading="formLoading"
  >
     <el-form-item label="研究目标、考核指标等完成情况" prop="researchTarget">
      <el-input v-model="formData.researchTarget" type="textarea" placeholder="请输入研究目标、考核指标等完成情况" />
    </el-form-item>
    <el-form-item label="主要研究工作" prop="mainWork">
      <el-input v-model="formData.mainWork" type="textarea" placeholder="请输入主要研究工作" />
    </el-form-item>
    <el-form-item label="经济、社会与环境效益" prop="economicBenefits">
      <el-input v-model="formData.economicBenefits" type="textarea" placeholder="请输入经济、社会与环境效益" />
    </el-form-item>
    <el-form-item label="产业化情况" prop="industrialize">
      <el-input v-model="formData.industrialize" type="textarea" placeholder="请输入产业化情况" />
    </el-form-item>
  </el-form>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/acceptance/acceptance'

const props = defineProps<{
  acceptanceId: undefined // 验收ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.acceptanceId,
  async (val) => {
    // 1. 重置表单
    formData.value = {
      id: undefined,
      acceptanceId: undefined,
      researchTarget: undefined,
      mainWork: undefined,
      economicBenefits: undefined,
      industrialize: undefined,
    }
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      const data = await MainApi.getInfoByAcceptanceId(val)
      if (!data) {
        return
      }
      formData.value = data
    } finally {
      formLoading.value = false
    }
  },
  { immediate: true }
)

/** 表单校验 */
const validate = () => {
  return formRef.value.validate()
}

/** 表单值 */
const getData = () => {
  return formData.value
}

defineExpose({ validate, getData })
</script>