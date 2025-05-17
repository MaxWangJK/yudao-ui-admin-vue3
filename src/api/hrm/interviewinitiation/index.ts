import request from '@/config/axios'

// 发起面试 VO
export interface InterviewInitiationVO {
  id: number // 主键ID
  recruitmentRequestId: number // 招聘Id
  talentPoolId: number // 人才库ID（关联hrm_talent_pool）
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  interviewAddress: number // 面试地址
  interviewTime: Date // 面试通知时间
  interviewEmail: string // 面试通知邮箱
  status: number // 状态
  deptId: number // 部门ID
}

// 发起面试 API
export const InterviewInitiationApi = {
  // 查询发起面试分页
  getInterviewInitiationPage: async (params: any) => {
    return await request.get({ url: `/hrm/interview-initiation/page`, params })
  },

  // 查询发起面试详情
  getInterviewInitiation: async (id: number) => {
    return await request.get({ url: `/hrm/interview-initiation/get?id=` + id })
  },

  // 新增发起面试
  createInterviewInitiation: async (data: InterviewInitiationVO) => {
    return await request.post({ url: `/hrm/interview-initiation/create`, data })
  },

  // 修改发起面试
  updateInterviewInitiation: async (data: InterviewInitiationVO) => {
    return await request.put({ url: `/hrm/interview-initiation/update`, data })
  },

  // 删除发起面试
  deleteInterviewInitiation: async (id: number) => {
    return await request.delete({ url: `/hrm/interview-initiation/delete?id=` + id })
  },

  // 导出发起面试 Excel
  exportInterviewInitiation: async (params) => {
    return await request.download({ url: `/hrm/interview-initiation/export-excel`, params })
  }
}