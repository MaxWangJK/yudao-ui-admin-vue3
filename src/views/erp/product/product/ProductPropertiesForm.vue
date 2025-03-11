<template>
  <!-- 列表 -->
    <Dialog :title="dialogTitle" v-model="dialogVisible" width="70%">
    <ContentWrap>

      <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
        <el-table-column label="编号" align="center" prop="id" />
        <el-table-column label="单数属性" align="center" prop="ifSingleProperty">
          <template #default="scope">
            <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.ifSingleProperty" />
          </template>
        </el-table-column>
        <el-table-column label="属性英文" align="center" prop="productPropertiesEn" />
        <el-table-column label="属性中文" align="center" prop="productPropertiesCn" />
        <el-table-column label="必填" align="center" prop="ifRequired">
          <template #default="scope">
            <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.ifRequired" />
          </template>
        </el-table-column>
        <el-table-column label="属性分类" align="center" prop="productPropertiesCategory">
          <template #default="scope">
            <dict-tag :type="DICT_TYPE.ERP_PRODUCT_PROPERTIES_CATEGORY" :value="scope.row.productPropertiesCategory" />
          </template>
        </el-table-column>
        <el-table-column label="记录sn" align="center" prop="ifSn">
          <template #default="scope">
            <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.ifRequired" />
          </template>
        </el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime" :formatter="dateFormatter" width="180px" />
        <el-table-column label="操作" align="center" min-width="120px">
          <template #default="scope">
            <!-- 普通属性 -->
            <router-link 
            v-show="scope.row.productPropertiesCategory === 0"
            :to="'/erp/product/product-category-properties-category-map?productCategoryPropertiesId=' + scope.row.id+'&productId='+fProductId+'&productPropertiesCategory='+scope.row.productPropertiesCategory+'&productCategoryId='+scope.row.productCategoryId+''"
              v-hasPermi="['erp:product-properties-map:query']">
              <el-button link type="primary">绑定</el-button>
            </router-link>
            <router-link 
             v-show="scope.row.productPropertiesCategory === 1"
            :to="'/erp/product/product-properties-map?productCategoryPropertiesId=' + scope.row.id+'&productId='+fProductId+'&productPropertiesCategory='+scope.row.productPropertiesCategory+'&productCategoryId='+scope.row.productCategoryId+''"
              v-hasPermi="['erp:product-properties-map:query']">
              <el-button link type="primary">绑定</el-button>
            </router-link>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <Pagination :total="total" v-model:page="queryParams.pageNo" v-model:limit="queryParams.pageSize"
        @pagination="getList" />
        </ContentWrap>
    </Dialog>

</template>

<script setup lang="ts">
import { DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import { ProductCategoryPropertiesApi, ProductCategoryPropertiesVO } from '@/api/erp/product/category/productcategoryproperties'

/** 展示表格 */
const dialogVisible = ref(false)
const dialogTitle = ref('')
/** ERP 产品分类属性 列表 */
defineOptions({ name: 'ProductProperties' })

/** 传递过来的产品id */
let fProductId = ref()

const loading = ref(true) // 列表的加载中
const list = ref<ProductCategoryPropertiesVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数

const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  productCategoryId: null as any,
})

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProductCategoryPropertiesApi.getProductCategoryPropertiesPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 打开弹窗 */
const open = async (productId: any,productCategoryId?: number) => {
  dialogVisible.value = true
  dialogTitle.value = "产品属性"
  queryParams.productCategoryId = productCategoryId
  fProductId = productId
  await getList()
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗


/** 初始化 **/
onMounted(() => {
  getList()
})
</script>