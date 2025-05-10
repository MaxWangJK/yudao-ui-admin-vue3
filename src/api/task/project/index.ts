import request from '@/config/axios'

// 项目管理 VO
export interface ProjectVO {
  id: number // 唯一主键
  projectCode: string // 项目编号
  name: string // 项目名称
  projectLevel: number // 项目级别，字典值：简单、一般、中等、困难、比较困难
  projectType: number // 项目类型，字典值
  userId: number // 项目负责人ID
  startDate: Date // 项目开始日期
  endDate: Date // 项目结束日期
  attachment: string // 项目附件
  bonusEvaluation: boolean // 立项奖金评估，1: 是，2: 否
  bonusAmount: number // 立项奖金金额
  bonusIssueDate: Date // 奖金发放日期
  background: string // 项目背景
  introduction: string // 项目简介
  expectation: string // 项目预期成果
  progress: number // 项目进度
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
}

// 项目管理 API
export const ProjectApi = {
  // 查询项目管理分页
  getProjectPage: async (params: any) => {
    return await request.get({ url: `/tts/project/page`, params })
  },

  // 查询项目管理详情
  getProject: async (id: number) => {
    return await request.get({ url: `/tts/project/get?id=` + id })
  },

  // 新增项目管理
  createProject: async (data: ProjectVO) => {
    return await request.post({ url: `/tts/project/create`, data })
  },

  // 修改项目管理
  updateProject: async (data: ProjectVO) => {
    return await request.put({ url: `/tts/project/update`, data })
  },

  // 删除项目管理
  deleteProject: async (id: number) => {
    return await request.delete({ url: `/tts/project/delete?id=` + id })
  },

  // 导出项目管理 Excel
  exportProject: async (params) => {
    return await request.download({ url: `/tts/project/export-excel`, params })
  }
}