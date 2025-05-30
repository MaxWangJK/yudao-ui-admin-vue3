import request from '@/config/axios'

// 获得地区树
export const getAreaTree = async () => {
  return await request.get({ url: '/system/area/tree' })
}

// 获得 IP 对应的地区名
export const getAreaByIp = async (ip: string) => {
  return await request.get({ url: '/system/area/get-by-ip?ip=' + ip })
}

// 获得选择的地区
export const getChooseAreaTree = async () => {
  return await request.get({ url: '/crm/area/getChooseAreaTree' })
}

// 获得选择的地区
export const setChooseAreaTree = async (data: any) => {
  return await request.put({ url: 'crm/area/update', data })
}
