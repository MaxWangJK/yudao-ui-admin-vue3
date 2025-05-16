import request from '@/config/axios'

// 上线申请 VO
export interface OnlineApplicationVO {
  id: number // 唯一主键
  projectName: string // 产品名称
  projectType: number // 项目类型
  deptId: number // 申请部门
  userId: number // 申请人
  testCompletionDate: Date // 测试完成日期
  onlineDate: Date // 申请上线日期
  externalSystem: string // 上线系统是否涉及第三方系统（如：是/否）
  precautions: string // 上线注意事项
  emergencyManagement: string // 失败应急处理
  applicantSign: string // 申请人签字
  processInstanceId: string // 工作流编号
  auditStatus: number // 审批状态
}

// 上线申请 API
export const OnlineApplicationApi = {
  // 查询上线申请分页
  getOnlineApplicationPage: async (params: any) => {
    return await request.get({ url: `/tts/online-application/page`, params })
  },

  // 查询上线申请详情
  getOnlineApplication: async (id: number) => {
    return await request.get({ url: `/tts/online-application/get?id=` + id })
  },

  // 新增上线申请
  createOnlineApplication: async (data: OnlineApplicationVO) => {
    return await request.post({ url: `/tts/online-application/create`, data })
  },

  // 修改上线申请
  updateOnlineApplication: async (data: OnlineApplicationVO) => {
    return await request.put({ url: `/tts/online-application/update`, data })
  },

  // 删除上线申请
  deleteOnlineApplication: async (id: number) => {
    return await request.delete({ url: `/tts/online-application/delete?id=` + id })
  },

  // 导出上线申请 Excel
  exportOnlineApplication: async (params) => {
    return await request.download({ url: `/tts/online-application/export-excel`, params })
  }
}