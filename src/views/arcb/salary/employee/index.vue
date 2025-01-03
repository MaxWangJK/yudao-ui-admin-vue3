<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="109px"
    >
      <el-form-item label="身份证号" prop="idNo">
        <el-input
          v-model="queryParams.idNo"
          placeholder="请输入身份证号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="工号" prop="empNo">
        <el-input
          v-model="queryParams.empNo"
          placeholder="请输入工号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="岗位" prop="station">
        <el-select v-model="queryParams.station" placeholder="请选择岗位" style="width: 240px">
          <el-option-group
            v-for="group in stationOptions"
            :key="group.label"
            :label="group.label"
          >
            <el-option
              v-for="item in group.options"
              :key="item.value"
              :value="item.value"
            >
              <span class="custom-option">
                <span class="label">{{ item.label }}({{ getSequenceLabel(item.key) }})</span>
                <span class="according-to-qls">比照区联社: {{ item.accordingToQls }}</span>
              </span>
            </el-option>
          </el-option-group>
        </el-select>
      </el-form-item>
      <el-form-item label="所属机构" prop="orgNo">
        <el-input
          v-model="queryParams.orgNo"
          placeholder="请输入所属机构"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="参加工作时间" prop="workTime">
        <el-date-picker
          v-model="queryParams.workTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="员工状态" prop="empStatus">
        <el-select
          v-model="queryParams.empStatus"
          placeholder="请选择员工状态"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.ARCB_EMP_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-row :gutter="10">
        <el-col :span="16">
          <el-form-item>
            <el-button @click="handleQuery">
              <Icon icon="ep:search" class="mr-5px"/>
              搜索
            </el-button>
            <el-button @click="resetQuery">
              <Icon icon="ep:refresh" class="mr-5px"/>
              重置
            </el-button>
            <el-button
              type="primary"
              plain
              @click="openForm('create')"
              v-hasPermi="['salary:employee:create']"
            >
              <Icon icon="ep:plus" class="mr-5px"/>
              新增
            </el-button>
            <el-button
              type="warning"
              plain
              @click="handleImport"
              v-hasPermi="['salary:employee:import']"
            >
              <Icon icon="ep:upload"/>
              导入
            </el-button>
            <el-button
              type="success"
              plain
              @click="handleExport"
              :loading="exportLoading"
              v-hasPermi="['salary:employee:export']"
            >
              <Icon icon="ep:download" class="mr-5px"/>
              导出
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <!--      <el-table-column label="唯一标识符" align="center" prop="id" />-->
      <el-table-column label="姓名" align="center" prop="empName"/>
      <el-table-column label="身份证号" align="center" prop="idNo"/>
      <el-table-column label="工号" align="center" prop="empNo"/>
      <el-table-column label="岗位" align="center" prop="station">
        <template #default="scope">
          <el-tag
            v-for="item in stationOptions
              .flatMap(group => group.options)
              .filter(option => option.value === scope.row.station)"
            :key="item.value"
            :type="item.value === scope.row.station ? 'primary' : 'info'"
          >
            {{ item.label }}({{ getSequenceLabel(item.key) }})(比照区联社:{{item.accordingToQls}})
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="银行卡号" align="center" prop="bankNo"/>
      <el-table-column label="所属机构" align="center" prop="orgNo"/>
      <el-table-column label="企业年金帐号" align="center" prop="annuityNo"/>
      <el-table-column label="社保账号" align="center" prop="socialSecurityNo"/>
      <el-table-column label="养老金帐号" align="center" prop="pensionNo"/>
      <el-table-column label="住房公积金账号" align="center" prop="housingFundNo"/>
      <el-table-column label="参加工作时间" align="center" prop="workTime"
                       :formatter="dateFormatter2"/>
      <el-table-column label="员工状态" align="center" prop="empStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.ARCB_EMP_STATUS" :value="scope.row.empStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['salary:employee:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['salary:employee:delete']"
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
  <EmployeeForm ref="formRef" @success="getList"/>
  <!-- 用户导入对话框 -->
  <EmpImportForm ref="importFormRef" @success="getList"/>
</template>

<script setup lang="ts">
import {getStrDictOptions, DICT_TYPE} from '@/utils/dict'
import download from '@/utils/download'
import {EmployeeApi, EmployeeVO} from '@/api/arcb/salary/employee'
import EmployeeForm from './EmployeeForm.vue'
import EmpImportForm from './EmployeeImportForm.vue'
import {StationApi, StationVO} from "@/api/arcb/salary/station";
import {dateFormatter2} from "@/utils/formatTime";

/** 员工花名册 列表 */
defineOptions({name: 'Employee'})

const message = useMessage() // 消息弹窗
const {t} = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<EmployeeVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  empName: undefined,
  idNo: undefined,
  empNo: undefined,
  station: undefined,
  bankNo: undefined,
  orgNo: undefined,
  annuityNo: undefined,
  socialSecurityNo: undefined,
  pensionNo: undefined,
  housingFundNo: undefined,
  workTime: [],
  empStatus: undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
let stationOptions = ref([])

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await EmployeeApi.getEmployeePage(queryParams)
    console.log(data)
    await getStationOptions()
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

// const getStationOptions = async () => {
//   stationOptions.value = (await StationApi.getStationPage({
//     pageNo: 1,
//     pageSize: 100
//   })).list.map((item: StationVO) => {
//     return {
//       label: item.stationName,
//       value: item.stationCode
//     }
//   })
// }

const getStationOptions = async () => {
  const response = await StationApi.getStationPage({
    pageNo: 1,
    pageSize: 100
  });
  const stationList = response.list;

  const groupedStations = stationList.reduce((acc, item: StationVO) => {
    const group = item.channelHierarchy;
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push({
      label: item.stationName,
      value: item.stationCode,
      key: item.professionalSequence,
      accordingToQls: item.accordingToQls
    });
    return acc;
  }, {} as Record<string, { label: string, value: string, key: string, accordingToQls: string }[]>);

  stationOptions.value = Object.keys(groupedStations).map(group => ({
    label: `通道层级: ${group}`,
    options: groupedStations[group].map(option => ({
      ...option,
      key: option.key,
      accordingToQls: option.accordingToQls
    }))
  }));
}

/** 根据 professionalSequence 获取序列标签 */
const getSequenceLabel = (sequence: string): string => {
  switch (sequence) {
    case '0':
      return '管理序列';
    case '1':
      return '专业序列';
    case '2':
      return '非领导职务';
    default:
      return '未知序列';
  }
}
// const getSequenceLabel = (sequence: string): string => {
//   const dictOptions = getStrDictOptions(DICT_TYPE.ARCB_POSITION_CATEGORY);
//   const dictOption = dictOptions.find(option => option.value === sequence);
//   return dictOption ? dictOption.label : '未知序列';
// }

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

const importFormRef = ref()
const handleImport = () => {
  importFormRef.value.open()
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
    await EmployeeApi.deleteEmployee(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {
  }
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await EmployeeApi.exportEmployee(queryParams)
    download.excel(data, '员工花名册.xls')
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
<style scoped>.custom-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.label {
  white-space: normal;
  word-break: break-all;
  flex: 1;
}

.according-to-qls {
  margin-left: auto;
  text-align: right;
}
</style>