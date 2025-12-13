<template>
  <ContentWrap>
    <el-form :inline="true" label-width="100px">
      <el-form-item label="概览时间">
        <el-date-picker
          v-model="overviewRange"
          type="datetimerange"
          value-format="YYYY-MM-DD HH:mm:ss"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          class="!w-360px"
          @change="loadOverview"
        />
      </el-form-item>
      <el-form-item label="趋势天数">
        <el-select v-model="trendDays" class="!w-180px" @change="loadTrend">
          <el-option :label="'7天'" :value="7" />
          <el-option :label="'14天'" :value="14" />
          <el-option :label="'30天'" :value="30" />
        </el-select>
      </el-form-item>
      <el-form-item label="地域/设备">
        <el-date-picker
          v-model="range30"
          type="datetimerange"
          value-format="YYYY-MM-DD HH:mm:ss"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          class="!w-360px"
          @change="() => { loadRegion(); loadDevice(); }"
        />
      </el-form-item>
      <el-form-item label="访问日期">
        <el-date-picker
          v-model="hourDate"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="选择日期"
          class="!w-200px"
          @change="loadHour"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="refreshAll"><Icon icon="ep:refresh" />刷新全部</el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <ContentWrap>
    <el-row :gutter="16">
      <el-col :span="4">
        <el-card shadow="never">
          <div class="stat-title">总短链数</div>
          <div class="stat-value">{{ overview.totalLinks || 0 }}</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <div class="stat-title">总点击量</div>
          <div class="stat-value">{{ overview.totalClicks || 0 }}</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <div class="stat-title">活跃短链</div>
          <div class="stat-value">{{ overview.activeLinks || 0 }}</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <div class="stat-title">平均点击率</div>
          <div class="stat-value">{{ (overview.avgClickRate || 0).toFixed(2) }}%</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <div class="stat-title">区间新增</div>
          <div class="stat-value">{{ overview.todayNewLinks || 0 }}</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <div class="stat-title">区间点击</div>
          <div class="stat-value">{{ overview.todayClicks || 0 }}</div>
        </el-card>
      </el-col>
    </el-row>
  </ContentWrap>

  <ContentWrap>
    <el-row :gutter="16">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div>短链趋势</div>
          </template>
          <Echart :options="trendOption" :height="420" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <div>状态分布</div>
          </template>
          <Echart :options="statusOption" :height="420" />
        </el-card>
      </el-col>
      <el-col :span="12" class="card-box">
        <el-card>
          <template #header>
            <div>地域访问 Top10</div>
          </template>
          <Echart :options="regionOption" :height="420" />
        </el-card>
      </el-col>
      <el-col :span="12" class="card-box">
        <el-card>
          <template #header>
            <div>设备类型分布</div>
          </template>
          <Echart :options="deviceOption" :height="420" />
        </el-card>
      </el-col>
      <el-col :span="24" class="card-box">
        <el-card>
          <template #header>
            <div>访问时段</div>
          </template>
          <Echart :options="hourOption" :height="420" />
        </el-card>
      </el-col>
    </el-row>
  </ContentWrap>
</template>

<script setup lang="ts">
import Echart from '@/components/Echart/src/Echart.vue'
import {
  getShortLinkOverviewStats,
  getShortLinkTrendStats,
  getShortLinkStatusStats,
  getShortLinkRegionStats,
  getShortLinkDeviceStats,
  getShortLinkHourStats
} from '@/api/system/shortlink/index'
import { formatDate } from '@/utils/formatTime'

defineOptions({ name: 'SystemShortLinkStatistics' })

const overviewRange = ref<string[]>()
const range30 = ref<string[]>()
const trendDays = ref(7)
const hourDate = ref<string>(formatDate(new Date(), 'YYYY-MM-DD'))

const overview = reactive({
  totalLinks: 0,
  totalClicks: 0,
  activeLinks: 0,
  avgClickRate: 0,
  todayNewLinks: 0,
  todayClicks: 0
})

const trendOption = reactive({
  legend: { data: ['新增短链数', '点击量'] },
  tooltip: {},
  xAxis: { type: 'category', data: [] as any[] },
  yAxis: { minInterval: 1 },
  series: [
    { name: '新增短链数', type: 'line' as const, smooth: true, label: { show: true }, data: [] as any[] },
    { name: '点击量', type: 'line' as const, smooth: true, label: { show: true }, data: [] as any[] }
  ]
})

const statusOption = reactive({
  tooltip: { trigger: 'item' },
  legend: { top: 'bottom' },
  series: [
    {
      name: '状态分布',
      type: 'pie' as const,
      radius: '60%',
      label: { formatter: '{b}: {c} ({d}%)' },
      data: [] as any[]
    }
  ]
})

const regionOption = reactive({
  tooltip: {},
  xAxis: { type: 'category', data: [] as any[] },
  yAxis: { minInterval: 1 },
  series: [
    { name: '访问量', type: 'bar' as const, label: { show: true }, data: [] as any[] }
  ]
})

const deviceOption = reactive({
  tooltip: { trigger: 'item' },
  legend: { top: 'bottom' },
  series: [
    { name: '设备类型', type: 'pie' as const, radius: '60%', label: { formatter: '{b}: {c} ({d}%)' }, data: [] as any[] }
  ]
})

const hourOption = reactive({
  tooltip: {},
  xAxis: { type: 'category', data: [] as any[] },
  yAxis: { minInterval: 1 },
  series: [
    { name: '访问量', type: 'bar' as const, label: { show: true }, data: [] as any[] }
  ]
})

const loadOverview = async () => {
  const params: any = {}
  if (overviewRange?.value && overviewRange.value.length === 2) {
    params.startTime = overviewRange.value[0]
    params.endTime = overviewRange.value[1]
  }
  const data = await getShortLinkOverviewStats(params)
  overview.totalLinks = data.totalLinks || 0
  overview.totalClicks = data.totalClicks || 0
  overview.activeLinks = data.activeLinks || 0
  overview.avgClickRate = data.avgClickRate || 0
  overview.todayNewLinks = data.todayNewLinks || 0
  overview.todayClicks = data.todayClicks || 0
}

const loadTrend = async () => {
  const list = await getShortLinkTrendStats(trendDays.value)
  const trend = Array.isArray(list) && list.length > 0 ? list[0] : { trendData: [] }
  const x: string[] = []
  const createArr: number[] = []
  const clickArr: number[] = []
  ;(trend.trendData || []).forEach((item: any) => {
    x.push(formatDate(new Date(item.date), 'YYYY-MM-DD'))
    createArr.push(item.createCount || 0)
    clickArr.push(item.clickCount || 0)
  })
  trendOption.xAxis.data = x
  trendOption.series[0].data = createArr
  trendOption.series[1].data = clickArr
}

const loadStatus = async () => {
  const data = await getShortLinkStatusStats()
  const arr = (data.statusData || []).map((s: any) => ({ name: s.statusName, value: s.count }))
  statusOption.series[0].data = arr
}

const loadRegion = async () => {
  const params: any = {}
  if (range30?.value && range30.value.length === 2) {
    params.startTime = range30.value[0]
    params.endTime = range30.value[1]
  }
  const data = await getShortLinkRegionStats(params)
  const list = (data.regionData || []).slice().sort((a: any, b: any) => (b.visitCount || 0) - (a.visitCount || 0)).slice(0, 10)
  regionOption.xAxis.data = list.map((i: any) => `${i.province || ''}-${i.city || ''}`)
  regionOption.series[0].data = list.map((i: any) => i.visitCount || 0)
}

const loadDevice = async () => {
  const params: any = {}
  if (range30?.value && range30.value.length === 2) {
    params.startTime = range30.value[0]
    params.endTime = range30.value[1]
  }
  const data = await getShortLinkDeviceStats(params)
  deviceOption.series[0].data = (data.deviceData || []).map((d: any) => ({ name: d.deviceName, value: d.visitCount || 0 }))
}

const loadHour = async () => {
  const data = await getShortLinkHourStats(hourDate.value)
  const x = (data.hourData || []).map((h: any) => h.hourRange)
  const v = (data.hourData || []).map((h: any) => h.visitCount || 0)
  hourOption.xAxis.data = x
  hourOption.series[0].data = v
}

const refreshAll = () => {
  loadOverview()
  loadTrend()
  loadStatus()
  loadRegion()
  loadDevice()
  loadHour()
}

onMounted(() => {
  const now = new Date()
  const start30 = new Date(now.getTime() - 30 * 24 * 3600 * 1000)
  const startToday = new Date()
  startToday.setHours(0, 0, 0, 0)
  overviewRange.value = [
    formatDate(startToday, 'YYYY-MM-DD HH:mm:ss'),
    formatDate(now, 'YYYY-MM-DD HH:mm:ss')
  ]
  range30.value = [
    formatDate(start30, 'YYYY-MM-DD HH:mm:ss'),
    formatDate(now, 'YYYY-MM-DD HH:mm:ss')
  ]
  refreshAll()
})
</script>

<style scoped>
.stat-title {
  color: var(--el-text-color-secondary);
}
.stat-value {
  font-size: 22px;
  font-weight: 600;
}
</style>

