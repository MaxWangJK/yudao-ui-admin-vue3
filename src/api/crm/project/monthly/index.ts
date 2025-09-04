import request from '@/config/axios'

// 项目月度统计 VO
export interface ProjectMonthlyStatVO {
  id: number; // 统计记录ID
  projectName: string; // 项目名称
  projectId: number // 项目ID
  statMonth: string // 统计月份
  chargingQuantity: number // 充电量（度）
  grossProfit: number // 毛利润
}
export interface ProjectMonthlyStatPageReqVO {
  projectId?: number; // 项目ID
  statMonth?: string; // 统计月份
  perGunCharging?: number[]; // 每枪充电量（度）
  perGunProfit?: number[]; // 每枪利润
  electricityServiceFee?: number[]; // 度电服务费（元）
  pageNo?: number; // 页码
  pageSize?: number; // 页大小
  sortingFields?: SortingField[];
}

// 添加排序字段类型定义
export interface SortingField {
  field: string;
  order: 'asc' | 'desc';
}
// 查询项目月度统计分页
export const getProjectMonthlyStatPage = async (data: ProjectMonthlyStatPageReqVO) => {
  return await request.post({ url: `/crm/project/monthly-stat/page`, data })
}

// 查询项目月度统计详情
export const getProjectMonthlyStat = async (id: number) => {
  return await request.get({ url: `/crm/project/monthly-stat/get?id=` + id })
}

// 新增项目月度统计
export const createProjectMonthlyStat = async (data: ProjectMonthlyStatVO) => {
  return await request.post({ url: `/crm/project/monthly-stat/create`, data })
}

// 修改项目月度统计
export const updateProjectMonthlyStat = async (data: ProjectMonthlyStatVO) => {
  return await request.put({ url: `/crm/project/monthly-stat/update`, data })
}

// 删除项目月度统计
export const deleteProjectMonthlyStat = async (id: number) => {
  return await request.delete({ url: `/crm/project/monthly-stat/delete?id=` + id })
}

// 导出项目月度统计 Excel
export const exportProjectMonthlyStat = async (params: any) => {
  return await request.download({ url: `/crm/project/monthly-stat/export-excel`, params })
}

// 同步项目月度统计
export const syncProjectMonthlyStat = async (data: ProjectMonthlyStatVO) => {
  return await request.put({ url: `/crm/project/monthly-stat/sync`, data })
}

// 查询项目月度统计图数据
export const getProjectMonthlyStatChartData = async (params: any) => {
  return await request.get({ url: `/crm/project/monthly-stat/get-chart-data`, params})
}

// 查询项目对比图数据
export const getProjectCompareChartData = async (data: any) => {
  return await request.post({ url: `/crm/project/monthly-stat/get-project-data`, data})
}

// 获取项目列表
export const getProjectSimpleList = async () => {
  return await request.get({ url: `/crm/project/monthly-stat/project-simple-list` })
}