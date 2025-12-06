// api/submit/myApprove/types.ts

// 用户积分记录
export interface UserIntegralRecord {
  userId: string;
  userName: string;
  score: number | null;
}

// 审批请求参数
export interface ApproveParams {
  id: string;
  action: string; // APPROVED 或 REFUSE
  comment?: string;
  userIntegralRecords?: UserIntegralRecord[];
}

// 审批列表查询参数
export interface ApproveListParams {
  pageNo: number;
  pageSize: number;
  title?: string;
  deptId?: string;
  personName?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
  dateRange?: string[];
}

// 审批记录详情
export interface ApproveRecord {
  id: string;
  title: string;
  deptId: string;
  deptName: string;
  reportType: string;
  reportTypeName: string;
  personName: string;
  personId?: string;
  remark?: string;
  status: number | string;
  approverId?: string;
  approverName?: string;
  approveTime?: string;
  approveComment?: string;
  createBy?: string;
  createTime?: string;
  updateBy?: string;
  updateTime?: string;
  userIntegralRecords?: UserIntegralRecord[];
  fillingTime?: string;
}