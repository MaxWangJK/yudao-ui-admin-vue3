import request from '@/config/axios'

// 编码生成规则 VO
export interface AutoCodeRuleVO {
  ruleId: number // 规则ID
  ruleCode: string // 规则编码
  ruleName: string // 规则名称
  ruleDesc: string // 描述
  maxLength: number // 最大长度
  isPadded: number // 是否补齐
  paddedChar: string // 补齐字符
  paddedMethod: string // 补齐方式
  status: number // 是否启用
  remark: string // 备注
}

// 编码生成规则 API
export const AutoCodeRuleApi = {
  // 查询编码生成规则分页
  getAutoCodeRulePage: async (params: any) => {
    return await request.get({ url: `/infra/auto-code-rule/page`, params })
  },

  // 查询编码生成规则详情
  getAutoCodeRule: async (ruleId: number) => {
    return await request.get({ url: `/infra/auto-code-rule/get?ruleId=` + ruleId })
  },

  // 新增编码生成规则
  createAutoCodeRule: async (data: AutoCodeRuleVO) => {
    return await request.post({ url: `/infra/auto-code-rule/create`, data })
  },

  // 修改编码生成规则
  updateAutoCodeRule: async (data: AutoCodeRuleVO) => {
    return await request.put({ url: `/infra/auto-code-rule/update`, data })
  },

  // 删除编码生成规则
  deleteAutoCodeRule: async (ruleId: number) => {
    return await request.delete({ url: `/infra/auto-code-rule/delete?ruleId=` + ruleId })
  },

  // 导出编码生成规则 Excel
  exportAutoCodeRule: async (params) => {
    return await request.download({ url: `/infra/auto-code-rule/export-excel`, params })
  }
}