// 积分规则类型定义

export interface IntegralRule {
  id: string
  title: string
  reason: {
    id: string
    name: string
  }
  type: string
  score: number
  scoreRange: string[]
  formula: string
}

// 查询参数
export interface QueryParams {
  title?: string
  reasonId?: string
  type?: string
  pageNo?: number
  pageSize?: number
}

// 保存参数
export interface SaveParams {
  id?: string
  title: string
  reasonId: string
  type: string
  score?: number
  scoreRange?: string[]
  formula?: string
}

// 分页响应
export interface PageResponse<T> {
  list: T[]
  total: number
  totalPages: number
}