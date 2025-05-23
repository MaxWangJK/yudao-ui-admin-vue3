import request from '@/config/axios'

// 考勤班次时间 VO
export interface AttendShiftTimeVO {
  id: number // 主键
  shiftId: number // 关联班次ID
  startTime: localtime // 上班时间
  endTime: localtime // 下班时间
  restStartTime: localtime // 休息开始时间
  restEndTime: localtime // 休息结束时间
  seq: number // 时段顺序（如早班、中班、晚班）
}

// 考勤班次时间 API
export const AttendShiftTimeApi = {
  // 查询考勤班次时间分页
  getAttendShiftTimePage: async (params: any) => {
    return await request.get({ url: `/hrm/attend-shift-time/page`, params })
  },

  // 查询考勤班次时间详情
  getAttendShiftTime: async (id: number) => {
    return await request.get({ url: `/hrm/attend-shift-time/get?id=` + id })
  },

  // 新增考勤班次时间
  createAttendShiftTime: async (data: AttendShiftTimeVO) => {
    return await request.post({ url: `/hrm/attend-shift-time/create`, data })
  },

  // 修改考勤班次时间
  updateAttendShiftTime: async (data: AttendShiftTimeVO) => {
    return await request.put({ url: `/hrm/attend-shift-time/update`, data })
  },

  // 删除考勤班次时间
  deleteAttendShiftTime: async (id: number) => {
    return await request.delete({ url: `/hrm/attend-shift-time/delete?id=` + id })
  },

  // 导出考勤班次时间 Excel
  exportAttendShiftTime: async (params) => {
    return await request.download({ url: `/hrm/attend-shift-time/export-excel`, params })
  }
}