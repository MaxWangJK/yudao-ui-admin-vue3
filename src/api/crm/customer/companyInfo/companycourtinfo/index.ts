import request from '@/config/axios'

// 企业法院公告信息 API
export const CompanyCourtInfoApi = {
  // 查询企业法院公告信息分页
  getCompanyCourtInfoPage: async (params: any) => {
    return await request.get({ url: `/crm/company-court-info/page`, params })
  },

}