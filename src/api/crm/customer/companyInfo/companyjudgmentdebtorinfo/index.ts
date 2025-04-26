import request from '@/config/axios'

// 企业被执行人信息 API
export const CompanyJudgmentDebtorInfoApi = {
  // 查询企业被执行人信息分页
  getCompanyJudgmentDebtorInfoPage: async (params: any) => {
    return await request.get({ url: `/crm/company-judgment-debtor-info/page`, params })
  },

}