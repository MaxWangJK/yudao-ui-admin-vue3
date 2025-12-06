// api/submit/companyReport/index.ts
import { getMyReportPage, exportMyReport } from '../myReporting'
import { getMyReportDetail } from '../common/common'
import type { QueryParams } from '../myReporting/types'

// 查询公司通报列表（复用我的上报列表接口，通过参数区分）
export const getCompanyReportPage = (params: QueryParams) => {
  // 设置参数以获取公司通报数据
  return getMyReportPage({
    ...params,
    isOwnReport: false,
    isOwnApprove: false
  })
}

// 查询公司通报详情（复用我的上报详情接口）
export const getCompanyReportDetail = getMyReportDetail

// 导出公司通报（复用我的上报导出接口）
export const exportCompanyReport = (params: QueryParams) => {
  // 设置参数以导出公司通报数据
  return exportMyReport({
    ...params,
    isOwnReport: false,
    isOwnApprove: false
  })
}