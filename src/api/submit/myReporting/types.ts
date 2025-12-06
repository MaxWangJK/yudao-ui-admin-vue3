// api/submit/myReporting/types.ts
export interface UserIntegralRecord {
  userId: string;
  userName: string;
  score: number | null;
}

export interface Reason {
  id: string;
  name?: string;
}

export interface RuleScoreResponse {
  type: string;
  scores: number[];
}

export interface ReportingCommentDTO {
  comment: string;
  createUserName: string;
  createTime: string;
}

export interface MyReportDTO {
  id: string;
  title: string;
  deptId: string;
  deptName: string;
  reportType: string;
  reportTypeName: string;
  personName: string;
  personId?: string;
  remark?: string;
  imageUrls?: string[];
  status: number | string;
  approverId?: string;
  approverName?: string;
  approveTime?: string;
  approveComment?: string;
  createBy?: string;
  createTime?: string;
  updateBy?: string;
  updateTime?: string;
  reason?: Reason;
  userIntegralRecords?: UserIntegralRecord[];
  comments?: ReportingCommentDTO[];
  fillingTime?: string;
  imageIds?: string;
}

export interface QueryParams {
  pageNo: number;
  pageSize: number;
  title?: string;
  deptId?: string;
  personName?: string;
  reasonId?: string;
  status?: string;
  isOwnReport: boolean;
  isOwnApprove:boolean;
  startTime?: string;
  endTime?: string;
  dateRange?: string[];
}

export interface SaveParams {
  id?: string;
  title: string;
  deptId: string;
  deptName?: string;
  reasonId?: string;
  personName: string;
  personId?: string;
  remark?: string;
  content?: string;
  imageUrls?: string[];
  imageIds?: string;
  reason?: Reason;
  userIntegralRecords?: UserIntegralRecord[];
  comments?: Array<{ comment: string; createUserName: string }>;
}