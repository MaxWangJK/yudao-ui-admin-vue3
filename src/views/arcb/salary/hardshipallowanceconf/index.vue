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
      <el-form-item label="岗位名称" prop="stationName">
        <el-select v-model="queryParams.stationName" placeholder="请选择岗位" style="width: 240px">
          <el-option-group
            v-for="group in stationOptions"
            :key="group.label"
            :label="group.label"
          >
            <el-option
              v-for="item in group.options"
              :key="item.value"
              :value="item.value"
              :label="`${item.label} (${getSequenceLabel(item.key)})`"
            >
              <span class="custom-option">
                <span class="label">{{ item.label }}({{ getSequenceLabel(item.key) }})</span>
                <span class="according-to-qls">比照区联社: {{ item.accordingToQls }}</span>
              </span>
            </el-option>
          </el-option-group>
        </el-select>
      </el-form-item>
      <el-form-item label="补贴金额" prop="subsidyAmount">
        <el-input
          v-model="queryParams.subsidyAmount"
          placeholder="请输入补贴金额"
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
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['salary:hardship-allowance-conf:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['salary:hardship-allowance-conf:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
<!--      <el-table-column label="序号" align="center" prop="id" />-->
      <el-table-column label="岗位名称" align="center" prop="stationName" >
        <template #default="scope">
          <el-tag
            v-for="item in stationOptions
              .flatMap(group => group.options)
              .filter(option => option.value === scope.row.stationName)"
            :key="item.value"
            :type="item.value === scope.row.stationName ? 'primary' : 'info'"
          >
            {{ item.label }}({{ getSequenceLabel(item.key) }})(比照区联社:{{item.accordingToQls}})
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="补贴金额" align="center" prop="subsidyAmount" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['salary:hardship-allowance-conf:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['salary:hardship-allowance-conf:delete']"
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
  <HardshipAllowanceConfForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { HardshipAllowanceConfApi, HardshipAllowanceConfVO } from '@/api/arcb/salary/hardshipallowanceconf'
import HardshipAllowanceConfForm from './HardshipAllowanceConfForm.vue'
import {DICT_TYPE, getStrDictOptions} from "@/utils/dict";
import {StationApi, StationVO} from "@/api/arcb/salary/station";

/** 艰苦补贴配置 列表 */
defineOptions({ name: 'HardshipAllowanceConf' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<HardshipAllowanceConfVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  stationName: undefined,
  subsidyAmount: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
let stationOptions = ref([])

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await HardshipAllowanceConfApi.getHardshipAllowanceConfPage(queryParams)
    await getStationOptions()
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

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

const getSequenceLabel = (sequence: string): string => {
  const dictOptions = getStrDictOptions(DICT_TYPE.ARCB_POSITION_CATEGORY);
  const dictOption = dictOptions.find(option => option.value === sequence);
  return dictOption ? dictOption.label : '未知序列';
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
    await HardshipAllowanceConfApi.deleteHardshipAllowanceConf(id)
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
    const data = await HardshipAllowanceConfApi.exportHardshipAllowanceConf(queryParams)
    download.excel(data, '艰苦补贴配置.xlsx')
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