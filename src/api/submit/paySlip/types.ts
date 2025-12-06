// 工资条相关类型定义

export enum YesOrNotEnum {
  YES = 'YES', // 是
  NO = 'NO' // 否
}

// 工资条DTO
export interface PaySlipDTO {
  id: string; // 主键
  month?: string; // 月份
  year?: string; // 年份
  fullYearMonth?: string; // 完整月份，格式：年-月
  employeeId?: string; // 工号
  mobileNo?: string; // 手机号
  employeeName?: string; // 真实姓名
  salary?: number; // 工资
  attendanceDays?: number; // 出勤天数
  attendanceSalary?: number; // 出勤工资
  communicationFees?: number; // 通讯费
  overtimePay?: number; // 加班费
  jobSubsidies?: number; // 岗位补贴
  fullAttendanceBonus?: number; // 全勤奖
  mealExpenses?: number; // 扣餐费
  housingSupplement?: number; // 房补
  supplementFees?: number; // 补发
  insurancePremiumExpenses?: number; // 扣保险金
  penaltyDeductionExpenses?: number; // 扣罚
  marginExpenses?: number; // 扣保证金
  refundOfDeposit?: number; // 退回保证金
  salariesPayable?: number; // 应发工资
  msmSend?: string; // 是否已发送短信 (Y/N)
  msmSendTime?: string; // 短信发送时间
  signed?: string; // 是否已签名 (Y/N)
  signedImageIds?: string; // 签名图片IDs
  signedTime?: string; // 签名时间
  arrangeSigningDate?: string; // 安排签署日期
  performance?: number; // 绩效
  seniorityAward?: number; // 工龄奖
  workingClothes?: number; // 工服费
}

// 工资条查询参数
export interface QueryParams {
  pageNo: number; // 页码
  pageSize: number; // 每页条数
  month?: string; // 月份
  year?: string; // 年份
  yearMonth?: string; // 完整月份，格式：年-月
  employeeId?: string; // 工号
  mobileNo?: string; // 手机号
  employeeName?: string; // 真实姓名
  signed?: string; // 是否已签名 (Y/N)
  msmSend?: string; // 是否已发送短信 (Y/N)
}

// 分页响应
export interface PageResponse<T> {
  list: T[];
  total: number;
}