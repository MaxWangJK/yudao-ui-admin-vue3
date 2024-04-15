<template>
  <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="150px"
    :inline-message="true">
    <fieldset v-for="(item, index) in formData" :key="index">

      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.orderNo" label="排序号">
            <el-input v-model="item.orderNo" placeholder="请输入排序号" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.name" label="姓名">
            <el-input v-model="item.name" placeholder="请输入姓名" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.gender" label="性别">
            <el-input v-model="item.gender" placeholder="请输入性别" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.age" label="年龄">
            <el-input v-model="item.age" placeholder="请输入年龄" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.education" label="学历">
            <el-input v-model="item.education" placeholder="请输入学历" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.position" label="职务（职称）">
            <el-input v-model="item.position" placeholder="请输入职务（职称）" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.engagingProfession" label="从事专业">
            <el-input v-model="item.engagingProfession" placeholder="请输入从事专业" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.divideWork" label="课题主要分工">
            <el-input v-model="item.divideWork" placeholder="请输入课题主要分工" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.deptName" label="所在单位名称">
            <el-input v-model="item.deptName" placeholder="请输入所在单位名称" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col><el-button @click="handleDelete(index)" link style="float:right" type="danger" plain>
            <Icon icon="ep:delete" class="mr-5px" /> 删除
          </el-button>
        </el-col>
      </el-row>

    </fieldset>
  </el-form>
  <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加主要参加人员</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/apply/apply'

const props = defineProps<{
  applyId: undefined // 立项ID（主表的关联字段）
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
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MainApi.getParticipantListByApplyId(val)
    } finally {
      formLoading.value = false
    }
  },
  { immediate: true }
)

/** 新增按钮操作 */
const handleAdd = () => {
  const row = {
    id: undefined,
    applyId: undefined,
    name: undefined,
    gender: undefined,
    age: undefined,
    education: undefined,
    position: undefined,
    engagingProfession: undefined,
    divideWork: undefined,
    deptId: undefined,
    deptName: undefined,
    orderNo: undefined,
    creator: undefined,
    createTime: undefined,
    updater: undefined,
    updateTime: undefined,
  }
  row.applyId = props.applyId
  formData.value.push(row)
}

/** 删除按钮操作 */
const handleDelete = (index) => {
  formData.value.splice(index, 1)
}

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