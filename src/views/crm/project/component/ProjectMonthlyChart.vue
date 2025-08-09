<template>
    <!-- 搜索工作栏 -->
    <el-form :inline="true" :model="queryParams" class="mb-16px">
      <el-form-item label="项目名称" prop="projectId">
        <el-select 
          v-model="queryParams.projectId" 
          placeholder="请选择项目名称" 
          class="!w-240px"
          @change="getChartData"
         >
          <el-option 
            v-for="item in projectList" 
            :key="item.id" 
            :label="item.name" 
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
    <el-card>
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
  projectId: undefined,
  startMonth: undefined,
  endMonth: undefined

})
const projectList = ref<any[]>([])
const chartData = ref<any[]>([])

const chartOption = ref({})

const getChartData = async () => {
  // 获取月度统计数据
  chartData.value = await ProjectMonthlyStatApi.getProjectMonthlyStatChartData({ 
    projectId: queryParams.projectId, 
    startMonth: queryParams.startMonth, 
    endMonth: queryParams.endMonth 
  })
  updateChartOption()
}

function updateChartOption() {
  const xData = chartData.value.map(item => {
    const str = String(item.statMonth)
    if (str.length === 6) {
      return `${str.slice(0, 4)}年${str.slice(4)}月`
    }
    return item.statMonth
  })
  const chargingQuantity = chartData.value.map(item => item.chargingQuantity)
  const totalIncome = chartData.value.map(item => item.totalIncome)
  const grossProfit = chartData.value.map(item => item.grossProfit)
  const grossProfitRate = chartData.value.map(item => item.grossProfitRate)

  chartOption.value = {
    title: { text: '项目月度统计（折柱混合）', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['充电量', '总营收', '毛利润', '毛利率'], top: 30 },
    xAxis: [
      { type: 'category', data: xData, axisTick: { alignWithLabel: true }}
    ],
    yAxis: [
      { type: 'value', name: '金额(万元)', position: 'left', min: null, max: null, alignTicks: true }, // 0: 总营收/毛利润
      { type: 'value', name: '充电量(万度)', position: 'left', offset: 120, min: null, max: null, alignTicks: true }, // 1: 充电量
      { type: 'value', name: '毛利率(%)', position: 'right', min: null, max: null,  axisLabel: { formatter: '{value}%' }, alignTicks: true } // 2: 毛利率
    ],
    series: [
      { name: '总营收', type: 'bar', data: totalIncome, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '毛利润', type: 'bar', data: grossProfit, yAxisIndex: 0, barMaxWidth: 28 },
      { name: '充电量', type: 'bar', data: chargingQuantity, yAxisIndex: 1, barMaxWidth: 28 },
      { name: '毛利率', type: 'line', data: grossProfitRate, yAxisIndex: 2, smooth: true, symbol: 'circle', symbolSize: 8 }
    ]
  }
}

onMounted(async () => {
  // 获取项目列表
  const list = await ProjectApi.getProjectSimpleList()
  projectList.value = [{ id: undefined, name: '全部' }, ...list]
  queryParams.projectId = undefined
  await getChartData()
})
</script>

<style scoped>
.mb-16px { margin-bottom: 16px; }
</style>
