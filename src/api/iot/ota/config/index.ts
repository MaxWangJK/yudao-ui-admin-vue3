import request from '@/config/axios'

export interface OtaConfig {
    allowOfflinePush: boolean // 是否允许离线推送
}

// 获取 OTA 配置
export const getOtaConfig = async () => {
    return await request.get<OtaConfig>({ url: `/iot/ota/config/get` })
}

// 更新 OTA 配置
export const updateOtaConfig = async (data: OtaConfig) => {
    return await request.put({ url: `/iot/ota/config/update`, data })
}
