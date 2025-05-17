import request from '@/config/axios'

// 员工档案信息 VO
export interface UserVO {
  id: number // 唯一主键
  acctId: number // 用户登录账号IDsys_user表
  userNo: string // 员工编号
  realName: string // 员工姓名
  phone: string // 手机号
  email: string // 邮箱
  employmentDate: Date // 入职日期
  regularizationDate: Date // 转正日期
  postId: number // 岗位Id
  postLevel: number // 职级
  gradeLevel: number // 档级
  employType: number // 聘用形式（全职、见习、实习、劳务、联创、其他）
  trialStartDate: Date // 试用开始日期
  trialEndDate: Date // 试用结束日期
  probationPeriod: number // 试用期限（月）
  contractStartDate: Date // 合同开始日期
  contractEndDate: Date // 合同结束日期
  contractTerm: number // 合同期限（年）
  gender: number // 性别（男、女、其他）
  age: string // 年龄
  resume: string // 简历附件
  workPhoto: string // 形象照
  idCardFaceSide: string // 身份证人像
  idCardNationalEmblemSide: string // 身份证国徽
  currentAddress: string // 现住址
  idCardNumber: string // 身份证号
  birthDate: Date // 出生日期
  issuingAuthority: string // 发证机关
  nation: number // 民族（56个民族）
  householdRegistrationScan: string // 户口扫描件
  householdType: number // 户籍类型（农村、城镇）
  householdAddress: string // 户籍地
  politicalStatus: number // 政治面貌（共青团员、中共预备党员、中共党员、群众、其他）
  maritalStatus: number // 婚姻状况（未婚、已婚未育、已婚已育）
  relationship1: number // 关系1（父母、夫妻、兄弟、姊妹、朋友、其他）
  contactName1: string // 联系人姓名1
  contactPhone1: string // 联系手机号1
  relationship2: number // 关系2（父母、夫妻、兄弟、姊妹、朋友、其他）
  contactName2: string // 联系人姓名2
  contactPhone2: string // 联系手机号2
  bankBranch: string // 工商银行开户支行
  salaryCardNumber: string // 工资卡卡号
  accountRelationship: number // 账户名与本人关系（父亲、母亲）
  pensionCardHolder: string // 敬老费银行卡户名
  pensionAccountNumber: string // 敬老费银行账号
  pensionBankBranch: string // 敬老费开户行网点
  insuranceStatus: number // 五险缴纳情况（未缴纳过、已缴纳过）
  oneInchPhoto: string // 1寸白底照（当未缴纳五险一金，需要上传）
  resignationCertScan: string // 离职证明扫描件
  highestEducation: string // 最高学历
  educationSystemType: number // 学制类型（全日制、非全日制）
  educationCertificateScan: string // 学历扫描件
  status: number // 状态
  deptId: number // 部门ID
}

// 员工档案信息 API
export const UserApi = {
  // 查询员工档案信息分页
  getUserPage: async (params: any) => {
    return await request.get({ url: `/hrm/user/page`, params })
  },

  // 查询员工档案信息详情
  getUser: async (id: number) => {
    return await request.get({ url: `/hrm/user/get?id=` + id })
  },

  // 新增员工档案信息
  createUser: async (data: UserVO) => {
    return await request.post({ url: `/hrm/user/create`, data })
  },

  // 修改员工档案信息
  updateUser: async (data: UserVO) => {
    return await request.put({ url: `/hrm/user/update`, data })
  },

  // 删除员工档案信息
  deleteUser: async (id: number) => {
    return await request.delete({ url: `/hrm/user/delete?id=` + id })
  },

  // 导出员工档案信息 Excel
  exportUser: async (params) => {
    return await request.download({ url: `/hrm/user/export-excel`, params })
  },

// ==================== 子表（教育信息） ====================

  // 获得教育信息列表
  getUserEducationInfoListByUserId: async (userId) => {
    return await request.get({ url: `/hrm/user/user-education-info/list-by-user-id?userId=` + userId })
  },

// ==================== 子表（工作经历信息） ====================

  // 获得工作经历信息列表
  getUserWorkInfoListByUserId: async (userId) => {
    return await request.get({ url: `/hrm/user/user-work-info/list-by-user-id?userId=` + userId })
  }
}