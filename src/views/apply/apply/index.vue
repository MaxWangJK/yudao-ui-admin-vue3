<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form class="-mb-15px" :model="queryParams" ref="queryFormRef" :inline="true" label-width="100px">
      <el-form-item label="编号" prop="number">
        <el-input v-model="queryParams.number" placeholder="请输入编号" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入项目名称" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="所属技术领域" prop="technicalField">
        <el-input v-model="queryParams.technicalField" placeholder="请输入所属技术领域" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="年度" prop="year">
        <el-input v-model="queryParams.year" placeholder="请输入年度" clearable @keyup.enter="handleQuery" class="!w-240px" />
      </el-form-item>
      <el-form-item label="负责人姓名" prop="director">
        <el-input v-model="queryParams.director" placeholder="请输入负责人姓名" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="主管部门" prop="competentDeptName">
        <el-input v-model="queryParams.competentDeptName" placeholder="请输入主管部门" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="主管工程师" prop="managerName">
        <el-input v-model="queryParams.managerName" placeholder="请输入主管工程师" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="维护单位名称" prop="maintenanceUnitName">
        <el-input v-model="queryParams.maintenanceUnitName" placeholder="请输入维护单位名称" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="承担单位名称" prop="undertakingUnitName">
        <el-input v-model="queryParams.undertakingUnitName" placeholder="请输入承担单位名称" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="审核单位名称" prop="reviewUnitName">
        <el-input v-model="queryParams.reviewUnitName" placeholder="请输入审核单位名称" clearable @keyup.enter="handleQuery"
          class="!w-240px" />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-input v-model="queryParams.state" placeholder="请输入状态" clearable @keyup.enter="handleQuery" class="!w-240px" />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery">
          <Icon icon="ep:search" class="mr-5px" /> 搜索
        </el-button>
        <el-button @click="resetQuery">
          <Icon icon="ep:refresh" class="mr-5px" /> 重置
        </el-button>
        <el-button type="primary" plain @click="openForm('create')" v-hasPermi="['apply:main:create']">
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button type="success" plain @click="handleExport" :loading="exportLoading" v-hasPermi="['apply:main:export']">
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column type="selection" width="55" />
      <el-table-column label="编号" align="center" prop="number" />
      <el-table-column label="项目名称" align="center" prop="name"  width="200"/>
      <el-table-column label="所属技术领域" align="center" prop="technicalField"  width="200"/>
      <el-table-column label="年度" align="center" prop="year" />
      <el-table-column label="负责人姓名" align="center" prop="director"  width="200"/>
      <el-table-column label="电话" align="center" prop="phoneNo"  width="200"/>
      <el-table-column label="主管部门" align="center" prop="competentDeptName" />
      <el-table-column label="主管工程师" align="center" prop="managerName"  width="200"/>
      <el-table-column label="维护单位名称" align="center" prop="maintenanceUnitName"  width="200"/>
      <el-table-column label="承担单位名称" align="center" prop="undertakingUnitName"  width="200"/>
      <el-table-column label="审核单位名称" align="center" prop="reviewUnitName"  width="200"/>
      <el-table-column label="状态" align="center" prop="state" />
      <el-table-column label="操作" align="center" fixed="right" width="300">
        <template #default="scope">
          <el-button link type="primary" @click="openForm('update', scope.row.id)" v-hasPermi="['apply:main:update']">
            编辑
          </el-button>
          <el-button link type="primary" @click="handleAduit(scope.row.id)" >
            审核
          </el-button>
          <el-button link type="primary" @click="aduitRecord(scope.row.id)" >
            审核记录
          </el-button>
          <el-button link type="danger" @click="handleDelete(scope.row.id)" v-hasPermi="['apply:main:delete']">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination :total="total" v-model:page="queryParams.pageNo" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <MainForm ref="formRef" @success="getList" />
  <!-- 审核意见 -->
  <el-dialog title="审核" v-model="Visible" width="600px" append-to-body destroy-on-close>
    <el-form :model="listenerFieldForm" size="small" label-width="96px" ref="listenerFieldFormRef" style="height: 136px">
      <el-form-item label="审核意见：" prop="comment" :rules="{ required: true, trigger: ['blur', 'change'] }">
        <el-input v-model="listenerFieldForm.comment" clearable type="textarea" :rows="6" />
      </el-form-item>
      <el-form-item label="审核状态：">
              <el-radio-group v-model="listenerFieldForm.status">
                <el-radio-button label="1">通过</el-radio-button>
                <el-radio-button label="0">不通过</el-radio-button>
              </el-radio-group>
            </el-form-item>
    </el-form>
    <template #footer>
      <el-button size="small" @click="Visible = false">取 消</el-button>
      <el-button size="small" type="primary" @click="saveListenerFiled">确 定</el-button>
    </template>
  </el-dialog>
  <!-- 审核记录 -->
  <el-dialog title="审核记录" v-model="Visible1" width="600px" append-to-body destroy-on-close>
    <el-timeline style="max-width: 600px">
    <el-timeline-item :timestamp="item.createTime" placement="top" v-for="(item,index) in listRecord" :key="index">
      <el-card>
        <div class="flex items-center justify-between ">
          <h4>{{item.creatorName}}</h4>
          <span style="color:#409eff" v-if="item.status==1">通过</span>
          <span v-else style="color: #f00000">不通过</span>
        </div>
        <p>{{item.comment}}</p>
      </el-card>
    </el-timeline-item>
     
  </el-timeline>
  </el-dialog>
</template>

<script setup lang="ts">
import download from '@/utils/download'
import { MainApi, MainVO } from '@/api/apply/apply'
import MainForm from './MainForm.vue'

/** 立项申请主 列表 */
defineOptions({ name: 'ApplyMain' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const Visible = ref(false) // 监听器 显示状态
const Visible1 = ref(false) // 监听器 显示状态
const listenerFieldForm = ref<any>({}) // 监听器 注入字段 详情表单
const loading = ref(true) // 列表的加载中
const list = ref<MainVO[]>([]) // 列表的数据
 const listRecord = ref([]) // 审核列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  number: undefined,
  name: undefined,
  technicalField: undefined,
  year: undefined,
  director: undefined,
  competentDeptName: undefined,
  managerName: undefined,
  maintenanceUnitName: undefined,
  undertakingUnitName: undefined,
  reviewUnitName: undefined,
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
  } catch { }
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await MainApi.exportMain(queryParams)
    download.excel(data, '立项申请主.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}
const listenerFieldFormRef = ref()
//审核
const listid = ref()
const handleAduit = (id?: number) => {
   listid.value = id
   Visible.value = true
}
// 保存监听器注入字段
const saveListenerFiled = async () => {

  let validateStatus = await listenerFieldFormRef.value.validate()
  if (!validateStatus) return // 验证不通过直接返回
  try {
    var param ={
      itemId: listid.value,
      status:listenerFieldForm.value.status,  
      comment:listenerFieldForm.value.comment
    }
    await MainApi.saveRecordList(param)
    Visible.value = false
  } finally {
    
  }
}
//审核记录
const aduitRecord = async (id?: number) => {
  try {
    const data = await MainApi.getRecordList(id)
    listRecord.value = data
     Visible1.value = true
     
  } finally {
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
<style>
.el-timeline-item__content .el-card__body{
  padding:10px;
}
.el-timeline-item__content .el-card__body h4{
  line-height: 30px;
  margin: 0;
  padding:0
}
</style>
