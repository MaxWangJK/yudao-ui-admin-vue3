import request from '@/config/axios'

// 公共实验室信 VO
export interface LabInfoVO {
  id: string // id
  userName: string // 用户姓名
  userContact: string // 用户联系方式
  reservationDate: string // 预约日期
  labName: string // 实验室名称
  reservationDuration: string // 预约时长（小时）
  status: string // 预约状态（如待审核、已确认、已拒绝等）
  reviewerId: string // 审核人ID
  reviewerName: string // 审核人姓名
  reviewComments: string // 审核意见（如有）
  reservationNotes: string // 预约备注（如有）
}

// 公共实验室信 API
export const LabInfoApi = {
  // 查询公共实验室信分页
  getLabInfoPage: async (params: any) => {
    return await request.get({ url: `/publicLab/lab-info/page`, params })
  },

  // 查询公共实验室信详情
  getLabInfo: async (id: number) => {
    return await request.get({ url: `/publicLab/lab-info/get?id=` + id })
  },

  // 新增公共实验室信
  createLabInfo: async (data: LabInfoVO) => {
    return await request.post({ url: `/publicLab/lab-info/create`, data })
  },

  // 修改公共实验室信
  updateLabInfo: async (data: LabInfoVO) => {
    return await request.put({ url: `/publicLab/lab-info/update`, data })
  },

  // 删除公共实验室信
  deleteLabInfo: async (id: number) => {
    return await request.delete({ url: `/publicLab/lab-info/delete?id=` + id })
  },

  // 导出公共实验室信 Excel
  exportLabInfo: async (params) => {
    return await request.download({ url: `/publicLab/lab-info/export-excel`, params })
  },
}