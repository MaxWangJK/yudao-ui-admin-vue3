<template>
  <doc-alert title="审批接入（业务表单）" url="https://doc.iocoder.cn/bpm/use-business-form/" />

  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      ref="queryFormRef"
      :inline="true"
      :model="queryParams"
      class="-mb-15px"
      label-width="68px"
    >

      <el-form-item label="客户" prop="customerId">
        <el-select
          v-model="queryParams.customerId"
          class="!w-240px"
          clearable
          filterable
          lable-key="name"
          placeholder="请选择客户"
          value-key="id"
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in customerList"
            :key="item.id"
            :label="item.name"
            :value="item.id!"
          />
        </el-select>
      </el-form-item>

        <el-form-item label="反馈部门" prop="feedbackDeptId">
          <el-tree-select
            v-model="queryParams.feedbackDeptId"
            class="!w-240px"
            :data="deptList"
            :props="defaultProps"
            check-strictly
            node-key="id"
            placeholder="请选择部门"
          />
        </el-form-item>

      <el-form-item label="反馈人" prop="feedbackUserId">
        <el-select
          v-model="queryParams.feedbackUserId"
          class="!w-240px"
          clearable
          filterable
          lable-key="name"
          placeholder="请选择反馈人"
          value-key="id"
        >
          <el-option
            v-for="item in userList"
            :key="item.id"
            :label="item.nickname"
            :value="item.id!"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="处理状态" prop="status">
        <el-select
          v-model="queryParams.status"
          class="!w-240px"
          clearable
          placeholder="请选择处理状态"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.BPM_PROCESS_INSTANCE_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      <!-- <el-form-item label="流程编号" prop="processInstanceId">
        <el-input
          v-model="queryParams.processInstanceId"
          class="!w-240px"
          clearable
          placeholder="请输入流程编号"
          @keyup.enter="handleQuery"
        />
      </el-form-item> -->

      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-240px"
          end-placeholder="结束日期"
          start-placeholder="开始日期"
          type="daterange"
          value-format="YYYY-MM-DD HH:mm:ss"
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
        <el-button  type="primary" @click="handleCreate()" v-hasPermi="['crm:customer-suggestion:create']">
          <Icon class="mr-5px" icon="ep:plus" />
          新增
        </el-button>

        <el-button plain type="success"  @click="handleExport" :loading="exportLoading" v-hasPermi="['crm:customer-suggestion:export']">
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>

      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list">
      <el-table-column align="center" fixed="left" label="客户姓名" prop="customerName" width="120" />
      <el-table-column align="center" label="反馈问题" prop="feedbackProblem" width="300"/>
      <el-table-column align="center" label="建议" prop="suggestion" width="300"/>
      <el-table-column align="center" label="处理状态" prop="status" width="100">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.BPM_PROCESS_INSTANCE_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column align="center" label="反馈部门" prop="feedbackDeptName" width="200"/>
      <el-table-column align="center" label="反馈人" prop="feedbackUserName" width="100"/>
      <el-table-column align="center" label="创建人" prop="creatorName" width="100"/>
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="创建时间"
        prop="createTime"
        width="180"
      />
      <el-table-column label="ID" align="center" prop="id" width="200"/>

      <el-table-column align="center" fixed="right" label="操作" min-width="150">
        <template #default="scope">
          <el-button
            v-hasPermi="['crm:customer-suggestion:query']"
            link
            type="primary"
            @click="handleDetail(scope.row)"
          >
            详情
          </el-button>
          <el-button
            v-hasPermi="['crm:customer-suggestion:query']"
            link
            type="primary"
            @click="handleProcessDetail(scope.row)"
          >
            进度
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
</template>

<script lang="ts" setup>
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import * as CustomerSuggestionApi from '@/api/crm/customer-suggestion'
import * as CustomerApi from '@/api/crm/customer'
import * as DeptApi from '@/api/system/dept'
import * as UserApi from '@/api/system/user'
import {defaultProps, handleTree} from "@/utils/tree"
import download from '@/utils/download'

defineOptions({ name: 'CustomerSuggestionList' })

const message = useMessage() // 消息弹窗
const router = useRouter() // 路由
const { t } = useI18n() // 国际化
const loading = ref(false) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({ //查询条件
  pageNo: 1,
  pageSize: 10,
  customerId:undefined,
  feedbackDeptId:undefined,
  feedbackUserId:undefined,
  createTime: [],
  processInstanceId:undefined,
  status: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const customerList = ref([] as CustomerApi.CustomerVO[]) // 客户列表
const deptList = ref([] as DeptApi.DeptVO[]) //部门列表
const userList = ref([] as UserApi.UserVO[]) //用户列表

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CustomerSuggestionApi.getCustomerSuggestionPage(queryParams)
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

/** 添加操作 */
const handleCreate = () => {
  router.push({ name: 'CustomerSuggestionCreate' })
}

/** 详情操作 */
const handleDetail = (row: CustomerSuggestionApi.CustomerSuggestionVO) => {
  router.push({
    name: 'CustomerSuggestionDetail',
    query: {
      id: row.id
    }
  })
}


/** 审批进度 */
const handleProcessDetail = (row) => {
  router.push({
    name: 'BpmProcessInstanceDetail',
    query: {
      id: row.processInstanceId
    }
  })
}

// fix: 列表不刷新的问题。
watch(
  () => router.currentRoute.value,
  () => {
    getList()
  }
)


/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await CustomerSuggestionApi.exportCustomerSuggestion(queryParams)
    download.excel(data, '客户建议.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(async () => {
  // 查询客户建议列表
  await getList()
  // 查询客户列表
  customerList.value = await CustomerApi.getCustomerSimpleList()
  // 加载部门树
  deptList.value = handleTree(await DeptApi.getSimpleDeptList())
  // 加载用户
  userList.value = await UserApi.getSimpleUserList()
})
</script>
