<template>
  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="唯一主键" align="center" prop="id" />
      <!-- <el-table-column label="项目ID" align="center" prop="projectId" /> -->
      <el-table-column label="姓名" align="center" prop="userId">
         <template #default="scope">
          {{getName(userOptions, scope.row.userId)}}
        </template>
      </el-table-column>
      <el-table-column label="系统占比" align="center" prop="bonusPercentage">
        <template #default="scope">
          {{(scope.row.bonusPercentage * 100).toFixed(2) + '%'}}
        </template>
      </el-table-column>
      <el-table-column label="团队奖金" align="center" prop="bonusAmount" />
      <el-table-column label="所得奖金" align="center" prop="bonusIssueDate" />
      <el-table-column label="操作" align="center" min-width="120px" v-if="!type">
        <template #default="scope">
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['task:project-bonus:delete']"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-row justify="center" class="mt-3" v-if="!type">
      <el-button @click="openForm" round>+ 添加</el-button>
    </el-row>
    <!-- <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['task:project-bonus:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button> -->
    <!-- 分页 -->
    <!-- <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    /> -->
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <ProjectBonusForm ref="formRef" @success="getList" :id="id" :userOptions="userOptions" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { ProjectBonusApi, ProjectBonusVO } from '@/api/task/bonus'
import ProjectBonusForm from './ProjectBonusForm.vue'
import { propTypes } from '@/utils/propTypes'

/** 项目奖金 列表 */
defineOptions({ name: 'ProjectBonus' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const props = defineProps({
  id: propTypes.number.def(undefined),
  type: propTypes.number.def(undefined),
  userOptions: propTypes.object.def([]),
})
const loading = ref(true) // 列表的加载中
const list = ref<ProjectBonusVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 999,
  projectId: undefined,
  userId: undefined,
  bonusPercentage: undefined,
  bonusAmount: undefined,
  bonusIssueDate: [],
  bonusState: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const getList = async () => {
  loading.value = true
  try {
    queryParams.projectId = props.id
    const data = await ProjectBonusApi.getProjectBonusPage(queryParams)
    list.value = data.list
    total.value = data.total
    emit('success', list.value)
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
    await ProjectBonusApi.deleteProjectBonus(id)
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
    const data = await ProjectBonusApi.exportProjectBonus(queryParams)
    download.excel(data, '项目奖金.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

const getName = (opt, val) => {
  const arr = opt.filter(v => v.id == val)
  return arr.length ? arr[0]['nickname'] : ''
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>