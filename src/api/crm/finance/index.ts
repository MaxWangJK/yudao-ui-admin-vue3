import request from '@/config/axios'

// CRM 财务票据 VO
export interface FinanceInvoiceVO {
  id: number // 主键
  ticketNumber: string // 票据号
  billDate: Date // 单据日期
  invoiceType: number // 发票类型
  auxiliaryType: number // 辅助类型
  writeOffStatus: number // 核销状态
  customerId: number // 往来单位
  customerName?: string // 往来单位名称
  amount: number // 金额
  remark?: string // 备注
}

// CRM 财务票据 API
export const FinanceInvoiceApi = {
  // 查询CRM 财务票据分页
  getFinanceInvoicePage: async (params: any) => {
    return await request.get({ url: `/crm/finance/invoice/page`, params })
  },

  // 查询CRM 财务票据详情
  getFinanceInvoice: async (id: number) => {
    return await request.get({ url: `/crm/finance/invoice/get?id=` + id })
  },

  // 新增CRM 财务票据
  createFinanceInvoice: async (data: FinanceInvoiceVO) => {
    return await request.post({ url: `/crm/finance/invoice/create`, data })
  },

  // 修改CRM 财务票据
  updateFinanceInvoice: async (data: FinanceInvoiceVO) => {
    return await request.put({ url: `/crm/finance/invoice/update`, data })
  },

  // 删除CRM 财务票据
  deleteFinanceInvoice: async (id: number) => {
    return await request.delete({ url: `/crm/finance/invoice/delete?id=` + id })
  },

  // 导出CRM 财务票据 Excel
  exportFinanceInvoice: async (params) => {
    return await request.download({ url: `/crm/finance/invoice/export-excel`, params })
  },
}
