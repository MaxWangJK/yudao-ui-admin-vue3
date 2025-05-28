<template>
  <Dialog title="添加关联单位" v-model="dialogVisible" width="50%">
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="100px"
    >
      <el-form-item label="单位名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入单位名称"
          clearable
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery">
          <Icon class="mr-5px" icon="ep:search" />
          搜索
        </el-button>
        <el-button @click="resetQuery">
          <Icon class="mr-5px" icon="ep:refresh" />
          重置
        </el-button>
         <el-button v-hasPermi="['crm:customer-company:create']" type="primary" @click="openForm('create')">
          <Icon class="mr-5px" icon="ep:plus" />
          新增关联单位
        </el-button>
      </el-form-item>
      
    </el-form>

  <!-- 列表 -->
  <ContentWrap>
    <el-table ref="multipleTableRef" v-loading="loading" :data="list" @selection-change="handleSelectionChange" :row-key="getRowKey" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" align="center" type="selection" :reserve-selection="true" />
      <el-table-column label="单位名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="unifiedCreditCode" />
      <el-table-column label="开票电话" align="center" prop="invoicingTelephone" />
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>
  <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>

  <CustomerCompanyForm ref="formRef" @success="getList" />

</template>

<script setup lang="ts">
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import * as ProductApi from '@/api/crm/product'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { BillTemplateApi, BillTemplateVO } from '@/api/crm/billtemplate'
import CustomerCompanyForm from '../../views/crm/customercompany/CustomerCompanyForm.vue'
import { CustomerCompanyApi, CustomerCompanyVO } from '@/api/crm/customercompany'

/** 票据模版 列表 */
defineOptions({ name: 'BillTemplate' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<BillTemplateVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const multipleSelection = ref([])
const dialogVisible = ref(false) // 弹窗的是否展示
const multipleTableRef = ref()
const selectedRowKeys = ref<number[]>([]);
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  name: undefined,
  customerId: undefined
})
const bizId = ref('')
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, '', bizId.value)
}
/** 打开弹窗 */
const open = async (data: [], id?: number) => {
  dialogVisible.value = true
  multipleSelection.value = data
  bizId.value = id ? id : ''
  await getList()
  await setSelections()
  
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗
// 跨页唯一id
const getRowKey = (row) => {
  return row.id
}

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    queryParams.customerId = bizId.value
    const data = await CustomerCompanyApi.getCustomerCompanyPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}
const handleSelectionChange = (val: []) => {
  multipleSelection.value = val
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  	multipleTableRef.value.clearSelection()

  handleQuery()
}

const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  
    // 发送操作成功的事件
    console.log('%csrc/components/relateCompany/index.vue:149 object', 'color: #007acc;', multipleSelection.value);
    emit('success', multipleSelection.value)
    // 提交请求
    dialogVisible.value = false
}
const setSelections = async () => { 
      const selections = multipleSelection.value.map(item => {
        return {
          id: item.customerName
        }
      })

      if (selections && selections.length > 0) {
        list.value.forEach((row: any) => {
          if (selections.some(item => item.id === row.companyName)) {
            multipleTableRef.value.toggleRowSelection(row, true); // 设置选择状态。
          }
        });
      } else {
        multipleTableRef.value.clearSelection(); // 如果没有保存的选择，则清空当前页的选择。
      }
    }

</script>
