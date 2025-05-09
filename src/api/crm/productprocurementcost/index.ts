import request from '@/config/axios'

// 产品采购成本 VO
export interface ProductProcurementCostVO {
  projectId: number // 产品ID
  projectCode: number // 产品编号
  customerPrice: number // 客单价
  purchaseCost: number // 采购成本
  agentFeePreReturn: number // 代理费前返比例/金额
  agentFeePostReturn: number // 代理费后返比例/金额
  onlineMarkupRate: number // 线上溢价率
  offlineMarkupRate: number // 线下溢价率
  taxCost: number // 税费成本
  managementCost: number // 管理成本
  settlementReconciliationCost: number // 结算对账成本
  settlementInvoiceCost: number // 结算开票成本
  consultantOrderCost: number // 顾问订单成本
  markupCommission: number // 溢价分佣
  consultantManagement: number // 顾问管理
  remark: string // 备注
}

// 产品采购成本 API
export const ProductProcurementCostApi = {
  // 查询产品采购成本分页
  getProductProcurementCostPage: async (params: any) => {
    return await request.get({ url: `/crm/product-procurement-cost/page`, params })
  },

  // 查询产品采购成本详情
  getProductProcurementCost: async (id: number) => {
    return await request.get({ url: `/crm/product-procurement-cost/get?id=` + id })
  },

  // 新增产品采购成本
  createProductProcurementCost: async (data: ProductProcurementCostVO) => {
    return await request.post({ url: `/crm/product-procurement-cost/create`, data })
  },

  // 修改产品采购成本
  updateProductProcurementCost: async (data: ProductProcurementCostVO) => {
    return await request.put({ url: `/crm/product-procurement-cost/update`, data })
  },

  // 删除产品采购成本
  deleteProductProcurementCost: async (id: number) => {
    return await request.delete({ url: `/crm/product-procurement-cost/delete?id=` + id })
  },

  // 导出产品采购成本 Excel
  exportProductProcurementCost: async (params) => {
    return await request.download({ url: `/crm/product-procurement-cost/export-excel`, params })
  },
}