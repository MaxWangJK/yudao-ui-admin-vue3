import request from '@/config/axios'

// 转正申请 VO
export interface FullMemberApplyVO {
  id: number // 主键，自动递增
  userId: number // 员工档案ID（关联hrm_user_infor）
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  confirmationDate: Date // 转正日期
  isConfirmed: number // 是否转正（1：是，0：否）
  applicationDate: Date // 申请日期
  applicationNote: string // 转正申请说明
  workPerformanceScore: number // 工作业绩评分
  attendanceScore: number // 出勤情况评分
  teamworkScore: number // 团队协作评分
  abilityPerformanceScore: number // 能力表现评分
  eSignature: string // 本人签字
}

// 转正申请 API
export const FullMemberApplyApi = {
  // 查询转正申请分页
  getFullMemberApplyPage: async (params: any) => {
    return await request.get({ url: `/hrm/full-member-apply/page`, params })
  },

  // 查询转正申请详情
  getFullMemberApply: async (id: number) => {
    return await request.get({ url: `/hrm/full-member-apply/get?id=` + id })
  },

  // 新增转正申请
  createFullMemberApply: async (data: FullMemberApplyVO) => {
    return await request.post({ url: `/hrm/full-member-apply/create`, data })
  },

  // 修改转正申请
  updateFullMemberApply: async (data: FullMemberApplyVO) => {
    return await request.put({ url: `/hrm/full-member-apply/update`, data })
  },

  // 删除转正申请
  deleteFullMemberApply: async (id: number) => {
    return await request.delete({ url: `/hrm/full-member-apply/delete?id=` + id })
  },

  // 导出转正申请 Excel
  exportFullMemberApply: async (params) => {
    return await request.download({ url: `/hrm/full-member-apply/export-excel`, params })
  }
}