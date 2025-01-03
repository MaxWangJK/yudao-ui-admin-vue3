import request from '@/config/axios'

// 缴存比例配置 VO
export interface ExpenseConfVO {
  id: number // 序号
  expenseType: string // 缴存费用类型
  expenseName: string // 缴存名称
  expenseProportion: number // 缴存比例
}

// 缴存比例配置 API
export const ExpenseConfApi = {
  // 查询缴存比例配置分页
  getExpenseConfPage: async (params: any) => {
    return await request.get({ url: `/salary/expense-conf/page`, params })
  },

  // 查询缴存比例配置详情
  getExpenseConf: async (id: number) => {
    return await request.get({ url: `/salary/expense-conf/get?id=` + id })
  },

  // 新增缴存比例配置
  createExpenseConf: async (data: ExpenseConfVO) => {
    return await request.post({ url: `/salary/expense-conf/create`, data })
  },

  // 修改缴存比例配置
  updateExpenseConf: async (data: ExpenseConfVO) => {
    return await request.put({ url: `/salary/expense-conf/update`, data })
  },

  // 删除缴存比例配置
  deleteExpenseConf: async (id: number) => {
    return await request.delete({ url: `/salary/expense-conf/delete?id=` + id })
  },

  // 导出缴存比例配置 Excel
  exportExpenseConf: async (params) => {
    return await request.download({ url: `/salary/expense-conf/export-excel`, params })
  },
}
