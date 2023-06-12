import request from '@/config/axios'

export interface entrustItemVO {
  id: number
  title: string
  description: string
  entrustType: byte
  placeType: byte
  timeType: byte
  clearType: byte
  genderRequire: byte
  endTime: Date
  numberRequire: number
  requireTag: string
  projectedIncome: number
  cashPledge: number
  status: byte
  startTime: Date
  longitude: number
  latitude: number
  street: string
  districtId: string
  cityId: string
  provinceId: string
}

// 查询委托任务列表列表
export const getentrustItemPage = async (params) => {
  return await request.get({ url: `/entrust/entrust-item/page`, params })
}

// 查询委托任务列表详情
export const getentrustItem = async (id: number) => {
  return await request.get({ url: `/entrust/entrust-item/get?id=` + id })
}

// 新增委托任务列表
export const createentrustItem = async (data: entrustItemVO) => {
  return await request.post({ url: `/entrust/entrust-item/create`, data })
}

// 修改委托任务列表
export const updateentrustItem = async (data: entrustItemVO) => {
  return await request.put({ url: `/entrust/entrust-item/update`, data })
}

// 删除委托任务列表
export const deleteentrustItem = async (id: number) => {
  return await request.delete({ url: `/entrust/entrust-item/delete?id=` + id })
}

// 导出委托任务列表 Excel
export const exportentrustItem = async (params) => {
  return await request.download({ url: `/entrust/entrust-item/export-excel`, params })
}
