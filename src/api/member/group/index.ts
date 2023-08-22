import request from '@/config/axios'

export interface GroupVO {
  name: string
}

// 查询商城会员分组列表
export const getGroupPage = async (params) => {
  return await request.get({ url: `/member/group/page`, params })
}

// 查询商城会员分组详情
export const getGroup = async (id: number) => {
  return await request.get({ url: `/member/group/get?id=` + id })
}

// 新增商城会员分组
export const createGroup = async (data: GroupVO) => {
  return await request.post({ url: `/member/group/create`, data })
}

// 修改商城会员分组
export const updateGroup = async (data: GroupVO) => {
  return await request.put({ url: `/member/group/update`, data })
}

// 删除商城会员分组
export const deleteGroup = async (id: number) => {
  return await request.delete({ url: `/member/group/delete?id=` + id })
}

// 导出商城会员分组 Excel
export const exportGroup = async (params) => {
  return await request.download({ url: `/member/group/export-excel`, params })
}
