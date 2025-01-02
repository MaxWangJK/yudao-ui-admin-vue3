import request from '@/config/axios'

// 特殊费用项目 VO
export interface SpecialFeeVO {
  id: number // 唯一标识符
  idNo: string // 身份证号
  month: string // 月份
  feeName: string // 费用名称
  feeAmount: number // 费用金额
  feeType: string // 费用类型
  note: string // 备注
}

// 特殊费用项目 API
export const SpecialFeeApi = {
  // 查询特殊费用项目分页
  getSpecialFeePage: async (params: any) => {
    return await request.get({ url: `salary/special-fee/page`, params })
  },

  // 查询特殊费用项目详情
  getSpecialFee: async (id: number) => {
    return await request.get({ url: `salary/special-fee/get?id=` + id })
  },

  // 新增特殊费用项目
  createSpecialFee: async (data: SpecialFeeVO) => {
    return await request.post({ url: `salary/special-fee/create`, data })
  },

  // 修改特殊费用项目
  updateSpecialFee: async (data: SpecialFeeVO) => {
    return await request.put({ url: `salary/special-fee/update`, data })
  },

  // 删除特殊费用项目
  deleteSpecialFee: async (id: number) => {
    return await request.delete({ url: `salary/special-fee/delete?id=` + id })
  },

  // 导出特殊费用项目 Excel
  exportSpecialFee: async (params) => {
    return await request.download({ url: `salary/special-fee/export-excel`, params })
  },
  importSpecialFeeTemplate: async () => {
    return request.download({ url: 'salary/special-fee/get-import-template' })
  }
}
