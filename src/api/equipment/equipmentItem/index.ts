import request from '@/config/axios'

export interface equipmentItemVO {
  id: number
  title: string
  picUrl: string
  equipmentType: byte
  compensate: number
  price: number
  status: byte
  saveTime: Date
  destroyTime: Date
  districtId: string
  cityId: string
  provinceId: string
}

// 查询设备管理列表
export const getequipmentItemPage = async (params) => {
  return await request.get({ url: `/equipment/equipment-item/page`, params })
}

// 查询设备管理详情
export const getequipmentItem = async (id: number) => {
  return await request.get({ url: `/equipment/equipment-item/get?id=` + id })
}

// 新增设备管理
export const createequipmentItem = async (data: equipmentItemVO) => {
  return await request.post({ url: `/equipment/equipment-item/create`, data })
}

// 修改设备管理
export const updateequipmentItem = async (data: equipmentItemVO) => {
  return await request.put({ url: `/equipment/equipment-item/update`, data })
}

// 删除设备管理
export const deleteequipmentItem = async (id: number) => {
  return await request.delete({ url: `/equipment/equipment-item/delete?id=` + id })
}

// 导出设备管理 Excel
export const exportequipmentItem = async (params) => {
  return await request.download({ url: `/equipment/equipment-item/export-excel`, params })
}
