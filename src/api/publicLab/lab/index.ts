import request from '@/config/axios'

// 公共实验室 VO
export interface LabVO {
  id: number // 主键ID
  labName: string // 实验室名称
  revision: number // 乐观锁
}

// 公共实验室 API
export const LabApi = {
  // 查询公共实验室分页
  getLabPage: async (params: any) => {
    return await request.get({ url: `/Lab/page`, params })
  },

  // 查询公共实验室详情
  getLab: async (id: number) => {
    return await request.get({ url: `/Lab/get?id=` + id })
  },

  // 新增公共实验室
  createLab: async (data: LabVO) => {
    return await request.post({ url: `/Lab/create`, data })
  },

  // 修改公共实验室
  updateLab: async (data: LabVO) => {
    return await request.put({ url: `/Lab/update`, data })
  },

  // 删除公共实验室
  deleteLab: async (id: number) => {
    return await request.delete({ url: `/Lab/delete?id=` + id })
  },

  // 导出公共实验室 Excel
  exportLab: async (params) => {
    return await request.download({ url: `/Lab/export-excel`, params })
  },

  // ==================== 子表（实验室设备） ====================

  // 获得实验室设备列表
  getLabEquipmentListByLabId: async (labId) => {
    return await request.get({ url: `/Lab/lab-equipment/list-by-lab-id?labId=` + labId })
  }
}