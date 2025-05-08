import request from '@/config/axios'

// 会议参会人 VO
export interface MeetingUserVO {
  id: number // 唯一主键
  bookMeetingId: number // 会议ID，关联 hrm_book_meeting 表
  userId: number // 员工ID，关联员工信息表
  checkinStatus: number // 签到状态
  confirmStatus: number // 确认情况
  confirmTime: Date // 确认时间
}

// 会议参会人 API
export const MeetingUserApi = {
  // 查询会议参会人分页
  getMeetingUserPage: async (params: any) => {
    return await request.get({ url: `/hrm/meeting-user/page`, params })
  },

  // 查询会议参会人详情
  getMeetingUser: async (id: number) => {
    return await request.get({ url: `/hrm/meeting-user/get?id=` + id })
  },

  // 新增会议参会人
  createMeetingUser: async (data: MeetingUserVO) => {
    return await request.post({ url: `/hrm/meeting-user/create`, data })
  },

  // 修改会议参会人
  updateMeetingUser: async (data: MeetingUserVO) => {
    return await request.put({ url: `/hrm/meeting-user/update`, data })
  },

  // 删除会议参会人
  deleteMeetingUser: async (id: number) => {
    return await request.delete({ url: `/hrm/meeting-user/delete?id=` + id })
  },

  // 导出会议参会人 Excel
  exportMeetingUser: async (params) => {
    return await request.download({ url: `/hrm/meeting-user/export-excel`, params })
  }
}