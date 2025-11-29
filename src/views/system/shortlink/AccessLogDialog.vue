<template>
  <Dialog v-model="dialogVisible" title="访问日志" width="1200px">
    <ContentWrap>
      <!-- 搜索表单 -->
      <el-form
        class="-mb-15px"
        :model="queryParams"
        ref="queryFormRef"
        :inline="true"
        label-width="100px"
      >
        <el-form-item label="短链码" prop="shortCode">
          <el-input
            v-model="queryParams.shortCode"
            placeholder="请输入短链码"
            clearable
            @keyup.enter="handleQuery"
            class="!w-200px"
          />
        </el-form-item>
        <el-form-item label="访问IP" prop="ip">
          <el-input
            v-model="queryParams.ip"
            placeholder="请输入访问IP"
            clearable
            @keyup.enter="handleQuery"
            class="!w-200px"
          />
        </el-form-item>
        <el-form-item label="访问时间" prop="accessTime">
          <el-date-picker
            v-model="queryParams.accessTime"
            value-format="YYYY-MM-DD HH:mm:ss"
            type="datetimerange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
            class="!w-240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button @click="handleQuery">
            <Icon icon="ep:search" class="mr-5px" />
            搜索
          </el-button>
          <el-button @click="resetQuery">
            <Icon icon="ep:refresh" class="mr-5px" />
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </ContentWrap>

    <!-- 列表 -->
    <ContentWrap>
      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column label="ID" align="center" prop="id" width="80" />
        <el-table-column label="短链码" align="center" prop="shortCode" width="120" />
        <el-table-column label="访问IP" align="center" prop="ip" width="140" />
        <el-table-column label="用户代理" align="center" prop="userAgent" show-overflow-tooltip />
        <el-table-column label="来源页面" align="center" prop="referer" show-overflow-tooltip />
        <el-table-column label="国家" align="center" prop="country" width="80" />
        <el-table-column label="省份" align="center" prop="province" width="80" />
        <el-table-column label="城市" align="center" prop="city" width="80" />
        <el-table-column
          label="访问时间"
          align="center"
          prop="accessTime"
          width="180"
          :formatter="dateFormatter"
        />
      </el-table>

      <!-- 分页 -->
      <Pagination
        :total="total"
        v-model:page="queryParams.pageNo"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
    </ContentWrap>
  </Dialog>
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import * as ShortLinkApi from '@/api/system/shortlink'

defineOptions({ name: 'AccessLogDialog' })

const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const loading = ref(true) // 列表的加载中
const list = ref([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  shortCode: undefined,
  ip: undefined,
  accessTime: undefined
})
const queryFormRef = ref() // 搜索的表单

/** 打开弹窗 */
const open = async (shortCode?: string) => {
  dialogVisible.value = true
  if (shortCode) {
    queryParams.shortCode = shortCode
  }
  await getList()
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ShortLinkApi.getShortLinkAccessLogPage(queryParams)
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
</script>
