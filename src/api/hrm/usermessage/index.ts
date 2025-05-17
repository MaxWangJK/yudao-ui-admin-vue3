import request from '@/config/axios'

// 员工消息 VO
export interface UserMessageVO {
  id: number // 主键 ID
  userId: number // 员工ID
  messageType: number // 消息类型，如系统通知、提醒、关怀等
  careType: number // 消息关怀类型，如生日、节日等
  title: string // 通知主题
  content: string // 通知内容
  noticeMethod: number // 通知方式，如邮件、短信、系统通知
  noticeTime: Date // 通知时间
  messageStatus: number // 消息状态：0=未读，1=已读
  readTime: Date // 已读时间
}

// 员工消息 API
export const UserMessageApi = {
  // 查询员工消息分页
  getUserMessagePage: async (params: any) => {
    return await request.get({ url: `/hrm/user-message/page`, params })
  },

  // 查询员工消息详情
  getUserMessage: async (id: number) => {
    return await request.get({ url: `/hrm/user-message/get?id=` + id })
  },

  // 新增员工消息
  createUserMessage: async (data: UserMessageVO) => {
    return await request.post({ url: `/hrm/user-message/create`, data })
  },

  // 修改员工消息
  updateUserMessage: async (data: UserMessageVO) => {
    return await request.put({ url: `/hrm/user-message/update`, data })
  },

  // 删除员工消息
  deleteUserMessage: async (id: number) => {
    return await request.delete({ url: `/hrm/user-message/delete?id=` + id })
  },

  // 导出员工消息 Excel
  exportUserMessage: async (params) => {
    return await request.download({ url: `/hrm/user-message/export-excel`, params })
  }
}