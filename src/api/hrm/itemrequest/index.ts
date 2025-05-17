import request from '@/config/axios'

// 物品申请 VO
export interface ItemRequestVO {
  id: number // 自动递增的主键
  applicantId: number // 领用人ID
  requestDate: Date // 申请日期
  eSignature: string // 领用人电子签名
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
}

// 物品申请 API
export const ItemRequestApi = {
  // 查询物品申请分页
  getItemRequestPage: async (params: any) => {
    return await request.get({ url: `/hrm/item-request/page`, params })
  },

  // 查询物品申请详情
  getItemRequest: async (id: number) => {
    return await request.get({ url: `/hrm/item-request/get?id=` + id })
  },

  // 新增物品申请
  createItemRequest: async (data: ItemRequestVO) => {
    return await request.post({ url: `/hrm/item-request/create`, data })
  },

  // 修改物品申请
  updateItemRequest: async (data: ItemRequestVO) => {
    return await request.put({ url: `/hrm/item-request/update`, data })
  },

  // 删除物品申请
  deleteItemRequest: async (id: number) => {
    return await request.delete({ url: `/hrm/item-request/delete?id=` + id })
  },

  // 导出物品申请 Excel
  exportItemRequest: async (params) => {
    return await request.download({ url: `/hrm/item-request/export-excel`, params })
  },

// ==================== 子表（物品申请明细） ====================

  // 获得物品申请明细列表
  getItemRequestDetailListByItemRequestId: async (itemRequestId) => {
    return await request.get({ url: `/hrm/item-request/item-request-detail/list-by-item-request-id?itemRequestId=` + itemRequestId })
  }
}