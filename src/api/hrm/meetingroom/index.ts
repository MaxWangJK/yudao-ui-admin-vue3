import request from '@/config/axios'

// 会议室管理 VO
export interface MeetingRoomVO {
  id: number // 唯一主键
  roomName: string // 会议室名称
  location: number // 所在工作地点（全局字典）
  address: string // 具体位置
  capacity: string // 可容纳人数
  equipment: string // 会议室设备
  remarks: string // 会议室备注
  picture: string // 会议室图片
  status: number // 状态：可预订、不可预订
  createUserId: number // 创建者ID（提交人与领用人可能不同）
  updateUserId: number // 更新者ID
  deletedFlag: number // 删除标记：1-正常，-1-已删除
}

// 会议室管理 API
export const MeetingRoomApi = {
  // 查询会议室管理分页
  getMeetingRoomPage: async (params: any) => {
    return await request.get({ url: `/hrm/meeting-room/page`, params })
  },

  // 查询会议室管理详情
  getMeetingRoom: async (id: number) => {
    return await request.get({ url: `/hrm/meeting-room/get?id=` + id })
  },

  // 新增会议室管理
  createMeetingRoom: async (data: MeetingRoomVO) => {
    return await request.post({ url: `/hrm/meeting-room/create`, data })
  },

  // 修改会议室管理
  updateMeetingRoom: async (data: MeetingRoomVO) => {
    return await request.put({ url: `/hrm/meeting-room/update`, data })
  },

  // 删除会议室管理
  deleteMeetingRoom: async (id: number) => {
    return await request.delete({ url: `/hrm/meeting-room/delete?id=` + id })
  },

  // 导出会议室管理 Excel
  exportMeetingRoom: async (params) => {
    return await request.download({ url: `/hrm/meeting-room/export-excel`, params })
  }
}