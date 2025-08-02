<template>
  <Dialog v-model="dialogVisible" title="金额汇总">
    <ContentWrap class="mt-10px">
      <el-table v-loading="loading" :data="list" :show-overflow-tooltip="true" :stripe="true">
        <template #empty>
          <div>当前 list: {{ list }}</div>
        </template>
        <el-table-column align="center" label="收付主体" prop="deptName" min-width="300px" />
        <el-table-column
          align="center"
          label="汇总金额(元)"
          prop="price"
          :formatter="erpPriceTableColumnFormatter"
          min-width="150px"
        />
      </el-table>
    </ContentWrap>
  </Dialog>
</template>
<script lang="ts" setup>
import * as ReceivableApi from '@/api/crm/receivable/other'
import { erpPriceTableColumnFormatter } from '@/utils'

const dialogVisible = ref(false)
const loading = ref(true)
const list = ref([])

const getList = async () => {
  try {
    loading.value = true
    const data = await ReceivableApi.queryReceivableSummary()
    list.value = data
  } finally {
    loading.value = false
  }
}

const open = () => {
  dialogVisible.value = true
  getList()
}
defineExpose({ open })
</script>