import request from '@/config/axios'

// 任务 VO
export interface ProjectTaskVO {
  id: number // 唯一主键
  taskName: string // 任务名称
  userId: number // 任务负责人
  taskLevel: number // 任务优先级
  startDate: Date // 开始日期
  endDate: Date // 截止日期
  attachment: string // 任务附件
  taskDescribe: string // 任务描述
  taskProgress: number // 任务进度
  projectId: number // 项目Id
  taskState: number // 任务状态
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
}

// 任务 API
export const ProjectTaskApi = {
  // 查询任务分页
  getProjectTaskPage: async (params: any) => {
    return await request.get({ url: `/tts/project-task/page`, params })
  },

  // 查询任务详情
  getProjectTask: async (id: number) => {
    return await request.get({ url: `/tts/project-task/get?id=` + id })
  },

  // 新增任务
  createProjectTask: async (data: ProjectTaskVO) => {
    return await request.post({ url: `/tts/project-task/create`, data })
  },

  // 修改任务
  updateProjectTask: async (data: ProjectTaskVO) => {
    return await request.put({ url: `/tts/project-task/update`, data })
  },

  // 删除任务
  deleteProjectTask: async (id: number) => {
    return await request.delete({ url: `/tts/project-task/delete?id=` + id })
  },

  // 导出任务 Excel
  exportProjectTask: async (params) => {
    return await request.download({ url: `/tts/project-task/export-excel`, params })
  }
}