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
      <el-form-item label="预约时间" prop="reservationDate">
        <el-date-picker
          v-model="queryParams.reservationDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="实验室名称" prop="labName">
        <el-input
          v-model="queryParams.labName"
          placeholder="请输入实验室名称"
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
          v-hasPermi="['publicLab::create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 预约
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['publicLab::export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="序号" align="center" width="80" type="index"/>
      <el-table-column label="实验室名称" align="center" prop="labName" width="200">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.LAB_NAME" :value="scope.row.labName" />
        </template>
      </el-table-column>
      <el-table-column label="实验设备" align="center" prop="equipment" width="200">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.EQUIPMENT" :value="scope.row.equipment" />
        </template>
      </el-table-column>
      <el-table-column label="预约开始时间" align="center" prop="reservationDate" width="180" />
      <el-table-column
        label="预约结束时间"
        align="center"
        prop="reservationTime"
        width="180"
      />
      <el-table-column label="用户姓名" align="center" prop="userName" width="150" />
      <el-table-column label="用户联系方式" align="center" prop="userContact" width="150" />
      <el-table-column label="单位名称" align="center" prop="deptName" width="200"/>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180"
      />
      <el-table-column label="归还状态" align="center" prop="state" width="120">
        <template #default="scope">
          <span v-if="scope.row.state === 0">未归还</span>
          <span v-else-if="scope.row.state === 1">待确认</span>
          <span v-else>已确认</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" fixed="right" width="270">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['publicLab::update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['publicLab::delete']"
          >
            删除
          </el-button>
          <el-button
            link
            type="primary"
            @click="openReturnDialog(scope.row.id)"
            v-if="scope.row.state === 0"
          >
            归还
          </el-button>
          <el-button
            link
            type="primary"
            @click="checkoutInfo(scope.row.id)"
            v-if="scope.row.state > 0"
          >
            归还信息
          </el-button>
          <el-button
            link
            type="primary"
            @click="handleVerification(scope.row.id)"
            v-if="scope.row.state === 1"
          >
            确认归还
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
  <Form ref="formRef" @success="getList" />
  <R ref="rRef" @success="getList" />

</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { Api, VO } from '@/api/publicLab/publicLab'
import Form from './Form.vue'
import R from './CheckoutForm.vue'
import {DICT_TYPE} from "@/utils/dict";

/** 公共实验室信 列表 */
defineOptions({ name: 'PublicLab' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<VO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  userName: undefined,
  userContact: undefined,
  reservationDate: [],
  reservationTime: [],
  labName: undefined,
  joinPeople: undefined,
  equipment: undefined,
  reservationNotes: undefined,
  deptId: undefined,
  deptName: undefined,
  revision: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

const verificationData = ref({
  id: undefined,
  state: 2,
})

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await Api.getPage(queryParams)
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
    await Api.delete(id)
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
    const data = await Api.export(queryParams)
    download.excel(data, '公共实验室信.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 归还按钮操作 */
const rRef = ref()

const openReturnDialog = (id: number) => {
  rRef.value.open("归还", id)
}

const checkoutInfo = (id: number) => {
  rRef.value.open("归还信息", id)
}

/** 确认归还按钮操作 */
const handleVerification = async (id: number) => {
  verificationData.value.id = id
  
  try {
    // 删除的二次确认
    await message.confirm("确认该实验室已成功归还")
    //
    const data = verificationData.value as unknown as VO
    // 发起删除
    await Api.update(data)
    message.success(t('common.checkoutSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
