import request from '@/config/axios'

// 岗位职责 VO
export interface PostResponsibilityVO {
  id: number // 唯一主键
  postId: number // 岗位关联ID
  responsibility: string // 职责
  task: string // 任务
  timeAllocation: string // 时间分配
}

// 岗位职责 API
export const PostResponsibilityApi = {
  // 查询岗位职责分页
  getPostResponsibilityPage: async (params: any) => {
    return await request.get({ url: `/system/post-responsibility/page`, params })
  },

  // 查询岗位职责详情
  getPostResponsibility: async (id: number) => {
    return await request.get({ url: `/system/post-responsibility/get?id=` + id })
  },

  // 新增岗位职责
  createPostResponsibility: async (data: PostResponsibilityVO) => {
    return await request.post({ url: `/system/post-responsibility/create`, data })
  },

  // 修改岗位职责
  updatePostResponsibility: async (data: PostResponsibilityVO) => {
    return await request.put({ url: `/system/post-responsibility/update`, data })
  },

  // 删除岗位职责
  deletePostResponsibility: async (id: number) => {
    return await request.delete({ url: `/system/post-responsibility/delete?id=` + id })
  },

  // 导出岗位职责 Excel
  exportPostResponsibility: async (params) => {
    return await request.download({ url: `/system/post-responsibility/export-excel`, params })
  }
}