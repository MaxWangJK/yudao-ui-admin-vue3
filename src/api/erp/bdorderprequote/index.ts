import request from '@/config/axios'

// erp商务预报价 VO
export interface BdOrderPreQuoteVO {
  orderId: string // 报价单ID
  sypplierId: number // 供应商id
  orderStatusId: number // 工单状态
  fpTime: Date // 分配时间
  pickOrderTime: Date // 接单时间
  startPriceTime: Date // 开始报价时间
  needEndTime: Date // 最晚报价时间
  endPriceTime: Date // 结束报价时间
  closeOrderTime: Date // 关单时间
  cancelRemark: string // 取消工单原因
  priceUserRemark: string // 报价者备注
  dispUserId: number // 派单者id
  pickUserId: number // 接单者id
  priceUserId: number // 报价者id
  address: string // 地址
  expedited: number // 加急
}

// erp商务预报价 API
export const BdOrderPreQuoteApi = {
  // 查询erp商务预报价分页
  getBdOrderPreQuotePage: async (params: any) => {
    return await request.get({ url: `/erp/bd-order-pre-quote/page`, params })
  },

  // 查询erp商务预报价详情
  getBdOrderPreQuote: async (id: number) => {
    return await request.get({ url: `/erp/bd-order-pre-quote/get?id=` + id })
  },

  // 新增erp商务预报价
  createBdOrderPreQuote: async (data: BdOrderPreQuoteVO) => {
    return await request.post({ url: `/erp/bd-order-pre-quote/create`, data })
  },

  // 修改erp商务预报价
  updateBdOrderPreQuote: async (data: BdOrderPreQuoteVO) => {
    return await request.put({ url: `/erp/bd-order-pre-quote/update`, data })
  },

  // 删除erp商务预报价
  deleteBdOrderPreQuote: async (id: number) => {
    return await request.delete({ url: `/erp/bd-order-pre-quote/delete?id=` + id })
  },

  // 导出erp商务预报价 Excel
  exportBdOrderPreQuote: async (params) => {
    return await request.download({ url: `/erp/bd-order-pre-quote/export-excel`, params })
  },

// ==================== 子表（Erp单据文件） ====================

  // 获得Erp单据文件列表
  getOrderFileListByOrderId: async (orderId) => {
    return await request.get({ url: `/erp/bd-order-pre-quote/order-file/list-by-order-id?orderId=` + orderId })
  }
}