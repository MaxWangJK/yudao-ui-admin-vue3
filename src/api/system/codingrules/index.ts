import request from '@/config/axios'

export interface CodingRulesVO {
                    id: string
                    code: string
                    name: string
                    remark: string
                    deletedTime: Date
}

// 查询编号规则表头列表
export const getCodingRulesPage = async (params) => {
  return await request.get({ url: '/system/coding-rules/page', params })
}

// 查询编号规则表头详情
export const getCodingRules = async (id: number) => {
  return await request.get({ url: '/system/coding-rules/get?id=' + id })
}

// 新增编号规则表头
export const createCodingRules = async (data: CodingRulesVO) => {
  return await request.post({ url: '/system/coding-rules/create', data })
}

// 修改编号规则表头
export const updateCodingRules = async (data: CodingRulesVO) => {
  return await request.put({ url: '/system/coding-rules/update', data })
}

// 删除编号规则表头
export const deleteCodingRules = async (id: number) => {
  return await request.delete({ url: '/system/coding-rules/delete?id=' + id })
}

// 导出编号规则表头 Excel
export const exportCodingRulesApi = async (params) => {
  return await request.download({ url: '/system/coding-rules/export-excel', params })
}

// 预览编号规则
export const previewCodingRulesApi = async (params) => {
  return await request.get({ url: '/system/coding-rules/genCodingRules', params })
}
