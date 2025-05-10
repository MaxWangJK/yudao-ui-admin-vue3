import request from '@/config/axios'

// 用章申请 VO
export interface SealRequestVO {
  id: number // 主键ID
  applicantId: number // 申请人ID
  companyId: number // 用章主体ID
  sealType: number // 印章类型
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  fileName: string // 文件名称
  sealCount: number // 用章次数
  attachment: string // 附件
  isPrint: boolean // 是否打印
  instructions: string // 申请说明
  applicantTime: Date // 申请时间
}

// 用章申请 API
export const SealRequestApi = {
  // 查询用章申请分页
  getSealRequestPage: async (params: any) => {
    return await request.get({ url: `/hrm/seal-request/page`, params })
  },

  // 查询用章申请详情
  getSealRequest: async (id: number) => {
    return await request.get({ url: `/hrm/seal-request/get?id=` + id })
  },

  // 新增用章申请
  createSealRequest: async (data: SealRequestVO) => {
    return await request.post({ url: `/hrm/seal-request/create`, data })
  },

  // 修改用章申请
  updateSealRequest: async (data: SealRequestVO) => {
    return await request.put({ url: `/hrm/seal-request/update`, data })
  },

  // 删除用章申请
  deleteSealRequest: async (id: number) => {
    return await request.delete({ url: `/hrm/seal-request/delete?id=` + id })
  },

  // 导出用章申请 Excel
  exportSealRequest: async (params) => {
    return await request.download({ url: `/hrm/seal-request/export-excel`, params })
  }
}