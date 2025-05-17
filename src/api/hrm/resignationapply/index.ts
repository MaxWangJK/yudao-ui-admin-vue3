import request from '@/config/axios'

// 离职申请 VO
export interface ResignationApplyVO {
  id: number // 主键，自动递增
  userId: number // 员工档案ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  expectedResignDate: Date // 预计离职日期
  resignationReason: number // 离职原因：个人原因、发展原因、薪酬原因、工作压力大、不接受组织调整、其他
  reasonDescription: string // 离职原因说明
  feedbackOnWorkEnv: string // 对工作等环境和公司文化的反馈
  suggestions: string // 对公司的意见和建议
  suggestionsForImprovement: string // 希望公司在未来的发展中能够做到的改进
}

// 离职申请 API
export const ResignationApplyApi = {
  // 查询离职申请分页
  getResignationApplyPage: async (params: any) => {
    return await request.get({ url: `/hrm/resignation-apply/page`, params })
  },

  // 查询离职申请详情
  getResignationApply: async (id: number) => {
    return await request.get({ url: `/hrm/resignation-apply/get?id=` + id })
  },

  // 新增离职申请
  createResignationApply: async (data: ResignationApplyVO) => {
    return await request.post({ url: `/hrm/resignation-apply/create`, data })
  },

  // 修改离职申请
  updateResignationApply: async (data: ResignationApplyVO) => {
    return await request.put({ url: `/hrm/resignation-apply/update`, data })
  },

  // 删除离职申请
  deleteResignationApply: async (id: number) => {
    return await request.delete({ url: `/hrm/resignation-apply/delete?id=` + id })
  },

  // 导出离职申请 Excel
  exportResignationApply: async (params) => {
    return await request.download({ url: `/hrm/resignation-apply/export-excel`, params })
  }
}