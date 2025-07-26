import request from '@/config/axios'

export interface ReceivablePlanVO {
  id: number
  period: number
  receivableId: number[]
  price: number
  returnTime: Date
  remindDays: number
  returnType: number
  remindTime: Date
  customerId: number
  customerName?: string
  deptId: number
  deptName?: string
  contractId?: number
  contractNo?: string
  status: number
  type: number
  auditStatus: number
  processInstanceId: string
  ownerUserId: number
  ownerUserName?: string
  remark: string
  creator: string // 创建人
  creatorName?: string // 创建人名称
  createTime: Date // 创建时间
  updateTime: Date // 更新时间
  receivable?: [{
    price: number
    returnTime: Date
  }]
}

// 查询收款计划列表
export const getReceivablePlanPage = async (params) => {
  return await request.get({ url: `/crm/receivable-plan/page`, params })
}

// 查询收款计划列表
export const getReceivablePlanPageByCustomer = async (params) => {
  return await request.get({ url: `/crm/receivable-plan/page-by-customer`, params })
}

// 查询收款计划详情
export const getReceivablePlan = async (id: number) => {
  return await request.get({ url: `/crm/receivable-plan/get?id=` + id })
}

// 查询收款计划下拉数据
export const getReceivablePlanSimpleList = async (customerId: number, contractId: number) => {
  return await request.get({
    url: `/crm/receivable-plan/simple-list?customerId=${customerId}&contractId=${contractId}`
  })
}

// 新增收款计划
export const createReceivablePlan = async (data: ReceivablePlanVO) => {
  return await request.post({ url: `/crm/receivable-plan/create`, data })
}

// 修改收款计划
export const updateReceivablePlan = async (data: ReceivablePlanVO) => {
  return await request.put({ url: `/crm/receivable-plan/update`, data })
}

// 删除收款计划
export const deleteReceivablePlan = async (id: number) => {
  return await request.delete({ url: `/crm/receivable-plan/delete?id=` + id })
}

// 导出收款计划 Excel
export const exportReceivablePlan = async (params) => {
  return await request.download({ url: `/crm/receivable-plan/export-excel`, params })
}

// 获得待收款提醒数量
export const getReceivablePlanRemindCount = async () => {
  return await request.get({ url: '/crm/receivable-plan/remind-count' })
}

// 提交支出申请审核
export const submitReceivablePlan = async (id: number) => {
  return await request.put({ url: `/crm/receivable-plan/submit?id=${id}`})
}

// 获取汇总数据
export const getWaitPayData = async () => {
  return await request.get({ url: `/crm/receivable-plan/getWaitPayData`})
}

