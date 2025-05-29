import request from '@/config/axios'

// 行业 VO
export interface IndustryVO {
  id: number // 主键
  industryId: string // 门类ID
  name: string // 门类名称
  parentId: string // 父门类ID
  levelType: number // 门类级别
  description: string // 描述
}

// 行业 API
export const IndustryApi = {
  // 查询行业树
  getIndustryPage: async (params: any) => {
    return await request.get({ url: `/crm/industry/getTree`, params })
  },

  // 查询选中的树
  getIndustry: async () => {
    return await request.get({ url: `/crm/industry/getChooseTree` })
  },

  // 新增行业
  createIndustry: async (data: IndustryVO) => {
    return await request.post({ url: `/crm/industry/create`, data })
  },

  // 修改行业
  updateIndustry: async (data: IndustryVO) => {
    return await request.put({ url: `/crm/industry/update`, data })
  },

  // 删除行业
  deleteIndustry: async (id: number) => {
    return await request.delete({ url: `/crm/industry/delete?id=` + id })
  },

  // 导出行业 Excel
  exportIndustry: async (params) => {
    return await request.download({ url: `/crm/industry/export-excel`, params })
  }
}