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
      <template #contractAAuthorizedPersonsother>
        <el-table-column label="序号" type="index" width="100" />
      </template>
      <template #contractAAuthorizedPersonscustomerName>
        <el-table-column label="授权人姓名" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.customerName`" :rules="formRules.customerName" class="mb-0px!" v-if="!type">
              <el-input v-model="row.customerName" placeholder="请输入授权人姓名" />
            </el-form-item>
            <div v-else>
              {{row.customerName}}
            </div>
          </template>
        </el-table-column>
        <!-- <el-table-column label="姓名" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.customerName`" :rules="formRules.customerName" class="mb-0px!">
              <el-input v-model="row.customerName" placeholder="请输入姓名" />
            </el-form-item>
          </template>
        </el-table-column> -->
      </template>
      <template #contractAAuthorizedPersonsauthPersonType>
        <el-table-column label="授权人类型" min-width="150" prop="authPersonType">
          <template #default="{ row }">
            <!-- <el-form-item :prop="`${$index}.authPersonType`" :rules="formRules.authPersonType" class="mb-0px!" v-if="!type">
              <el-select v-model="row.authPersonType" placeholder="请选择授权人类型">
                <el-option
                  v-for="dict in getIntDictOptions('auth_person_type')"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select> -->
            <!-- </el-form-item> -->
            <!-- <div v-else>
            </div> -->
              {{getName(getIntDictOptions(DICT_TYPE.CRM_CONTACT_ROLE_TYPE), row.authPersonType)}}
          </template>
        </el-table-column>
      </template>
      <template #contractAAuthorizedPersonsphoneNumber>
        <el-table-column label="授权人手机号" min-width="150">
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
      <template #contractAAuthorizedPersonswechat>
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
      <template #contractAAuthorizedPersonsidNumber>
        <el-table-column label="身份证号" min-width="150">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.idNumber`" :rules="formRules.idNumber" class="mb-0px!" v-if="!type">
              <el-input v-model="row.idNumber" placeholder="请输入身份证号" />
            </el-form-item>
            <div v-else>
              {{row.idNumber}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #contractAAuthorizedPersonsemail>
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
      <template #contractAAuthorizedPersonsother2>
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
  <!-- 表单弹窗：添加/修改 -->
  <ContactForm ref="contactRef" @success="getList" />
</template>
<script setup lang="ts">
import * as ContractApi from '@/api/crm/contract'
import { getIntDictOptions, getStrDictOptions, DICT_TYPE, getBoolDictOptions } from '@/utils/dict'
import ContactForm from '@/components/contact/index.vue'

const props = defineProps<{
  contractId: undefined, // 合同ID（主表的关联字段）
  type: undefined,
  customerId: undefined,
  formFields: {},
  data: []
}>()
const formLoading = ref(false) // 表单的加载中
const formData = ref([])
const formRules = reactive({
  contractId: [{ required: true, message: '合同ID不能为空', trigger: 'blur' }],
  authPersonType: [{ required: true, message: '授权人类型不能为空', trigger: 'blur' }],
  customerName: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
  phoneNumber: [{ required: true, message: '手机号不能为空', trigger: 'blur' } ,
    {pattern: /^(1[3-9][0-9]|14[5|7]|15[0|1|2|3|4|5|6|7|8|9]|18[0|1|2|3|5|6|7|8|9])\d{8}$/, message: '请输入正确手机号'}
  ],
  idNumber: [{ required: true, message: '身份证号不能为空', trigger: 'blur' } ,
      {
        pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
        message: "身份证号格式不正确",
        trigger: "blur",
      },
  ],
  email: [{ required: true, message: '电子邮箱不能为空', trigger: 'blur' } ,
    {
      pattern:
        /^(([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5}){1,25})$/,
      message: "请输入正确的电子邮箱",
    }
    ]
})
const formRef = ref() // 表单 Ref

watch(
  () => props.data,
  async (val) => {
    // 1. 重置表单
    formData.value = []
    // 2. val 非空，则加载数据
    if (!val) {
      return;
    }
      formData.value = val
  },
  { immediate: true }
)

/** 监听主表的关联字段的变化，加载对应的子表数据 */
// watch(
//   () => props.contractId,
//   async (val) => {
//     // 1. 重置表单
//     formData.value = []
//     // 2. val 非空，则加载数据
//     if (!val) {
//       return;
//     }
//     try {
//       formLoading.value = true
//       let data = await ContractApi.getContractAAuthorizedPersonListByContractId(val)
//       formData.value = data
//     } finally {
//       formLoading.value = false
//     }
//   },
//   { immediate: true }
// )

/** 新增按钮操作 */
// const handleAdd = () => {
//   const row = {
//     id: undefined,
//     contractId: undefined,
//     customerContactId: undefined,
//     customerName: undefined,
//     authPersonType: undefined,
//     phoneNumber: undefined,
//     wechat: undefined,
//     idNumber: undefined,
//     email: undefined,
//     deletedFlag: undefined
//   }
//   row.contractId = props.contractId
//   formData.value.push(row)
// }
const message = useMessage() // 消息弹窗
const contactRef = ref() // 表单 Ref
const handleAdd = () => {
  if(!props.customerId) {
    return message.warning('请先选择报价单')
  }
  contactRef.value.open(formData.value, props.customerId)
}

const getList = (val: []) => {
  for(let i = val.length - 1; i >= 0; i--) {
    let obj = val[i]
    if(formData.value.some(v => v.customerContactId === obj.id)) val.splice(i, 1)
  }
  val.forEach(item => {
    if(!formData.value.some(v => v.customerContactId === item.id)) {
      val.forEach(item => {
        formData.value.push({
          "customerContactId": item.id,
          "authPersonType": item.contactRoleType,
          "customerName": item.name,
          "phoneNumber": item.mobile,
          "wechat":item. wechat,
          "email":item. email,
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

const getName = (opt, val) => {
  const arr = opt.filter(v => v.value == val)
  return arr.length ? arr[0]['label'] : ''
}
</script>