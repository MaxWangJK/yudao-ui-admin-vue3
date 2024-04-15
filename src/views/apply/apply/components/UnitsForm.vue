<template>
  <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" :inline-message="true" label-width="150px">
    <fieldset v-for="(item, index) in formData" :key="index">

      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.orderNo" label="排序号">
            <el-input v-model="item.orderNo" placeholder="请输入排序号" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.deptName" label="单位名称">
            <el-input v-model="item.deptName" placeholder="请输入单位名称" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.groupFunds" label="集团经费">
            <el-input v-model="item.groupFunds" placeholder="请输入集团经费" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.selfFunds" label="自筹">
            <el-input v-model="item.selfFunds" placeholder="请输入自筹" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.otheerFunds" label="其他">
            <el-input v-model="item.otheerFunds" placeholder="请输入其他" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.linkPerson" label="联系人">
            <el-input v-model="item.linkPerson" placeholder="请输入联系人" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.phoneNo" label="联系电话">
            <el-input v-model="item.phoneNo" placeholder="请输入联系电话" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.email" label="邮箱">
            <el-input v-model="item.email" placeholder="请输入邮箱" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.fax" label="传真">
            <el-input v-model="item.fax" placeholder="请输入传真" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.postalCode" label="邮编">
            <el-input v-model="item.postalCode" placeholder="请输入邮编" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item :rules="formRules.address" label="通讯地址">
            <el-input v-model="item.address" placeholder="请输入通讯地址" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24">
          <el-form-item :rules="formRules.sign" label="标识（1：承担单位，2：联合承担单位，3：参加单位 )" label-width="200px">
            <el-input v-model="item.sign" placeholder="请输入标识1：承担单位，2：联合承担单位，3：参加单位" type="textarea" :rows="3" />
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