import request from '@/config/axios'

// CRM 财务票据核销 VO
export interface CrmFinanceWriteoffRespVO {
  customerId: number; // 往来单位
  customerName: string; // 往来单位名称
  unwrittenOffIncomeInvoiceAmount: string; // 未核销收款票据金额
  unwrittenOffIncomeAmount: string; // 未核销收款金额
  unwrittenOffIncomeDiffAmount: string; // 未核销收款差额
  unwrittenOffOutcomeInvoiceAmount: string; // 未核销付款票据金额
  unwrittenOffOutcomeAmount: string; // 未核销付款金额
  unwrittenOffOutcomeDiffAmount: string; // 未核销付款差额
}


// CRM 财务票据 API
export const FinanceWriteoffApi = {
  // 查询CRM 财务票据核销分页
  getFinanceInvoicePage: async (params: any) => {
    return await request.get({ url: `/crm/finance/writeoff/page`, params })
  },
}
