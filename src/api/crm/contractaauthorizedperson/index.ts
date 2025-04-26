import request from '@/config/axios'

// 合同甲方授权人信息 VO
export interface ContractAAuthorizedPersonVO {
  id: number // ID
  contractId: number // 合同ID
  customerContactId: number // 客户联系人ID
  customerName: string // 姓名
  authPersonType: number // 授权人类型
  phoneNumber: string // 手机号
  wechat: string // 微信号
  idNumber: string // 身份证号
  email: string // 电子邮箱
  deletedFlag: number // 删除标记：1-正常，-1-已删除
}

// 合同甲方授权人信息 API
export const ContractAAuthorizedPersonApi = {
  // 查询合同甲方授权人信息分页
  getContractAAuthorizedPersonPage: async (params: any) => {
    return await request.get({ url: `/crm/contract-A-authorized-person/page`, params })
  },

  // 查询合同甲方授权人信息详情
  getContractAAuthorizedPerson: async (id: number) => {
    return await request.get({ url: `/crm/contract-A-authorized-person/get?id=` + id })
  },

  // 新增合同甲方授权人信息
  createContractAAuthorizedPerson: async (data: ContractAAuthorizedPersonVO) => {
    return await request.post({ url: `/crm/contract-A-authorized-person/create`, data })
  },

  // 修改合同甲方授权人信息
  updateContractAAuthorizedPerson: async (data: ContractAAuthorizedPersonVO) => {
    return await request.put({ url: `/crm/contract-A-authorized-person/update`, data })
  },

  // 删除合同甲方授权人信息
  deleteContractAAuthorizedPerson: async (id: number) => {
    return await request.delete({ url: `/crm/contract-A-authorized-person/delete?id=` + id })
  },

  // 导出合同甲方授权人信息 Excel
  exportContractAAuthorizedPerson: async (params) => {
    return await request.download({ url: `/crm/contract-A-authorized-person/export-excel`, params })
  }
}