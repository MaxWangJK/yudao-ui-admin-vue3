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
       <el-table-column label="时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.implDate`" :rules="formRules.implDate" class="mb-0px!">
            <el-date-picker
              v-model="row.implDate"
              value-format="x"
              type="datetimerange"
              placeholder="选择时间"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="实施内容" min-width="400">
        
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.name`" :rules="formRules.implContent" class="mb-0px!">
            <el-input v-model="row.implContent" placeholder="请输入实施内容" type="textarea" :rows="6"/>
          </el-form-item>
          <!-- <el-form-item :prop="`${$index}.implContent`" :rules="formRules.implContent" class="mb-0px!">
            <Editor v-model="row.implContent" height="150px" />
          </el-form-item> -->
        </template>
      </el-table-column>
      <!-- <el-table-column label="创建人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.creator`" :rules="formRules.creator" class="mb-0px!">
            <el-input v-model="row.creator" placeholder="请输入创建人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.createTime`" :rules="formRules.createTime" class="mb-0px!">
            <el-date-picker
              v-model="row.createTime"
              type="date"
              value-format="x"
              placeholder="选择创建时间"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updater`" :rules="formRules.updater" class="mb-0px!">
            <el-input v-model="row.updater" placeholder="请输入更新人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updateTime`" :rules="formRules.updateTime" class="mb-0px!">
            <el-date-picker
              v-model="row.updateTime"
              type="date"
              value-format="x"
              placeholder="选择更新时间"
            />
          </el-form-item>
        </template>
      </el-table-column> -->
      <el-table-column align="center" fixed="right" label="操作" width="60">
        <template #default="{ $index }">
          <el-button @click="handleDelete($index)" link>—</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-form>
  <el-row justify="center" class="mt-3">
    <el-button @click="handleAdd" round>+ 添加立项实施计划</el-button>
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
      formData.value = await MainApi.getPlanListByApplyId(val)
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
    implDate: undefined,
    implContent: undefined,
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