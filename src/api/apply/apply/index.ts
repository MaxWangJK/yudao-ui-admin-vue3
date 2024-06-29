import request from '@/config/axios'
import {params} from "vite-plugin-top-level-await";

// 立项 VO
export interface MainVO {
  id: number // 主键id
  projectName: string // 项目名称
  projectLeader: String // 负责人
  projectLeaderId: number // 负责人Id
  year: string // 立项年度
  undertakingUnitName: string // 牵头单位
  undertakingUnitId: number // 牵头单位ID
  mainUnits: string // 主要完成单位
  coopUnits: string // 合作单位
  briefObjectives: string // 项目简介—项目目标
  briefContents: string // 项目简介—研究内容
  briefInnovate: string // 项目简介—创新点
  briefAchievement: string // 项目简介—科技及产业化成果
  briefBenefit: string // 项目简介—经济、社会效益
  developmentCycle: string // 研发周期
  totalFee: string // 总经费
  applyFee: string // 拨款
  sefeFee: string // 自筹
  competentDeptId: number // 主管部门ID
  competentDeptName: string // 主管部门
  managerId: number // 主管工程师ID
  managerName: string // 主管工程师
  maintenanceUnitName: string // 维护单位名称
  maintenanceUnitId: number // 维护单位ID
  reviewUnitName: string // 审核单位名称
  reviewUnitId: number // 审核单位ID
  state: string // 审核状态
}

// 立项 API
export const MainApi = {
  // 查询立项分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/apply/main/page`, params })
  },

  // 查询立项详情
  getMain: async (id: number) => {
    return await request.get({ url: `/apply/main/get?id=` + id })
  },

  // 新增立项
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/apply/main/create`, data })
  },

  // 修改立项
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/apply/main/update`, data })
  },

  // 删除立项
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/apply/main/delete?id=` + id })
  },

  // 导出立项 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/apply/main/export-excel`, params })
  },
  // 成文
  generateDoc: async (id: number)=>{
    return await request.download({ url: `/apply/main/generate-doc?id=` + id })
  },
  // 汇总表成文
  generateHZDoc: async (id: number)=>{
    return await request.download({ url: `/apply/main/generate-hzdoc`})
  },

  //提报
  presentingContract: async (params: any) => {
    return await request.post({ url: `/apply/main/presentingApply`, params })
  },
  // 审核
  auditContract:  async (data: MainVO) => {
    return await request.post({ url: `/apply/main/auditApply`, data })
  },
  // 审核记录
  getAuditList:  async (params) => {
    return await request.get({ url: `/apply/main/getAuditList`, params })
  },
}
