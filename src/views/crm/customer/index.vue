<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      ref="queryFormRef"
      :inline="true"
      :model="queryParams"
      class="-mb-15px"
      label-width="68px"
    >
      <el-form-item label="客户名称" prop="name">
        <el-input
          v-model="queryParams.name"
          class="!w-150px"
          clearable
          placeholder="请输入客户名称"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="地区" prop="areaId">
        <el-cascader
          v-model="queryParams.areaId"
          :options="areaList"
          :props="defaultProps"
          class="!w-150px"
          clearable
          filterable
          placeholder="请选择地区"
        />
      </el-form-item>
      <el-form-item label="客户类别" prop="industryId">
        <el-select
          v-model="queryParams.industryId"
          class="!w-150px"
          clearable
          placeholder="请选择客户类别"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_CUSTOMER_INDUSTRY)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="成交状态" prop="dealStatus">
        <el-select
          v-model="queryParams.dealStatus"
          class="!w-150px"
          clearable
          placeholder="请选择成交状态"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_CUSTOMER_DEAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="责任人">
        <el-select
          v-model="queryParams.ownerUserId"
          filterable
          remote
          clearable
          placeholder="请选择责任人"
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
      <el-form-item>
        <el-button @click="handleQuery">
          <Icon class="mr-5px" icon="ep:search" />
          搜索
        </el-button>
        <el-button @click="resetQuery">
          <Icon class="mr-5px" icon="ep:refresh" />
          重置
        </el-button>
        <el-button v-hasPermi="['crm:customer:create']" type="primary" @click="openForm('create')">
          <Icon class="mr-5px" icon="ep:plus" />
          新增
        </el-button>
        <el-button v-hasPermi="['crm:customer:import']" plain type="warning" @click="handleImport">
          <Icon icon="ep:upload" />
          导入
        </el-button>
        <el-button
          v-hasPermi="['crm:customer:export']"
          :loading="exportLoading"
          plain
          type="success"
          @click="handleExport"
        >
          <Icon class="mr-5px" icon="ep:download" />
          导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" 
    :data="list" 
    :show-overflow-tooltip="true" 
    :stripe="true"
    >
      <el-table-column align="center" fixed="left" label="客户名称" prop="name" width="350px">
        <template #default="scope">
          <el-link :underline="false" type="primary" @click="openDetail(scope.row.id)">
            {{ scope.row.name }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" label="地区" prop="areaId" width="200px" >
        <template #default="scope">
          <span>{{ scope.row.areaName || '暂无' }}</span>
        </template>
      </el-table-column>

      <el-table-column align="center" label="主要联系人" prop="primaryContactName" width="150px">
        <template #default="scope">
          <span v-if="scope.row.primaryContactName">{{ scope.row.primaryContactName }}</span>
          <span v-else style="color:#f56c6c;">暂无</span>
        </template>
      </el-table-column>
    
      <el-table-column align="center" label="客户类别" prop="industryId" width="150px">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_INDUSTRY" :value="scope.row.industryId" />
        </template>
      </el-table-column>

      <el-table-column align="center" label="成交状态" prop="dealStatus" width="150px">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_DEAL_STATUS" :value="scope.row.dealStatus" />
        </template>
      </el-table-column>

      <el-table-column
        :formatter="dateFormatter2"
        align="center"
        label="下次联系时间"
        prop="contactNextTime"
        width="180px"
      >
        <template #default="scope">
          <span :style="scope.row.contactNextTime && Number(scope.row.contactNextTime) < Date.now() ? 'color: #f56c6c;' : ''">
            {{ dateFormatter2(scope.row, scope.column, scope.row.contactNextTime) }}
          </span>
        </template>
      </el-table-column>
      
      <el-table-column align="center" label="责任人" prop="ownerUserName" width="150px" />
    
      <el-table-column align="center" fixed="right" label="操作" min-width="150">
        <template #default="scope">
          <el-button
            v-hasPermi="['crm:customer:update']"
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
          >
            编辑
          </el-button>
          <el-button
            v-hasPermi="['crm:customer:delete']"
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      v-model:limit="queryParams.pageSize"
      v-model:page="queryParams.pageNo"
      :total="total"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <CustomerForm ref="formRef" @success="getList" />
  <CustomerImportForm ref="importFormRef" @success="getList" />
</template>

<script lang="ts" setup>
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { dateFormatter2 } from '@/utils/formatTime'
import download from '@/utils/download'
import * as CustomerApi from '@/api/crm/customer'
import * as AreaApi from '@/api/system/area'
import CustomerForm from './CustomerForm.vue'
import CustomerImportForm from './CustomerImportForm.vue'
import { defaultProps } from '@/utils/tree'
import { TabsPaneContext } from 'element-plus'
import * as UserApi from '@/api/system/user'

const userOptions = ref<any[]>([])
defineOptions({ name: 'CrmCustomer' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  sceneType: '1', // 默认和 activeName 相等
  name: '',
  mobile: '',
  areaId: undefined,
  dealStatus: undefined,
  industryId: undefined,
  ownerUserId: undefined,
  level: undefined,
  source: undefined,
  pool: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const activeName = ref('1') // 列表 tab
const areaList = ref([])


/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CustomerApi.getCustomerPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 打开客户详情 */
const { currentRoute, push } = useRouter()
const openDetail = (id: number) => {
  push({ name: 'CrmCustomerDetail', params: { id } })
}

/** 打开主要联系人详情 */
const openPrimaryContactDetail = (id: number) => {
  if (!id) {
    // id 为空跳转客户详情
    push({ name: 'CrmCustomerDetail', params: { id: scopeRowIdForCustomerDetail.value } })
  } else {
    push({ name: 'CrmContactDetail', params: { id } })
  }
}
// 用于存储当前行客户id
const scopeRowIdForCustomerDetail = ref<number | null>(null)

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await CustomerApi.deleteCustomer(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导入按钮操作 */
const importFormRef = ref<InstanceType<typeof CustomerImportForm>>()
const handleImport = () => {
  importFormRef.value?.open()
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await CustomerApi.exportCustomer(queryParams)
    download.excel(data, '客户.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 监听路由变化更新列表 */
watch(
  () => currentRoute.value,
  () => {
    getList()
  }
)

/** 初始化 **/
onMounted(() => {
  // 获得用户列表
  UserApi.getSimpleUserList().then(res => {
    userOptions.value = res
  })
  getList()
  AreaApi.getAreaTree().then(res => {
    areaList.value = res
  })
})
</script>
