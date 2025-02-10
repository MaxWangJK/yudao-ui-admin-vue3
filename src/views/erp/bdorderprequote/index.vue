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
      
      <el-form-item label="工单状态" prop="orderStatusId">
        <el-select
          v-model="queryParams.orderStatusId"
          placeholder="请选择工单状态"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ERP_ORDER_PRE_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="分配时间" prop="fpTime">
        <el-date-picker
          v-model="queryParams.fpTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="接单时间" prop="pickOrderTime">
        <el-date-picker
          v-model="queryParams.pickOrderTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
   
      <el-form-item label="关单时间" prop="closeOrderTime">
        <el-date-picker
          v-model="queryParams.closeOrderTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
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
      <el-form-item label="地址" prop="address">
        <el-input
          v-model="queryParams.address"
          placeholder="请输入地址"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['erp:bd-order-pre-quote:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['erp:bd-order-pre-quote:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <!-- 子表的列表 -->
      <el-table-column type="expand">
        <template #default="scope">
          <el-tabs model-value="orderFile">
            <el-tab-pane label="Erp单据文件" name="orderFile">
              <OrderFileList :order-id="scope.row.id" />
            </el-tab-pane>
          </el-tabs>
        </template>
      </el-table-column>
      <el-table-column label="报价单号" align="center" prop="orderId" />
      <el-table-column label="供应商" align="center" prop="sypplierId" />
      <el-table-column label="工单状态" align="center" prop="orderStatusId">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ERP_ORDER_PRE_STATUS" :value="scope.row.orderStatusId" />
        </template>
      </el-table-column>
      <el-table-column
        label="分配时间"
        align="center"
        prop="fpTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="接单时间"
        align="center"
        prop="pickOrderTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="开始报价时间"
        align="center"
        prop="startPriceTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="最晚报价时间"
        align="center"
        prop="needEndTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="结束报价时间"
        align="center"
        prop="endPriceTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="关单时间"
        align="center"
        prop="closeOrderTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="取消工单原因" align="center" prop="cancelRemark" />
      <el-table-column label="报价者备注" align="center" prop="priceUserRemark" />
      <el-table-column label="派单者" align="center" prop="dispUserId" />
      <el-table-column label="接单者" align="center" prop="pickUserId" />
      <el-table-column label="报价者" align="center" prop="priceUserId" />
      <el-table-column label="地址" align="center" prop="address" />
      <el-table-column label="加急" align="center" prop="expedited" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['erp:bd-order-pre-quote:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['erp:bd-order-pre-quote:delete']"
          >
            删除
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

  <!-- 表单弹窗：添加/修改 -->
  <BdOrderPreQuoteForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { BdOrderPreQuoteApi, BdOrderPreQuoteVO } from '@/api/erp/bdorderprequote'
import BdOrderPreQuoteForm from './BdOrderPreQuoteForm.vue'
import OrderFileList from './components/OrderFileList.vue'

/** erp商务预报价 列表 */
defineOptions({ name: 'BdOrderPreQuote' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<BdOrderPreQuoteVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  sypplierId: undefined,
  orderStatusId: undefined,
  fpTime: [],
  pickOrderTime: [],
  startPriceTime: [],
  needEndTime: [],
  endPriceTime: [],
  closeOrderTime: [],
  cancelRemark: undefined,
  priceUserRemark: undefined,
  dispUserId: undefined,
  pickUserId: undefined,
  priceUserId: undefined,
  address: undefined,
  expedited: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await BdOrderPreQuoteApi.getBdOrderPreQuotePage(queryParams)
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
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await BdOrderPreQuoteApi.deleteBdOrderPreQuote(id)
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
    const data = await BdOrderPreQuoteApi.exportBdOrderPreQuote(queryParams)
    download.excel(data, 'erp商务预报价.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>