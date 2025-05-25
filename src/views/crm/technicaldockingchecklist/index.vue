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
      <el-form-item label="平台名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入平台名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="对接模式" prop="dockingMode">
        <el-select
          v-model="queryParams.dockingMode"
          placeholder="请选择对接模式"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.DOCKING_MODE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
          v-hasPermi="['crm:technical-docking-checklist:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
<!--        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['crm:technical-docking-checklist:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>-->
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" align="center" prop="id" fixed="left"/>
      <el-table-column label="平台名称" align="center" prop="name" width="150" fixed="left" />
      <el-table-column label="对接模式" align="center" prop="dockingMode" width="100">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.DOCKING_MODE" :value="scope.row.dockingMode" />
        </template>
      </el-table-column>
      <el-table-column label="技术对接人力（人天）" align="center" prop="dockingHours" width="180"/>
      <el-table-column label="单点登录" align="center" prop="singleSignOn" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYNCHRONIZATION_STATUS" :value="scope.row.singleSignOn" />
        </template>
      </el-table-column>
      <el-table-column label="架构同步" align="center" prop="architectureSynchronization" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYNCHRONIZATION_STATUS" :value="scope.row.architectureSynchronization" />
        </template>
      </el-table-column>
      <el-table-column label="出差单同步" align="center" prop="businessTripSynchronization" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYNCHRONIZATION_STATUS" :value="scope.row.businessTripSynchronization" />
        </template>
      </el-table-column>
      <el-table-column label="订单同步" align="center" prop="orderSynchronization" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYNCHRONIZATION_STATUS" :value="scope.row.orderSynchronization" />
        </template>
      </el-table-column>
      <el-table-column label="账单同步" align="center" prop="billSynchronization" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYNCHRONIZATION_STATUS" :value="scope.row.billSynchronization" />
        </template>
      </el-table-column>
      <el-table-column label="审批/消息同步" align="center" prop="approvalMessageSynchronization" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYNCHRONIZATION_STATUS" :value="scope.row.approvalMessageSynchronization" />
        </template>
      </el-table-column>
      <el-table-column label="对接产品类型" align="center" prop="dockingProductSynchronization" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.MATCHING_PRODUCT_TYPES" :value="scope.row.dockingProductSynchronization" />
        </template>
      </el-table-column>
      <el-table-column label="进度" align="center" prop="progress" width="120">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PROGRESS" :value="scope.row.progress" />
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="notes" width="120"/>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" fixed="right"  min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:technical-docking-checklist:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['crm:technical-docking-checklist:delete']"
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
  <TechnicalDockingChecklistForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { TechnicalDockingChecklistApi, TechnicalDockingChecklistVO } from '@/api/crm/technicaldockingchecklist'
import TechnicalDockingChecklistForm from './TechnicalDockingChecklistForm.vue'

/** 技术对接清单 列表 */
defineOptions({ name: 'TechnicalDockingChecklist' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<TechnicalDockingChecklistVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  name: undefined,
  dockingMode: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await TechnicalDockingChecklistApi.getTechnicalDockingChecklistPage(queryParams)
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
    await TechnicalDockingChecklistApi.deleteTechnicalDockingChecklist(id)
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
    const data = await TechnicalDockingChecklistApi.exportTechnicalDockingChecklist(queryParams)
    download.excel(data, '技术对接清单.xls')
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
