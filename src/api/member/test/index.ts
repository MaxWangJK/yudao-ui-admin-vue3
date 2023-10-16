import request from '@/config/axios'

export interface TestVO {
  id: number
  name: string
}

// 查询会员标签列表
export const getTestPage = async (params) => {
  return await request.get({ url: `/member/test/page`, params })
}

// 查询会员标签详情
export const getTest = async (id: number) => {
  return await request.get({ url: `/member/test/get?id=` + id })
}

// 新增会员标签
export const createTest = async (data: TestVO) => {
  return await request.post({ url: `/member/test/create`, data })
}

// 修改会员标签
export const updateTest = async (data: TestVO) => {
  return await request.put({ url: `/member/test/update`, data })
}

// 删除会员标签
export const deleteTest = async (id: number) => {
  return await request.delete({ url: `/member/test/delete?id=` + id })
}

// 导出会员标签 Excel
export const exportTest = async (params) => {
  return await request.download({ url: `/member/test/export-excel`, params })
}
