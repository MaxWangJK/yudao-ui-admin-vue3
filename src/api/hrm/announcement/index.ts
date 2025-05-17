import request from '@/config/axios'

// 通知表（公告、新闻、制度） VO
export interface AnnouncementVO {
  id: number // 唯一主键
  annoType: number // 通知类型（公告、新闻、制度）
  title: string // 标题
  content: string // 内容
  publishType: number // 公告类别（公告：人事任免、放假通知、其他）
  publishName: string // 署名
  attachment: string // 附件
  publishMode: number // 发布模式（0=立即，1=定时）
  publishPlanTime: Date // 计划发布时间. 立即发布时为空
  publishRealTime: Date // 实际发布时间
  publishRangerType: number // 发布范围类型 1公司 2部门 3人员
  publishRanger: string // 发布范围选择
  publishStatus: number // 发布状态。已发布 未发布
}

// 通知表（公告、新闻、制度） API
export const AnnouncementApi = {
  // 查询通知表（公告、新闻、制度）分页
  getAnnouncementPage: async (params: any) => {
    return await request.get({ url: `/hrm/announcement/page`, params })
  },

  // 查询通知表（公告、新闻、制度）详情
  getAnnouncement: async (id: number) => {
    return await request.get({ url: `/hrm/announcement/get?id=` + id })
  },

  // 新增通知表（公告、新闻、制度）
  createAnnouncement: async (data: AnnouncementVO) => {
    return await request.post({ url: `/hrm/announcement/create`, data })
  },

  // 修改通知表（公告、新闻、制度）
  updateAnnouncement: async (data: AnnouncementVO) => {
    return await request.put({ url: `/hrm/announcement/update`, data })
  },

  // 删除通知表（公告、新闻、制度）
  deleteAnnouncement: async (id: number) => {
    return await request.delete({ url: `/hrm/announcement/delete?id=` + id })
  },

  // 导出通知表（公告、新闻、制度） Excel
  exportAnnouncement: async (params) => {
    return await request.download({ url: `/hrm/announcement/export-excel`, params })
  }
}