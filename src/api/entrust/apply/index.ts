import request from '@/config/axios'

export interface ApplyVO {
  id: number
  entrustId: number
  memberId: number
  status: byte
  isPresent: boolean
}

// 查询委托申请列列表
export const getApplyPage = async (params) => {
  return await request.get({ url: `/entrust/apply/page`, params })
}

// 查询委托申请列详情
export const getApply = async (id: number) => {
  return await request.get({ url: `/entrust/apply/get?id=` + id })
}

// 新增委托申请列
export const createApply = async (data: ApplyVO) => {
  return await request.post({ url: `/entrust/apply/create`, data })
}

// 修改委托申请列
export const updateApply = async (data: ApplyVO) => {
  return await request.put({ url: `/entrust/apply/update`, data })
}

// 删除委托申请列
export const deleteApply = async (id: number) => {
  return await request.delete({ url: `/entrust/apply/delete?id=` + id })
}

// 导出委托申请列 Excel
export const exportApply = async (params) => {
  return await request.download({ url: `/entrust/apply/export-excel`, params })
}
