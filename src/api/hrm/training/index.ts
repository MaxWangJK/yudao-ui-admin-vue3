import request from '@/config/axios'

// 培训信息 VO
export interface TrainingVO {
  id: number // 主键ID
  coursewareId: number // 课件ID，关联courseware表
  trainingName: string // 培训名称
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  startTime: Date // 培训开始时间
  endTime: Date // 培训结束时间
  trainingHours: number // 培训学时
  lecturer: string // 讲师
  trainingLocation: string // 培训地点
  trainingPurpose: string // 培训目的
  deptId: number // 部门ID
}

// 培训信息 API
export const TrainingApi = {
  // 查询培训信息分页
  getTrainingPage: async (params: any) => {
    return await request.get({ url: `/hrm/training/page`, params })
  },

  // 查询培训信息详情
  getTraining: async (id: number) => {
    return await request.get({ url: `/hrm/training/get?id=` + id })
  },

  // 新增培训信息
  createTraining: async (data: TrainingVO) => {
    return await request.post({ url: `/hrm/training/create`, data })
  },

  // 修改培训信息
  updateTraining: async (data: TrainingVO) => {
    return await request.put({ url: `/hrm/training/update`, data })
  },

  // 删除培训信息
  deleteTraining: async (id: number) => {
    return await request.delete({ url: `/hrm/training/delete?id=` + id })
  },

  // 导出培训信息 Excel
  exportTraining: async (params) => {
    return await request.download({ url: `/hrm/training/export-excel`, params })
  }
}