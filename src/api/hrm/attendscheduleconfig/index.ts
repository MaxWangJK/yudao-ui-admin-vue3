import request from '@/config/axios'

// 考勤排班调度配置 VO
export interface AttendScheduleConfigVO {
  id: number // 主键ID
  ruleId: number // 所属考勤规则ID
  scheduleType: number // 调度类型：1=按天，2=按周，3=按月
  dayIndex: number // 调度下标：日(从1开始)，周(1~7)，月(1~12)
  shiftId: number // 班次ID（为空表示休息）
  isWorkingDay: boolean // 是否工作日（true 表示需打卡）
  remarks: string // 备注说明
}

// 考勤排班调度配置 API
export const AttendScheduleConfigApi = {
  // 查询考勤排班调度配置分页
  getAttendScheduleConfigPage: async (params: any) => {
    return await request.get({ url: `/hrm/attend-schedule-config/page`, params })
  },

  // 查询考勤排班调度配置详情
  getAttendScheduleConfig: async (id: number) => {
    return await request.get({ url: `/hrm/attend-schedule-config/get?id=` + id })
  },

  // 新增考勤排班调度配置
  createAttendScheduleConfig: async (data: AttendScheduleConfigVO) => {
    return await request.post({ url: `/hrm/attend-schedule-config/create`, data })
  },

  // 修改考勤排班调度配置
  updateAttendScheduleConfig: async (data: AttendScheduleConfigVO) => {
    return await request.put({ url: `/hrm/attend-schedule-config/update`, data })
  },

  // 删除考勤排班调度配置
  deleteAttendScheduleConfig: async (id: number) => {
    return await request.delete({ url: `/hrm/attend-schedule-config/delete?id=` + id })
  },

  // 导出考勤排班调度配置 Excel
  exportAttendScheduleConfig: async (params) => {
    return await request.download({ url: `/hrm/attend-schedule-config/export-excel`, params })
  }
}