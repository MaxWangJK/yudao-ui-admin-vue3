// api/submit/myReporting/index.ts
import request from '@/config/axios'
import type { QueryParams, SaveParams, RuleScoreResponse } from './types'

// 查询我的上报列表
export const getMyReportPage = (params: QueryParams) => {
  return request.get({
    url: '/submit/myReporting/page',
    params
  })
}



// 创建我的上报
export const createMyReport = (data: SaveParams) => {
  return request.post({
    url: '/submit/myReporting/create',
    data
  })
}

// 更新我的上报
export const updateMyReport = (data: SaveParams) => {
  return request.put({
    url: '/submit/myReporting/update',
    data
  })
}

// 删除我的上报
export const deleteMyReport = (id: string) => {
  return request.delete({
    url: `/submit/myReporting/delete`,
    params: { id }
  })
}

// 导出我的上报
export const exportMyReport = (params: QueryParams) => {
  return request.download({
    url: '/submit/myReporting/export-excel',
    params
  })
}

// 提交上报
export const commitMyReport = (id: string) => {
  return request.post({
    url: `/submit/myReporting/commit`,
    params: { id }
  })
}

// 获取规则分值
export const getRuleScore = (reasonId: string, personId: string) => {
  return request.get<RuleScoreResponse>({
    url: `/submit/ruleManage/score/${reasonId}/${personId}`
  })
}
