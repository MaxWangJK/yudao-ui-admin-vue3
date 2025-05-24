<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
  >
    <AuthTable v-loading="loading" :fields="formFields" :data="formData" class="-mt-10px">
      <template #contractBAuthorizedPersonsother>
        <el-table-column label="序号" type="index" width="100" />
        <!-- <el-table-column label="用户" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.userId`" :rules="formRules.userId" class="mb-0px!">
              <el-input v-model="row.userId" placeholder="请输入用户" />
            </el-form-item>
          </template>
        </el-table-column> -->
      </template>
      <template #contractBAuthorizedPersonsauthType>
        <el-table-column label="类别" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.authType`" :rules="formRules.authType" class="mb-0px!" v-if="!type">
              <el-select v-model="row.authType" placeholder="请选择类别">
                <el-option
                  v-for="dict in getIntDictOptions('auth_type')"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
            <div v-else>
              {{getName(getIntDictOptions('auth_type'), row.authType, 'value', 'label')}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonsuserId>
        <el-table-column label="姓名" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.userId`" :rules="formRules.name" class="mb-0px!" v-if="!type">
              <el-select v-model="row.userId" placeholder="请选择售后维护人" @change="changeUser($index, row.userId)">
              <el-option
                v-for="dict in userOptions"
                :key="dict.id"
                :label="dict.nickname"
                :value="dict.id"
              />
            </el-select>
            </el-form-item>
            <div v-else>
              {{getName(userOptions, row.userId, 'id', 'nickname')}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonspostName>
        <el-table-column label="岗位" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.postName`" :rules="formRules.postName" class="mb-0px!" v-if="!type">
              <el-input v-model="row.postName"  placeholder="请输入岗位" />
            </el-form-item>
            <div v-else>
              {{row.postName}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonsuserRank>
        <el-table-column label="职级" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.userRank`" :rules="formRules.userRank" class="mb-0px!" v-if="!type">
              <el-input v-model="row.userRank" placeholder="请输入职级" />
            </el-form-item>
            <div v-else>
              {{row.userRank}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonsauthDesc>
        <el-table-column label="权限说明" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.authDesc`" :rules="formRules.authDesc" class="mb-0px!" v-if="!type">
              <el-input v-model="row.authDesc" placeholder="请输入权限说明" />
            </el-form-item>
            <div v-else>
              {{row.authDesc}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonsphoneNumber>
        <el-table-column label="手机号" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.phoneNumber`" :rules="formRules.phoneNumber" class="mb-0px!" v-if="!type">
              <el-input v-model="row.phoneNumber" placeholder="请输入手机号" />
            </el-form-item>
            <div v-else>
              {{row.phoneNumber}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonswechat>
        <el-table-column label="微信号" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.wechat`" :rules="formRules.wechat" class="mb-0px!" v-if="!type">
              <el-input v-model="row.wechat" placeholder="请输入微信号" />
            </el-form-item>
            <div v-else>
              {{row.wechat}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonsemail>
        <el-table-column label="电子邮箱" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.email`" :rules="formRules.email" class="mb-0px!" v-if="!type">
              <el-input v-model="row.email" placeholder="请输入电子邮箱" />
            </el-form-item>
            <div v-else>
              {{row.email}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractBAuthorizedPersonsother2>
        <el-table-column align="center" fixed="right" label="操作" width="60" v-if="!type">
          <template #default="{ $index }">
            <el-button @click="handleDelete($index)" link>—</el-button>
          </template>
        </el-table-column>
      </template>
    </AuthTable>
  </el-form>
  <el-row justify="center" class="mt-3" v-if="!type">
    <el-button @click="handleAdd" round>+ 添加</el-button>
  </el-row>
  
  <ContactForm ref="contactRef" @success="getList" />
</template>
<script setup lang="ts">
import * as ContractApi from '@/api/crm/contract'
import { getIntDictOptions, getStrDictOptions, DICT_TYPE, getBoolDictOptions } from '@/utils/dict'
import ContactForm from '@/components/user/index.vue'

const props = defineProps<{
  contractId: undefined, // 合同ID（主表的关联字段）
  type: undefined,
  userOptions: undefined,
  formFields: {},
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  contractId: [{ required: true, message: '合同ID不能为空', trigger: 'blur' }],
  userId: [{ required: true, message: '用户ID不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
  phoneNumber: [{ required: true, message: '手机号不能为空', trigger: 'blur' } ,
    {pattern: /^(1[3-9][0-9]|14[5|7]|15[0|1|2|3|4|5|6|7|8|9]|18[0|1|2|3|5|6|7|8|9])\d{8}$/, message: '请输入正确手机号'}],
  email: [{ required: true, message: '电子邮箱不能为空', trigger: 'blur' } ,
    {
      pattern:
        /^(([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5}){1,25})$/,
      message: "请输入正确的电子邮箱",
    }
    ]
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
      let data = await ContractApi.getContractBAuthorizedPersonListByContractId(val)
      // console.log('%csrc/views/crm/contract/components/ContractBAuthorizedPersonForm.vue:159 props.userOptions', 'color: #007acc;', props.userOptions);
      // data.forEach( item => {
      //   item.userName = getName(props.userOptions, item.userId, 'id', 'nickname')

      // })
      formData.value = data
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
    userId: undefined,
    name: undefined,
    authType: undefined,
    postName: undefined,
    userRank: undefined,
    authDesc: undefined,
    phoneNumber: undefined,
    wechat: undefined,
    email: undefined,
    deletedFlag: undefined
  }
  row.contractId = props.contractId
  formData.value.push(row)
}

const message = useMessage() // 消息弹窗
const contactRef = ref() // 表单 Ref
// const handleAdd = () => {
  
//   contactRef.value.open(formData.value, props.customerId)
// }
const changeUser = (i, val) => {
  let arr = props.userOptions.filter(v => v.id === val)
  if(arr.length) {
    formData.value[i].name = arr[0].nickname
    formData.value[i].postName = arr[0].postName
    formData.value[i].postId = arr[0].postId
  }
}
const getList = (val: []) => {
  for(let i = val.length - 1; i >= 0; i--) {
    let obj = val[i]
    if(formData.value.some(v => v.id === obj.id)) val.splice(i, 1)
  }
  val.forEach(item => {
    if(!formData.value.some(v => v.id === item.id)) {
      val.forEach(item => {
        formData.value.push({
          "name": item.name,
          "authType": item.post,
          "postId": item.userRank,
          "postName": item.postName,
          "userRank": item.mobile,
          "authDesc": item.authDesc,
          "wechat":item. wechat,
          "email":item. email,
          "id": item.id,
          phoneNumber: item.phoneNumber
        })
      })
    }
  })
  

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

const getName = (opt, val, id, name) => {
  const arr = opt.filter(v => v[id] == val)
  return arr.length ? arr[0][name] : ''
}
</script>