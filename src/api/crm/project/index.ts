import request from '@/config/axios'

// 项目利润结算 VO
export interface ProjectSettlementVO {
  id: number // 结算记录ID
  projectId: number // 关联项目ID
  settlementPeriod: string // 结算周期(如:2023-Q1)
  settlementDate: Date // 结算日期
  actualRevenue: number // 实际营收
  governmentSubsidy: number // 政府补贴收入
  otherIncome: number // 其他项目收入
  totalIncome: number // 总收入
  incomeRemark: string // 收入备注
  electricityCost: number // 电费成本
  venueRent: number // 场地租金
  venueDeposit: number // 项目押金
  projectPromotion: number // 项目推介费
  equipmentUpgrade: number // 设备更新购置费
  managementCost: number // 管理费用
  taxCost: number // 税收
  netProfit: number // 净利润
  expenseRemark: string // 支出备注
  settlementStatus: number // 结算状态
  proofAttachment: string // 结算凭证附件
  remark: string // 结算备注
}

// 项目利润结算 API
export const ProjectSettlementApi = {
  // 查询项目利润结算分页
  getProjectSettlementPage: async (params: any) => {
    return await request.get({ url: `/crm/project-settlement/page`, params })
  },

  // 查询项目利润结算详情
  getProjectSettlement: async (id: number) => {
    return await request.get({ url: `/crm/project-settlement/get?id=` + id })
  },

  // 新增项目利润结算
  createProjectSettlement: async (data: ProjectSettlementVO) => {
    return await request.post({ url: `/crm/project-settlement/create`, data })
  },

  // 修改项目利润结算
  updateProjectSettlement: async (data: ProjectSettlementVO) => {
    return await request.put({ url: `/crm/project-settlement/update`, data })
  },

  // 删除项目利润结算
  deleteProjectSettlement: async (id: number) => {
    return await request.delete({ url: `/crm/project-settlement/delete?id=` + id })
  },

  // 导出项目利润结算 Excel
  exportProjectSettlement: async (params) => {
    return await request.download({ url: `/crm/project-settlement/export-excel`, params })
  },
}