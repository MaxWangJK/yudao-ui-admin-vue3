import request from '@/config/axios'

// CRM 项目信息 VO
export interface ProjectVO {
  id: number // 主键ID
  deptId: number // 部门ID
  name?: string
  siteId: number // 场地ID
  totalInvestment: number // 项目总投资额
  ownerUserId: string // 项目合伙人
  ratio: string // 比例
  investment: string // 投资额
  cooperationAgreement: number // 场地租赁合同
  purchaseContractId: number // 设备采购合同ID
  epcContractId: number // EPC施工合同ID
  cooperationAgreementName?: String // 场地租赁合同名称
  purchaseContractName?: String // 设备采购合同名称
  epcContractName?: String  // EPC施工合同名称
  buildPermit: string // 同意建桩证明
  ownershipProof: string // 场地权属证明
  projectRecord: string // 项目备案
  powerSupplyReply: string // 供电答复单
  investmentAgreement: string // 合作投资协议
  investmentAgreementDate?: Date | number[] // 合作投资协议日期
  investmentShareAgreement: string // 合作投资分成协议
  supplementaryMaterials: string // 其他补充材料文件路径
  cooperationAgreementConfig?: number // 场地租赁合同配置
  purchaseContractConfig?: number // 设备采购合同配置
  epcContractConfig?: number // EPC施工合同配置
  buildPermitConfig?: number // 同意建桩证明配置
  ownershipProofConfig?: number // 场地权属证明配置
  projectRecordConfig?: number // 项目备案配置
  powerSupplyReplyConfig?: number // 供电答复单配置
  investmentAgreementConfig?: number // 合作投资协议配置
  investmentShareAgreementConfig?: number // 合作投资分成协议配置
  supplementaryMaterialsConfig?: number // 其他补充材料配置
  type: number // 类型
  partners: []
  RevenueSharePartners: []
  projectStatus: number // 状态
  estimatedPiles: number //枪数
  actualExpenditure?: number // 实际投入支出
  premiumRate?: number // 溢价率%
}

// 查询CRM 项目信息分页
export const getProjectPage = async (params: any) => {
  return await request.get({ url: `/crm/project/page`, params })
}

// 查询CRM 项目信息详情
export const getProject = async (id: number) => {
  return await request.get({ url: `/crm/project/get?id=` + id })
}

// 新增CRM 项目信息
export const createProject = async (data: ProjectVO) => {
  return await request.post({ url: `/crm/project/create`, data })
}

// 修改CRM 项目信息
export const updateProject = async (data: ProjectVO) => {
  return await request.put({ url: `/crm/project/update`, data })
}

// 删除CRM 项目信息
export const deleteProject = async (id: number) => {
  return await request.delete({ url: `/crm/project/delete?id=` + id })
}

// 导出CRM 项目信息 Excel
export const exportProject = async (params: any) => {
  return await request.download({ url: `/crm/project/export-excel`, params })
}

// 获取项目列表
export const getProjectSimpleList = async () => {
  return await request.get({ url: `/crm/project/simple-list` })
}
