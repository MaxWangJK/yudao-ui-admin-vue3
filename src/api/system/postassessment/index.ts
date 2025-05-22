import request from '@/config/axios'

// 职位考核信息 VO
export interface PostAssessmentVO {
  id: number // 主键
  postId: number // 岗位关联ID
  assessType: string // 考核类型
  assessName: string // 考核名称
  assessDetail: string // 考核详情
  score: number // 分数分值
}

// 职位考核信息 API
export const PostAssessmentApi = {
  // 查询职位考核信息分页
  getPostAssessmentPage: async (params: any) => {
    return await request.get({ url: `/system/post-assessment/page`, params })
  },

  // 查询职位考核信息详情
  getPostAssessment: async (id: number) => {
    return await request.get({ url: `/system/post-assessment/get?id=` + id })
  },

  // 新增职位考核信息
  createPostAssessment: async (data: PostAssessmentVO) => {
    return await request.post({ url: `/system/post-assessment/create`, data })
  },

  // 修改职位考核信息
  updatePostAssessment: async (data: PostAssessmentVO) => {
    return await request.put({ url: `/system/post-assessment/update`, data })
  },

  // 删除职位考核信息
  deletePostAssessment: async (id: number) => {
    return await request.delete({ url: `/system/post-assessment/delete?id=` + id })
  },

  // 导出职位考核信息 Excel
  exportPostAssessment: async (params) => {
    return await request.download({ url: `/system/post-assessment/export-excel`, params })
  }
}