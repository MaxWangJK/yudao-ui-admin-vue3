<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
  >
    <el-table :data="formData" class="-mt-10px">
      <el-table-column label="序号" type="index" width="100" />
       <el-table-column label="发明人姓名" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.inventorName`" :rules="formRules.inventorName" class="mb-0px!">
            <el-input v-model="row.inventorName" placeholder="请输入发明人姓名" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="发明人身份证号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.inventorIdno`" :rules="formRules.inventorIdno" class="mb-0px!">
            <el-input v-model="row.inventorIdno" placeholder="请输入发明人身份证号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="排序号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.number`" :rules="formRules.number" class="mb-0px!">
            <el-input v-model="row.number" placeholder="请输入排序号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="所在单位" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptName`" :rules="formRules.deptName" class="mb-0px!">
            <el-input v-model="row.deptName" placeholder="请输入所在单位" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updated`" :rules="formRules.updated" class="mb-0px!">
            <el-input v-model="row.updated" placeholder="请输入更新人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="right" label="操作" width="60">
        <template #default="{ $index }">
          <el-button @click="handleDelete($index)" link>—</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-form>
  <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加专利信息</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/patents/patents'

const props = defineProps<{
  patentsId: undefined // 专利ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  patentsId: [{ required: true, message: '专利ID不能为空', trigger: 'blur' }],
  inventorName: [{ required: true, message: '发明人姓名不能为空', trigger: 'blur' }],
  inventorIdno: [{ required: true, message: '发明人身份证号不能为空', trigger: 'blur' }],
  number: [{ required: true, message: '排序号不能为空', trigger: 'blur' }],
  deptName: [{ required: true, message: '所在单位不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.patentsId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MainApi.getInfoListByPatentsId(val)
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
    patentsId: undefined,
    inventorName: undefined,
    inventorIdno: undefined,
    number: undefined,
    deptName: undefined,
    updated: undefined,
  }
  row.patentsId = props.patentsId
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