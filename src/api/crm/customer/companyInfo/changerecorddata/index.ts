import request from '@/config/axios'

// 工商变更数据 API
export const ChangeRecordDataApi = {
  // 查询工商变更数据分页
  getChangeRecordDataPage: async (params: any) => {
    return await request.get({ url: `/crm/change-record-data/page`, params })
  },

}