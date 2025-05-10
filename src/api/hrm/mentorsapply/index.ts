import request from '@/config/axios'

// 师徒申请 VO
export interface MentorsApplyVO {
  id: number // 主键，自动递增
  userId: number // 员工档案ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  mentorsType: number // 师徒类型. 0拜师 1收徒
  acceptUserId: number // 接受员工Id
  effectiverDate: Date // 生效日期
}

// 师徒申请 API
export const MentorsApplyApi = {
  // 查询师徒申请分页
  getMentorsApplyPage: async (params: any) => {
    return await request.get({ url: `/hrm/mentors-apply/page`, params })
  },

  // 查询师徒申请详情
  getMentorsApply: async (id: number) => {
    return await request.get({ url: `/hrm/mentors-apply/get?id=` + id })
  },

  // 新增师徒申请
  createMentorsApply: async (data: MentorsApplyVO) => {
    return await request.post({ url: `/hrm/mentors-apply/create`, data })
  },

  // 修改师徒申请
  updateMentorsApply: async (data: MentorsApplyVO) => {
    return await request.put({ url: `/hrm/mentors-apply/update`, data })
  },

  // 删除师徒申请
  deleteMentorsApply: async (id: number) => {
    return await request.delete({ url: `/hrm/mentors-apply/delete?id=` + id })
  },

  // 导出师徒申请 Excel
  exportMentorsApply: async (params) => {
    return await request.download({ url: `/hrm/mentors-apply/export-excel`, params })
  }
}