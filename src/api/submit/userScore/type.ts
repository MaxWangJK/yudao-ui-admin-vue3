// 用户积分列表请求参数
export interface UserScoreListReqVO {
  // 部门名称
  deptName?: string;
  // 部门Id
  orgId?: number;
  // 用户名称
  userName?: string;
  // 用户Id
  userId?: string;
  // 开始月份，格式：yyyy-MM
  beginMonth?: string;
  // 结束月份，格式：yyyy-MM
  endMonth?: string;
  // 排名前N位
  top?: number;
  // 页码
  pageNo?: number;
  // 每页条数
  pageSize?: number;
}

// 用户积分列表响应数据
export interface UserScoreListRespVO {
  // 排名
  ranking: number;
  // 部门名称
  deptName: string;
  // 用户名称
  userName: string;
  // 积分
  score: number;
  // 用户ID
  userId: string;
}

// 用户积分详情请求参数
export interface UserScoreDetailReqVO {
  // 用户ID
  userId: string;
  // 开始月份，格式：yyyy-MM
  beginMonth: string;
  // 结束月份，格式：yyyy-MM
  endMonth: string;
}

// 用户积分详情响应数据
export interface UserScoreDetailRespVO {
  // 用户ID
  userId: string;
  // 排名
  ranking: number;
  // 总积分
  totalScore: number;
  // 用户名称
  userName: string;
  // 部门名称
  deptName: string;
  // 开始月份，格式：yyyy-MM
  beginMonth: string;
  // 结束月份，格式：yyyy-MM
  endMonth: string;
  // 积分明细列表
  scoreDetails: ScoreDetail[];
}

// 积分明细
export interface ScoreDetail {
  // 积分
  score: number;
  // 发生日期
  happenedDate: string;
  // 积分类型
  type: string;
  // 积分原因
  reason: string;
}