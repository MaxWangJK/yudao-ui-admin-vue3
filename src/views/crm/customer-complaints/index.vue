<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
    >


      <el-form-item label="投诉人" prop="complaintUserId">
        <el-input
          v-model="queryParams.complaintUserName"
          class="!w-240px"
          clearable
          readonly
          placeholder="请选择投诉人"
          @click="handleSelectUserForm('complaintUser')"
        />
      </el-form-item>


      <el-form-item label="被投诉人" prop="accusedComplaintUserId">
        <el-input
          v-model="queryParams.accusedComplaintUserName"
          class="!w-240px"
          clearable
          readonly
          placeholder="请选择被投诉人"
          @click="handleSelectUserForm('accusedComplaintUser')"
        />
      </el-form-item>


      <el-form-item label="客户" prop="customerId">
        <el-select
          v-model="queryParams.customerId"
          placeholder="请选择客户"
          clearable
          filterable
          class="!w-240px"
        >
          <el-option
            v-for="item in customerList"
            :key="item.id"
            :label="item.name"
            :value="item.id!"
          />

        </el-select>
      </el-form-item>

      <el-form-item label="投诉级别" prop="complaintLevel">
        <el-select
          v-model="queryParams.complaintLevel"
          placeholder="请选择投诉级别"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_COMPLAINT_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="投诉方式" prop="complaintMethod">
        <el-select
          v-model="queryParams.complaintMethod"
          placeholder="请选择投诉方式"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_COMPLAINT_METHOD)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->

      <el-form-item label="处理状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择处理状态"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.BPM_PROCESS_INSTANCE_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="goCreateDetail"
          v-hasPermi="['crm:customer-complaints:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:customer-complaints:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true" >
      <el-table-column label="客户姓名" align="center" fixed="left" prop="customerName"  width="120"/>
      <el-table-column label="处理状态" align="center" prop="status" width="100">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.BPM_PROCESS_INSTANCE_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="投诉级别" align="center" prop="complaintLevel" width="100">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_COMPLAINT_LEVEL" :value="scope.row.complaintLevel" />
        </template>
      </el-table-column>

      <el-table-column label="事件描述" align="center" prop="feedbackProblem" width="300"/>
      <el-table-column label="投诉人" align="center" prop="complaintUserName" width="100"/>
      <el-table-column label="投诉部门" align="center" prop="complaintDeptName" width="200"/>
      <el-table-column label="被投诉人" align="center" prop="accusedComplaintUserName" width="100"/>
      <el-table-column label="被投诉部门" align="center" prop="accusedComplaintDeptName" width="200"/>
      <el-table-column label="处理时效" align="center" prop="processingEfficiency" :formatter="addUnit" width="100"/>

      <el-table-column label="投诉方式" align="center" prop="complaintMethod" width="100">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_COMPLAINT_METHOD" :value="scope.row.complaintMethod" />
        </template>
      </el-table-column>


      <el-table-column label="创建人" align="center" prop="creatorName" width="100"/>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="ID" align="center" prop="id" width="200"/>

      <el-table-column label="操作" align="center" fixed="right" min-width="150">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="goDetail(scope.row.id)"
            v-hasPermi="['crm:customer-complaints:query']"
          >
            详情
          </el-button>
          <el-button
            link
            type="primary"
            @click="goProcessDetail(scope.row.processInstanceId)"
            v-hasPermi="['crm:customer-complaints:query']"
          >
            进度
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>


  <!-- 用户选择弹窗 -->
  <UserSelectForm ref="userSelectFormRef" @confirm="handleUserSelectConfirm" />

</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { CustomerComplaintsApi, CustomerComplaintsVO } from '@/api/crm/customer-complaints'
import * as CustomerApi from "@/api/crm/customer";
import UserSelectForm from '@/components/UserSelectForm/index.vue'

/** 客户投诉 列表 */
defineOptions({ name: 'CustomerComplaints' })

const message = useMessage() // 消息弹窗
const router = useRouter() // 路由
const loading = ref(true) // 列表的加载中
const list = ref<CustomerComplaintsVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  customerId: undefined,
  complaintUserId: undefined,
  complaintUserName:undefined, //投诉人姓名，仅用于展示不作为查询条件
  complaintLevel: undefined,
  complaintMethod: undefined,
  acceptedUserId: undefined,
  acceptedUserName:undefined, //受理人姓名，仅用于展示不作为查询条件
  accusedComplaintUserId: undefined,
  accusedComplaintUserName:undefined, //被投诉人姓名，仅用于展示不作为查询条件
  processingUserId: undefined,
  processingUserName:undefined, //处理人姓名，仅用于展示不作为查询条件
  status: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const customerList = ref<CustomerApi.CustomerVO[]>([]) // 客户列表
const userSelectFormRef = ref(); //选择用户

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CustomerComplaintsApi.getCustomerComplaintsPage(queryParams)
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
  queryParams.complaintUserName = undefined
  queryParams.acceptedUserName = undefined
  queryParams.accusedComplaintUserName = undefined
  queryParams.processingUserName = undefined

  handleQuery()
}


/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await CustomerComplaintsApi.exportCustomerComplaints(queryParams)
    download.excel(data, '客户投诉.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 选择用户弹窗*/
const handleSelectUserForm = (activityId:string) => {
  userSelectFormRef.value.open(activityId, []);
}

/** 选择用户后确认*/
const handleUserSelectConfirm = (activityId: string, userList: any[])=>{
  queryParams[activityId+"Id"] = userList[0].id
  queryParams[activityId+"Name"] = userList[0].nickname
}

/** 格式化函数，添加单位 */
const addUnit = (row, column, cellValue) => {
  return `${cellValue}天`;
};

/** 详情*/
const goDetail = (id:number) => {
  router.push({
    name: 'CustomerComplaintsDetail',
    query: {
      id: id
    }
  })
}

/** 审批进度 */
const goProcessDetail = (processInstanceId:string) => {
  router.push({
    name: 'BpmProcessInstanceDetail',
    query: {
      id: processInstanceId
    }
  })
}

/** 新建 */
const goCreateDetail = () => {
  router.push({
    name: 'CustomerComplaintsCreate'
  })
}


/** 初始化 **/
onMounted(async () => {
  await getList()

  // 查询客户列表
  customerList.value = await CustomerApi.getCustomerSimpleList()
})


// fix: 列表不刷新的问题。
watch(
  () => router.currentRoute.value,
  () => {
    getList()
  }
)

</script>
