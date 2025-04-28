import request from '@/config/axios'

// 票据模版 VO
export interface BillTemplateVO {
  id: number // 主键
  name: string // 名称
  status: number // 状态
}

// 票据模版 API
export const BillTemplateApi = {
  // 查询票据模版分页
  getBillTemplatePage: async (params: any) => {
    return await request.get({ url: `/crm/bill-template/page`, params })
  },

  // 查询票据模版详情
  getBillTemplate: async (id: number) => {
    return await request.get({ url: `/crm/bill-template/get?id=` + id })
  },

  // 新增票据模版
  createBillTemplate: async (data: BillTemplateVO) => {
    return await request.post({ url: `/crm/bill-template/create`, data })
  },

  // 修改票据模版
  updateBillTemplate: async (data: BillTemplateVO) => {
    return await request.put({ url: `/crm/bill-template/update`, data })
  },

  // 获取模版产品信息
  getTemplateProduct: async (params: any) => {
    return await request.get({ url: `crm/bill-template/getBusBillProductItems`, params })
  },

  // 删除票据模版
  deleteBillTemplate: async (id: number) => {
    return await request.delete({ url: `/crm/bill-template/delete?id=` + id })
  },

  // 获得 票据模版列表（精简）
  getSimpleList : async () => {
    return await request.get({ url: `/crm/bill-template/simple-list` })
  },

  // 导出票据模版 Excel
  exportBillTemplate: async (params) => {
    return await request.download({ url: `/crm/bill-template/export-excel`, params })
  },
}
