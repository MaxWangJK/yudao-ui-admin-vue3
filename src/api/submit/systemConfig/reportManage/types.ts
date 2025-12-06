// 报表管理相关类型定义

// 报表管理DTO
export interface ReportManageDTO {
  id: string; // 主键
  code: string; // 编码
  name: string; // 名称
  orderNum: number; // 排序序号
  enable: number; // 状态（1启用 0禁用）
  remark?: string; // 描述
  createTime?: string; // 创建时间
  updateTime?: string; // 更新时间
}

// 报表管理查询参数
export interface QueryParams {
  pageNo: number; // 页码
  pageSize: number; // 每页条数
  code?: string; // 编码
  name?: string; // 名称
  enable?: string; // 状态
}

// 报表管理保存参数
export interface SaveParams {
  id?: string; // 主键
  code: string; // 编码
  name: string; // 名称
  orderNum: number; // 排序序号
  enable: number; // 状态（1启用 0禁用）
  remark?: string; // 描述
  type: 'REWARDS_PUNISH_REASON';
}

// 分页响应
export interface PageResponse<T> {
  list: T[];
  total: number;
}