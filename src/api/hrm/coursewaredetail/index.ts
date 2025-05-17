import request from '@/config/axios'

// 课件详情 VO
export interface CoursewareDetailVO {
  id: number // 主键ID
  coursewareId: number // 课件ID，关联courseware表
  question: string // 题目
  questionType: number // 题目类型（选择、填空、论述）
  answer: string // 答案
  optionA: string // 选择题选项A
  optionB: string // 选择题选项B
  optionC: string // 选择题选项C
  optionD: string // 选择题选项D
}

// 课件详情 API
export const CoursewareDetailApi = {
  // 查询课件详情分页
  getCoursewareDetailPage: async (params: any) => {
    return await request.get({ url: `/hrm/courseware-detail/page`, params })
  },

  // 查询课件详情详情
  getCoursewareDetail: async (id: number) => {
    return await request.get({ url: `/hrm/courseware-detail/get?id=` + id })
  },

  // 新增课件详情
  createCoursewareDetail: async (data: CoursewareDetailVO) => {
    return await request.post({ url: `/hrm/courseware-detail/create`, data })
  },

  // 修改课件详情
  updateCoursewareDetail: async (data: CoursewareDetailVO) => {
    return await request.put({ url: `/hrm/courseware-detail/update`, data })
  },

  // 删除课件详情
  deleteCoursewareDetail: async (id: number) => {
    return await request.delete({ url: `/hrm/courseware-detail/delete?id=` + id })
  },

  // 导出课件详情 Excel
  exportCoursewareDetail: async (params) => {
    return await request.download({ url: `/hrm/courseware-detail/export-excel`, params })
  }
}