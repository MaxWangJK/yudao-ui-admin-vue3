import request from '@/config/axios'


// 企业分支机构信息 API
export const CompanyBranchInfoApi = {
  // 查询企业分支机构信息分页
  getCompanyBranchInfoPage: async (params: any) => {
    return await request.get({ url: `/crm/company-branch-info/page`, params })
  },

}