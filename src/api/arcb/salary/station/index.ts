import request from '@/config/axios'

// 岗位配置 VO
export interface StationVO {
  id: number // 唯一标识符
  channelHierarchy: string, //通道层级
  stationCode: string // 岗位代码
  stationName: string // 岗位名称
  professionalSequence: string // 岗位序列
  accordingToQls: string // 比照区联社
}

// 岗位配置 API
export const StationApi = {
  // 查询岗位配置分页
  getStationPage: async (params: any) => {
    return await request.get({ url: `/salary/station/page`, params })
  },

  // 查询岗位配置详情
  getStation: async (id: number) => {
    return await request.get({ url: `/salary/station/get?id=` + id })
  },

  // 新增岗位配置
  createStation: async (data: StationVO) => {
    return await request.post({ url: `/salary/station/create`, data })
  },

  // 修改岗位配置
  updateStation: async (data: StationVO) => {
    return await request.put({ url: `/salary/station/update`, data })
  },

  // 删除岗位配置
  deleteStation: async (id: number) => {
    return await request.delete({ url: `/salary/station/delete?id=` + id })
  },

  // 导出岗位配置 Excel
  exportStation: async (params) => {
    return await request.download({ url: `/salary/station/export-excel`, params })
  },
}
