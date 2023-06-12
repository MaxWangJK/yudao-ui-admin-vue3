import request from '@/config/axios'

export interface EquipmentVO {
  id: number
  entrustId: number
  equipmentId: number
}

// 查询委托设备列列表
export const getEquipmentPage = async (params) => {
  return await request.get({ url: `/entrust/equipment/page`, params })
}

// 查询委托设备列详情
export const getEquipment = async (id: number) => {
  return await request.get({ url: `/entrust/equipment/get?id=` + id })
}

// 新增委托设备列
export const createEquipment = async (data: EquipmentVO) => {
  return await request.post({ url: `/entrust/equipment/create`, data })
}

// 修改委托设备列
export const updateEquipment = async (data: EquipmentVO) => {
  return await request.put({ url: `/entrust/equipment/update`, data })
}

// 删除委托设备列
export const deleteEquipment = async (id: number) => {
  return await request.delete({ url: `/entrust/equipment/delete?id=` + id })
}

// 导出委托设备列 Excel
export const exportEquipment = async (params) => {
  return await request.download({ url: `/entrust/equipment/export-excel`, params })
}
