import request from '@/config/axios'

// 调岗申请 VO
export interface JobTransferApplyVO {
  id: number // 主键，自动递增
  userId: number // 员工档案ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  applyType: number // 调岗类型
  applyReason: number // 调岗原因
  beforeDeptId: number // 调动前部门
  beforePostLevel: number // 调动前职级
  beforeGradeLevel: number // 调动前档级
  beforeSalary: string // 调动前薪资
  beforePostId: number // 调动前岗位
  applyInfo: string // 申请说明
  afterDeptId: number // 调动后部门
  afterSalary: number // 调动后薪资
  afterPostLevel: number // 调动后职级
  afterGradeLevel: number // 调动前档级
  afterPostId: number // 调动后岗位
  afterPostName: string // 调动后岗位名称
  effectiverDate: Date // 生效日期
  attachment: string // 附件
}

// 调岗申请 API
export const JobTransferApplyApi = {
  // 查询调岗申请分页
  getJobTransferApplyPage: async (params: any) => {
    return await request.get({ url: `/hrm/job-transfer-apply/page`, params })
  },

  // 查询调岗申请详情
  getJobTransferApply: async (id: number) => {
    return await request.get({ url: `/hrm/job-transfer-apply/get?id=` + id })
  },

  // 新增调岗申请
  createJobTransferApply: async (data: JobTransferApplyVO) => {
    return await request.post({ url: `/hrm/job-transfer-apply/create`, data })
  },

  // 修改调岗申请
  updateJobTransferApply: async (data: JobTransferApplyVO) => {
    return await request.put({ url: `/hrm/job-transfer-apply/update`, data })
  },

  // 删除调岗申请
  deleteJobTransferApply: async (id: number) => {
    return await request.delete({ url: `/hrm/job-transfer-apply/delete?id=` + id })
  },

  // 导出调岗申请 Excel
  exportJobTransferApply: async (params) => {
    return await request.download({ url: `/hrm/job-transfer-apply/export-excel`, params })
  }
}