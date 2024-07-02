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
      <el-form-item label="合同编号" prop="contractCode">
        <el-input
          v-model="queryParams.contractCode"
          placeholder="请输入合同编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="专利名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入专利名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="专利号" prop="number">
        <el-input
          v-model="queryParams.number"
          placeholder="请输入专利号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>


      <el-form-item label="专利类型" prop="patentType">
        <el-select
          v-model="queryParams.patentType"
          placeholder="请选择专利类型）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.PATENT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="法律状态" prop="legalStatus">
        <el-select
          v-model="queryParams.legalStatus"
          placeholder="请选择法律状态"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.LEGAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['patents:main:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['patents:main:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column type="selection" width="30"/>
      <el-table-column label="序号" align="center" width="80" type="index"/>
      <el-table-column label="专利号" align="center" prop="number" width="150" />
      <el-table-column label="专利名称" align="center" prop="name" width="240"/>
      <el-table-column label="关联项目编号" align="center" prop="contractCode" width="150" />
      <el-table-column label="关联项目名称" align="center" prop="projectName" width="200" />
      <el-table-column label="专利权人" align="center" prop="patenteeName" width="180"/>
      <el-table-column label="公开日" align="center" prop="publicationDate" width="150"/>
      <el-table-column label="授权日" align="center" prop="grantDate" width="150"/>
      <el-table-column label="专利类型" align="center" prop="patentType" width="150">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.PATENT_TYPE" :value="scope.row.patentType" />
        </template>
      </el-table-column>
      <el-table-column label="相关技术领域" align="center" prop="relatedTechArea" width="150" />
      <el-table-column label="法律状态" align="center" prop="legalStatus" width="150">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.LEGAL_STATUS" :value="scope.row.legalStatus" />
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="状态" align="center" prop="state" width="150">
        <template #default="scope">
          {{ stateMap[scope.row.state] }}
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" fixed="right" width="280">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['patents:main:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['patents:main:delete']"
          >
            删除
          </el-button>
          <el-button
            link
            type="primary"
            @click="generateDoc(scope.row.id,scope.row.name)"
            v-hasPermi="['patents:main:generateDoc']"
          >
            成文
          </el-button>
          <el-button 
            link 
            type="primary" 
            @click="handlePresenting(scope.row.id)" 
            v-if="scope.row.state == '1' || scope.row.state == '3'"
            v-hasPermi="['patents:main:present']"
          >
              提报
          </el-button>
          <el-button 
            link 
            type="primary" 
            @click="handleauditPatent(scope.row.id)" 
            v-if="scope.row.state == '2'"
            v-hasPermi="['patents:main:audit']"
          >
            审核
          </el-button>
          <el-button link type="primary" @click="handleRecord(scope.row.id)" 
            v-if="scope.row.state == '2' || scope.row.state == '3' || scope.row.state == '4'">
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
import { MainApi, MainVO } from '@/api/patents/patents'
import MainForm from './MainForm.vue'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
import { formatDate } from '@/utils/formatTime'

/** 专利信息 列表 */
defineOptions({ name: 'PatentsMain' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<MainVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  contractCode: undefined,
  name: undefined,
  number: undefined,
  filingDate: [],
  publicationDate: [],
  grantDate: [],
  patentType: undefined,
  legalStatus: undefined,
  createTime: [],
})
const stateMap = {
    "1": "新建",
    "2": "审核中",
    "3": "审核驳回",
    "4": "审核完成"
};
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const dialogVisible1 = ref(false) // 弹窗的是否展示
const dialogVisible2 = ref(false) // 弹窗的是否展示
const logList = ref([]) // 弹窗的是否展示

const { wsCache } = useCache()
const user = wsCache.get(CACHE_KEY.USER).user
const formData = ref({
  itemId: undefined,
  moduleId: "7",
  creatorName: user.nickname,
  status: '1',
  comment: '',
})
const formRules = reactive({
  comment: [{ required: true, message: '审核意见不能为空', trigger: 'blur' }],
})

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
    await MainApi.deleteMain(id)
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
    const data = await MainApi.exportMain(queryParams)
    download.excel(data, '专利信息.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

//提报
const handlePresenting = async (id: number) => {
  try {
    var par = { id: id }
    await MainApi.presentingPatent(par)
    await getList()
  } catch { }
}

//审核
const handleauditPatent = async (id: number) => {
  formData.value.itemId = id;
  formData.value.comment = ''
  dialogVisible1.value = true
}

//审核记录
const handleRecord = async (id: number) => {
  dialogVisible2.value = true
  try {
    const data = await MainApi.getAuditList({ id: id })
    logList.value = data

  } finally {
    loading.value = false
  }
}

const submitForm1 = async () => {
  try {
    await MainApi.auditPatent(formData.value as unknown as MainVO)
    message.success("审核成功")
    await getList()
  } finally {
    // 关闭弹窗
    //currentRow.value = undefined
    //currentRowValue.value = undefined
    dialogVisible1.value = false
  }
}

const generateDoc = async (id: number,name:string) =>{
  //todo
  try{
    // 发起导出
    // exportLoading.value = true
    const filename = name +'.docx'
    const data = await MainApi.generateDoc(id)
    download.word(data, filename)
  } catch {
  } finally {
    // exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
