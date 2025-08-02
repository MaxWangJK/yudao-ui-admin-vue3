import request from '@/config/axios'

export interface ReceivableVO {
  id: number
  no: string
  planId?: number
  period?: number // 期数
  customerId?: number
  customerName?: string
  contractId?: number
  receivableType: number
  paymentType: number
  deptId: number
  deptName?: string
  projectId?: number
  contract?: {
    id?: number
    name?: string
    no: string
    totalPrice: number
  }
  auditStatus: number
  processInstanceId: number
  returnTime: Date
  returnType: number
  transactionType: number // 交易类型：0-付款，1-收款
  price: number
  ownerUserId: number
  ownerUserName?: string
  remark: string
  creator: string // 创建人
  creatorName?: string // 创建人名称
  createTime: Date // 创建时间
  updateTime: Date // 更新时间
}

// 查询回款列表
export const getReceivablePage = async (params) => {
  return await request.get({ url: `/crm/receivable-other/page`, params })
}

// 查询回款列表
export const getReceivablePageByCustomer = async (params) => {
  return await request.get({ url: `/crm/receivable-other/page-by-customer`, params })
}

// 查询回款详情
export const getReceivable = async (id: number) => {
  return await request.get({ url: `/crm/receivable-other/get?id=` + id })
}

// 新增回款
export const createReceivable = async (data: ReceivableVO) => {
  return await request.post({ url: `/crm/receivable-other/create`, data })
}

// 修改回款
export const updateReceivable = async (data: ReceivableVO) => {
  return await request.put({ url: `/crm/receivable-other/update`, data })
}

// 删除回款
export const deleteReceivable = async (id: number) => {
  return await request.delete({ url: `/crm/receivable-other/delete?id=` + id })
}

// 导出回款 Excel
export const exportReceivable = async (params) => {
  return await request.download({ url: `/crm/receivable-other/export-excel`, params })
}

// 提交审核
export const submitReceivable = async (id: number) => {
  return await request.put({ url: `/crm/receivable-other/submit?id=${id}` })
}

// 获得待审核回款数量
export const getAuditReceivableCount = async () => {
  return await request.get({ url: '/crm/receivable-other/audit-count' })
}

// 查询收付主体汇总金额
export const queryReceivableSummary = async () => {
  return await request.get({ url: '/crm/receivable-other/query-summary' })
}
