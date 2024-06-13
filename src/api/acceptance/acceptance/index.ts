import request from '@/config/axios'

// 验收 VO
export interface MainVO {
  id: number // 主键Id
  contractId: number // 合同Id
  projectCode: string // 任务书编号
  projectName: string // 任务书名称
  projectLeader: string // 项目负责人
  projectLeaderId: number // 项目负责人ID
  undertakingUnitName: string // 承担单位名称
  undertakingUnitId: number // 承担单位ID
  beginDate: Date // 开始时间
  endDate: Date // 结束时间
  accYear: string // 验收年度
  accDate: Date // 验收时间
  competentDeptId: number // 主管部门ID
  competentDeptName: string // 主管部门
  managerId: number // 主管工程师ID
  managerName: string // 主管工程师
  maintenanceUnitName: string // 维护单位名称
  maintenanceUnitId: number // 维护单位ID
  reviewUnitName: string // 审核单位名称
  reviewUnitId: number // 审核单位ID
  accMode: string // 验收形式
  accResult: string // 验收结果
  state: string // 状态
}

// 验收 API
export const MainApi = {
  // 查询验收分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/acceptance/main/page`, params })
  },

  // 查询验收详情
  getMain: async (id: number) => {
    return await request.get({ url: `/acceptance/main/get?id=` + id })
  },

  // 新增验收
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/acceptance/main/create`, data })
  },

  // 修改验收
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/acceptance/main/update`, data })
  },

  // 删除验收
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/acceptance/main/delete?id=` + id })
  },

  // 导出验收 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/acceptance/main/export-excel`, params })
  },
  // 导入立项
  getListPage: async (params) => {
    return await request.get({ url: `/acceptance/main/contractPage`, params })
  },
 
  generateAcceptance: async (params: any) => {
    return await request.post({ url: `/acceptance/main/generateAcceptance`, params })
  },
  //审核
  auditAcceptance:  async (data: MainVO) => {
    return await request.post({ url: `/acceptance/main/auditAcceptance`, data })
  },
  //提报
  presentingAcceptance:  async (params: any) => {
    return await request.post({ url: `/acceptance/main/presentingAcceptance`, params })
  },
  getAuditList:  async (params) => {
    return await request.get({ url: `/contract/main/getAuditList`, params })
  },
// ==================== 子表（验收详细） ====================

  // 获得验收详细
  getInfoByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/info/get-by-acceptance-id?acceptanceId=` + acceptanceId })
  },

// ==================== 子表（验收项目目标） ====================

  // 获得验收项目目标列表
  getTargetListByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/target/list-by-acceptance-id?acceptanceId=` + acceptanceId })
  },

// ==================== 子表（验收考核指标） ====================

  // 获得验收考核指标列表
  getCheckListByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/check/list-by-acceptance-id?acceptanceId=` + acceptanceId })
  },

// ==================== 子表（验收项目论文成果） ====================

  // 获得验收项目论文成果列表
  getPublicationsListByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/publications/list-by-acceptance-id?acceptanceId=` + acceptanceId })
  },

// ==================== 子表（验收其他成果） ====================

  // 获得验收其他成果列表
  getAchieListByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/achie/list-by-acceptance-id?acceptanceId=` + acceptanceId })
  },

// ==================== 子表（验收经费-新） ====================

  // 获得验收经费-新列表
  getFundsListByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/funds/list-by-acceptance-id?acceptanceId=` + acceptanceId })
  },
}
