import request from '@/config/axios'

// 客户反馈 VO
export interface CustomerFeedbackVO {
  id: number // 主键
  customerId: number // 客户ID
  contactId: number // 反馈联系人ID
  mobile: string // 联系电话
  email: string // 电子邮箱
  feedbackType: number // 反馈类型
  feedbackLevel: number // 反馈级别
  urgencyLevel: number // 紧急程度
  feedbackTime: Date // 反馈时间
  relatedPerson: number // 当事人用户ID
  deptId: number // 所属部门ID
  customerFeedbackCount: number // 客户累计计数
  relatedPersonFeedbackCount: number // 当事人累计计数
  feedbackCompanyEntity: string // 反馈主体
  feedbackContent: string // 反馈内容
  attachment: string // 附件
}

// 客户反馈 API
export const CustomerFeedbackApi = {
  // 查询客户反馈分页
  getCustomerFeedbackPage: async (params: any) => {
    return await request.get({ url: `/crm/customer-feedback/page`, params })
  },

  // 查询客户反馈详情
  getCustomerFeedback: async (id: number) => {
    return await request.get({ url: `/crm/customer-feedback/get?id=` + id })
  },

  // 新增客户反馈
  createCustomerFeedback: async (data: CustomerFeedbackVO) => {
    return await request.post({ url: `/crm/customer-feedback/create`, data })
  },

  // 修改客户反馈
  updateCustomerFeedback: async (data: CustomerFeedbackVO) => {
    return await request.put({ url: `/crm/customer-feedback/update`, data })
  },

  // 删除客户反馈
  deleteCustomerFeedback: async (id: number) => {
    return await request.delete({ url: `/crm/customer-feedback/delete?id=` + id })
  },

  // 导出客户反馈 Excel
  exportCustomerFeedback: async (params) => {
    return await request.download({ url: `/crm/customer-feedback/export-excel`, params })
  },
}