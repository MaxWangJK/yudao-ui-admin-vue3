import request from '@/config/axios'

// 变更申请 VO
export interface MainVO {
  id: number // 主键Id
  contractId: number // 任务书Id
  projectName: string // 项目名称
  projectLeader: string // 项目负责人
  projectLeaderId: string // 项目负责人Id
  projectCode: string // 项目编号
  bfChange: string // 变更前
  afChange: string // 变更后
  detailReasons: string // 详细原因及具体举措
  year: string // 变更年度
  changeType: [] // 变更类型;1:延长期限；2:调整经费；3:调整负责人；4:调整设备；5:其他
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

// 变更申请 API
export const MainApi = {
  // 查询变更申请分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/change/main/page`, params })
  },

  // 查询变更申请详情
  getMain: async (id: number) => {
    return await request.get({ url: `/change/main/get?id=` + id })
  },

  // 新增变更申请
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/change/main/create`, data })
  },

  // 修改变更申请
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/change/main/update`, data })
  },

  // 删除变更申请
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/change/main/delete?id=` + id })
  },

  // 导出变更申请 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/change/main/export-excel`, params })
  },

  // 选择在研任务书
  getListPage: async (params) => {
    return await request.get({ url: `/contract/main/page`, params })
  },

  generateChange: async (params: any) => {
    return await request.post({ url: `/change/main/create`, params })
  },
}
