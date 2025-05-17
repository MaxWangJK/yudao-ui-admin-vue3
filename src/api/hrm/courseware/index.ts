import request from '@/config/axios'

// 课件 VO
export interface CoursewareVO {
  id: number // 主键ID
  coursewareName: string // 课件名称
  author: number // 作者
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  courseType: number // 课程类型
  suitableDept: string // 适合学习的部门. 逗号分隔的部门id
  content: string // 课件内容
  videoAttachment: string // 视频附件
  outline: string // 课件大纲
}

// 课件 API
export const CoursewareApi = {
  // 查询课件分页
  getCoursewarePage: async (params: any) => {
    return await request.get({ url: `/hrm/courseware/page`, params })
  },

  // 查询课件详情
  getCourseware: async (id: number) => {
    return await request.get({ url: `/hrm/courseware/get?id=` + id })
  },

  // 新增课件
  createCourseware: async (data: CoursewareVO) => {
    return await request.post({ url: `/hrm/courseware/create`, data })
  },

  // 修改课件
  updateCourseware: async (data: CoursewareVO) => {
    return await request.put({ url: `/hrm/courseware/update`, data })
  },

  // 删除课件
  deleteCourseware: async (id: number) => {
    return await request.delete({ url: `/hrm/courseware/delete?id=` + id })
  },

  // 导出课件 Excel
  exportCourseware: async (params) => {
    return await request.download({ url: `/hrm/courseware/export-excel`, params })
  },

// ==================== 子表（课件详情） ====================

  // 获得课件详情列表
  getCoursewareDetailListByCoursewareId: async (coursewareId) => {
    return await request.get({ url: `/hrm/courseware/courseware-detail/list-by-courseware-id?coursewareId=` + coursewareId })
  }
}