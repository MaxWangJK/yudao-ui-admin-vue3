import request from '@/config/axios'

// 技术对接清单 VO
export interface TechnicalDockingChecklistVO {
  id: number // 主键ID
  name: string // 平台名称
  dockingMode: number // 对接模式
  dockingHours: number // 技术对接人力（小时）
  singleSignOn: number // 单点登录
  architectureSynchronization: number // 架构同步
  businessTripSynchronization: number // 出差单同步
  orderSynchronization: number // 订单同步
  billSynchronization: number // 账单同步
  approvalMessageSynchronization: number // 审批/消息同步
  dockingProductSynchronization: number // 对接产品类型
  progress: number // 进度
  notes: string // 备注
}

// 技术对接清单 API
export const TechnicalDockingChecklistApi = {
  // 查询技术对接清单分页
  getTechnicalDockingChecklistPage: async (params: any) => {
    return await request.get({ url: `/crm/technical-docking-checklist/page`, params })
  },

  // 查询技术对接清单详情
  getTechnicalDockingChecklist: async (id: number) => {
    return await request.get({ url: `/crm/technical-docking-checklist/get?id=` + id })
  },

  // 新增技术对接清单
  createTechnicalDockingChecklist: async (data: TechnicalDockingChecklistVO) => {
    return await request.post({ url: `/crm/technical-docking-checklist/create`, data })
  },

  // 修改技术对接清单
  updateTechnicalDockingChecklist: async (data: TechnicalDockingChecklistVO) => {
    return await request.put({ url: `/crm/technical-docking-checklist/update`, data })
  },

  // 删除技术对接清单
  deleteTechnicalDockingChecklist: async (id: number) => {
    return await request.delete({ url: `/crm/technical-docking-checklist/delete?id=` + id })
  },

  // 导出技术对接清单 Excel
  exportTechnicalDockingChecklist: async (params) => {
    return await request.download({ url: `/crm/technical-docking-checklist/export-excel`, params })
  },
}