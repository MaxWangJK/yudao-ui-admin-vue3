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
       <el-table-column label="单位ID" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptId`" :rules="formRules.deptId" class="mb-0px!">
            <el-input v-model="row.deptId" placeholder="请输入单位ID" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="单位名称" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.deptName`" :rules="formRules.deptName" class="mb-0px!">
            <el-input v-model="row.deptName" placeholder="请输入单位名称" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="集团经费" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.groupFunds`" :rules="formRules.groupFunds" class="mb-0px!">
            <el-input v-model="row.groupFunds" placeholder="请输入集团经费" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="自筹" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.selfFunds`" :rules="formRules.selfFunds" class="mb-0px!">
            <el-input v-model="row.selfFunds" placeholder="请输入自筹" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="其他" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.otheerFunds`" :rules="formRules.otheerFunds" class="mb-0px!">
            <el-input v-model="row.otheerFunds" placeholder="请输入其他" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="联系人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.linkPerson`" :rules="formRules.linkPerson" class="mb-0px!">
            <el-input v-model="row.linkPerson" placeholder="请输入联系人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="联系电话" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.phoneNo`" :rules="formRules.phoneNo" class="mb-0px!">
            <el-input v-model="row.phoneNo" placeholder="请输入联系电话" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="邮箱" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.email`" :rules="formRules.email" class="mb-0px!">
            <el-input v-model="row.email" placeholder="请输入邮箱" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="传真" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.fax`" :rules="formRules.fax" class="mb-0px!">
            <el-input v-model="row.fax" placeholder="请输入传真" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="邮编" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.postalCode`" :rules="formRules.postalCode" class="mb-0px!">
            <el-input v-model="row.postalCode" placeholder="请输入邮编" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="通讯地址" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.address`" :rules="formRules.address" class="mb-0px!">
            <el-input v-model="row.address" placeholder="请输入通讯地址" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="标识（1：承担单位，2：联合承担单位，3：参加单位）" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.sign`" :rules="formRules.sign" class="mb-0px!">
            <el-input v-model="row.sign" placeholder="请输入标识（1：承担单位，2：联合承担单位，3：参加单位）" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="排序号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.orderNo`" :rules="formRules.orderNo" class="mb-0px!">
            <el-input v-model="row.orderNo" placeholder="请输入排序号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="乐观锁" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.revision`" :rules="formRules.revision" class="mb-0px!">
            <el-input v-model="row.revision" placeholder="请输入乐观锁" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="创建人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.createdBy`" :rules="formRules.createdBy" class="mb-0px!">
            <el-input v-model="row.createdBy" placeholder="请输入创建人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.createdTime`" :rules="formRules.createdTime" class="mb-0px!">
            <el-date-picker
              v-model="row.createdTime"
              type="date"
              value-format="x"
              placeholder="选择创建时间"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新人" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updatedBy`" :rules="formRules.updatedBy" class="mb-0px!">
            <el-input v-model="row.updatedBy" placeholder="请输入更新人" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.updatedTime`" :rules="formRules.updatedTime" class="mb-0px!">
            <el-date-picker
              v-model="row.updatedTime"
              type="date"
              value-format="x"
              placeholder="选择更新时间"
            />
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
    <el-button @click="handleAdd" round>+ 添加合同单位信息</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/contract/contract'

const props = defineProps<{
  contractId: undefined // 合同表ID（主表的关联字段）
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 监听主表的关联字段的变化，加载对应的子表数据 */
watch(
  () => props.contractId,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
    try {
      formLoading.value = true
      formData.value = await MainApi.getUnitsListByContractId(val)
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
    contractId: undefined,
    deptId: undefined,
    deptName: undefined,
    groupFunds: undefined,
    selfFunds: undefined,
    otheerFunds: undefined,
    linkPerson: undefined,
    phoneNo: undefined,
    email: undefined,
    fax: undefined,
    postalCode: undefined,
    address: undefined,
    sign: undefined,
    orderNo: undefined,
    revision: undefined,
    createdBy: undefined,
    createdTime: undefined,
    updatedBy: undefined,
    updatedTime: undefined,
  }
  row.contractId = props.contractId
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