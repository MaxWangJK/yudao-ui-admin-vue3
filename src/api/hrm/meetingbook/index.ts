import request from '@/config/axios'

// 会议室预约 VO
export interface MeetingBookVO {
  id: number // 唯一主键
  meetingRoomId: number // 会议室ID
  name: string // 会议名称
  startTime: Date // 会议开始时间
  endTime: Date // 会议结束时间
  content: string // 会议内容
  tip: number // 会议提醒（字典：5分钟,10分钟,15分钟,30分钟,60分钟,前一天）
  status: number // 状态：取消预订、已预订
  deptId: number // 部门ID
  createUserId: number // 创建者ID（提交人与领用人可能不同）
  updateUserId: number // 更新者ID
  deletedFlag: number // 删除标记：1-正常，-1-已删除
}

// 会议室预约 API
export const MeetingBookApi = {
  // 查询会议室预约分页
  getMeetingBookPage: async (params: any) => {
    return await request.get({ url: `/hrm/meeting-book/page`, params })
  },

  // 查询会议室预约详情
  getMeetingBook: async (id: number) => {
    return await request.get({ url: `/hrm/meeting-book/get?id=` + id })
  },

  // 新增会议室预约
  createMeetingBook: async (data: MeetingBookVO) => {
    return await request.post({ url: `/hrm/meeting-book/create`, data })
  },

  // 修改会议室预约
  updateMeetingBook: async (data: MeetingBookVO) => {
    return await request.put({ url: `/hrm/meeting-book/update`, data })
  },

  // 删除会议室预约
  deleteMeetingBook: async (id: number) => {
    return await request.delete({ url: `/hrm/meeting-book/delete?id=` + id })
  },

  // 导出会议室预约 Excel
  exportMeetingBook: async (params) => {
    return await request.download({ url: `/hrm/meeting-book/export-excel`, params })
  },

// ==================== 子表（会议参会人） ====================

  // 获得会议参会人列表
  getMeetingUserListByBookMeetingId: async (bookMeetingId) => {
    return await request.get({ url: `/hrm/meeting-book/meeting-user/list-by-book-meeting-id?bookMeetingId=` + bookMeetingId })
  }
}