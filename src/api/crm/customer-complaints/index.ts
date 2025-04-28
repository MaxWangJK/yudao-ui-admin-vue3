import request from '@/config/axios'

// 客户投诉 VO
export interface CustomerComplaintsVO {
  id:number //ID
  customerId: number // 客户ID
  complaintLevel: number // 投诉级别
  complaintMethod: number // 投诉方式
  complaintUserId: number // 投诉人ID
  accusedComplaintUserId: number // 被投诉人ID
  processingEfficiency: number // 处理时效：天
  feedbackProblem: string // 事件描述
  suggestion: string // 投诉附件
  startUserSelectAssignees:object //发起人自选审批人 ,示例：{taskKey1:[1, 2],taskKey2:[1,2]}
  processInstanceId:string //流程编号
}

// 客户投诉 API
export const CustomerComplaintsApi = {
  // 查询客户投诉分页
  getCustomerComplaintsPage: async (params: any) => {
    return await request.get({ url: `/crm/customer-complaints/page`, params })
  },

  // 查询客户投诉详情
  getCustomerComplaints: async (id: number) => {
    return await request.get({ url: `/crm/customer-complaints/get?id=` + id })
  },

  // 新增客户投诉
  createCustomerComplaints: async (data: CustomerComplaintsVO) => {
    return await request.post({ url: `/crm/customer-complaints/create`, data })
  },

  // 导出客户投诉 Excel
  exportCustomerComplaints: async (params) => {
    return await request.download({ url: `/crm/customer-complaints/export-excel`, params })
  },
}
