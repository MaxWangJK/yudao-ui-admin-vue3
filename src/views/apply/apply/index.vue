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
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="立项年度" prop="year">
        <el-date-picker v-model="queryParams.year" type="year" value-format="YYYY" placeholder="请选择立项年度" clearable class="!w-240px"/>
      </el-form-item>
      <el-form-item label="牵头单位" prop="undertakingUnitName">
        <el-input
          v-model="queryParams.undertakingUnitName"
          placeholder="请输入牵头单位"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="审核状态" prop="state">
        <el-input
          v-model="queryParams.state"
          placeholder="请输入审核状态"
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
          v-hasPermi="['apply:main:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['apply:main:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>

        <el-button
          type="success"
          plain
          @click="generateHZDoc"
          :loading="exportLoading"
          v-hasPermi="['apply:main:generateHZDoc']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出汇总表
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" style="width: 100%"  :show-overflow-tooltip="true">
<!--      <el-table-column label="主键id" align="center" prop="id" v-if="false"/>--><!--      <el-table-column label="主键id" align="center" prop="id" v-if="false"/>-->
      <el-table-column type="selection" width="30"/>
      <el-table-column label="序号" align="center" width="80" type="index"/>
      <el-table-column label="项目名称" align="center" width="200"  prop="projectName" />
      <el-table-column label="立项年度" align="center"  prop="year" />
      <el-table-column label="项目负责人" align="center" width="150" prop="projectLeader" />
      <el-table-column label="牵头单位" align="center" width="200" prop="undertakingUnitName" />
      <el-table-column label="主要完成单位" align="center" width="200"  prop="mainUnits" />
      <el-table-column label="合作单位" align="center" width="200"  prop="coopUnits" />
      <el-table-column label="研发周期(年)" align="center" width="120" prop="developmentCycle" />
      <el-table-column label="总经费(万元)" align="center" width="120" prop="totalFee" />
      <el-table-column label="拨款(万元)" align="center" width="100" prop="applyFee" />
      <el-table-column label="自筹(万元)" align="center" width="100" prop="sefeFee" />
      <el-table-column label="审核状态" align="center" width="120" prop="state" />
      <el-table-column label="操作" width="200" fixed="right" align="center">
        <template #default="scope">
          <template v-if="scope.row.state == '1'">
            <el-button
              link
              type="primary"
              @click="openForm('update', scope.row.id)"
              v-hasPermi="['apply:main:update']"
            >
              编辑
            </el-button>
            <el-button
              link
              type="danger"
              @click="handleDelete(scope.row.id)"
              v-hasPermi="['apply:main:delete']"
            >
              删除
            </el-button>
            <el-button link type="primary" v-hasPermi="['apply:main:presentingApply']" @click="handlePresenting(scope.row.id)" >
              提报
            </el-button>
          </template>
          <el-button
            link
            type="primary"
            @click="generateDoc(scope.row.id,scope.row.projectName)"
            v-hasPermi="['apply:main:update']"
          >
            成文
          </el-button>
          <el-button link type="primary" v-hasPermi="['apply:main:auditApply']" @click="handleauditApply(scope.row.id)" v-if="scope.row.state == '2'">
            审核
          </el-button>
          <el-button link type="primary" v-hasPermi="['apply:main:getAuditList']"  @click="handleRecord(scope.row.id)" v-if="scope.row.state == '2'">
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
import download from '@/utils/download'
import { MainApi, MainVO } from '@/api/apply/apply'
import MainForm from './MainForm.vue'
import {formatDate} from "@/utils/formatTime";
import {CACHE_KEY, useCache} from "@/hooks/web/useCache";

/** 立项 列表 */
defineOptions({ name: 'ApplyMain' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const dialogVisible1 = ref(false) // 弹窗的是否展示
const dialogVisible2 = ref(false) // 弹窗的是否展示
const loading = ref(true) // 列表的加载中
const logList = ref([]) // 弹窗的是否展示
const list = ref<MainVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  projectName: undefined,
  year: undefined,
  undertakingUnitName: undefined,
  state: undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

const { wsCache } = useCache()
const user = wsCache.get(CACHE_KEY.USER).user
const formData = ref({
  itemId: undefined,
  moduleId: "2",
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

/**提报*/
const handlePresenting = async (id: number) => {
  try {
    var par = { id: id }
    await MainApi.presentingContract(par)
    await getList()
  } catch { }
}
/**审核*/
const handleauditApply = async (id: number) => {
  formData.value.itemId = id;
  dialogVisible1.value = true
}
/**审核记录*/
const handleRecord = async (id: number) => {
  dialogVisible2.value = true
  try {
    const data = await MainApi.getAuditList({ id: id })
    logList.value = data

  } finally {
    loading.value = false
  }
}
/** 成文按钮操作 */
const generateDoc = async (id: number,projectName:string) =>{
  //todo
  try{
    // 发起导出
    // exportLoading.value = true
    const filename = projectName +'.docx'
    const data = await MainApi.generateDoc(id)
    download.word(data, filename)
  } catch {
  } finally {
    // exportLoading.value = false
  }
}

/** 汇总表成文按钮操作 */
const generateHZDoc = async () =>{
  //todo
  try{
    // 发起导出
    // exportLoading.value = true
    const filename =  new Date().getTime()+'汇总表.docx'
    const data = await MainApi.generateHZDoc()
    download.word(data, filename)
  } catch {
  } finally {
    // exportLoading.value = false
  }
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
    download.excel(data, '立项.xls')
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
