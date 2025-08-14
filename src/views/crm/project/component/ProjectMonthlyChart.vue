<template>
    <!-- 搜索工作栏 -->
    <el-form :inline="true" :model="queryParams" class="mb-16px">
      <el-form-item label="项目名称" prop="projectId">
        <el-select 
          v-model="queryParams.projectIds" 
          placeholder="请选择项目名称" 
          class="!w-240px"
          @change="getChartData"
         >
          <el-option 
            v-for="item in projectList" 
            :key="item.id" 
            :label="item.deptName" 
            :value="item.id" 
          />
        </el-select>
      </el-form-item>
      <el-form-item label="起始月份" prop="startMonth">
        <el-date-picker
          v-model="queryParams.startMonth"
          type="month"
          placeholder="选择月"
          :value-format="'YYYYMM'"
          clearable
          @change="getChartData"
        />
      </el-form-item>
      <el-form-item label="结束月份" prop="endMonth">
        <el-date-picker
          v-model="queryParams.endMonth"
          type="month"
          placeholder="选择月"
          :value-format="'YYYYMM'"
          clearable
          @change="getChartData"
        />
      </el-form-item>

    </el-form>
    <el-card :body-style="{padding: '0'}" shadow="never" style="border:none;box-shadow:none;">
      <v-chart :option="chartOption" autoresize style="height: 480px;" />
    </el-card>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { use } from 'echarts/core'
import VChart from 'vue-echarts'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent, TitleComponent } from 'echarts/components'
import * as ProjectApi from '@/api/crm/project'
import * as ProjectMonthlyStatApi from '@/api/crm/project/monthly'
import { start } from 'nprogress'
import { format } from 'path'

use([
  CanvasRenderer,
  BarChart,
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent
])

const queryParams = reactive({
  projectIds: [],
  startMonth: undefined,
  endMonth: undefined

})
const projectList = ref<any[]>([])
const chartData = ref<any[]>([])

const chartOption = ref({})

const getChartData = async () => {
    // 控制结束时间>=起始时间
  if (queryParams.startMonth && queryParams.endMonth && queryParams.endMonth < queryParams.startMonth) {
    ElMessage.error('结束月份不能小于起始月份')
    return
  }
  // 获取月度统计数据
  chartData.value = await ProjectMonthlyStatApi.getProjectMonthlyStatChartData({ 
    projectIds: queryParams.projectIds, 
    startMonth: queryParams.startMonth, 
    endMonth: queryParams.endMonth 
  })
  updateChartOption()
}

function toFixed2(val: any) {
  if (val === null || val === undefined || isNaN(val)) return val
  return Number(val).toFixed(2)
}

function updateChartOption() {
  const xData = chartData.value.map(item => {
    const str = String(item.statMonth)
    if (str.length === 6) {
      return `${str.slice(0, 4)}年${str.slice(4)}月`
    }
    return item.statMonth
  })
  const chargingQuantity = chartData.value.map(item => toFixed2(item.chargingQuantity))
  const totalIncome = chartData.value.map(item => toFixed2(item.totalIncome))
  const grossProfit = chartData.value.map(item => toFixed2(item.grossProfit))
  const grossProfitRate = chartData.value.map(item => toFixed2(item.grossProfitRate))
  const perGunCharging = chartData.value.map(item => toFixed2(item.perGunCharging))
  const perGunProfit = chartData.value.map(item => toFixed2(item.perGunProfit))
  const electricityServiceFee = chartData.value.map(item => toFixed2(item.electricityServiceFee))

  chartOption.value = {
    tooltip: {
      trigger: 'axis',
      valueFormatter: (value: any) => {
        if (value === null || value === undefined || value === '' || isNaN(value)) return value
        return Number(value).toFixed(2)
      }
    },
    legend: { data: [
      '充电量(万度)', '总营收(万元)', '毛利润(万元)', '毛利率(%)',
      '单枪充电量(度)', '单枪服务费(元)', '度电服务费(元)'
    ], top: 30 },
    xAxis: [
      { type: 'category', data: xData, axisTick: { alignWithLabel: true }}
    ],
    yAxis: [
      { type: 'value', name: '金额/充电量', position: 'left', min: null, max: null, alignTicks: true,
        axisLabel: { formatter: (val: any) => (val === null || val === undefined || isNaN(val) ? val : Number(val).toFixed(2)) }
      },
      { type: 'value', name: '毛利率', position: 'right', min: null, max: null,
        axisLabel: { formatter: (val: any) => (val === null || val === undefined || isNaN(val) ? val : Number(val).toFixed(2) + '%') }, alignTicks: true }
    ],
    series: [
      { name: '总营收(万元)', type: 'bar', data: totalIncome, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '毛利润(万元)', type: 'bar', data: grossProfit, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '充电量(万度)', type: 'bar', data: chargingQuantity, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '单枪充电量(度)', type: 'bar', data: perGunCharging, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '单枪服务费(元)', type: 'bar', data: perGunProfit, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '度电服务费(元)', type: 'bar', data: electricityServiceFee, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '毛利率(%)', type: 'line', data: grossProfitRate, yAxisIndex: 1, smooth: true, symbol: 'circle', symbolSize: 8 }
    ]
  }
}

onMounted(async () => {
  // 获取项目列表
  const list = await ProjectMonthlyStatApi.getProjectSimpleList()
  projectList.value = [{ id: undefined, deptName: '全部' }, ...list]
  queryParams.projectIds = []
  await getChartData()
})
</script>

<style scoped>
.mb-16px { margin-bottom: 16px; }
::v-deep(.el-card) {
  border: none !important;
  box-shadow: none !important;
}
</style>
