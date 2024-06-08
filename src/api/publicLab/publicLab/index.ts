import request from '@/config/axios'

// 公共实验室信 VO
export interface VO {
  id: number // 主键ID
  userName: string // 用户姓名
  userContact: string // 用户联系方式
  reservationDate: string // 预约日期
  reservationTime: Date // 预约时间
  labName: string // 实验室名称
  joinPeople: string // 参与人员
  equipment: string // 实验内容及设备
  reservationNotes: string // 备注
  deptId: number // 单位ID
  deptName: string // 单位名称
  revision: number // 乐观锁
}

// 公共实验室信 API
export const Api = {
  // 查询公共实验室信分页
  getPage: async (params: any) => {
    return await request.get({ url: `/publicLab//page`, params })
  },

  // 查询公共实验室信详情
  get: async (id: number) => {
    return await request.get({ url: `/publicLab//get?id=` + id })
  },

  // 新增公共实验室信
  create: async (data: VO) => {
    return await request.post({ url: `/publicLab//create`, data })
  },

  // 修改公共实验室信
  update: async (data: VO) => {
    return await request.put({ url: `/publicLab//update`, data })
  },

  // 删除公共实验室信
  delete: async (id: number) => {
    return await request.delete({ url: `/publicLab//delete?id=` + id })
  },

  // 导出公共实验室信 Excel
  export: async (params) => {
    return await request.download({ url: `/publicLab//export-excel`, params })
  },
}