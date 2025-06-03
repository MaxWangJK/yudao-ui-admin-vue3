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
      <el-form-item label="客户名称" prop="customerName">
        <el-input
          v-model="queryParams.customerName"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      
      <el-form-item label="反馈级别" prop="feedbackLevel">
        <el-select v-model="queryParams.feedbackLevel" filterable clearable placeholder="请输入反馈级别" class="!w-240px">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_FEEDBACK_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="紧急程度" prop="urgencyLevel">
        <el-select v-model="queryParams.urgencyLevel" filterable clearable placeholder="请输入反馈级别" class="!w-240px">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_URGENCY_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openFormAdd('create')"
          v-hasPermi="['crm:customer-feedback:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <!-- <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:customer-feedback:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button> -->
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="反馈联系人" align="center" prop="contactName" />
      <el-table-column label="联系电话" align="center" prop="mobile" />
      <el-table-column label="电子邮箱" align="center" prop="email" />
      <el-table-column label="反馈类型" align="center" prop="feedbackType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_FEEDBACK_TYPE" :value="scope.row.feedbackType" />
        </template>
      </el-table-column>
      <el-table-column label="反馈级别" align="center" prop="feedbackLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_FEEDBACK_LEVEL" :value="scope.row.feedbackLevel" />
        </template>
      </el-table-column>
      <el-table-column label="紧急程度" align="center" prop="urgencyLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_URGENCY_LEVEL" :value="scope.row.urgencyLevel" />
        </template>
      </el-table-column>
      <el-table-column
        label="反馈时间"
        align="center"
        prop="feedbackTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="当事人" align="center" prop="relatedPerson" />
      <el-table-column label="所属部门" align="center" prop="deptId" />
      <el-table-column label="客户累计计数" align="center" prop="customerFeedbackCount" />
      <el-table-column label="当事人累计计数" align="center" prop="relatedPersonFeedbackCount" />
      <el-table-column label="反馈主体" align="center" prop="feedbackCompanyEntity" />
      <el-table-column label="反馈内容" align="center" prop="feedbackContent" />
      <el-table-column label="附件" align="center" prop="attachment">
        <template #default="scope">
          <el-link
            v-if="scope.row.attachment"
            :underline="false"
            type="primary"
            @click="previewFile(scope.row.attachment)"
          >
            预览
          </el-link>
          <span v-else>无附件</span>
        </template>
      </el-table-column>
      <!-- <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      /> -->
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <!-- <el-button
            link
            type="primary"
            @click="openFormEdit(scope.row)"
            v-hasPermi="['crm:customer-feedback:update']"
          >
            编辑
          </el-button> -->
          <el-button
            v-hasPermi="['crm:customer-feedback:query']"
            link
            type="primary"
            @click="openDetail(scope.row)"
          >
            详情
          </el-button>
          <el-button
             v-if="scope.row.auditStatus !== 0"
              link
              v-hasPermi="['crm:customer-feedback:query']"
              type="primary"
              @click="handleProcessDetail(scope.row)"
            >
              进度
            </el-button>
          <!-- <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:customer-feedback:delete']"
          >
            删除
          </el-button> -->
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

  <!-- 表单弹窗：添加/修改 -->
  <!-- <CustomerFeedbackForm ref="formRef" @success="getList" /> -->
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { CustomerFeedbackApi, CustomerFeedbackVO } from '@/api/crm/feedback'
import CustomerFeedbackForm from './CustomerFeedbackForm.vue'

/** 客户反馈 列表 */
defineOptions({ name: 'CustomerFeedback' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<CustomerFeedbackVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  customerId: undefined,
  contactId: undefined,
  mobile: undefined,
  email: undefined,
  feedbackType: undefined,
  feedbackLevel: undefined,
  urgencyLevel: undefined,
  feedbackTime: [],
  relatedPerson: undefined,
  deptId: undefined,
  customerFeedbackCount: undefined,
  relatedPersonFeedbackCount: undefined,
  feedbackCompanyEntity: undefined,
  feedbackContent: undefined,
  attachment: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CustomerFeedbackApi.getCustomerFeedbackPage(queryParams)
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

//预览
const previewFile = (fileUrls) => {
  // // 假设 fileUrls 是一个字符串，包含文件的完整 URL
  if (!fileUrls) {
    message.error('没有附件');
    return;
  }

  // 检查文件类型
  const fileExtension = fileUrls.split('.').pop().toLowerCase();
  router.push({
    name: 'FileTemplatePreview',
    query: {
      src: encodeURIComponent(fileUrls),
      type: fileExtension
    }
  })
}

/** 添加/修改操作 */
const formRef = ref()
// const openForm = (type: string, id?: number) => {
//   formRef.value.open(type, id)
// }
const router = useRouter() // 路由
const openFormAdd =  () => {
  router.push({ name: 'CustomerFeedbackCreate' })
}

const openFormEdit =  (row: Object) => {
  
  router.push({ name: 'CustomerFeedbackEdit', query: { id: row.id} })
}

const openDetail = (row: Object) => {
  router.push({ name: 'CustomerFeedbackDetail', query: { id: row.id } })
}

/** 查看审批 */
const handleProcessDetail = (row) => {
  router.push({ name: 'BpmProcessInstanceDetail', query: { id: row.processInstanceId } })
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await CustomerFeedbackApi.deleteCustomerFeedback(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await CustomerFeedbackApi.exportCustomerFeedback(queryParams)
    download.excel(data, '客户反馈.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
onActivated(()=>{
  getList()
})
</script>