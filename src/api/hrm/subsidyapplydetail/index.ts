import request from '@/config/axios'

// 补助申请明细 VO
export interface SubsidyApplyDetailVO {
  id: number // 主键，自动递增
  subsidyApplicationId: number // 补助申请ID
  subsidyType: number // 补助类型
  beforeMoney: number // 原补助金额
  afterMoney: number // 补助后金额
}

// 补助申请明细 API
export const SubsidyApplyDetailApi = {
  // 查询补助申请明细分页
  getSubsidyApplyDetailPage: async (params: any) => {
    return await request.get({ url: `/hrm/subsidy-apply-detail/page`, params })
  },

  // 查询补助申请明细详情
  getSubsidyApplyDetail: async (id: number) => {
    return await request.get({ url: `/hrm/subsidy-apply-detail/get?id=` + id })
  },

  // 新增补助申请明细
  createSubsidyApplyDetail: async (data: SubsidyApplyDetailVO) => {
    return await request.post({ url: `/hrm/subsidy-apply-detail/create`, data })
  },

  // 修改补助申请明细
  updateSubsidyApplyDetail: async (data: SubsidyApplyDetailVO) => {
    return await request.put({ url: `/hrm/subsidy-apply-detail/update`, data })
  },

  // 删除补助申请明细
  deleteSubsidyApplyDetail: async (id: number) => {
    return await request.delete({ url: `/hrm/subsidy-apply-detail/delete?id=` + id })
  },

  // 导出补助申请明细 Excel
  exportSubsidyApplyDetail: async (params) => {
    return await request.download({ url: `/hrm/subsidy-apply-detail/export-excel`, params })
  }
}