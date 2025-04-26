import request from '@/config/axios'

// 股东数据 API
export const PartnerDataApi = {
  // 查询股东数据分页
  getPartnerDataPage: async (params: any) => {
    return await request.get({ url: `/crm/partner-data/page`, params })
  },

}