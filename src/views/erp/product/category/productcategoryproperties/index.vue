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
    <el-form-item label="类别" prop="productCategoryId">
        <el-select
          v-model="queryParams.productCategoryId"
          placeholder="请选择类别"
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
      <el-form-item label="属性分类" prop="productPropertiesCategory">
        <el-select
          v-model="queryParams.productPropertiesCategory"
          placeholder="请选择属性分类"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ERP_PRODUCT_PROPERTIES_CATEGORY)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="单数属性" prop="ifSingleProperty">
        <el-select
          v-model="queryParams.ifSingleProperty"
          placeholder="请选择单数属性"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="属性英文" prop="productPropertiesEn">
        <el-input
          v-model="queryParams.productPropertiesEn"
          placeholder="请输入设备属性英文"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
    
      <el-form-item label="属性中文" prop="productPropertiesCn">
        <el-input
          v-model="queryParams.productPropertiesCn"
          placeholder="请输入设备属性中文"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />

      </el-form-item>
      <el-form-item label="必填" prop="ifRequired">
        <el-select
          v-model="queryParams.ifRequired"
          placeholder="请选择是否必填"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
   
      <el-form-item label="记录sn" prop="ifSn">
        <el-select
          v-model="queryParams.ifSn"
          placeholder="请选择是否记录sn"
          clearable
          class="!w-240px"
        >
        <el-option
            v-for="dict in getBoolDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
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
          @click="openForm('create')"
          v-hasPermi="['erp:product-category-properties:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['erp:product-category-properties:export']"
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
          <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="scope.row.ifSn" />
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <router-link :to="'/erp/product/product-category-properties-category-map?productCategoryPropertiesId=' + scope.row.id+'&productPropertiesCategory='+scope.row.productPropertiesCategory"
    
          v-show="scope.row.productPropertiesCategory !== 2"
          v-hasPermi="['erp:product-category-properties-category-map:query']"
          >
            <el-button link  type="primary"
            >绑定</el-button>
          </router-link>
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['erp:product-category-properties:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['erp:product-category-properties:delete']"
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
  <ProductCategoryPropertiesForm ref="formRef" @success="getList" :product-category-id="queryParams.productCategoryId" :product-category-list="productCategoryList" />
</template>

<script setup lang="ts">
import { getBoolDictOptions,getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProductCategoryPropertiesApi, ProductCategoryPropertiesVO } from '@/api/erp/product/category/productcategoryproperties'
import ProductCategoryPropertiesForm from './ProductCategoryPropertiesForm.vue'
import { ProductCategoryApi , ProductCategoryVO } from '@/api/erp/product/category'

const route = useRoute() // 路由
let searchCount = 0


/** ERP 产品分类的数组 */
const productCategoryList = ref<ProductCategoryVO[]>([])
/** ERP 产品分类属性 列表 */
defineOptions({ name: 'ProductCategoryProperties' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProductCategoryPropertiesVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数

const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  productCategoryId:  null as any,
  ifSingleProperty: undefined,
  productPropertiesEn: undefined,
  productPropertiesCn: undefined,
  ifRequired: undefined,
  productPropertiesCategory: undefined,
  ifSn: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  if(route.query.searchId && searchCount == 0){
    searchCount++
    queryParams.productCategoryId = Number(route.query.searchId)
  }
  try {
    const data = await ProductCategoryPropertiesApi.getProductCategoryPropertiesPage(queryParams)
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
    await ProductCategoryPropertiesApi.deleteProductCategoryProperties(id)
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
    const data = await ProductCategoryPropertiesApi.exportProductCategoryProperties(queryParams)
    download.excel(data, 'ERP 产品分类属性.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 根据用户输入搜索类别 */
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

/** 根据 productCategoryId 获取类别名称 */
const getCategoryName = (id: number | undefined) => {
  if (!id) return ''
  const category = productCategoryList.value.find(item => item.id === id)
  return category ? category.name : '' // 假设类别名称字段为 name
}

/** 初始化 **/
onMounted(() => {
  getList()
  searchProductCategory()
})
</script>