<template>
  <el-table ref="dragTable" :data="formData" :max-height="tableHeight" row-key="columnId">
    <el-table-column
      :show-overflow-tooltip="true"
      label="字段列名"
      min-width="10%"
      prop="columnName"
    />
    <el-table-column label="字段描述" min-width="10%" prop="columnComment" />
    <el-table-column
      :show-overflow-tooltip="true"
      label="物理类型"
      min-width="10%"
      prop="dataType"
    />
    <el-table-column label="Java类型" min-width="11%" prop="javaType" />
    <el-table-column label="java属性" min-width="10%" prop="javaField" />
    <el-table-column label="插入" min-width="4%" prop="createOperation" />
    <el-table-column label="编辑" min-width="4%" prop="updateOperation" />
    <el-table-column label="允许空" min-width="5%" prop="nullable" />
    <el-table-column label="示例" min-width="10%" prop="example" />
    <el-table-column label="模拟类型" min-width="11%">
      <template #default="scope">
        <el-select v-model="scope.row.mockType" clearable filterable placeholder="请选择">
          <el-option
            v-for="dict in dictOptions"
            :key="dict.type"
            :value="dict.type"
            :label="dict.lable"
          />
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="模拟参数" min-width="10%">
      <template #default="scope">
        <el-select
          v-if="scope.row.mockType === 4"
          v-model="scope.row.mockParams"
          filterable
          placeholder="请选择"
          remote
          :loading="loading"
          :remote-method="(val) => getMockParmOptions(val, scope.row.mockType)"
        >
          <el-option v-for="dict in mockParamOptions" :key="dict" :label="dict" :value="dict" />
        </el-select>
        <el-input v-else v-model="scope.row.mockParams" />
      </template>
    </el-table-column>
    <el-table-column label="模拟参数默认值" min-width="10%">
      <template #default="scope">
        <el-input v-model="scope.row.defaultValue" />
      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts" name="InfraCodegenFakeDataColumInfoForm" setup>
import { PropType } from 'vue'
import * as CodegenApi from '@/api/infra/codegen'

const props = defineProps({
  columns: {
    type: Array as unknown as PropType<CodegenApi.CodegenColumnVO[]>,
    default: () => null
  }
})

const formData = ref<CodegenApi.CodegenColumnVO[]>([])
const tableHeight = document.documentElement.scrollHeight - 350 + 'px'

/** 查询模拟类型下拉列表 */
const dictOptions = ref<CodegenApi.CodegenMockTypeRespVO[]>([])
const getDictOptions = async () => {
  loading.value = true
  try {
    dictOptions.value = await CodegenApi.fakeDataMockTypeList()
  } finally {
    loading.value = false
  }
}

//查询模拟参数
const loading = ref(false)
const mockParamOptions = ref<string[]>([])
const getMockParmOptions = async (val, type: number) => {
  if (type == undefined) {
    return
  }
  loading.value = true
  try {
    mockParamOptions.value = await CodegenApi.getMockParamsByMockType(type)
  } finally {
    loading.value = false
  }
}

watch(
  () => props.columns,
  (columns) => {
    if (!columns) return
    formData.value = columns
  },
  {
    deep: true,
    immediate: true
  }
)

onMounted(async () => {
  await getDictOptions()
})
</script>
