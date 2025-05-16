<template>
  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column
        label="填写时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column :label="reportType == 1 ? '今日完成工作' : '本周完成工作'" align="center" prop="workComplate">
        <template #default="scope">
          <div style="display: flex;justify-content: center;">
            <span>
              {{scope.row.workComplate}}
            </span>
            <el-button
              v-if="!type && scope.row.workComplate"
              link
              type="primary"
              @click="handleSelect(scope.row.workComplate)"
            >
              复制
            </el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="reportType == 1 ? '明日工作计划' : '下周工作计划'" align="center" prop="workPlan" />
      <el-table-column label="工作困难及协助" align="center" prop="workAssistance">

        <template #default="scope">
          <div style="display: flex;justify-content: center;">
            <span>
              {{scope.row.workAssistance}}
            </span>
            <el-button
              v-if="!type && scope.row.workAssistance"
              link
              type="primary"
              @click="handleSelect(scope.row.workAssistance)"
            >
              复制
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <!-- <BriefWorkForm ref="formRef" @success="getList" /> -->
</template>

<script setup lang="ts">
import { getIntDictOptions, getBoolDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { BriefWorkApi, BriefWorkVO } from '@/api/task/briefWork'
// import BriefWorkForm from './BriefWorkForm.vue'
import * as UserApi from '@/api/system/user'
import { propTypes } from '@/utils/propTypes'

/** 工作简报 列表 */
defineOptions({ name: 'BriefWork' })
const props = defineProps({
  time: [],
  reportType: propTypes.number.def(undefined),
  type: propTypes.number.def(undefined),
})
const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表

const loading = ref(true) // 列表的加载中
const list = ref<BriefWorkVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  briefType: props.reportType,
  briefCount: undefined,
  briefStartDate: [],
  briefEndDate: [],
  selectCustomer: undefined,
  workComplate: undefined,
  workPlan: undefined,
  workAssistance: undefined,
  workExperience: undefined,
  attachment: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  creator: undefined,
  createTime: [],
  updater: undefined,
  updateTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    queryParams.startDate = props.time[0]
    queryParams.endDate = props.time[1]
    const data = await BriefWorkApi.getBriefWorkTimePage(queryParams)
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
const { push } = useRouter()
const router = useRouter() // 路
//新增
const openFormAdd =  () => {
  push({ name: 'DayReportAdd' })
}

//详情
const openFormDetail = (row: Object) => {
  router.push({ name: 'DayReportDetail', query: { id: row.id} })
}

/** 查看审批 */
const handleProcessDetail = (row) => {
  router.push({ name: 'BpmProcessInstanceDetail', query: { id: row.processInstanceId } })
}

const handleSelect = (val) => {
  navigator.clipboard.writeText(val)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await BriefWorkApi.deleteBriefWork(id)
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
    const data = await BriefWorkApi.exportBriefWork(queryParams)
    download.excel(data, '工作简报.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

const getName = (opt, val, id, name) => {
  const arr = opt.filter(v => v[id] == val)
  return arr.length ? arr[0][name] : ''
}

const getData = (data) => {
  return list.value
}
defineExpose({ getData })

/** 初始化 **/
onMounted(async() => {
  // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
  getList()
})
onActivated(()=>{
  getList()
})
</script>