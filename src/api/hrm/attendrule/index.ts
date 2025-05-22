import request from '@/config/axios'

// 考勤规则 VO
export interface AttendRuleVO {
  id: number // 主键
  name: string // 规则名称
  isOvertimeAllowed: boolean // 是否允许加班
  overtimeStartAfter: number // 下班多少分钟后算加班
  restDayMode: number // 休息日打卡规则：1交替一次 2交替多次
  holidayPunchRequired: boolean // 法定假日是否需要打卡
}

// 考勤规则 API
export const AttendRuleApi = {
  // 查询考勤规则分页
  getAttendRulePage: async (params: any) => {
    return await request.get({ url: `/hrm/attend-rule/page`, params })
  },

  // 查询考勤规则详情
  getAttendRule: async (id: number) => {
    return await request.get({ url: `/hrm/attend-rule/get?id=` + id })
  },

  // 新增考勤规则
  createAttendRule: async (data: AttendRuleVO) => {
    return await request.post({ url: `/hrm/attend-rule/create`, data })
  },

  // 修改考勤规则
  updateAttendRule: async (data: AttendRuleVO) => {
    return await request.put({ url: `/hrm/attend-rule/update`, data })
  },

  // 删除考勤规则
  deleteAttendRule: async (id: number) => {
    return await request.delete({ url: `/hrm/attend-rule/delete?id=` + id })
  },

  // 导出考勤规则 Excel
  exportAttendRule: async (params) => {
    return await request.download({ url: `/hrm/attend-rule/export-excel`, params })
  },

// ==================== 子表（考勤班次） ====================

  // 获得考勤班次列表
  getAttendShiftListByRuleId: async (ruleId) => {
    return await request.get({ url: `/hrm/attend-rule/attend-shift/list-by-rule-id?ruleId=` + ruleId })
  },

// ==================== 子表（考勤关系） ====================

  // 获得考勤关系列表
  getUserAttendRelationListByRuleId: async (ruleId) => {
    return await request.get({ url: `/hrm/attend-rule/user-attend-relation/list-by-rule-id?ruleId=` + ruleId })
  }
}