import request from '@/config/axios'

// 人才库 VO
export interface TalentPoolVO {
  id: number // 主键ID
  recruitmentRequestId: number // 招聘需求ID
  name: string // 姓名
  gender: string // 性别
  birthPlace: string // 籍贯
  age: number // 年龄
  email: string // 电子邮箱
  school: string // 学校
  major: string // 专业
  phone: string // 手机号
  birthday: Date // 出生日期
  postId: number // 岗位id
  desiredPosition: string // 意向岗位名称
  desiredCity: string // 意向城市
  highestEducation: number // 最高学历（大专、本科、硕士、博士）
  personalPhoto: string // 个人照片
  workCaseAttachment: string // 工作案例附件
  resumeAttachment: string // 简历附件
  isInternalRef: number // 是否内推（内部推荐、BOSS直聘、猎聘、智联招聘、脉脉、公众号）
  maritalStatus: number // 婚育情况（未婚、已婚未育、已婚已育）
  deptId: number // 部门ID
}

// 人才库 API
export const TalentPoolApi = {
  // 查询人才库分页
  getTalentPoolPage: async (params: any) => {
    return await request.get({ url: `/hrm/talent-pool/page`, params })
  },

  // 查询人才库详情
  getTalentPool: async (id: number) => {
    return await request.get({ url: `/hrm/talent-pool/get?id=` + id })
  },

  // 新增人才库
  createTalentPool: async (data: TalentPoolVO) => {
    return await request.post({ url: `/hrm/talent-pool/create`, data })
  },

  // 修改人才库
  updateTalentPool: async (data: TalentPoolVO) => {
    return await request.put({ url: `/hrm/talent-pool/update`, data })
  },

  // 删除人才库
  deleteTalentPool: async (id: number) => {
    return await request.delete({ url: `/hrm/talent-pool/delete?id=` + id })
  },

  // 导出人才库 Excel
  exportTalentPool: async (params) => {
    return await request.download({ url: `/hrm/talent-pool/export-excel`, params })
  }
}