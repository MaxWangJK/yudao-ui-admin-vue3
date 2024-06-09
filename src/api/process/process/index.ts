import request from '@/config/axios'

// 执行 VO
export interface MainVO {
  id: number // 主键id
  contractId: number // 任务书Id
  projectCode: string // 任务书编号
  projectName: string // 任务书名称
  projectLeader: string // 项目负责人
  projectLeaderId: string // 项目负责人ID
  undertakingUnitName: string // 承担单位名称
  undertakingUnitId: string // 承担单位ID
  projectObjectives: string // 项目目标
  projectEvaluation: string // 考核指标
  processDate: string // 执行时间区段
  deviation: string // 是否偏差
  reason: string // 偏差原因
  schedule: string // 实际进度
}

// 执行 API
export const MainApi = {
  // 查询执行分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/process/main/page`, params })
  },

  // 查询执行详情
  getMain: async (id: number) => {
    return await request.get({ url: `/process/main/get?id=` + id })
  },

  // 新增执行
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/process/main/create`, data })
  },

  // 修改执行
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/process/main/update`, data })
  },

  // 删除执行
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/process/main/delete?id=` + id })
  },

  // 导出执行 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/process/main/export-excel`, params })
  },
}