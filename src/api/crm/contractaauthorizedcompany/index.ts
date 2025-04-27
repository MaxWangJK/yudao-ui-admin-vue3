import request from '@/config/axios'

// 合同甲方关联单位 VO
export interface ContractAAuthorizedCompanyVO {
  id: number // ID
  contractId: number // 合同ID
  customerName: string // 单位名称
  unifiedCreditCode: string // 统一社会信用代码
  invoicingAddress: string // 开票地址
  invoicingTelephone: string // 开票电话
  companyBank: string // 开户行
  companyAccount: string // 开户账号
  companyAddress: string // 通讯地址
  deletedFlag: number // 删除标记：1-正常，-1-已删除
}

// 合同甲方关联单位 API
export const ContractAAuthorizedCompanyApi = {
  // 查询合同甲方关联单位分页
  getContractAAuthorizedCompanyPage: async (params: any) => {
    return await request.get({ url: `/crm/contract-A-authorized-company/page`, params })
  },

  // 查询合同甲方关联单位详情
  getContractAAuthorizedCompany: async (id: number) => {
    return await request.get({ url: `/crm/contract-A-authorized-company/get?id=` + id })
  },

  // 新增合同甲方关联单位
  createContractAAuthorizedCompany: async (data: ContractAAuthorizedCompanyVO) => {
    return await request.post({ url: `/crm/contract-A-authorized-company/create`, data })
  },

  // 修改合同甲方关联单位
  updateContractAAuthorizedCompany: async (data: ContractAAuthorizedCompanyVO) => {
    return await request.put({ url: `/crm/contract-A-authorized-company/update`, data })
  },

  // 删除合同甲方关联单位
  deleteContractAAuthorizedCompany: async (id: number) => {
    return await request.delete({ url: `/crm/contract-A-authorized-company/delete?id=` + id })
  },

  // 导出合同甲方关联单位 Excel
  exportContractAAuthorizedCompany: async (params) => {
    return await request.download({ url: `/crm/contract-A-authorized-company/export-excel`, params })
  }
}