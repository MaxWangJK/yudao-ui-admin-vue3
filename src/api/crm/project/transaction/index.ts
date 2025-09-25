import request from '@/config/axios'

// CRM项目往来明细 VO
export interface ProjectTransactionDetailVO {
  id: number // 主键ID
  projectId: number // 关联项目ID
  projectName: string // 项目名称
  date: Date // 缴存日期
  userId: number // 投资人
  userName: string // 投资人名称
  investmentAmount: number // 投资金额
  saveAmount: number // 缴存金额
  remainAmount: number // 余额

}

// 查询CRM项目往来明细分页
export const getProjectTransactionDetailPage = async (params: any) => {
  return await request.get({ url: `/crm/project/transaction-detail/page`, params })
}

// 查询CRM项目往来明细详情
export const getProjectTransactionDetail = async (id: number) => {
  return await request.get({ url: `/crm/project/transaction-detail/get?id=` + id })
}

// 新增CRM项目往来明细
export const createProjectTransactionDetail = async (data: ProjectTransactionDetailVO) => {
  return await request.post({ url: `/crm/project/transaction-detail/create`, data })
}

// 修改CRM项目往来明细
export const updateProjectTransactionDetail = async (data: ProjectTransactionDetailVO) => {
  return await request.put({ url: `/crm/project/transaction-detail/update`, data })
}

// 删除CRM项目往来明细
export const deleteProjectTransactionDetail = async (id: number) => {
  return await request.delete({ url: `/crm/project/transaction-detail/delete?id=` + id })
}

// 导出CRM项目往来明细 Excel
export const exportProjectTransactionDetail = async (params: any) => {
  return await request.download({ url: `/crm/project/transaction-detail/export-excel`, params })
}

// 查询CRM项目往来明细分页合计
export const getProjectTransactionDetailTotal = async (params: any) => {
  return await request.get({ url: `/crm/project/transaction-detail/page-total`, params })
}