import request from '@/config/axios'

export interface UseLogVO {
  id: number
  equipmentId: number
  type: byte
  entrustId: number
}

// 查询设备使用记录列表
export const getUseLogPage = async (params) => {
  return await request.get({ url: `/equipment/use-log/page`, params })
}

// 查询设备使用记录详情
export const getUseLog = async (id: number) => {
  return await request.get({ url: `/equipment/use-log/get?id=` + id })
}

// 新增设备使用记录
export const createUseLog = async (data: UseLogVO) => {
  return await request.post({ url: `/equipment/use-log/create`, data })
}

// 修改设备使用记录
export const updateUseLog = async (data: UseLogVO) => {
  return await request.put({ url: `/equipment/use-log/update`, data })
}

// 删除设备使用记录
export const deleteUseLog = async (id: number) => {
  return await request.delete({ url: `/equipment/use-log/delete?id=` + id })
}

// 导出设备使用记录 Excel
export const exportUseLog = async (params) => {
  return await request.download({ url: `/equipment/use-log/export-excel`, params })
}
