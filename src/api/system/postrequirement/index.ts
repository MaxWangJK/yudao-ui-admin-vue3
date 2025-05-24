import request from '@/config/axios'

// 任职条件 VO
export interface PostRequirementVO {
  id: number // 唯一主键
  postId: number // 岗位关联ID
  requirementName: string // 名称
  qualificationDescription: string // 资格说明
}

// 任职条件 API
export const PostRequirementApi = {
  // 查询任职条件分页
  getPostRequirementPage: async (params: any) => {
    return await request.get({ url: `/system/post-requirement/page`, params })
  },

  // 查询任职条件详情
  getPostRequirement: async (id: number) => {
    return await request.get({ url: `/system/post-requirement/get?id=` + id })
  },

  // 新增任职条件
  createPostRequirement: async (data: PostRequirementVO) => {
    return await request.post({ url: `/system/post-requirement/create`, data })
  },

  // 修改任职条件
  updatePostRequirement: async (data: PostRequirementVO) => {
    return await request.put({ url: `/system/post-requirement/update`, data })
  },

  // 删除任职条件
  deletePostRequirement: async (id: number) => {
    return await request.delete({ url: `/system/post-requirement/delete?id=` + id })
  },

  // 导出任职条件 Excel
  exportPostRequirement: async (params) => {
    return await request.download({ url: `/system/post-requirement/export-excel`, params })
  }
}