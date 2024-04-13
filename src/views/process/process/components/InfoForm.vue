<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    label-width="100px"
    v-loading="formLoading"
  >
     <el-form-item label="课题总体进展及本阶段开展的主要研究工作" prop="mainWork">
      <el-input v-model="formData.mainWork" type="textarea" placeholder="请输入课题总体进展及本阶段开展的主要研究工作" />
    </el-form-item>
    <el-form-item label="投入研究的工作量" prop="injectWork">
      <el-input v-model="formData.injectWork" type="textarea" placeholder="请输入投入研究的工作量" />
    </el-form-item>
    <el-form-item label="项目执行情况工作过程的描述、遇到的问题、采取的措施和方法" prop="describe">
      <el-input v-model="formData.describe" type="textarea" placeholder="请输入项目执行情况工作过程的描述、遇到的问题、采取的措施和方法" />
    </el-form-item>
    <el-form-item label="创建人" prop="createdBy">
      <el-input v-model="formData.createdBy" placeholder="请输入创建人" />
    </el-form-item>
    <el-form-item label="创建时间" prop="createdTime">
      <el-date-picker
        v-model="formData.createdTime"
        type="date"
        value-format="x"
        placeholder="选择创建时间"
      />
    </el-form-item>
    <el-form-item label="更新人" prop="updatedBy">
      <el-input v-model="formData.updatedBy" placeholder="请输入更新人" />
    </el-form-item>
    <el-form-item label="更新时间" prop="updatedTime">
      <el-date-picker
        v-model="formData.updatedTime"
        type="date"
        value-format="x"
        placeholder="选择更新时间"
      />
    </el-form-item>
  </el-form>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/process/process'

const props = defineProps<{
  processId: undefined // 执行ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.processId,
  async (val) => {
    // 1. 重置表单
    formData.value = {
      id: undefined,
      processId: undefined,
      mainWork: undefined,
      injectWork: undefined,
      describe: undefined,
      createdBy: undefined,
      createdTime: undefined,
      updatedBy: undefined,
      updatedTime: undefined,
    }
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      const data = await MainApi.getInfoByProcessId(val)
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