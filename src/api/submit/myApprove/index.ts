// api/submit/myApprove/index.ts
import request from '@/config/axios'
import type { QueryParams } from '../myReporting/types'
import type { ApproveParams } from './types'
import { getMyReportPage, getRuleScore, exportMyReport } from '../myReporting'

// 查询审批列表 - 复用myReporting的查询接口
export const getApproveList = (params: QueryParams) => {
  return getMyReportPage(params)
}

// 审批上报
export const approveMyReport = (data: ApproveParams) => {
  return request.post({
    url: '/submit/myApprove/approve',
    data
  })
}

// 获取规则分值 - 复用myReporting的规则分值接口
export { getRuleScore, exportMyReport }