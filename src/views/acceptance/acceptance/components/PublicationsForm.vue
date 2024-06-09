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
       <el-table-column label="排序号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.number`" :rules="formRules.number" class="mb-0px!">
            <el-input v-model="row.number" placeholder="请输入排序号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="论文标题" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.title`" :rules="formRules.title" class="mb-0px!">
            <el-input v-model="row.title" placeholder="请输入论文标题" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="发表日期" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.publicationDate`" :rules="formRules.publicationDate" class="mb-0px!">
            <el-date-picker
              v-model="row.publicationDate"
              type="date"
              value-format="x"
              placeholder="选择发表日期"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="发表论文的期刊名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.journalName`" :rules="formRules.journalName" class="mb-0px!">
            <el-input v-model="row.journalName" placeholder="请输入发表论文的期刊名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="期刊的卷号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.volumeNumbe`" :rules="formRules.volumeNumbe" class="mb-0px!">
            <el-input v-model="row.volumeNumbe" placeholder="请输入期刊的卷号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="期刊的期号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.issueNumber`" :rules="formRules.issueNumber" class="mb-0px!">
            <el-input v-model="row.issueNumber" placeholder="请输入期刊的期号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="作者" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.authors`" :rules="formRules.authors" class="mb-0px!">
            <el-input v-model="row.authors" placeholder="请输入作者" />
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
    <el-button @click="handleAdd" round>+ 添加验收项目论文成果</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/acceptance/acceptance'

const props = defineProps<{
  acceptanceId: undefined // 验收主键Id（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  number: [{ required: true, message: '排序号不能为空', trigger: 'blur' }],
  title: [{ required: true, message: '论文标题不能为空', trigger: 'blur' }],
  publicationDate: [{ required: true, message: '发表日期不能为空', trigger: 'blur' }],
  journalName: [{ required: true, message: '发表论文的期刊名称不能为空', trigger: 'blur' }],
  volumeNumbe: [{ required: true, message: '期刊的卷号不能为空', trigger: 'blur' }],
  issueNumber: [{ required: true, message: '期刊的期号不能为空', trigger: 'blur' }],
  authors: [{ required: true, message: '作者不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.acceptanceId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MainApi.getPublicationsListByAcceptanceId(val)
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
    acceptanceId: undefined,
    number: undefined,
    title: undefined,
    publicationDate: undefined,
    journalName: undefined,
    volumeNumbe: undefined,
    issueNumber: undefined,
    authors: undefined,
  }
  row.acceptanceId = props.acceptanceId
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