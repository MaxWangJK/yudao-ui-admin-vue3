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
<!--      <el-form-item label="产品名称" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请选择产品"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>-->
      <el-form-item label="产品编号" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入产品编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
<!--      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>-->
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['crm:product-procurement-cost:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
<!--        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:product-procurement-cost:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>-->
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="产品名称" align="center" prop="projectId" width="180">
      <template #default="scope">
          {{getName(productList, scope.row.projectId)}}
        </template>
      </el-table-column>
      <el-table-column label="产品编号" align="center" prop="projectCode" width="120"/>
      <el-table-column label="产品类型" align="center" prop="category" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_CATEGORY" :value="scope.row.category" />
        </template>
      </el-table-column>
      <el-table-column label="明细类型" align="center" prop="detailType" width="120">
         <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_DETAIL_TYPE" :value="scope.row.detailType" />
        </template>
      </el-table-column>
      <el-table-column label="客单价" align="center" prop="customerPrice" width="120"/>
      <el-table-column label="单位" align="center" prop="unit" width="120">
      <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_UNIT" :value="scope.row.unit" />
        </template>
      </el-table-column>
      <el-table-column label="采购成本" align="center" prop="purchaseCost" width="120"/>
      <el-table-column label="代理费前返比例/金额" align="center" prop="agentFeePreReturn" width="180"/>
      <el-table-column label="代理费后返比例/金额" align="center" prop="agentFeePostReturn" width="180"/>
      <el-table-column label="线上溢价率" align="center" prop="onlineMarkupRate"  width="120"/>
      <el-table-column label="线下溢价率" align="center" prop="offlineMarkupRate"  width="120"/>
      <el-table-column label="税费成本" align="center" prop="taxCost" width="120"/>
      <el-table-column label="管理成本" align="center" prop="managementCost" width="120"/>
      <el-table-column label="结算对账成本" align="center" prop="settlementReconciliationCost" width="120"/>
      <el-table-column label="结算开票成本" align="center" prop="settlementInvoiceCost" width="120"/>
      <el-table-column label="顾问订单成本" align="center" prop="consultantOrderCost" width="120"/>
      <el-table-column label="溢价分佣" align="center" prop="markupCommission" />
      <el-table-column label="备注" align="center" prop="remark" width="200"/>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" fixed="right" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:product-procurement-cost:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:product-procurement-cost:delete']"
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
  <ProductProcurementCostForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProductProcurementCostApi, ProductProcurementCostVO } from '@/api/crm/productprocurementcost'
import ProductProcurementCostForm from './ProductProcurementCostForm.vue'
import * as ProductApi from '@/api/crm/product'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'

const productList = ref<ProductApi.ProductVO[]>([]) // 产品列表

/** 产品采购成本 列表 */
defineOptions({ name: 'ProductProcurementCost' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProductProcurementCostVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectId: undefined,
  projectCode: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProductProcurementCostApi.getProductProcurementCostPage(queryParams)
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
    await ProductProcurementCostApi.deleteProductProcurementCost(id)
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
    const data = await ProductProcurementCostApi.exportProductProcurementCost(queryParams)
    download.excel(data, '产品采购成本.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

const getName = (opt, val) => {
  const arr = opt.filter(v => v.id == val)
  return arr.length ? arr[0]['name'] : ''
}

/** 初始化 **/
onMounted(async() => {
  getList()
  productList.value = await ProductApi.getProductSimpleList()

})
</script>
