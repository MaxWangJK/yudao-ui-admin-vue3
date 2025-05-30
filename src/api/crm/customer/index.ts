import request from '@/config/axios'
import { TransferReqVO } from '@/api/crm/permission'

export interface CustomerVO {
  id: number // 编号
  name: string // 客户名称
  followUpStatus: boolean // 跟进状态
  contactLastTime: Date // 最后跟进时间
  contactLastContent: string // 最后跟进内容
  contactNextTime: Date // 下次联系时间
  ownerUserId: number // 负责人的用户编号
  ownerUserName?: string // 负责人的用户名称
  ownerUserDept?: string // 负责人的部门名称
  lockStatus?: boolean
  dealStatus?: boolean
  mobile: string // 手机号
  telephone: string // 电话
  qq: string // QQ
  wechat: string // wechat
  email: string // email
  areaId: number // 所在地
  areaName?: string // 所在地名称
  detailAddress: string // 详细地址
  industryId: number // 所属行业
  level: number // 客户等级
  source: number // 客户来源
  remark: string // 备注
  creator: string // 创建人
  creatorName?: string // 创建人名称
  createTime: Date // 创建时间
  updateTime: Date // 更新时间


  cooperationType?: number // 合作类型
  cooperationArea?: number // 合作地区
  leadSource?: number // 线索来源
  customerStatus?: number // 客户状态
  dataType?: number // 是否为公海数据
  serviceStatus?: string // 经营状态
  developer?: number // 商务拓展人
  contractor?: number // 商务签约人
  clueDeveloper?: number // 线索拓展人
  maintainer?: number // 售后维护人
  assist?: number // 协助人
  customerOwner?: number // 客户归属人
  website?: string // 网站
  contactAddress?: string // 通讯地址
  customerDetails?: string // 客户详情
  rejectionReason?: string // 客户退回原因
  claim?: number // 是否领取
  claimTime?: Date // 领取时间
  startDate?: string // 成立日期
  registerCapital?: string // 注册资本
  legalPersonName?: string // 法定代表人
  actualCapital?: string // 实缴注册资本
  registerCapitalCurrency?: string // 注册资本币种
  bankName?: string // 开户行名称
  bankAccount?: string // 银行账号
  taxQualification?: string // 纳税人资质
  socialEmployeeNum?: string // 参保人数
  creditNo?: string // 社会统一信用代码
  businessTerm?: string // 营业期限
  belongOrg?: string // 登记机关
  regType?: string // 公司类型
  actualCharacters?: string // 实缴字符数
  registerNo?: string // 工商注册号
  registeredAddress?: string // 注册地址
  businessScope?: string // 经营范围
  partnerTotal?: string // 股东数量
  changeRecordDataTotal?: string // 变更数量
  employeeDataTotal?: string // 董事会成员数量
  attention?: number // 是否关注（1关注，0不关注）
  creditAmount?: number // 授信额度
  accountPeriod?: number // 账期（天）
  creditGrantingMethod?: number // 授信方式
  creditCalculationCycle?: number // 授信计算周期
  equityPledge?: number // 股权出质
  judgmentRecord?: number // 被执行记录
  defendantRecord?: number // 被告记录
  dishonestyRecord?: number // 失信记录
  abnormalService?: number // 经营异常
  financeRecord?: number // 融资记录
}

// 查询客户列表
export const getCustomerPage = async (params) => {
  return await request.get({ url: `/crm/customer/page`, params })
}

// 进入公海客户提醒的客户列表
export const getPutPoolRemindCustomerPage = async (params) => {
  return await request.get({ url: `/crm/customer/put-pool-remind-page`, params })
}

// 获得待进入公海客户数量
export const getPutPoolRemindCustomerCount = async () => {
  return await request.get({ url: `/crm/customer/put-pool-remind-count` })
}

// 获得今日需联系客户数量
export const getTodayContactCustomerCount = async () => {
  return await request.get({ url: `/crm/customer/today-contact-count` })
}

// 获得分配给我、待跟进的线索数量的客户数量
export const getFollowCustomerCount = async () => {
  return await request.get({ url: `/crm/customer/follow-count` })
}

// 查询客户详情
export const getCustomer = async (id: number) => {
  return await request.get({ url: `/crm/customer/get?id=` + id })
}

// 更新客户信息
export const getChangeCustomer = async (id: number) => {
  return await request.get({ url: `/crm/customer/getRiskControl?id=` + id })
}

// 查询客户详情带报价单
export const getCustomerDetail = async (id: number) => {
  return await request.get({ url: `/crm/customer/get-contract-customer-detail?id=` + id })
}

// 新增客户
export const createCustomer = async (data: CustomerVO) => {
  return await request.post({ url: `/crm/customer/create`, data })
}

// 修改客户
export const updateCustomer = async (data: CustomerVO) => {
  return await request.put({ url: `/crm/customer/update`, data })
}

// 更新客户的成交状态
export const updateCustomerDealStatus = async (id: number, dealStatus: boolean) => {
  return await request.put({ url: `/crm/customer/update-deal-status`, params: { id, dealStatus } })
}

// 删除客户
export const deleteCustomer = async (id: number) => {
  return await request.delete({ url: `/crm/customer/delete?id=` + id })
}

// 导出客户 Excel
export const exportCustomer = async (params: any) => {
  return await request.download({ url: `/crm/customer/export-excel`, params })
}

// 下载客户导入模板
export const importCustomerTemplate = () => {
  return request.download({ url: '/crm/customer/get-import-template' })
}

// 导入客户
export const handleImport = async (formData) => {
  return await request.upload({ url: `/crm/customer/import`, data: formData })
}

// 客户列表
export const getCustomerSimpleList = async () => {
  return await request.get({ url: `/crm/customer/simple-list` })
}

// 我的客户列表
export const getSelfCustomerSimpleList = async () => {
  return await request.get({ url: `/crm/customer/self-simple-list` })
}

// 模糊查询公司
export const getCompanyList = async (params) => {
  return await request.get({ url: `/crm/customer/fuzzyQueryCompany`, params })
}

// ======================= 业务操作 =======================

// 客户转移
export const transferCustomer = async (data: TransferReqVO) => {
  return await request.put({ url: '/crm/customer/transfer', data })
}

// 锁定/解锁客户
export const lockCustomer = async (id: number, lockStatus: boolean) => {
  return await request.put({ url: `/crm/customer/lock`, data: { id, lockStatus } })
}

// 领取公海客户
export const receiveCustomer = async (ids: any[]) => {
  return await request.put({ url: '/crm/customer/receive', params: { ids: ids.join(',') } })
}

// 分配公海给对应负责人
export const distributeCustomer = async (ids: any[], ownerUserId: number) => {
  return await request.put({
    url: '/crm/customer/distribute',
    data: { ids: ids, ownerUserId }
  })
}

// 客户放入公海
export const putCustomerPool = async (id: number) => {
  return await request.put({ url: `/crm/customer/put-pool?id=${id}` })
}
