import request from '@/config/axios'

// 工作简报 VO
export interface BriefWorkVO {
  id: number // 唯一主键
  briefType: number // 简报类型：1-日报，2-周报，3-月报
  briefCount: number // 周报为周数/月报为月数
  briefStartDate: Date // 简报开始日期
  briefEndDate: Date // 简报结束日期
  selectCustomer: boolean // 是否选择客户
  workComplate: string // 本周期完成工作
  workPlan: string // 下周期工作计划
  workAssistance: string // 工作困难及协助
  workExperience: string // 工作心得分享
  attachment: string // 附件
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
}

// 工作简报 API
export const BriefWorkApi = {
  // 查询工作简报分页
  getBriefWorkPage: async (params: any) => {
    return await request.get({ url: `/tts/brief-work/page`, params })
  },

  // 查询工作简报分页-根据周报查询
  getBriefWorkTimePage: async (params: any) => {
    return await request.get({ url: `/tts/brief-work/page`, params })
  },

  // 查询工作简报详情
  getBriefWork: async (params: any) => {
    return await request.get({ url: `/tts/brief-work/get`, params})
  },

  // 新增工作简报
  createBriefWork: async (data: BriefWorkVO) => {
    return await request.post({ url: `/tts/brief-work/create`, data })
  },

  // 修改工作简报
  updateBriefWork: async (data: BriefWorkVO) => {
    return await request.put({ url: `/tts/brief-work/update`, data })
  },

  // 删除工作简报
  deleteBriefWork: async (id: number) => {
    return await request.delete({ url: `/tts/brief-work/delete?id=` + id })
  },

  // 导出工作简报 Excel
  exportBriefWork: async (params) => {
    return await request.download({ url: `/tts/brief-work/export-excel`, params })
  }
}