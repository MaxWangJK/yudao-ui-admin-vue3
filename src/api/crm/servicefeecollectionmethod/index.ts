import request from '@/config/axios'

// 服务费收取方式 VO
export interface ServiceFeeCollectionMethodVO {
  id: number // 主键
  type: number // 类型
  productDetail: string // 产品明细
  customerPrice: number // 客单价
  unit: number // 单位
  procurementCost: number // 采购成本
  profit: number // 客单价 - 采购成本
  describe: string // 说明
}

// 服务费收取方式 API
export const ServiceFeeCollectionMethodApi = {
  // 查询服务费收取方式分页
  getServiceFeeCollectionMethodPage: async (params: any) => {
    return await request.get({ url: `/crm/service-fee-collection-method/page`, params })
  },

  // 查询服务费收取方式详情
  getServiceFeeCollectionMethod: async (id: number) => {
    return await request.get({ url: `/crm/service-fee-collection-method/get?id=` + id })
  },

  // 新增服务费收取方式
  createServiceFeeCollectionMethod: async (data: ServiceFeeCollectionMethodVO) => {
    return await request.post({ url: `/crm/service-fee-collection-method/create`, data })
  },

  // 修改服务费收取方式
  updateServiceFeeCollectionMethod: async (data: ServiceFeeCollectionMethodVO) => {
    return await request.put({ url: `/crm/service-fee-collection-method/update`, data })
  },

  // 删除服务费收取方式
  deleteServiceFeeCollectionMethod: async (id: number) => {
    return await request.delete({ url: `/crm/service-fee-collection-method/delete?id=` + id })
  },

  // 导出服务费收取方式 Excel
  exportServiceFeeCollectionMethod: async (params) => {
    return await request.download({ url: `/crm/service-fee-collection-method/export-excel`, params })
  },
}