import request from '@/config/axios'

// CRM 回访记录 VO
export interface ReturnVisitRecordVO {
  id: number // 编号
  customerId: number // 数据编号
  type: number // 回访类型
  returnVisitDate: Date // 回访日期
  content: string // 回访内容
  nextTime: Date // 下次联系时间
  picUrls: string // 图片
  fileUrls: string // 附件
  contactIds: string // 关联的联系人编号数组
}

// CRM 回访记录 API
export const ReturnVisitRecordApi = {
  // 查询CRM 回访记录分页
  getReturnVisitRecordPage: async (params: any) => {
    return await request.get({ url: `/crm/return-visit-record/page`, params })
  },

  // 查询CRM 回访记录详情
  getReturnVisitRecord: async (id: number) => {
    return await request.get({ url: `/crm/return-visit-record/get?id=` + id })
  },

  // 新增CRM 回访记录
  createReturnVisitRecord: async (data: ReturnVisitRecordVO) => {
    return await request.post({ url: `/crm/return-visit-record/create`, data })
  },

  // 修改CRM 回访记录
  updateReturnVisitRecord: async (data: ReturnVisitRecordVO) => {
    return await request.put({ url: `/crm/return-visit-record/update`, data })
  },

  // 删除CRM 回访记录
  deleteReturnVisitRecord: async (id: number) => {
    return await request.delete({ url: `/crm/return-visit-record/delete?id=` + id })
  },

  // 导出CRM 回访记录 Excel
  exportReturnVisitRecord: async (params) => {
    return await request.download({ url: `/crm/return-visit-record/export-excel`, params })
  }
}