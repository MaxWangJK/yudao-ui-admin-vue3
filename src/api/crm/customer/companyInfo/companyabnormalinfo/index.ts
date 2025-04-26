import request from '@/config/axios'

// 企业经营异常信息 API
export const CompanyAbnormalInfoApi = {
  // 查询企业经营异常信息分页
  getCompanyAbnormalInfoPage: async (params: any) => {
    return await request.get({ url: `/crm/company-abnormal-info/page`, params })
  },

}