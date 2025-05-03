import request from '@/config/axios'

// CRM 合同模版 VO
export interface FileTemplateVO {
  id: number // ID
  name: string // 合同名称
  url: string // 文件地址
  description: string // 合同描述
}

// CRM 合同模版 API
export const FileTemplateApi = {
  // 查询CRM 合同模版分页
  getFileTemplatePage: async (params: any) => {
    return await request.get({ url: `/crm/file-template/page`, params })
  },

  // 查询CRM 合同模版详情
  getFileTemplate: async (id: number) => {
    return await request.get({ url: `/crm/file-template/get?id=` + id })
  },

  // 新增CRM 合同模版
  createFileTemplate: async (data: FileTemplateVO) => {
    return await request.post({ url: `/crm/file-template/create`, data })
  },

  // 修改CRM 合同模版
  updateFileTemplate: async (data: FileTemplateVO) => {
    return await request.put({ url: `/crm/file-template/update`, data })
  },

  // 删除CRM 合同模版
  deleteFileTemplate: async (id: number) => {
    return await request.delete({ url: `/crm/file-template/delete?id=` + id })
  },

  // 导出CRM 合同模版 Excel
  exportFileTemplate: async (params) => {
    return await request.download({ url: `/crm/file-template/export-excel`, params })
  },
}