import request from '@/config/axios'

// 巡检记录 VO
export interface ProjectInspectionRecordVO {
  id: number // 主键ID
  projectId: number // 项目ID
  inspectionDate: Date // 巡检日期时间
  ownerUserId: number // 巡检人
  overallStatus: number // 总体状态
  summary: string // 巡检总结
  remark: string // 备注
  status: number // 状态
  configType: number[] // 配置类型列表
  updateTime: Date // 更新时间
}

// 查询巡检记录分页
export const getProjectInspectionRecordPage = async (params: any) => {
  return await request.get({ url: `/crm/project-inspection-record/page`, params })
}

// 根据更新时间查询巡检记录分页
export const getProjectInspectionRecordPageByUpdateTime = async (params: any) => {
  return await request.get({ url: `/crm/project-inspection-record/page-by-update-time`, params })
}

// 查询巡检记录详情
export const getProjectInspectionRecord = async (id: number) => {
  return await request.get({ url: `/crm/project-inspection-record/get?id=` + id })
}

// 新增巡检记录
export const createProjectInspectionRecord = async (data: ProjectInspectionRecordVO) => {
  return await request.post({ url: `/crm/project-inspection-record/create`, data })
}

// 修改巡检记录
export const updateProjectInspectionRecord = async (data: ProjectInspectionRecordVO) => {
  return await request.put({ url: `/crm/project-inspection-record/update`, data })
}

// 删除巡检记录
export const deleteProjectInspectionRecord = async (id: number) => {
  return await request.delete({ url: `/crm/project-inspection-record/delete?id=` + id })
}

// 导出巡检记录 Excel
export const exportProjectInspectionRecord = async (params) => {
  return await request.download({ url: `/crm/project-inspection-record/export-excel`, params })
}
