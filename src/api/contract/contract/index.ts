import request from '@/config/axios'

// 合同（任务书）信息主 VO
export interface MainVO {
  id: string // id
  code: string // 合同编号
  name: string // 任务名称
  technicalField: string // 所属技术领域
  planId: string // 计划类型Id
  planName: string // 计划类型名称
  year: string // 年度
  beginDate: string // 开始时间
  endData: string // 结束时间
  directorId: string // 负责人Id
  director: string // 负责人姓名
  gender: string // 负责人性别
  age: string // 年龄
  education: string // 学历
  major: string // 所学专业
  engagMajor: string // 从事专业
  position: string // 职务（职称）
  phoneNo: string // 电话
  email: string // 邮箱
  fax: string // 传真
  postalCode: string // 邮编
  address: string // 通讯地址
  achievement: string // 主要业绩
  competentDeptId: string // 主管部门ID
  competentDeptName: string // 主管部门
  managerId: string // 主管工程师ID
  managerName: string // 主管工程师
}

// 合同（任务书）信息主 API
export const MainApi = {
  // 查询合同（任务书）信息主分页
  getMainPage: async (params: any) => {
    return await request.get({ url: `/contract/main/page`, params })
  },

  // 查询合同（任务书）信息主详情
  getMain: async (id: number) => {
    return await request.get({ url: `/contract/main/get?id=` + id })
  },

  // 新增合同（任务书）信息主
  createMain: async (data: MainVO) => {
    return await request.post({ url: `/contract/main/create`, data })
  },

  // 修改合同（任务书）信息主
  updateMain: async (data: MainVO) => {
    return await request.put({ url: `/contract/main/update`, data })
  },

  // 删除合同（任务书）信息主
  deleteMain: async (id: number) => {
    return await request.delete({ url: `/contract/main/delete?id=` + id })
  },

  // 导出合同（任务书）信息主 Excel
  exportMain: async (params) => {
    return await request.download({ url: `/contract/main/export-excel`, params })
  },

// ==================== 子表（合同预期主要成果形式、知识产权归属） ====================

  // 获得合同预期主要成果形式、知识产权归属列表
  getAchieListByContractId: async (contractId) => {
    return await request.get({ url: `/contract/main/achie/list-by-contract-id?contractId=` + contractId })
  },

// ==================== 子表（合同经费） ====================

  // 获得合同经费列表
  getFundsListByContractId: async (contractId) => {
    return await request.get({ url: `/contract/main/funds/list-by-contract-id?contractId=` + contractId })
  },

// ==================== 子表（合同详细信息） ====================

  // 获得合同详细信息
  getInfoByContractId: async (contractId) => {
    return await request.get({ url: `/contract/main/info/get-by-contract-id?contractId=` + contractId })
  },

// ==================== 子表（合同主要参加人员） ====================

  // 获得合同主要参加人员列表
  getParticipantListByContractId: async (contractId) => {
    return await request.get({ url: `/contract/main/participant/list-by-contract-id?contractId=` + contractId })
  },

// ==================== 子表（合同实施计划） ====================

  // 获得合同实施计划列表
  getPlanListByContractId: async (contractId) => {
    return await request.get({ url: `/contract/main/plan/list-by-contract-id?contractId=` + contractId })
  },

// ==================== 子表（合同单位信息） ====================

  // 获得合同单位信息列表
  getUnitsListByContractId: async (contractId) => {
    return await request.get({ url: `/contract/main/units/list-by-contract-id?contractId=` + contractId })
  },
}