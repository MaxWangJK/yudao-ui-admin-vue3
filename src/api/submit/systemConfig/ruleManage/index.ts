import request from '@/config/axios'
import type { IntegralRule, QueryParams, SaveParams, PageResponse } from './types'

// 查询积分规则列表
export const getIntegralRulePage = (params: QueryParams) => {
  return request.get<PageResponse<IntegralRule>>({ url: '/submit/ruleManage/page', params })
}

// 查询积分规则详情
export const getIntegralRuleDetail = (id: string) => {
  return request.get<IntegralRule>({ url: `/submit/ruleManage/get/${id}` })
}

// 根据事项ID和用户ID获取规则分值
export const getRuleScore = (reasonId: string, userId: string) => {
  return request.get({ url: `/submit/ruleManage/getRuleScore/${reasonId}/${userId}` })
}

// 创建积分规则
export const createIntegralRule = (data: SaveParams) => {
  return request.post({ url: '/submit/ruleManage/create', data })
}

// 更新积分规则
export const updateIntegralRule = (data: SaveParams) => {
  return request.put({ url: '/submit/ruleManage/update', data })
}

// 删除积分规则
export const deleteIntegralRule = (id: string) => {
  return request.delete({ url: `/submit/ruleManage/delete/${id}` })
}