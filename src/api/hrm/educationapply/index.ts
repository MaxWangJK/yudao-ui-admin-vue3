import request from '@/config/axios'

// 学历进修申请 VO
export interface EducationApplyVO {
  id: number // 主键ID
  userId: number // 员工ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  currentEducation: number // 现学历
  advancedEducation: number // 进修后学历
  studyStartDate: Date // 开始进修时间
  studyEndDate: Date // 结束进修时间
  studyFee: number // 进修费用
  studySchool: string // 进修学校
  studyMajor: string // 进修专业
  elecSignature: string // 员工签字
}

// 学历进修申请 API
export const EducationApplyApi = {
  // 查询学历进修申请分页
  getEducationApplyPage: async (params: any) => {
    return await request.get({ url: `/hrm/education-apply/page`, params })
  },

  // 查询学历进修申请详情
  getEducationApply: async (id: number) => {
    return await request.get({ url: `/hrm/education-apply/get?id=` + id })
  },

  // 新增学历进修申请
  createEducationApply: async (data: EducationApplyVO) => {
    return await request.post({ url: `/hrm/education-apply/create`, data })
  },

  // 修改学历进修申请
  updateEducationApply: async (data: EducationApplyVO) => {
    return await request.put({ url: `/hrm/education-apply/update`, data })
  },

  // 删除学历进修申请
  deleteEducationApply: async (id: number) => {
    return await request.delete({ url: `/hrm/education-apply/delete?id=` + id })
  },

  // 导出学历进修申请 Excel
  exportEducationApply: async (params) => {
    return await request.download({ url: `/hrm/education-apply/export-excel`, params })
  }
}