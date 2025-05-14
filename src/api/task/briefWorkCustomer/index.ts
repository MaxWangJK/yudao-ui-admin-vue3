import request from '@/config/axios'

// 工作简报客户 VO
export interface BriefWorkCustomerVO {
  briefId: number // 简报ID
  customerId: number // 客户Id
}

// 工作简报客户 API
export const BriefWorkCustomerApi = {
  // 查询工作简报客户分页
  getBriefWorkCustomerPage: async (params: any) => {
    return await request.get({ url: `/tts/brief-work-customer/page`, params })
  },

  // 查询工作简报客户详情
  getBriefWorkCustomer: async (id: number) => {
    return await request.get({ url: `/tts/brief-work-customer/get?id=` + id })
  },

  // 新增工作简报客户
  createBriefWorkCustomer: async (data: BriefWorkCustomerVO) => {
    return await request.post({ url: `/tts/brief-work-customer/create`, data })
  },

  // 修改工作简报客户
  updateBriefWorkCustomer: async (data: BriefWorkCustomerVO) => {
    return await request.put({ url: `/tts/brief-work-customer/update`, data })
  },

  // 删除工作简报客户
  deleteBriefWorkCustomer: async (id: number) => {
    return await request.delete({ url: `/tts/brief-work-customer/delete?id=` + id })
  },

  // 导出工作简报客户 Excel
  exportBriefWorkCustomer: async (params) => {
    return await request.download({ url: `/tts/brief-work-customer/export-excel`, params })
  }
}