import request from '@/config/axios'

// 变更主 VO
export interface MainVO {
  id: number // id
  contractId: number // 合同ID
  changeType: string // 变更类型
  changeContent: string // 变更内容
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

// 变更主 API
export const MainApi = {
  // 查询变更主分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/change/main/page`, params })
  },

  // 查询变更主详情
  getMain: async (id: number) => {
    return await request.get({ url: `/change/main/get?id=` + id })
  },

  // 新增变更主
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/change/main/create`, data })
  },

  // 修改变更主
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/change/main/update`, data })
  },

  // 删除变更主
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/change/main/delete?id=` + id })
  },

  // 导出变更主 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/change/main/export-excel`, params })
  },
}
