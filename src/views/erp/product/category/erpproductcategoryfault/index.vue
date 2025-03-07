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
    <el-form-item label="产品分类" prop="productCategoryId">
        <el-select
          v-model="queryParams.productCategoryId"
          placeholder="请选择产品分类"
          disabled
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in productCategoryList"
            :key="dict.id"
            :label="dict.name"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="故障部位" prop="productFaultPart">
        <el-select
          v-model="queryParams.productFaultPart"
          placeholder="请选择故障部位"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ERP_PRODUCT_FAULT_PART)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="具体故障" prop="productFault">
        <el-input
          v-model="queryParams.productFault"
          placeholder="请输入具体故障"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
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
      <el-form-item label="影响销售" prop="ifAffectSale">
        <el-select
          v-model="queryParams.ifAffectSale"
          placeholder="请选择影响销售"
          clearable
          class="!w-240px"
        >
        <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="影响销售%" prop="affectSalePercentage">
        <el-input
          v-model="queryParams.affectSalePercentage"
          placeholder="请输入影响销售%"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="影响销售金额" prop="affectSaleMoney">
        <el-input
          v-model="queryParams.affectSaleMoney"
          placeholder="请输入影响销售金额"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="影响回收" prop="ifAffectRecycle">
        <el-select
          v-model="queryParams.ifAffectRecycle"
          placeholder="请选择影响回收"
          clearable
          class="!w-240px"
        >
        <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="影响回收%" prop="affectRecyclePercentage">
        <el-input
          v-model="queryParams.affectRecyclePercentage"
          placeholder="请输入影响回收%"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="影响回收金额" prop="affectRecycleMoney">
        <el-input
          v-model="queryParams.affectRecycleMoney"
          placeholder="请输入影响回收金额"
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
          v-hasPermi="['erp:product-category-fault:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['erp:product-category-fault:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="编号" align="center" prop="id" />
      <el-table-column label="产品分类" align="center" prop="productCategoryId">
        <template #default="scope">
        {{ getCategoryName(scope.row.productCategoryId) }}
      </template>
      </el-table-column>
      <el-table-column label="故障部位" align="center" prop="productFaultPart">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ERP_PRODUCT_FAULT_PART" :value="scope.row.productFaultPart" />
        </template>
      </el-table-column>
      <el-table-column label="具体故障" align="center" prop="productFault" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="影响销售" align="center" prop="ifAffectSale" >
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.ifAffectSale" />
        </template>
      </el-table-column>
      <el-table-column label="影响销售%" align="center" prop="affectSalePercentage" />
      <el-table-column label="影响销售金额" align="center" prop="affectSaleMoney" />
      <el-table-column label="影响回收" align="center" prop="ifAffectRecycle" >
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.ifAffectRecycle" />
        </template>
      </el-table-column>
      <el-table-column label="影响回收%" align="center" prop="affectRecyclePercentage" />
      <el-table-column label="影响回收金额" align="center" prop="affectRecycleMoney" />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['erp:product-category-fault:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['erp:product-category-fault:delete']"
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
  <ProductCategoryFaultForm ref="formRef" @success="getList" :product-category-list="productCategoryList" :product-category-id="queryParams.productCategoryId"/>
</template>

<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProductCategoryFaultApi, ProductCategoryFaultVO } from '@/api/erp/product/category/erpproductcategoryfault'
import ProductCategoryFaultForm from './ProductCategoryFaultForm.vue'
import { ProductCategoryApi , ProductCategoryVO } from '@/api/erp/product/category'

/** ERP 产品分类的数组 */
const productCategoryList = ref<ProductCategoryVO[]>([])

/** ERP 产品分类故障 列表 */
defineOptions({ name: 'ErpProductCategoryFault' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProductCategoryFaultVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  productCategoryId: null as number | null,
  productFaultPart: undefined,
  productFault: undefined,
  createTime: [],
  ifAffectSale: undefined,
  affectSalePercentage: undefined,
  affectSaleMoney: undefined,
  ifAffectRecycle: undefined,
  affectRecyclePercentage: undefined,
  affectRecycleMoney: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中


const route = useRoute() // 路由
let searchCount = 0


/** 查询列表 */
const getList = async () => {
  loading.value = true
  if(route.query.searchId && searchCount == 0){
    searchCount++
    queryParams.productCategoryId = Number(route.query.searchId)
  }
  try {
    const data = await ProductCategoryFaultApi.getProductCategoryFaultPage(queryParams)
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
    await ProductCategoryFaultApi.deleteProductCategoryFault(id)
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
    const data = await ProductCategoryFaultApi.exportProductCategoryFault(queryParams)
    download.excel(data, 'ERP 产品分类故障.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 根据用户输入搜索产品分类 */
const searchProductCategory = async () => {
  //构建param对象
  const params = {
    status: 0
  }
  try {
    productCategoryList.value = await ProductCategoryApi.getProductCategoryList(params)
  } catch (error) {
    productCategoryList.value = []
  }
}

/** 根据 productCategoryId 获取产品分类名称 */
const getCategoryName = (id: number | undefined) => {
  if (!id) return ''
  const category = productCategoryList.value.find(item => item.id === id)
  return category ? category.name : '' // 假设产品分类名称字段为 name
}

/** 初始化 **/
onMounted(() => {
  getList()
  searchProductCategory()

})
</script>