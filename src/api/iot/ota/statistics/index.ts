import request from '@/config/axios'

export interface OtaTaskStatistics {
    // PUSH 模式统计
    pushOnlineTotalCount: number      // PUSH 在线推送总数
    pushOnlineSuccessCount: number    // PUSH 在线推送成功数

    // PULL 模式统计
    pullOfflineCount: number          // PULL 离线消息总数
    pullDeliveredCount: number        // PULL 已送达数量（设备已拉取）
    pullTodayCount: number            // 今日新增 PULL 消息数

    // 设备统计
    totalDeviceCount: number          // 总设备数
    onlineDeviceCount: number         // 在线设备数
    offlineDeviceCount: number        // 离线设备数

    // 任务完成率
    totalTaskCount: number            // 总任务数
    completedTaskCount: number        // 已完成任务数（成功+失败）
}

// 获取 OTA 任务统计信息
export const getOtaTaskStatistics = async (params?: {
    startTime?: Date
    endTime?: Date
}) => {
    return await request.get<OtaTaskStatistics>({ url: `/iot/ota/task/statistics`, params })
}

// 导出 API
export const OtaTaskStatisticsApi = {
    getOtaTaskStatistics
}
