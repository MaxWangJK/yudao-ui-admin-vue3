import request from '@/config/axios'

// 项目奖金 VO
export interface ProjectBonusVO {
  id: number // 唯一主键
  projectId: number // 项目ID
  userId: number // 员工ID
  bonusPercentage: number // 奖金百分比
  bonusAmount: number // 奖金金额
  bonusIssueDate: Date // 奖金发放日期
  bonusState: number // 奖金发放状态
}

// 项目奖金 API
export const ProjectBonusApi = {
  // 查询项目奖金分页
  getProjectBonusPage: async (params: any) => {
    return await request.get({ url: `/tts/project-bonus/page`, params })
  },

  // 查询项目奖金详情
  getProjectBonus: async (id: number) => {
    return await request.get({ url: `/tts/project-bonus/get?id=` + id })
  },

  // 新增项目奖金
  createProjectBonus: async (data: ProjectBonusVO) => {
    return await request.post({ url: `/tts/project-bonus/create`, data })
  },

  // 修改项目奖金
  updateProjectBonus: async (data: ProjectBonusVO) => {
    return await request.put({ url: `/tts/project-bonus/update`, data })
  },

  // 删除项目奖金
  deleteProjectBonus: async (id: number) => {
    return await request.delete({ url: `/tts/project-bonus/delete?id=` + id })
  },

  // 导出项目奖金 Excel
  exportProjectBonus: async (params) => {
    return await request.download({ url: `/tts/project-bonus/export-excel`, params })
  }
}