import request from '@/config/axios'

// 执行主 VO
export interface MainVO {
  id: number // id
  contractId: number // 合同主键Id
  contractCode: string // 合同编号
  section: string // 执行区段
  progress: string // 进展情况（正常，拖延，停顿）
  directorId: string // 负责人Id
  director: string // 负责人姓名
  competentDeptId: string // 主管部门ID
  competentDeptName: string // 主管部门
  managerId: string // 主管工程师ID
  managerName: string // 主管工程师
}

// 执行主 API
export const MainApi = {
  // 查询执行主分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/process/main/page`, params })
  },

  // 查询执行主详情
  getMain: async (id: number) => {
    return await request.get({ url: `/process/main/get?id=` + id })
  },

  // 新增执行主
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/process/main/create`, data })
  },

  // 修改执行主
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/process/main/update`, data })
  },

  // 删除执行主
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/process/main/delete?id=` + id })
  },

  // 导出执行主 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/process/main/export-excel`, params })
  },

// ==================== 子表（执行经费情况） ====================

  // 获得执行经费情况列表
  getFundsListByProcessId: async (processId) => {
    return await request.get({ url: `/process/main/funds/list-by-process-id?processId=` + processId })
  },

// ==================== 子表（执行详细信息） ====================

  // 获得执行详细信息
  getInfoByProcessId: async (processId) => {
    return await request.get({ url: `/process/main/info/get-by-process-id?processId=` + processId })
  },
}
