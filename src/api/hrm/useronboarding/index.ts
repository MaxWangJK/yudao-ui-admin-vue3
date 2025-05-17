import request from '@/config/axios'

// 入职申请 VO
export interface UserOnboardingVO {
  id: number // 主键，自动递增
  talentId: number // 人才库id
  userId: number // 员工ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  employType: number // 聘用形式（全职、见习、实习、劳务、劳动、联创、其他）
  eSignature: string // 员工签字
  submissionDate: Date // 提交日期
}

// 入职申请 API
export const UserOnboardingApi = {
  // 查询入职申请分页
  getUserOnboardingPage: async (params: any) => {
    return await request.get({ url: `/hrm/user-onboarding/page`, params })
  },

  // 查询入职申请详情
  getUserOnboarding: async (id: number) => {
    return await request.get({ url: `/hrm/user-onboarding/get?id=` + id })
  },

  // 新增入职申请
  createUserOnboarding: async (data: UserOnboardingVO) => {
    return await request.post({ url: `/hrm/user-onboarding/create`, data })
  },

  // 修改入职申请
  updateUserOnboarding: async (data: UserOnboardingVO) => {
    return await request.put({ url: `/hrm/user-onboarding/update`, data })
  },

  // 删除入职申请
  deleteUserOnboarding: async (id: number) => {
    return await request.delete({ url: `/hrm/user-onboarding/delete?id=` + id })
  },

  // 导出入职申请 Excel
  exportUserOnboarding: async (params) => {
    return await request.download({ url: `/hrm/user-onboarding/export-excel`, params })
  }
}