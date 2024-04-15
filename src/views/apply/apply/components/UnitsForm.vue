<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="150px"
    :inline-message="true"
  >
  <fieldset v-for="(item,index) in formData" :key="index">
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item   :rules="formRules.orderNo" class="mb-0px!"  label="排序号">
            <el-input v-model="item.orderNo" placeholder="请输入排序号" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item   :rules="formRules.orderNo" class="mb-0px!" label="单位名称">
            <el-input v-model="item.orderNo" placeholder="请输入单位名称" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item   :rules="formRules.groupFunds" class="mb-0px!" label="集团经费">
            <el-input v-model="item.groupFunds" placeholder="请输入集团经费" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
          <el-form-item   :rules="formRules.selfFunds" class="mb-0px!" label="自筹">
            <el-input v-model="item.selfFunds" placeholder="请输入自筹" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="12" :lg="12">
        <el-form-item   :rules="formRules.selfFunds" class="mb-0px!" label="自筹">
            <el-input v-model="item.selfFunds" placeholder="请输入自筹" />
          </el-form-item>
        </el-col>
      </el-row>
    </fieldset>
    <el-table :data="formData" class="-mt-10px">
    
   
  
       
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
      <el-table-column label="标识（1：承担单位，2：联合承担单位，3：参加单位）" min-width="400">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.sign`" :rules="formRules.sign" class="mb-0px!">
            <el-input v-model="row.sign" placeholder="请输入标识（1：承担单位，2：联合承担单位，3：参加单位）" />
          </el-form-item>
        </template>
      </el-table-column>
      
      <!-- <el-table-column label="租户号" min-width="150">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.tenantId`" :rules="formRules.tenantId" class="mb-0px!">
            <el-input v-model="row.tenantId" placeholder="请输入租户号" />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column label="创建人" min-width="150">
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
    <el-button @click="handleAdd" round>+ 添加立项单位信息</el-button>
  </el-row>
</template>
<script setup lang="ts">
import { MainApi } from '@/api/apply/apply'

const props = defineProps<{
  applyId: undefined // 立项表ID（主表的关联字段）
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
      formData.value = await MainApi.getUnitsListByApplyId(val)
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
    tenantId: undefined,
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