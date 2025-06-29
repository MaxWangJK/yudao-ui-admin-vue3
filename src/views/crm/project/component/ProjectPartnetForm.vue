<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
    :disabled="disabled"
  >
    <el-table :data="formData" style="width: 100%">
      <el-table-column label="序号" type="index" align="center" width="60" />
      <el-table-column label="项目合伙人" min-width="180">
        <template #default="{  $index }">
          <el-form-item :prop="`${$index}.partner`" :rules="formRules.partner" class="mb-0px!">
            <el-select
              v-model="formRules.partner"
              filterable
              clearable
              placeholder="请选择"
              style="width: 150px"
            >
              <el-option
                v-for="user in userOptions"
                :key="user.id"
                :label="user.nickname"
                :value="user.id"
              />
            </el-select>
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="比例" min-width="120">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.ratio`" :rules="formRules.ratio" class="mb-0px!">
            <el-input v-model="row.ratio" placeholder="请输入比例" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="投资额" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.investment`" :rules="formRules.investment" class="mb-0px!">
            <el-input v-model="row.investment" placeholder="请输入投资额" />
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
  <el-row justify="center" class="mt-3" v-if="!disabled">
    <el-button @click="handleAdd" round>+ 添加合伙人</el-button>
  </el-row>
</template>
<script setup lang="ts">
import * as UserApi from '@/api/system/user'

const props = defineProps<{
  partners: any[]
  disabled: boolean
}>()
const formLoading = ref(false)
const userOptions = ref<any[]>([])

interface PartnerRow {
  partner?: string
  ratio?: string | number
  investment?: string | number
}

const formData = ref<PartnerRow[]>([])

const formRules = reactive({
  partner: [{ required: true, message: '项目合伙人不能为空', trigger: 'blur' }],
  ratio: [{ required: true, message: '比例不能为空', trigger: 'blur' }],
  investment: [{ required: true, message: '投资额不能为空', trigger: 'blur' }]
})
const formRef = ref<any>(null)

onMounted(async () => {
  // 获取用户列表
  userOptions.value = await UserApi.getSimpleUserList()
})

watch(
  () => props.partners,
  (val) => {
    formData.value = val || []
  },
  { immediate: true }
)

const handleAdd = () => {
  formData.value.push({ partner: '', ratio: '', investment: '' })
}

const handleDelete = (index: number) => {
  formData.value.splice(index, 1)
}

const validate = () => {
  return formRef.value?.validate?.()
}
defineExpose({ validate })
</script>
