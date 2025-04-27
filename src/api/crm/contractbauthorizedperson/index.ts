import request from '@/config/axios'

// 合同乙方授权人信息 VO
export interface ContractBAuthorizedPersonVO {
  id: number // ID
  contractId: number // 合同ID
  userId: number // 用户ID
  name: string // 姓名
  authType: number // 类别：商旅负责人、技术负责人、服务对接人
  postId: number // 岗位
  userRank: number // 职级
  authDesc: string // 权限说明
  phoneNumber: string // 手机号
  wechat: string // 微信号
  email: string // 电子邮箱
  deletedFlag: number // 删除标记：1-正常，-1-已删除
}

// 合同乙方授权人信息 API
export const ContractBAuthorizedPersonApi = {
  // 查询合同乙方授权人信息分页
  getContractBAuthorizedPersonPage: async (params: any) => {
    return await request.get({ url: `/crm/contract-B-authorized-person/page`, params })
  },

  // 查询合同乙方授权人信息详情
  getContractBAuthorizedPerson: async (id: number) => {
    return await request.get({ url: `/crm/contract-B-authorized-person/get?id=` + id })
  },

  // 新增合同乙方授权人信息
  createContractBAuthorizedPerson: async (data: ContractBAuthorizedPersonVO) => {
    return await request.post({ url: `/crm/contract-B-authorized-person/create`, data })
  },

  // 修改合同乙方授权人信息
  updateContractBAuthorizedPerson: async (data: ContractBAuthorizedPersonVO) => {
    return await request.put({ url: `/crm/contract-B-authorized-person/update`, data })
  },

  // 删除合同乙方授权人信息
  deleteContractBAuthorizedPerson: async (id: number) => {
    return await request.delete({ url: `/crm/contract-B-authorized-person/delete?id=` + id })
  },

  // 导出合同乙方授权人信息 Excel
  exportContractBAuthorizedPerson: async (params) => {
    return await request.download({ url: `/crm/contract-B-authorized-person/export-excel`, params })
  }
}