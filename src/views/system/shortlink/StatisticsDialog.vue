<template>
  <Dialog :title="`短链统计 - ${currentRow?.shortCode}`" v-model="dialogVisible" width="1000px">
    <div v-loading="loading">
      <!-- 统计概览 -->
      <el-row :gutter="20" class="mb-4">
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-item">
              <div class="stat-value">{{ statistics.clickCount || 0 }}</div>
              <div class="stat-label">总点击量</div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-item">
              <div class="stat-value">{{ statistics.todayClickCount || 0 }}</div>
              <div class="stat-label">今日点击</div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-item">
              <div class="stat-value">{{ statistics.weekClickCount || 0 }}</div>
              <div class="stat-label">本周点击</div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-item">
              <div class="stat-value">{{ statistics.monthClickCount || 0 }}</div>
              <div class="stat-label">本月点击</div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <!-- 图表区域 -->
      <el-row :gutter="20" class="mb-4">
        <el-col :span="12">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>点击趋势</span>
                <el-select v-model="trendDays" @change="loadClickTrend" size="small" style="width: 100px">
                  <el-option label="7天" :value="7" />
                  <el-option label="15天" :value="15" />
                  <el-option label="30天" :value="30" />
                </el-select>
              </div>
            </template>
            <div ref="trendChartRef" style="height: 300px"></div>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card>
            <template #header>
              <span>地域分布</span>
            </template>
            <div ref="regionChartRef" style="height: 300px"></div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="20" class="mb-4">
        <el-col :span="12">
          <el-card>
            <template #header>
              <span>设备统计</span>
            </template>
            <div ref="deviceChartRef" style="height: 300px"></div>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card>
            <template #header>
              <span>最近访问记录</span>
            </template>
            <el-table :data="recentLogs" max-height="300" size="small">
              <el-table-column label="访问时间" prop="clickTime" width="150">
                <template #default="scope">
                  {{ formatDate(scope.row.clickTime) }}
                </template>
              </el-table-column>
              <el-table-column label="IP地址" prop="userIp" width="120" />
              <el-table-column label="地区" width="100">
                <template #default="scope">
                  {{ scope.row.province }}{{ scope.row.city }}
                </template>
              </el-table-column>
              <el-table-column label="来源" prop="referer" show-overflow-tooltip />
            </el-table>
          </el-card>
        </el-col>
      </el-row>

      <!-- 详细日志 -->
      <el-card>
        <template #header>
          <div class="card-header">
            <span>访问日志</span>
            <el-button @click="exportLogs" type="primary" size="small">
              <Icon icon="ep:download" />导出日志
            </el-button>
          </div>
        </template>
        <el-table :data="logList" v-loading="logLoading">
          <el-table-column label="访问时间" prop="clickTime" width="180">
            <template #default="scope">
              {{ formatDate(scope.row.clickTime) }}
            </template>
          </el-table-column>
          <el-table-column label="IP地址" prop="userIp" width="140" />
          <el-table-column label="地区" width="150">
            <template #default="scope">
              {{ scope.row.country }} {{ scope.row.province }} {{ scope.row.city }}
            </template>
          </el-table-column>
          <el-table-column label="设备信息" prop="userAgent" show-overflow-tooltip />
          <el-table-column label="来源页面" prop="referer" show-overflow-tooltip />
        </el-table>
        <Pagination
          :total="logTotal"
          v-model:page="logQueryParams.pageNo"
          v-model:limit="logQueryParams.pageSize"
          @pagination="loadClickLogs"
          class="mt-4"
        />
      </el-card>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { formatDate } from '@/utils/formatTime'
import * as ShortLinkApi from '@/api/system/shortlink'
import * as echarts from 'echarts'

defineOptions({ name: 'StatisticsDialog' })

const dialogVisible = ref(false)
const loading = ref(false)
const logLoading = ref(false)
const currentRow = ref<any>(null)
const trendDays = ref(7)

// 统计数据
const statistics = ref<any>({})
const recentLogs = ref([])
const logList = ref([])
const logTotal = ref(0)
const logQueryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  shortCode: ''
})

// 图表引用
const trendChartRef = ref()
const regionChartRef = ref()
const deviceChartRef = ref()

// 图表实例
let trendChart: echarts.ECharts | null = null
let regionChart: echarts.ECharts | null = null
let deviceChart: echarts.ECharts | null = null

/** 打开弹窗 */
const open = async (row: any) => {
  currentRow.value = row
  dialogVisible.value = true
  logQueryParams.shortCode = row.shortCode
  await loadStatistics()
  await loadClickLogs()
  
  // 等待DOM渲染完成后初始化图表
  nextTick(() => {
    initCharts()
    loadClickTrend()
    loadRegionStats()
    loadDeviceStats()
  })
}
defineExpose({ open })

/** 加载统计数据 */
const loadStatistics = async () => {
  if (!currentRow.value) return
  
  loading.value = true
  try {
    statistics.value = await ShortLinkApi.getShortLinkStatistics(currentRow.value.id)
    
    // 加载最近10条访问记录
    const recentLogsData = await ShortLinkApi.getShortLinkClickLogPage({
      pageNo: 1,
      pageSize: 10,
      shortCode: currentRow.value.shortCode
    })
    recentLogs.value = recentLogsData.list
  } finally {
    loading.value = false
  }
}

/** 加载点击日志 */
const loadClickLogs = async () => {
  logLoading.value = true
  try {
    const data = await ShortLinkApi.getShortLinkClickLogPage(logQueryParams)
    logList.value = data.list
    logTotal.value = data.total
  } finally {
    logLoading.value = false
  }
}

/** 初始化图表 */
const initCharts = () => {
  if (trendChartRef.value) {
    trendChart = echarts.init(trendChartRef.value)
  }
  if (regionChartRef.value) {
    regionChart = echarts.init(regionChartRef.value)
  }
  if (deviceChartRef.value) {
    deviceChart = echarts.init(deviceChartRef.value)
  }
}

/** 加载点击趋势 */
const loadClickTrend = async () => {
  if (!currentRow.value || !trendChart) return
  
  try {
    const data = await ShortLinkApi.getShortLinkClickTrend(currentRow.value.shortCode, trendDays.value)
    
    const option = {
      title: {
        text: '点击趋势',
        textStyle: { fontSize: 14 }
      },
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: data.map((item: any) => item.date)
      },
      yAxis: {
        type: 'value'
      },
      series: [{
        data: data.map((item: any) => item.count),
        type: 'line',
        smooth: true,
        areaStyle: {}
      }]
    }
    
    trendChart.setOption(option)
  } catch (error) {
    console.error('加载点击趋势失败:', error)
  }
}

/** 加载地域统计 */
const loadRegionStats = async () => {
  if (!currentRow.value || !regionChart) return
  
  try {
    const data = await ShortLinkApi.getShortLinkRegionStats(currentRow.value.shortCode)
    
    const option = {
      title: {
        text: '地域分布',
        textStyle: { fontSize: 14 }
      },
      tooltip: {
        trigger: 'item'
      },
      series: [{
        type: 'pie',
        radius: '50%',
        data: data.map((item: any) => ({
          value: item.count,
          name: item.region
        }))
      }]
    }
    
    regionChart.setOption(option)
  } catch (error) {
    console.error('加载地域统计失败:', error)
  }
}

/** 加载设备统计 */
const loadDeviceStats = async () => {
  if (!currentRow.value || !deviceChart) return
  
  try {
    const data = await ShortLinkApi.getShortLinkDeviceStats(currentRow.value.shortCode)
    
    const option = {
      title: {
        text: '设备统计',
        textStyle: { fontSize: 14 }
      },
      tooltip: {
        trigger: 'item'
      },
      series: [{
        type: 'pie',
        radius: ['40%', '70%'],
        data: data.map((item: any) => ({
          value: item.count,
          name: item.device
        }))
      }]
    }
    
    deviceChart.setOption(option)
  } catch (error) {
    console.error('加载设备统计失败:', error)
  }
}

/** 导出日志 */
const exportLogs = async () => {
  try {
    const allLogs = await ShortLinkApi.getShortLinkClickLogPage({
      pageNo: 1,
      pageSize: 10000,
      shortCode: currentRow.value.shortCode
    })
    
    const csvContent = [
      ['访问时间', 'IP地址', '国家', '省份', '城市', '设备信息', '来源页面'],
      ...allLogs.list.map((log: any) => [
        formatDate(log.clickTime),
        log.userIp,
        log.country || '',
        log.province || '',
        log.city || '',
        log.userAgent,
        log.referer || ''
      ])
    ].map(row => row.join(',')).join('\n')
    
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `短链访问日志_${currentRow.value.shortCode}_${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  } catch (error) {
    console.error('导出日志失败:', error)
  }
}

/** 监听弹窗关闭，销毁图表 */
watch(dialogVisible, (visible) => {
  if (!visible) {
    trendChart?.dispose()
    regionChart?.dispose()
    deviceChart?.dispose()
    trendChart = null
    regionChart = null
    deviceChart = null
  }
})
</script>

<style scoped>
.stat-card {
  text-align: center;
}

.stat-item {
  padding: 10px 0;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #409eff;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>