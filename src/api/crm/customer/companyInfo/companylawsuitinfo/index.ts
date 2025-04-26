import request from '@/config/axios'

// 企业法律诉讼信息 API
export const CompanyLawsuitInfoApi = {
  // 查询企业法律诉讼信息分页
  getCompanyLawsuitInfoPage: async (params: any) => {
    return await request.get({ url: `/crm/company-lawsuit-info/page`, params })
  },

}