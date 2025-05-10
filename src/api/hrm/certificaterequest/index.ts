import request from '@/config/axios'

// 人事证明申请 VO
export interface CertificateRequestVO {
  id: number // 主键ID
  userId: number // 申请人ID
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
  certificateType: number // 证明类型（在职证明、实习证明）
  applicationDate: Date // 申请日期
  reason: string // 申请事由
}

// 人事证明申请 API
export const CertificateRequestApi = {
  // 查询人事证明申请分页
  getCertificateRequestPage: async (params: any) => {
    return await request.get({ url: `/hrm/certificate-request/page`, params })
  },

  // 查询人事证明申请详情
  getCertificateRequest: async (id: number) => {
    return await request.get({ url: `/hrm/certificate-request/get?id=` + id })
  },

  // 新增人事证明申请
  createCertificateRequest: async (data: CertificateRequestVO) => {
    return await request.post({ url: `/hrm/certificate-request/create`, data })
  },

  // 修改人事证明申请
  updateCertificateRequest: async (data: CertificateRequestVO) => {
    return await request.put({ url: `/hrm/certificate-request/update`, data })
  },

  // 删除人事证明申请
  deleteCertificateRequest: async (id: number) => {
    return await request.delete({ url: `/hrm/certificate-request/delete?id=` + id })
  },

  // 导出人事证明申请 Excel
  exportCertificateRequest: async (params) => {
    return await request.download({ url: `/hrm/certificate-request/export-excel`, params })
  }
}