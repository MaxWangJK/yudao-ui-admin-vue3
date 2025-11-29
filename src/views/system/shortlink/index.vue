<template>
  <ContentWrap>
    <!-- 搜索 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="100px"
    >
      <el-form-item label="原始链接" prop="originalUrl">
        <el-input
          v-model="queryParams.originalUrl"
          placeholder="请输入原始链接"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="短链码" prop="shortCode">
        <el-input
          v-model="queryParams.shortCode"
          placeholder="请输入短链码"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择状态"
          clearable
          class="!w-240px"
        >
          <el-option :label="'开启'" :value="true" />
          <el-option :label="'关闭'" :value="false" />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="datetimerange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" />搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" />重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['system:short-link:create']"
        >
          <Icon icon="ep:plus" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['system:short-link:export']"
        >
          <Icon icon="ep:download" />导出
        </el-button>
        <el-button
          type="info"
          plain
          @click="handleBatchCreate"
          v-hasPermi="['system:short-link:create']"
        >
          <Icon icon="ep:plus" />批量生成
        </el-button>
        <el-button
          type="info"
          plain
          @click="goStatistics"
          v-hasPermi="['system:short-link:query']"
        >
          <Icon icon="ep:data-analysis" />统计
        </el-button>
        <el-button
          type="warning"
          plain
          @click="handleUpdateDomain"
          v-hasPermi="['system:short-link:update']"
        >
          <Icon icon="ep:edit" />修改主域名
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" @selection-change="handleSelectionChange" stripe>
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column label="编号" align="center" prop="id" min-width="80" />
      <el-table-column label="短链码" align="center" prop="shortCode" min-width="120" show-overflow-tooltip>
        <template #default="scope">
          <el-link type="primary" @click="copyShortUrl(scope.row)">
            {{ scope.row.shortCode }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="短链接" align="center" prop="shortUrl" min-width="200" show-overflow-tooltip>
        <template #default="scope">
          <el-link type="primary" :href="scope.row.domain + '/' + scope.row.shortCode" target="_blank">
            {{ scope.row.domain + '/' + scope.row.shortCode }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="原始链接" align="center" prop="originalUrl" min-width="250" show-overflow-tooltip>
        <template #default="scope">
          <el-link type="info" :href="scope.row.originalUrl" target="_blank">
            {{ scope.row.originalUrl }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="标题" align="center" prop="title" min-width="120" show-overflow-tooltip />
      <el-table-column label="描述" align="center" prop="description" min-width="150" show-overflow-tooltip />
      <el-table-column label="点击次数" align="center" prop="clickCount" min-width="100">
        <template #default="scope">
          <el-tag type="success">{{ scope.row.clickCount || 0 }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status" min-width="80">
        <template #default="scope">
          <el-tag :type="scope.row.status ? 'success' : 'info'">{{ scope.row.status ? '开启' : '关闭' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="过期时间" align="center" prop="expireTime" min-width="140" show-overflow-tooltip>
        <template #default="scope">
          <span v-if="scope.row.expireTime">{{ formatDate(scope.row.expireTime) }}</span>
          <el-tag v-else type="info">永久有效</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        min-width="160"
        show-overflow-tooltip
        :formatter="dateFormatter"
      />
      <el-table-column label="操作" align="center" min-width="240" fixed="right">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['system:short-link:update']"
            size="small"
          >
            编辑
          </el-button>
          <el-button
            link
            type="info"
            @click="handleAccessLog(scope.row)"
            v-hasPermi="['system:short-link:query']"
            size="small"
          >
            访问日志
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['system:short-link:delete']"
            size="small"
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
  <ShortLinkForm ref="formRef" @success="getList" />

  <!-- 批量生成弹窗 -->
  <BatchCreateDialog ref="batchCreateRef" @success="getList" />


  <!-- 访问日志弹窗 -->
  <AccessLogDialog ref="accessLogRef" />
  <DomainDialog ref="domainDialogRef" @success="onDomainUpdated" />
</template>

<script setup lang="ts">
import { dateFormatter, formatDate } from '@/utils/formatTime'
// 状态过滤使用布尔值 true/false
import { ElMessage, ElMessageBox } from 'element-plus'
import * as ShortLinkApi from '@/api/system/shortlink'
import ShortLinkForm from './ShortLinkForm.vue'
import BatchCreateDialog from './BatchCreateDialog.vue'
import AccessLogDialog from './AccessLogDialog.vue'
import DomainDialog from './DomainDialog.vue'
import { useRouter } from 'vue-router'

defineOptions({ name: 'SystemShortLink' })

const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  originalUrl: undefined,
  shortCode: undefined,
  title: undefined,
  status: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const selectedRows = ref([]) // 选中的行

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const params: any = { ...queryParams }
    if (typeof params.status === 'boolean') {
      params.status = params.status ? 1 : 0
    }
    const data = await ShortLinkApi.getShortLinkPage(params)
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
    await ElMessageBox.confirm('是否确认删除短链编号为"' + id + '"的数据项？')
    // 发起删除
    await ShortLinkApi.deleteShortLink(id)
    ElMessage.success('删除成功')
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await ElMessageBox.confirm('是否确认导出所有短链数据项？')
    // 发起导出
    exportLoading.value = true
    const data = await ShortLinkApi.exportShortLink(queryParams)
    download.excel(data, '短链.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 批量生成操作 */
const batchCreateRef = ref()
const handleBatchCreate = () => {
  batchCreateRef.value.open()
}


/** 访问日志操作 */
const accessLogRef = ref()
const handleAccessLog = (row: any) => {
  accessLogRef.value.open(row.shortCode)
}

const domainDialogRef = ref()
const handleUpdateDomain = () => {
  domainDialogRef.value.open()
}
const onDomainUpdated = () => {
  ElMessage.success('主域名更新成功')
}

const router = useRouter()
const goStatistics = () => {
  router.push('/system/shortlink/statistics')
}

/** 复制短链接 */
const copyShortUrl = async (row: any) => {
  try {
    const shortUrl = row.domain + '/' + row.shortCode
    await navigator.clipboard.writeText(shortUrl)
    ElMessage.success('短链接已复制到剪贴板')
  } catch {
    ElMessage.error('复制失败，请手动复制')
  }
}

/** 选择行操作 */
const handleSelectionChange = (selection: any[]) => {
  selectedRows.value = selection
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
