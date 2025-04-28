import request from '@/config/axios'

// 组织机构 VO
export interface OrganizationsVO {
  id: number // 主键
  orgName: string // 机构名称
  workplace: string // 工作地址
  corpId: string // 企业微信凭证
  corpSecret: string // 企业微信凭证密钥
  subjectName: string // 主体名称
  creditCode: string // 统一信用代码
  legalRepresentative: string // 法人代表
  registeredAddress: string // 注册地址
  bankName: string // 开户行
  bankAccount: string // 银行账号
  businessLicense: string // 营业执照文件路径
}

// 组织机构 API
export const OrganizationsApi = {
  // 查询组织机构分页
  getOrganizationsPage: async (params: any) => {
    return await request.get({ url: `/system/organizations/page`, params })
  },

  // 查询组织机构详情
  getOrganizations: async (id: number) => {
    return await request.get({ url: `/system/organizations/get?id=` + id })
  },

  // 新增组织机构
  createOrganizations: async (data: OrganizationsVO) => {
    return await request.post({ url: `/system/organizations/create`, data })
  },

  // 修改组织机构
  updateOrganizations: async (data: OrganizationsVO) => {
    return await request.put({ url: `/system/organizations/update`, data })
  },

  // 删除组织机构
  deleteOrganizations: async (id: number) => {
    return await request.delete({ url: `/system/organizations/delete?id=` + id })
  },

  // 导出组织机构 Excel
  exportOrganizations: async (params) => {
    return await request.download({ url: `/system/organizations/export-excel`, params })
  }
}