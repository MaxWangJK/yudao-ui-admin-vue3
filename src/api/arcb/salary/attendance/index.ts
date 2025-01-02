import request from '@/config/axios'

// 特殊考勤 VO
export interface AttendanceVO {
  id: number // 唯一标识符
  idNo: string // 身份证号
  month: string // 月份
  attendStatus: string // 考勤状态
  attendDays: number // 天数
  deduction: number // 扣款
  note: string // 备注
}

// 特殊考勤 API
export const AttendanceApi = {
  // 查询特殊考勤分页
  getAttendancePage: async (params: any) => {
    return await request.get({ url: `arcb/salary/attendance/page`, params })
  },

  // 查询特殊考勤详情
  getAttendance: async (id: number) => {
    return await request.get({ url: `arcb/salary/attendance/get?id=` + id })
  },

  // 新增特殊考勤
  createAttendance: async (data: AttendanceVO) => {
    return await request.post({ url: `arcb/salary/attendance/create`, data })
  },

  // 修改特殊考勤
  updateAttendance: async (data: AttendanceVO) => {
    return await request.put({ url: `arcb/salary/attendance/update`, data })
  },

  // 删除特殊考勤
  deleteAttendance: async (id: number) => {
    return await request.delete({ url: `arcb/salary/attendance/delete?id=` + id })
  },

  // 导出特殊考勤 Excel
  exportAttendance: async (params) => {
    return await request.download({ url: `arcb/salary/attendance/export-excel`, params })
  },
  importAttendanceTemplate: async () => {
    return  request.download({ url: 'arcb/salary/attendance/get-import-template' })
  }
}
