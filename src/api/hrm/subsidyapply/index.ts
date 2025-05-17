import request from '@/config/axios'

// 补助申请 VO
export interface SubsidyApplyVO {
  id: number // 主键，自动递增
  userId: number // 员工ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  effectiveDate: Date // 生效日期
  applyDesc: string // 申请说明
  elecSignature: string // 本人签字
}

// 补助申请 API
export const SubsidyApplyApi = {
  // 查询补助申请分页
  getSubsidyApplyPage: async (params: any) => {
    return await request.get({ url: `/hrm/subsidy-apply/page`, params })
  },

  // 查询补助申请详情
  getSubsidyApply: async (id: number) => {
    return await request.get({ url: `/hrm/subsidy-apply/get?id=` + id })
  },

  // 新增补助申请
  createSubsidyApply: async (data: SubsidyApplyVO) => {
    return await request.post({ url: `/hrm/subsidy-apply/create`, data })
  },

  // 修改补助申请
  updateSubsidyApply: async (data: SubsidyApplyVO) => {
    return await request.put({ url: `/hrm/subsidy-apply/update`, data })
  },

  // 删除补助申请
  deleteSubsidyApply: async (id: number) => {
    return await request.delete({ url: `/hrm/subsidy-apply/delete?id=` + id })
  },

  // 导出补助申请 Excel
  exportSubsidyApply: async (params) => {
    return await request.download({ url: `/hrm/subsidy-apply/export-excel`, params })
  },

// ==================== 子表（补助申请明细） ====================

  // 获得补助申请明细列表
  getSubsidyApplyDetailListBySubsidyApplicationId: async (subsidyApplicationId) => {
    return await request.get({ url: `/hrm/subsidy-apply/subsidy-apply-detail/list-by-subsidy-application-id?subsidyApplicationId=` + subsidyApplicationId })
  }
}