import request from '@/config/axios'

// 艰苦补贴配置 VO
export interface HardshipAllowanceConfVO {
  id: number // 序号
  stationName: string // 岗位名称
  subsidyAmount: number // 补贴金额
}

// 艰苦补贴配置 API
export const HardshipAllowanceConfApi = {
  // 查询艰苦补贴配置分页
  getHardshipAllowanceConfPage: async (params: any) => {
    return await request.get({ url: `/salary/hardship-allowance-conf/page`, params })
  },

  // 查询艰苦补贴配置详情
  getHardshipAllowanceConf: async (id: number) => {
    return await request.get({ url: `/salary/hardship-allowance-conf/get?id=` + id })
  },

  // 新增艰苦补贴配置
  createHardshipAllowanceConf: async (data: HardshipAllowanceConfVO) => {
    return await request.post({ url: `/salary/hardship-allowance-conf/create`, data })
  },

  // 修改艰苦补贴配置
  updateHardshipAllowanceConf: async (data: HardshipAllowanceConfVO) => {
    return await request.put({ url: `/salary/hardship-allowance-conf/update`, data })
  },

  // 删除艰苦补贴配置
  deleteHardshipAllowanceConf: async (id: number) => {
    return await request.delete({ url: `/salary/hardship-allowance-conf/delete?id=` + id })
  },

  // 导出艰苦补贴配置 Excel
  exportHardshipAllowanceConf: async (params) => {
    return await request.download({ url: `/salary/hardship-allowance-conf/export-excel`, params })
  },
}