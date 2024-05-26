import request from '@/config/axios'

export interface ImConversationRespVO {
  id: number // 编号
  userId: number // 所属用户
  conversationType: number // 会话类型
  targetId: number // 聊天对象编号
  no: string // 会话标志
  pinned: boolean // 是否置顶
  lastReadTime: string // 最后已读时间
  createTime: string // 创建时间
}

// 获得用户的会话列表
export const getConversationList = async () => {
  return await request.get({ url: `/im/conversation/list` })
}

// 置顶会话
export const updatePinned = async (data: any) => {
  return await request.post({ url: `/im/conversation/update-pinned`, data })
}

// 更新最后已读时间
export const updateLastReadTime = async (data: any) => {
  return await request.post({ url: `/im/conversation/update-last-read-time`, data })
}
