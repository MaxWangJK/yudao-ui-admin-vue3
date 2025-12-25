<template>
  <ContentWrap title="OTA 升级监控" class="ota-monitor-card">
    <el-row :gutter="16">
      <!-- PUSH 成功率 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-header">
            <Icon icon="ep:upload" class="stat-icon text-blue-500" :size="32" />
            <span class="stat-title">PUSH 成功率</span>
          </div>
          <div class="stat-content">
            <div class="stat-value" :class="getPushRateClass(pushSuccessRate)">
              {{ loading ? '-' : pushSuccessRate.toFixed(1) }}%
            </div>
            <div class="stat-detail">
              成功 {{ pushOnlineSuccessCount }} / 总数 {{ pushOnlineTotalCount }}
            </div>
          </div>
          <el-progress
            :percentage="pushSuccessRate"
            :color="getPushRateColor(pushSuccessRate)"
            :show-text="false"
          />
        </el-card>
      </el-col>

      <!-- PULL 消息数量 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-header">
            <Icon icon="ep:download" class="stat-icon text-orange-500" :size="32" />
            <span class="stat-title">PULL 消息数量</span>
          </div>
          <div class="stat-content">
            <div class="stat-value text-orange-500">
              {{ loading ? '-' : pullOfflineCount }}
            </div>
            <div class="stat-detail">
              已送达 {{ pullDeliveredCount }} / 待拉取 {{ pullPendingCount }}
            </div>
          </div>
          <div class="stat-trend">
            <span class="trend-label">今日新增:</span>
            <span class="trend-value">+{{ pullTodayCount }}</span>
          </div>
        </el-card>
      </el-col>

      <!-- 离线设备比例 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-header">
            <Icon icon="ep:connection" class="stat-icon text-purple-500" :size="32" />
            <span class="stat-title">离线设备比例</span>
          </div>
          <div class="stat-content">
            <div class="stat-value" :class="getOfflineRateClass(offlineRate)">
              {{ loading ? '-' : offlineRate.toFixed(1) }}%
            </div>
            <div class="stat-detail">
              离线 {{ offlineDeviceCount }} / 总数 {{ totalDeviceCount }}
            </div>
          </div>
          <el-progress
            :percentage="offlineRate"
            :color="getOfflineRateColor(offlineRate)"
            :show-text="false"
          />
        </el-card>
      </el-col>

      <!-- 升级任务完成率 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-header">
            <Icon icon="ep:circle-check" class="stat-icon text-green-500" :size="32" />
            <span class="stat-title">任务完成率</span>
          </div>
          <div class="stat-content">
            <div class="stat-value text-green-500">
              {{ loading ? '-' : completionRate.toFixed(1) }}%
            </div>
            <div class="stat-detail">
              完成 {{ completedTaskCount }} / 总数 {{ totalTaskCount }}
            </div>
          </div>
          <el-progress
            :percentage="completionRate"
            color="#67C23A"
            :show-text="false"
          />
        </el-card>
      </el-col>
    </el-row>

    <!-- 告警提示 -->
    <el-row v-if="hasAlerts" class="mt-4">
      <el-col :span="24">
        <el-alert
          v-if="pushSuccessRate < 90 && pushSuccessRate >= 0"
          :title="`PUSH 成功率过低 (${pushSuccessRate.toFixed(1)}%)，建议检查网络连接和设备状态`"
          type="warning"
          :closable="false"
          show-icon
        />
        <el-alert
          v-if="offlineRate > 50"
          :title="`离线设备比例过高 (${offlineRate.toFixed(1)}%)，建议检查设备连接状况`"
          type="error"
          :closable="false"
          show-icon
          class="mt-2"
        />
      </el-col>
    </el-row>
  </ContentWrap>
</template>

<script setup lang="ts">
import { OtaTaskStatisticsApi, type OtaTaskStatistics } from '@/api/iot/ota/statistics'

/** OTA 监控卡片 */
defineOptions({ name: 'OtaMonitorCard' })

const loading = ref(true)

// PUSH 统计
const pushOnlineTotalCount = ref(0)
const pushOnlineSuccessCount = ref(0)
const pushSuccessRate = ref(0)

// PULL 统计
const pullOfflineCount = ref(0)
const pullDeliveredCount = ref(0)
const pullPendingCount = ref(0)
const pullTodayCount = ref(0)

// 设备统计
const totalDeviceCount = ref(0)
const offlineDeviceCount = ref(0)
const offlineRate = ref(0)

// 任务统计
const totalTaskCount = ref(0)
const completedTaskCount = ref(0)
const completionRate = ref(0)

/** 是否有告警 */
const hasAlerts = computed(() => {
  return pushSuccessRate.value < 90 || offlineRate.value > 50
})

/** 获取 PUSH 成功率颜色类 */
const getPushRateClass = (rate: number) => {
  if (rate >= 95) return 'text-green-500'
  if (rate >= 90) return 'text-orange-500'
  return 'text-red-500'
}

/** 获取 PUSH 成功率颜色 */
const getPushRateColor = (rate: number) => {
  if (rate >= 95) return '#67C23A'
  if (rate >= 90) return '#E6A23C'
  return '#F56C6C'
}

/** 获取离线率颜色类 */
const getOfflineRateClass = (rate: number) => {
  if (rate < 30) return 'text-green-500'
  if (rate < 50) return 'text-orange-500'
  return 'text-red-500'
}

/** 获取离线率颜色 */
const getOfflineRateColor = (rate: number) => {
  if (rate < 30) return '#67C23A'
  if (rate < 50) return '#E6A23C'
  return '#F56C6C'
}

/** 获取统计数据 */
const getStatistics = async () => {
  loading.value = true
  try {
    const data = await OtaTaskStatisticsApi.getOtaTaskStatistics()
    
    // PUSH 统计
    pushOnlineTotalCount.value = data.pushOnlineTotalCount || 0
    pushOnlineSuccessCount.value = data.pushOnlineSuccessCount || 0
    pushSuccessRate.value = pushOnlineTotalCount.value > 0
      ? (pushOnlineSuccessCount.value / pushOnlineTotalCount.value) * 100
      : 0
    
    // PULL 统计
    pullOfflineCount.value = data.pullOfflineCount || 0
    pullDeliveredCount.value = data.pullDeliveredCount || 0
    pullPendingCount.value = pullOfflineCount.value - pullDeliveredCount.value
    pullTodayCount.value = data.pullTodayCount || 0
    
    // 设备统计
    totalDeviceCount.value = data.totalDeviceCount || 0
    offlineDeviceCount.value = data.offlineDeviceCount || 0
    offlineRate.value = totalDeviceCount.value > 0
      ? (offlineDeviceCount.value / totalDeviceCount.value) * 100
      : 0
    
    // 任务统计
    totalTaskCount.value = data.totalTaskCount || 0
    completedTaskCount.value = data.completedTaskCount || 0
    completionRate.value = totalTaskCount.value > 0
      ? (completedTaskCount.value / totalTaskCount.value) * 100
      : 0
  } catch (error) {
    console.error('获取 OTA 统计数据失败:', error)
  } finally {
    loading.value = false
  }
}

/** 初始化 */
onMounted(() => {
  getStatistics()
  // 每 30 秒刷新一次
  setInterval(getStatistics, 30000)
})
</script>

<style scoped lang="scss">
.ota-monitor-card {
  :deep(.el-card__body) {
    padding: 16px;
  }
}

.stat-card {
  height: 160px;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-4px);
  }
  
  :deep(.el-card__body) {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
}

.stat-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  
  .stat-icon {
    flex-shrink: 0;
  }
  
  .stat-title {
    font-size: 14px;
    color: #606266;
    font-weight: 500;
  }
}

.stat-content {
  flex: 1;
  
  .stat-value {
    font-size: 32px;
    font-weight: bold;
    line-height: 1.2;
    margin-bottom: 4px;
  }
  
  .stat-detail {
    font-size: 12px;
    color: #909399;
  }
}

.stat-trend {
  margin-top: 8px;
  font-size: 12px;
  
  .trend-label {
    color: #909399;
  }
  
  .trend-value {
    color: #67C23A;
    font-weight: 500;
    margin-left: 4px;
  }
}
</style>
