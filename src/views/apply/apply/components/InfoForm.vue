<template>
  <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="180px">
    <fieldset>
      <legend>项目信息</legend>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="项目目的与意义" prop="purposeSignificance">
            <el-input v-model="formData.purposeSignificance" placeholder="请输入项目目的与意义" type="textarea" :rows="6" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="项目所属领域国内外产业、技术的现状和发展趋势" prop="currentSituation">
            <el-input v-model="formData.currentSituation" placeholder="请输入项目所属领域国内外产业、技术的现状和发展趋势" type="textarea"
              :rows="6" />
          </el-form-item> </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="项目现有工作基础" prop="workFoundation">
            <el-input v-model="formData.workFoundation" placeholder="请输入项目现有工作基础" type="textarea" :rows="6" />
          </el-form-item> </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="课题实施的风险分析" prop="riskAnalysis">
            <el-input v-model="formData.riskAnalysis" placeholder="请输入课题实施的风险分析" type="textarea" :rows="6" />
          </el-form-item> </el-col>

      </el-row>
    </fieldset>
    <fieldset>
      <legend>项目实施目标及考核指标</legend>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="项目实施目标及考核指标-项目目标" prop="objectives">
            <el-input v-model="formData.objectives" placeholder="请输入项目实施目标及考核指标-项目目标" type="textarea" :rows="6" />
          </el-form-item> </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="项目实施目标及考核指标-考核指标" prop="evaluation">
            <el-input v-model="formData.evaluation" placeholder="请输入项目实施目标及考核指标-考核指标" type="textarea" :rows="6" />
          </el-form-item> </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="项目实施目标及考核指标-考核指标依据" prop="according">
            <el-input v-model="formData.according" placeholder="请输入项目实施目标及考核指标-考核指标依据" type="textarea" :rows="6" />
          </el-form-item> </el-col>
      </el-row>
    </fieldset>
    <fieldset>
      <legend>主要研究内容开发内容</legend>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="主要研究开发内容-主要研究内容" prop="researchContents">
            <el-input v-model="formData.researchContents" placeholder="请输入主要研究开发内容-主要研究内容" type="textarea" :rows="6" />
          </el-form-item> </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="主要研究开发内容-技术路线" prop="roadmap">
            <el-input v-model="formData.roadmap" placeholder="请输入主要研究开发内容-技术路线" type="textarea" :rows="6" />
          </el-form-item> </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item label="主要研究开发内容-创新性" prop="innovation">
            <el-input v-model="formData.innovation" placeholder="请输入主要研究开发内容-创新性" type="textarea" :rows="6" />
          </el-form-item> </el-col>

      </el-row>
    </fieldset>
  </el-form>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/apply/apply'

const props = defineProps<{
  applyId: undefined // 立项主表ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.applyId,
  async (val) => {
    // 1. 重置表单
    formData.value = {
      id: undefined,
      applyId: undefined,
      purposeSignificance: undefined,
      currentSituation: undefined,
      workFoundation: undefined,
      objectives: undefined,
      evaluation: undefined,
      according: undefined,
      researchContents: undefined,
      roadmap: undefined,
      innovation: undefined,
      riskAnalysis: undefined,
    }
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      const data = await MainApi.getInfoByApplyId(val)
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