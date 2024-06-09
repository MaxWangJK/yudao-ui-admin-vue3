<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    label-width="100px"
    v-loading="formLoading"
  >
     <el-form-item label="项目背景" prop="background">
      <Editor v-model="formData.background" height="150px" />
    </el-form-item>
    <el-form-item label="项目完成的主要工作-研制内容" prop="researchContents">
      <Editor v-model="formData.researchContents" height="150px" />
    </el-form-item>
    <el-form-item label="项目完成的主要工作-技术路线" prop="researchRoadmap">
      <Editor v-model="formData.researchRoadmap" height="150px" />
    </el-form-item>
    <el-form-item label="项目完成的主要工作-解决的问题" prop="researchSolved">
      <Editor v-model="formData.researchSolved" height="150px" />
    </el-form-item>
    <el-form-item label="项目完成的主要工作-技术创新点" prop="researchTechnical">
      <Editor v-model="formData.researchTechnical" height="150px" />
    </el-form-item>
    <el-form-item label="项目完成的主要工作-取得的成果" prop="researchGain">
      <Editor v-model="formData.researchGain" height="150px" />
    </el-form-item>
    <el-form-item label="经济指标" prop="economicIndicator">
      <Editor v-model="formData.economicIndicator" height="150px" />
    </el-form-item>
    <el-form-item label="社会效益" prop="socialBenefits">
      <Editor v-model="formData.socialBenefits" height="150px" />
    </el-form-item>
    <el-form-item label="项目推广前景" prop="prospects">
      <Editor v-model="formData.prospects" height="150px" />
    </el-form-item>
    <el-form-item label="示范工程建设情况" prop="cngi">
      <Editor v-model="formData.cngi" height="150px" />
    </el-form-item>
    <el-form-item label="项目获得的知识产权情况" prop="intellectualProperty">
      <Editor v-model="formData.intellectualProperty" height="150px" />
    </el-form-item>
  </el-form>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/acceptance/acceptance'

const props = defineProps<{
  acceptanceId: undefined // 验收表Id（主表的关联字段）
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
      background: undefined,
      researchContents: undefined,
      researchRoadmap: undefined,
      researchSolved: undefined,
      researchTechnical: undefined,
      researchGain: undefined,
      economicIndicator: undefined,
      socialBenefits: undefined,
      prospects: undefined,
      cngi: undefined,
      intellectualProperty: undefined,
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