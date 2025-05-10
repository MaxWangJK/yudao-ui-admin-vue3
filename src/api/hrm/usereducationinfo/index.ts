import request from '@/config/axios'

// 教育信息 VO
export interface UserEducationInfoVO {
  id: number // 唯一主键
  userId: number // 员工档案ID（关联hrm_user_infor）
  education: number // 学历
  beginDate: Date // 入学日期
  graduationDate: Date // 毕业日期
  schoolName: string // 学校名称
  major: string // 专业名称
}

// 教育信息 API
export const UserEducationInfoApi = {
  // 查询教育信息分页
  getUserEducationInfoPage: async (params: any) => {
    return await request.get({ url: `/hrm/user-education-info/page`, params })
  },

  // 查询教育信息详情
  getUserEducationInfo: async (id: number) => {
    return await request.get({ url: `/hrm/user-education-info/get?id=` + id })
  },

  // 新增教育信息
  createUserEducationInfo: async (data: UserEducationInfoVO) => {
    return await request.post({ url: `/hrm/user-education-info/create`, data })
  },

  // 修改教育信息
  updateUserEducationInfo: async (data: UserEducationInfoVO) => {
    return await request.put({ url: `/hrm/user-education-info/update`, data })
  },

  // 删除教育信息
  deleteUserEducationInfo: async (id: number) => {
    return await request.delete({ url: `/hrm/user-education-info/delete?id=` + id })
  },

  // 导出教育信息 Excel
  exportUserEducationInfo: async (params) => {
    return await request.download({ url: `/hrm/user-education-info/export-excel`, params })
  }
}