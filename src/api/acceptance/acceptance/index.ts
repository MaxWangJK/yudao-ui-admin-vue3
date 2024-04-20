import request from '@/config/axios'

// 验收主 VO
export interface MainVO {
  id: number // id
  contractId: string // 合同主键ID
  code: string // 课题编号
  year: string // 年度
  name: string // 课题名称
  beginDate: string // 开始时间
  endDate: string // 结束时间
  competentDeptId: string // 主管部门ID
  competentDeptName: string // 主管部门
  managerId: string // 主管工程师ID
  managerName: string // 主管工程师
  maintenanceUnitName: string // 维护单位名称
  maintenanceUnitId: string // 维护单位ID
  undertakingUnitName: string // 承担单位名称
  undertakingUnitId: string // 承担单位ID
  reviewUnitName: string // 审核单位名称
  reviewUnitId: string // 审核单位ID
  state: string // 状态
}

// 验收主 API
export const MainApi = {
  // 查询验收主分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/acceptance/main/page`, params })
  },

  // 查询验收主详情
  getMain: async (id: number) => {
    return await request.get({ url: `/acceptance/main/get?id=` + id })
  },

  // 新增验收主
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/acceptance/main/create`, data })
  },

  // 修改验收主
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/acceptance/main/update`, data })
  },

  // 删除验收主
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/acceptance/main/delete?id=` + id })
  },

  // 导出验收主 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/acceptance/main/export-excel`, params })
  },

// ==================== 子表（验收经费） ====================

  // 获得验收经费列表
  getFundsListByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/funds/list-by-acceptance-id?acceptanceId=` + acceptanceId })
  },

// ==================== 子表（验收详细信息） ====================

  // 获得验收详细信息
  getInfoByAcceptanceId: async (acceptanceId) => {
    return await request.get({ url: `/acceptance/main/info/get-by-acceptance-id?acceptanceId=` + acceptanceId })
  },
}
