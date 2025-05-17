import request from '@/config/axios'

// 关怀通知 VO
export interface CareNoticeVO {
  id: number // 主键，自动递增
  careType: number // 关怀类型（字典）：生日、节日、入职周年、转正日期到期、任职开始/结束、退休到期、身份证有效期到期等
  noticeTitle: string // 通知主题
  publishRangerType: number // 发布范围类型 1公司 2部门 3人员
  releaseMethod: number // 发送时间方式（字典）：前一天、当天、后一天
  publishRanger: string // 发布范围选择
  releaseTime: localtime // 发布时间
  releaseDate: Date // 发布日期/节日日期
  noticeMethod: number // 通知方式（字典）：邮件、短信、系统通知
  noticeContent: string // 通知内容
  employmentDateType: number // 入职关怀日期类型
  employmentNoticeType: number // 入职关怀发送通知
  diyType: number // 自定义通知类型
  diyEventType: number // 自定义事件名称
}

// 关怀通知 API
export const CareNoticeApi = {
  // 查询关怀通知分页
  getCareNoticePage: async (params: any) => {
    return await request.get({ url: `/hrm/care-notice/page`, params })
  },

  // 查询关怀通知详情
  getCareNotice: async (id: number) => {
    return await request.get({ url: `/hrm/care-notice/get?id=` + id })
  },

  // 新增关怀通知
  createCareNotice: async (data: CareNoticeVO) => {
    return await request.post({ url: `/hrm/care-notice/create`, data })
  },

  // 修改关怀通知
  updateCareNotice: async (data: CareNoticeVO) => {
    return await request.put({ url: `/hrm/care-notice/update`, data })
  },

  // 删除关怀通知
  deleteCareNotice: async (id: number) => {
    return await request.delete({ url: `/hrm/care-notice/delete?id=` + id })
  },

  // 导出关怀通知 Excel
  exportCareNotice: async (params) => {
    return await request.download({ url: `/hrm/care-notice/export-excel`, params })
  }
}