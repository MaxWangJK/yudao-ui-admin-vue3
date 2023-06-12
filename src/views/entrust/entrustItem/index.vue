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
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="委托类型（1 销售，2 地推）" prop="entrustType">
        <el-select
          v-model="queryParams.entrustType"
          placeholder="请选择委托类型（1 销售，2 地推）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_ENTRUST_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="位置类型（1 地摊，2 集会）" prop="placeType">
        <el-select
          v-model="queryParams.placeType"
          placeholder="请选择位置类型（1 地摊，2 集会）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_PLACE_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="时间类型（1 早班，2 中晚，3 晚）" prop="timeType">
        <el-select
          v-model="queryParams.timeType"
          placeholder="请选择时间类型（1 早班，2 中晚，3 晚）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_TIME_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="结算类型（1 日结 2 周结 3 月结 4 特定结算）" prop="clearType">
        <el-select
          v-model="queryParams.clearType"
          placeholder="请选择结算类型（1 日结 2 周结 3 月结 4 特定结算）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_CLEAR_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="委托状态( 0 待发布 1 发布 2 已承接 3已完成)" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择委托状态( 0 待发布 1 发布 2 已承接 3已完成)"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.ENT_ENTRUST_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="街道名称" prop="street">
        <el-input
          v-model="queryParams.street"
          placeholder="请输入街道名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="区id" prop="districtId">
        <el-input
          v-model="queryParams.districtId"
          placeholder="请输入区id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="市id" prop="cityId">
        <el-input
          v-model="queryParams.cityId"
          placeholder="请输入市id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="省id" prop="provinceId">
        <el-input
          v-model="queryParams.provinceId"
          placeholder="请输入省id"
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
          v-hasPermi="['entrust:entrust-item:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['entrust:entrust-item:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list">
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="描述" align="center" prop="description" />
      <el-table-column label="委托类型" align="center" prop="entrustType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ENT_ENTRUST_TYPE" :value="scope.row.entrustType" />
        </template>
      </el-table-column>
      <el-table-column label="位置类型" align="center" prop="placeType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ENT_PLACE_TYPE" :value="scope.row.placeType" />
        </template>
      </el-table-column>
      <el-table-column label="时间类型" align="center" prop="timeType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ENT_TIME_TYPE" :value="scope.row.timeType" />
        </template>
      </el-table-column>
      <el-table-column label="结算类型" align="center" prop="clearType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ENT_CLEAR_TYPE" :value="scope.row.clearType" />
        </template>
      </el-table-column>
      <el-table-column label="性别需求" align="center" prop="genderRequire">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ENT_GENDER_REQUIRE" :value="scope.row.genderRequire" />
        </template>
      </el-table-column>
      <el-table-column
        label="工作结束时间"
        align="center"
        prop="endTime"
        :formatter="dateFormatter"
      />
      <el-table-column label="人数需求" align="center" prop="numberRequire" />
      <el-table-column label="预计收入" align="center" prop="projectedIncome" />
      <el-table-column label="押金" align="center" prop="cashPledge" />
      <el-table-column label="委托状态" align="center" prop="status">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ENT_ENTRUST_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column
        label="工作开始时间"
        align="center"
        prop="startTime"
        :formatter="dateFormatter"
      />
      <el-table-column label="街道名称" align="center" prop="street" />
      <el-table-column label="区id" align="center" prop="districtId" />
      <el-table-column label="市id" align="center" prop="cityId" />
      <el-table-column label="省id" align="center" prop="provinceId" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
      />
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['entrust:entrust-item:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['entrust:entrust-item:delete']"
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
  <entrustItemForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts" name="entrustItem">
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import * as entrustItemApi from '@/api/entrust/entrustItem'
import entrustItemForm from './entrustItemForm.vue'
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  title: null,
  entrustType: null,
  placeType: null,
  timeType: null,
  clearType: null,
  status: null,
  street: null,
  districtId: null,
  cityId: null,
  provinceId: null,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await entrustItemApi.getentrustItemPage(queryParams)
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
    await entrustItemApi.deleteentrustItem(id)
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
    const data = await entrustItemApi.exportentrustItem(queryParams)
    download.excel(data, '委托任务列表.xls')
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
