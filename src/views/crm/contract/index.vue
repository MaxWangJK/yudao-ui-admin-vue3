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
      <el-form-item label="客户" prop="customerId">
        <SelectComponent :customerList="customerList" class="!w-240px" v-model="queryParams.customerId"  />
      </el-form-item>
      <el-form-item label="合同编号" prop="no">
        <el-input
          v-model="queryParams.no"
          class="!w-240px"
          clearable
          placeholder="请输入合同编号"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="合同名称" prop="name">
        <el-input
          v-model="queryParams.name"
          class="!w-240px"
          clearable
          placeholder="请输入合同名称"
          @keyup.enter="handleQuery"
        />
        
      </el-form-item>
      <el-form-item label="合作类型" prop="partnerType">
        <el-select v-model="queryParams.partnerType" class="!w-240px" clearable placeholder="请选择合作类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PARTNER_TYPE1)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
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
        <el-button v-hasPermi="['crm:contract:create']" type="primary" @click="openFormAdd">
          <Icon class="mr-5px" icon="ep:plus" />
          新增
        </el-button>
        <!-- <el-button
          v-hasPermi="['crm:contract:export']"
          :loading="exportLoading"
          plain
          type="success"
          @click="handleExport"
        >
          <Icon class="mr-5px" icon="ep:download" />
          导出
        </el-button> -->
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-tabs v-model="activeName" @tab-click="handleTabClick">
      <el-tab-pane label="我负责的" name="1" />
      <el-tab-pane label="我参与的" name="2" />
      <el-tab-pane label="下属负责的" name="3" />
    </el-tabs>
    <el-table v-loading="loading" :data="list" :show-overflow-tooltip="true" :stripe="true">
      <el-table-column align="center" fixed="left" label="合同名称" prop="name" width="160">
        <template #default="scope">
          <el-link :underline="false" type="primary" @click="openDetail(scope.row)">
            {{ scope.row.name }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" label="合同编号" prop="no" width="180" />
      <el-table-column align="center" label="客户名称" prop="customerName" width="150">
        <!-- <template #default="scope">
          <el-link
            :underline="false"
            type="primary"
            @click="openCustomerDetail(scope.row.customerId)"
          >
            {{ scope.row.customerName }}
          </el-link>
        </template> -->
      </el-table-column>
      <el-table-column label="合作类型" align="center" prop="partnerType" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PARTNER_TYPE1" :value="scope.row.partnerType" />
        </template>
      </el-table-column>
      <!-- <el-table-column align="center" label="商机名称" prop="businessName" width="130">
        <template #default="scope">
          <el-link
            :underline="false"
            type="primary"
            @click="openBusinessDetail(scope.row.businessId)"
          >
            {{ scope.row.businessName }}
          </el-link>
        </template>
      </el-table-column> -->
      <el-table-column
        align="center"
        label="合同金额（元）"
        prop="totalPrice"
        width="140"
        :formatter="erpPriceTableColumnFormatter"
      />
<!--      <el-table-column
        align="center"
        label="下单时间"
        prop="orderDate"
        width="120"
        :formatter="dateFormatter2"
      />-->
      <el-table-column
        align="center"
        label="合同开始时间"
        prop="startTime"
        width="120"
        :formatter="dateFormatter2"
      />
      <el-table-column
        align="center"
        label="合同结束时间"
        prop="endTime"
        width="120"
        :formatter="dateFormatter2"
      />
        <!--  <el-table-column align="center" label="客户签约人" prop="signContactName" width="130">
         <template #default="scope">
            <el-link
              :underline="false"
              type="primary"
              @click="openContactDetail(scope.row.signContactId)"
            >
              {{ scope.row.signContactName }}
            </el-link>
          </template>
        </el-table-column>-->
<!--      <el-table-column align="center" label="公司签约人" prop="signUserName" width="130" />-->
      <!--      <el-table-column align="center" label="备注" prop="remark" width="200" />
            <el-table-column
              align="center"
              label="已回款金额（元）"
              prop="totalReceivablePrice"
              width="140"
              :formatter="erpPriceTableColumnFormatter"
            />
            <el-table-column
              align="center"
              label="未回款金额（元）"
              prop="totalReceivablePrice"
              width="140"
              :formatter="erpPriceTableColumnFormatter"
            >
              <template #default="scope">
                {{ erpPriceInputFormatter(scope.row.totalPrice - scope.row.totalReceivablePrice) }}
              </template>
            </el-table-column>-->
<!--      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="最后跟进时间"
        prop="contactLastTime"
        width="180px"
      />-->
      <el-table-column align="center" label="所属部门" prop="ownerUserDeptName" width="100px" />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="更新时间"
        prop="updateTime"
        width="180px"
      />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="创建时间"
        prop="createTime"
        width="180px"
      />
      <el-table-column align="center" label="创建人" prop="creatorName" width="120" />
      <el-table-column align="center" label="合同状态" prop="auditStatus" width="100">
        <template #default="scope">
          <!-- <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" /> -->
          {{scope.row.contractStatus ? '终止' : '正常'}}
        </template>
      </el-table-column>
      <el-table-column align="center"  fixed="right" label="审批状态" prop="auditStatus" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" />
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="right" label="操作" width="180">
        <template #default="scope">
          <div style="display:flex">
          <el-button
            v-if="scope.row.auditStatus === 0 || scope.row.auditStatus === 3 || scope.row.auditStatus === 4"
            v-hasPermi="['crm:contract:update']"
            link
            type="primary"
            @click="openFormEdit(scope.row)"
          >
            编辑
          </el-button>
          <!-- <el-button
            v-if="scope.row.auditStatus === 0"
            v-hasPermi="['crm:contract:update']"
            link
            type="primary"
            @click="handleSubmit(scope.row)"
          >
            提交审核
          </el-button>
          <el-button
            v-if="scope.row.auditStatus === 0"
            v-hasPermi="['crm:contract:update']"
            link
            type="primary"
            @click="handleChange(scope.row)"
          >
            合同变更
          </el-button> -->
          <el-button
            v-hasPermi="['crm:contract:query']"
            link
            type="primary"
            @click="openDetail(scope.row)"
          >
            详情
          </el-button>
            <el-button
             v-if="scope.row.auditStatus !== 0 && scope.row.auditStatus !== 3 && scope.row.auditStatus !== 4"
              link
              type="primary"
              @click="handleProcessDetail(scope.row)"
            >
              进度
            </el-button>
            
            <!-- <el-button
             v-if="scope.row.auditStatus !== 0 && scope.row.auditStatus !== 2 && scope.row.auditStatus !== 10"
              v-hasPermi="['crm:contract:delete']"
              link
              type="danger"
              @click="handleDelete(scope.row.id)"
            >
              删除
            </el-button> -->
          <el-dropdown
                  v-if="scope.row.auditStatus === 0 || scope.row.auditStatus === 2 || scope.row.auditStatus === 3 || scope.row.auditStatus === 4 || scope.row.auditStatus === 20"
                  @command="(command) => handleCommand(command, scope.row)"
                  v-hasPermi="[
                    'crm:contract:update',
                    'crm:contract:delete',
                    'crm:contract:print',
                    'crm:contract:change'
                  ]"
                >
                  <el-button type="primary" link>更多<Icon icon="ep:d-arrow-right" /> </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item
                        command="handleSubmit"
                        v-if="checkPermi(['crm:contract:update']) && (scope.row.auditStatus === 0  || scope.row.auditStatus === 3 || scope.row.auditStatus === 4)"
                      >
                        提交审核
                      </el-dropdown-item>
                      <el-dropdown-item
                        command="handleChange"
                        v-if="checkPermi(['crm:contract:change']) && (scope.row.auditStatus === 2 || scope.row.auditStatus === 20)"
                      >
                        合同变更
                      </el-dropdown-item>
                      <el-dropdown-item
                        command="handlePrint"
                        v-if="checkPermi(['crm:contract:print']) && (scope.row.auditStatus === 2 || scope.row.auditStatus === 20)"
                      >
                        下载未盖章合同
                      </el-dropdown-item>
                      <el-dropdown-item
                        command="handleUpload"
                        v-if="checkPermi(['crm:contract:print']) && scope.row.auditStatus === 2"
                      >
                        合同上传
                      </el-dropdown-item>
                      <el-dropdown-item
                        command="handlePrintComplate"
                        v-if="(checkPermi(['crm:contract:print']) && scope.row.contractFileUrl) || scope.row.auditStatus === 20"
                      >
                        下载盖章合同
                      </el-dropdown-item>
                      <el-dropdown-item
                        command="handleDelete"
                        v-if="checkPermi(['crm:contract:delete']) && (scope.row.auditStatus === 0 || scope.row.auditStatus === 2 || scope.row.auditStatus == 3 || scope.row.auditStatus === 4)"
                      >
                        删除
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
          </div>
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

  <FileTemplateForm ref="formRef" @success="onPrintContract" />
  <ContractUpload ref="uploadFormRef" @success="getList" />
  </ContentWrap>

</template>
<script lang="ts" setup>
import { dateFormatter, dateFormatter2 } from '@/utils/formatTime'
import download from '@/utils/download'
import FileTemplateForm from './templateForm.vue'
import ContractUpload from './contractUpload.vue'
import * as ContractApi from '@/api/crm/contract'
import { erpPriceInputFormatter, erpPriceTableColumnFormatter } from '@/utils'
import * as CustomerApi from '@/api/crm/customer'
import { checkPermi } from '@/utils/permission'
import { TabsPaneContext } from 'element-plus'
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'


defineOptions({ name: 'CrmContract' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const uploadFormRef = ref('')
const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  partnerType: null,
  sceneType: '1', // 默认和 activeName 相等
  name: null,
  customerId: null,
  orderDate: [],
  no: null
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const activeName = ref('1') // 列表 tab
const customerList = ref<CustomerApi.CustomerVO[]>([]) // 客户列表

/** tab 切换 */
const handleTabClick = (tab: TabsPaneContext) => {
  queryParams.sceneType = tab.paneName
  handleQuery()
}

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ContractApi.getContractPage(queryParams)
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

/** 添加/修改操作 */
const formRef = ref()
const router = useRouter() // 路由

const openFormEdit =  (row: Object) => {
  
  router.push({ name: 'CrmContractEdit', query: { id: row.id} })
}
const openFormAdd =  () => {
  push({ name: 'CrmContractAdd' })
}

const openFormDetail = (row: Object) => {
  
  push({ name: 'CrmContractDetail', query: { id: row.id } })
}
const handleChange = (row) => {
  router.push({ name: 'CrmContractChange', query: { id: row.id } })

}

/** 操作分发 */
const handleCommand = (command: string, row) => {
  switch (command) {
    case 'handleSubmit':
      handleSubmit(row)
      break
    case 'handleChange':
      handleChange(row)
      break
    case 'handlePrint':
      onPrintContract(row)
      break
    case 'handleDelete':
      handleDelete(row.id)
      break
    case 'handleUpload':
      handleUpload(row.id)
      break
    case 'handlePrintComplate':
      handlePrintComplate(row.contractFileUrl)
    default:
      break
  }
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ContractApi.deleteContract(id)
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
    const data = await ContractApi.exportContract(queryParams)
    download.excel(data, '合同.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 提交审核 **/
const handleSubmit = async (row: ContractApi.ContractVO) => {
  await message.confirm(`您确定提交【${row.name}】审核吗？`)
  await ContractApi.submitContract(row.id)
  message.success('提交审核成功！')
  await getList()
}


const getPrintTemplate = (row) => {
  formRef.value.open(row.id)
}

const handleUpload = (val) => {
  uploadFormRef.value.open(val)
}

//盖章合同下载
const handlePrintComplate = (val) => {
    window.open(val)
}

//未盖章下载
const onPrintContract = async (row: ContractApi.ContractVO) => {
  try {
    const res = await ContractApi.printContract(row.id)

    if (!res) {
      throw new Error('返回的合同文件为空')
    }

    // const contentType = res.type.toLowerCase()
    // let fileType = 'application/msword'  // 默认使用 .doc 的 MIME 类型
    // let extension = '.doc'

    // if (contentType.includes('wordprocessingml')) {
    //   fileType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' // 对应 .docx 文件的 MIME 类型
    //   extension = '.docx'
    // }
    // // 创建 blob 对象并设置文件类型
    // const blob = new Blob([res], { type: fileType })

    // const url = window.URL.createObjectURL(blob)
    // const link = document.createElement('a')
    // link.href = url
    // const disposition = res.headers['content-disposition']
    // let fileName = '合同.docx'
    // if (disposition && disposition.includes('filename=')) {
    //   const match = disposition.match(/filename="?([^"]+)"?/)
    //   if (match?.[1]) {
    //     fileName = decodeURIComponent(match[1])
    //   }
    // }
    // link.click()
    // console.log('%csrc/views/crm/contract/index.vue:489 res.data', 'color: #007acc;', res);
    window.open(res)

    // message.success('提交审核成功！')
    await getList()
  } catch (error) {
    console.error('合同下载失败', error)
  }
  
}

/** 查看审批 */
const handleProcessDetail = (row) => {
  router.push({ name: 'BpmProcessInstanceDetail', query: { id: row.processInstanceId } })
}

/** 打开合同详情 */
const { push } = useRouter()
const openDetail = (row: Object) => {
  router.push({ name: 'CrmContractDetail', query: { id: row.id } })
}

/** 打开客户详情 */
const openCustomerDetail = (id: number) => {
  router.push({ name: 'CrmCustomerDetail', query: { id } })
}

/** 打开联系人详情 */
const openContactDetail = (id: number) => {
  push({ name: 'CrmContactDetail', params: { id } })
}

/** 打开商机详情 */
const openBusinessDetail = (id: number) => {
  push({ name: 'CrmBusinessDetail', params: { id } })
}

/** 初始化 **/
onMounted(async () => {
  await getList()
  customerList.value = await CustomerApi.getSelfCustomerSimpleList()
})
onActivated(()=>{
  getList()
})
</script>
