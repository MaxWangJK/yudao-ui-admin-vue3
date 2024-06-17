<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="100px"
    >
      <!-- <el-form-item label="合同Id" prop="contractId">
        <el-input
          v-model="queryParams.contractId"
          placeholder="请输入合同Id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item label="项目编号" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="项目负责人" prop="projectLeader">
        <el-input
          v-model="queryParams.projectLeader"
          placeholder="请输入项目负责人"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <!-- <el-form-item label="项目负责人ID" prop="projectLeaderId">
        <el-input
          v-model="queryParams.projectLeaderId"
          placeholder="请输入项目负责人ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item label="牵头单位" prop="undertakingUnitName">
        <el-input
          v-model="queryParams.undertakingUnitName"
          placeholder="请输入牵头单位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <!-- <el-form-item label="承担单位ID" prop="undertakingUnitId">
        <el-input
          v-model="queryParams.undertakingUnitId"
          placeholder="请输入承担单位ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
<!--      <el-form-item label="开始时间" prop="beginDate">
        <el-date-picker
          v-model="queryParams.beginDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="结束时间" prop="endDate">
        <el-date-picker
          v-model="queryParams.endDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-240px"
        />
      </el-form-item>-->
      <el-form-item label="验收年度" prop="accYear">
        <el-input
          v-model="queryParams.accYear"
          placeholder="请输入验收年度"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="验收时间" prop="accDate">
        <el-date-picker
          v-model="queryParams.accDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-240px"
        />
      </el-form-item>
      <!-- <el-form-item label="主管部门ID" prop="competentDeptId">
        <el-input
          v-model="queryParams.competentDeptId"
          placeholder="请输入主管部门ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
<!--      <el-form-item label="主管部门" prop="competentDeptName">
        <el-input
          v-model="queryParams.competentDeptName"
          placeholder="请输入主管部门"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>-->
      <!-- <el-form-item label="主管工程师ID" prop="managerId">
        <el-input
          v-model="queryParams.managerId"
          placeholder="请输入主管工程师ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
<!--      <el-form-item label="主管工程师" prop="managerName">
        <el-input
          v-model="queryParams.managerName"
          placeholder="请输入主管工程师"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="维护单位名称" prop="maintenanceUnitName">
        <el-input
          v-model="queryParams.maintenanceUnitName"
          placeholder="请输入维护单位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>-->
      <!-- <el-form-item label="维护单位ID" prop="maintenanceUnitId">
        <el-input
          v-model="queryParams.maintenanceUnitId"
          placeholder="请输入维护单位ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
<!--      <el-form-item label="审核单位名称" prop="reviewUnitName">
        <el-input
          v-model="queryParams.reviewUnitName"
          placeholder="请输入审核单位名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>-->
      <!-- <el-form-item label="审核单位ID" prop="reviewUnitId">
        <el-input
          v-model="queryParams.reviewUnitId"
          placeholder="请输入审核单位ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item label="验收形式" prop="accMode">
        <el-select
          v-model="queryParams.accMode"
          placeholder="请选择验收形式"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ACC_MODE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="验收结果" prop="accResult">
        <el-input
          v-model="queryParams.accResult"
          placeholder="请输入验收结果"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-input
          v-model="queryParams.state"
          placeholder="请输入状态"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button type="primary" plain @click="handleInsert">
          <Icon icon="ep:upload" class="mr-5px" /> 生成验收
        </el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['acceptance:main:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['acceptance:main:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <!-- <el-table-column label="主键Id" align="center" prop="id" />
      <el-table-column label="合同Id" align="center" prop="contractId" /> -->
      <el-table-column label="序号" align="center" type="index"/>
      <el-table-column label="项目编号" align="center" prop="projectCode" width="100" />
      <el-table-column label="项目名称" align="center" prop="projectName" width="240"/>
      <el-table-column label="项目负责人" align="center" prop="projectLeader" width="100"/>
      <!-- <el-table-column label="项目负责人ID" align="center" prop="projectLeaderId" /> -->
      <el-table-column label="牵头单位" align="center" prop="undertakingUnitName" width="200"/>
      <!-- <el-table-column label="承担单位ID" align="center" prop="undertakingUnitId" /> -->
      <el-table-column
        label="开始时间"
        align="center"
        prop="beginDate"
        :formatter="dateFormatter"
        width="180"
      />
      <el-table-column
        label="结束时间"
        align="center"
        prop="endDate"
        :formatter="dateFormatter"
        width="180"
      />
      <el-table-column label="验收年度" align="center" prop="accYear" />
      <el-table-column
        label="验收时间"
        align="center"
        prop="accDate"
        :formatter="dateFormatter"
        width="100"
      />
      <!-- <el-table-column label="主管部门ID" align="center" prop="competentDeptId" /> -->
      <el-table-column label="主管部门" align="center" prop="competentDeptName" width="240"/>
      <!-- <el-table-column label="主管工程师ID" align="center" prop="managerId" /> -->
      <el-table-column label="主管工程师" align="center" prop="managerName" width="240" />
      <el-table-column label="维护单位名称" align="center" prop="maintenanceUnitName" width="240"/>
      <!-- <el-table-column label="维护单位ID" align="center" prop="maintenanceUnitId" /> -->
      <el-table-column label="审核单位名称" align="center" prop="reviewUnitName" width="240"/>
      <!-- <el-table-column label="审核单位ID" align="center" prop="reviewUnitId" /> -->
      <el-table-column label="验收形式" align="center" prop="accMode" width="180">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ACC_MODE" :value="scope.row.accMode" />
        </template>
      </el-table-column>
      <el-table-column label="验收结果" align="center" prop="accResult" width="150"/>
      <el-table-column label="状态" align="center" prop="state" width="100"/>
      <el-table-column label="操作" align="center" fixed="right" width="200">
        <template #default="scope">
          <template v-if="scope.row.state == '1'">
            <el-button link type="primary" @click="openForm('update', scope.row.id)"
              v-hasPermi="['contract:main:update']">
              编辑
            </el-button>
            <el-button link type="danger" @click="handleDelete(scope.row.id)" v-hasPermi="['contract:main:delete']">
              删除
            </el-button>
            <el-button link type="primary" @click="handlePresenting(scope.row.id)">
              提报
            </el-button>
          </template>
          <el-button link type="primary" @click="handleauditContract(scope.row.id)" v-if="scope.row.state == '2'">
            审核
          </el-button>
          <el-button link type="primary" @click="handleRecord(scope.row.id)" v-if="scope.row.state == '2'">
            审核记录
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
  <!-- 导入立项 -->
  <Dialog title="导入立项" v-model="dialogVisible">
    <ContentWrap>
      <el-table v-loading="loading1" :data="list1" :stripe="true" :show-overflow-tooltip="true" highlight-current-row>
        <el-table-column align="center" width="65">
          <template #default="scope">
            <el-checkbox :label="scope.row.id" v-model="currentRowValue" @change="handleCurrentChange(scope.row)">
              &nbsp;
            </el-checkbox>
          </template>
        </el-table-column>
        <el-table-column label="项目名称" align="center" prop="projectName" />
        <el-table-column label="项目负责人" align="center" prop="projectLeader" />
        <el-table-column label="所属技术领域" align="center" prop="technicalField" />
        <el-table-column label="年度" align="center" prop="year" />

      </el-table>
      <Pagination :total="total1" v-model:page="queryParams1.pageNo" v-model:limit="queryParams1.pageSize"
        @pagination="getList1" />
    </ContentWrap>
    <template #footer>
      <el-button :disabled="!currentRow" type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
  <Dialog title="审核" v-model="dialogVisible1">
    <ContentWrap>
      <el-form label-width="80px" :model="formData" class="m-t-8px" :rules="formRules">
        <el-form-item label="" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="1">审核通过</el-radio>
            <el-radio label="0">审核不通过</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审核意见" prop="comment" v-if="formData.status == '0'">
          <el-input type="textarea" v-model="formData.comment" resize="vertical" :autosize="{ minRows: 2, maxRows: 4 }" />
        </el-form-item>
      </el-form>
    </ContentWrap>
    <template #footer>
      <el-button type="primary" @click="submitForm1">确 定</el-button>
      <el-button @click="dialogVisible1 = false">取 消</el-button>
    </template>
  </Dialog>
  <Dialog title="审核记录" v-model="dialogVisible2">
    <ContentWrap>
      <el-timeline>
        <el-timeline-item :timestamp="formatDate(log.createTime)" placement="top" v-for="(log, index) in logList"
          :key="index">
          <el-card>
            <div>{{ log.creatorName }}</div>
            <p>{{ log.comment }}</p>
            <el-tag class="mr-10px" type="danger" v-if="log.status == '0'">审核不通过</el-tag>
            <el-tag class="mr-10px" type="success" v-if="log.status == '1'">审核通过</el-tag>
          </el-card>
        </el-timeline-item>


      </el-timeline>

      <div v-if="logList.length == 0"> 暂无审核记录</div>
    </ContentWrap>

  </Dialog>
  <!-- 表单弹窗：添加/修改 -->
  <MainForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { MainApi, MainVO } from '@/api/acceptance/acceptance'
import MainForm from './MainForm.vue'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
import { formatDate } from '@/utils/formatTime'
/** 验收 列表 */
defineOptions({ name: 'AcceptanceMain' })
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogVisible1 = ref(false) // 弹窗的是否展示
const dialogVisible2 = ref(false) // 弹窗的是否展示
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const loading = ref(true) // 列表的加载中
const loading1 = ref(true) // 列表的加载中
const list = ref<MainVO[]>([]) // 列表的数据
const logList = ref([]) // 弹窗的是否展示
const list1 = ref<MainVO[]>([]) // 导入立项列表的数据
const total = ref(0) // 列表的总页数
const total1 = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  contractId: undefined,
  projectCode: undefined,
  projectName: undefined,
  projectLeader: undefined,
  projectLeaderId: undefined,
  undertakingUnitName: undefined,
  undertakingUnitId: undefined,
  beginDate: [],
  endDate: [],
  accYear: undefined,
  accDate: [],
  competentDeptId: undefined,
  competentDeptName: undefined,
  managerId: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  maintenanceUnitId: undefined,
  reviewUnitName: undefined,
  reviewUnitId: undefined,
  accMode: undefined,
  accResult: undefined,
  state: undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await MainApi.getMainPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}
const formRules = reactive({
  comment: [{ required: true, message: '审核意见不能为空', trigger: 'blur' }],
})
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
// 点击导入立项
const handleInsert = async () => {
  currentRowValue.value = undefined
  dialogVisible.value = true
  getList1()

}
const queryParams1 = reactive({
  pageNo: 1,
  pageSize: 10,
  projectName: undefined,
  projectLeader: undefined,
  projectCode: undefined,
  technicalField: undefined,
  year: undefined,
})
const { wsCache } = useCache()
const user = wsCache.get(CACHE_KEY.USER).user
const formData = ref({
  itemId: undefined,
  moduleId: "5",
  creatorName: user.nickname,
  status: '1',
  comment: '',
})
/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await MainApi.deleteMain(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}
const handlePresenting = async (id: number) => {
  try {
    var par = { id: id }
    await MainApi.presentingAcceptance(par)
    await getList()
  } catch { }
}
//审核
const handleauditContract = async (id: number) => {
  formData.value.itemId = id;
  dialogVisible1.value = true
}
const handleRecord = async (id: number) => {
  dialogVisible2.value = true
  try {
    const data = await MainApi.getAuditList({ id: id })
    logList.value = data

  } finally {
    loading.value = false
  }
}
const getList1 = async () => {
  loading1.value = true
  try {
    const data = await MainApi.getListPage(queryParams1)
    list1.value = data.list
    total1.value = data.total
  } finally {
    loading1.value = false
  }
}
/** 选中行 */
const currentRowValue = ref(undefined) // 选中行的 value
const currentRow = ref(undefined) // 选中行
const handleCurrentChange = (row) => {
  currentRow.value = row.id
}
const submitForm = async () => {
  try {
    await MainApi.generateAcceptance({ id: currentRow.value })
    message.success("提报成功")
  } finally {
    // 关闭弹窗
    currentRow.value = undefined
    currentRowValue.value = undefined
    dialogVisible.value = false
  }
}
const submitForm1 = async () => {
  try {
    await MainApi.auditAcceptance(formData.value as unknown as MainVO)
    message.success("审核成功")
  } finally {
    // 关闭弹窗
    currentRow.value = undefined
    currentRowValue.value = undefined
    dialogVisible.value = false
  }
}
/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await MainApi.exportMain(queryParams)
    download.excel(data, '验收.xls')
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
