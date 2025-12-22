import request from '@/config/axios'

// 项目利润结算 VO
export interface ProjectSettlementVO {
  id: number; // 结算记录ID
  projectId: number; // 项目ID
  name: string; // 项目名称
  piles: string; // 枪数
  settlementPeriod: string; // 结算周期(如:2023-Q1)
  period: number; // 总期数
  startDate: string | Date | number[]; // 结算开始时间
  endDate: string | Date; // 结算结束时间
  settlementDate: string | Date | number[]; // 结算日期
  previousLossCarryover: number; // 上期亏损转结
  grossProfit: number; // 毛利润
  netProfit: number; // 净利润
  settlementStatus: number; // 结算状态
  actualRevenue?: number; // 实际营收
  governmentSubsidy?: number; // 政府补贴收入
  otherIncome?: number; // 其他项目收入
  totalIncome?: number; // 总收入
  incomeRemark?: string; // 收入备注
  electricityCost?: number; // 电费成本
  venueRent?: number; // 场地租金
  venueDeposit?: number; // 项目押金
  projectPromotion?: number; // 项目推介费
  equipmentUpgrade?: number; // 设备更新购置费
  managementCost?: number; // 管理费用
  taxCost?: number; // 税收
  otherExpenses?: number; // 其他支出
  totalExpenses?: number; // 总支出
  shareAmount?: number; // 分成金额
  expenseRemark?: string; // 支出备注
  proofAttachment?: string; // 结算凭证附件
  remark?: string; // 结算备注
  cumulativeNetProfit?: number; // 累积净利润
}

// 查询项目利润结算分页
export const getProjectSettlementPage = async (params: any) => {
  return await request.get({ url: `/crm/project/settlement/page`, params })
}

// 查询项目利润结算详情
export const getProjectSettlement = async (id: number) => {
  return await request.get({ url: `/crm/project/settlement/get?id=` + id })
}

// 新增项目利润结算
export const createProjectSettlement = async (data: ProjectSettlementVO) => {
  return await request.post({ url: `/crm/project/settlement/create`, data })
}

// 修改项目利润结算
export const updateProjectSettlement = async (data: ProjectSettlementVO) => {
  return await request.put({ url: `/crm/project/settlement/update`, data })
}

// 删除项目利润结算
export const deleteProjectSettlement = async (id: number) => {
  return await request.delete({ url: `/crm/project/settlement/delete?id=` + id })
}

// 导出项目利润结算 Excel
export const exportProjectSettlement = async (params: any) => {
  return await request.download({ url: `/crm/project/settlement/export-excel`, params })
}

// 导出项目利润结算明细 Excel
export const exportProjectSettlementDetail = async (params: any) => {
  return await request.download({ url: `/crm/receivable/export-settlement-excel`, params })
}

// 导出项目利润结算明细 DOCX
export const exportProjectSettlementDetailDocx = async (params: any) => {
  return await request.download({ url: `/crm/project/settlement/export-docx`, params })
}

// 项目利润结算
export const settelmentProjectSettlementDetail = async (id: number) => {
  return await request.post({ url: `/crm/project/settlement/generate?id=` + id })
}
