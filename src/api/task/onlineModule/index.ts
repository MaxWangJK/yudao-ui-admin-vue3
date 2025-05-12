import request from '@/config/axios'

// 上线模块信息 VO
export interface OnlineModuleInfoVO {
  id: number // 唯一主键
  onlineApplicationId: number // 上线申请ID
  involvingModule: string // 涉及模块
  version: string // 版本
  moduleDescription: string // 模块说明
}

// 上线模块信息 API
export const OnlineModuleInfoApi = {
  // 查询上线模块信息分页
  getOnlineModuleInfoPage: async (params: any) => {
    return await request.get({ url: `/tts/online-module-info/page`, params })
  },

  // 查询上线模块信息详情
  getOnlineModuleInfo: async (id: number) => {
    return await request.get({ url: `/tts/online-module-info/get?id=` + id })
  },

  // 新增上线模块信息
  createOnlineModuleInfo: async (data: OnlineModuleInfoVO) => {
    return await request.post({ url: `/tts/online-module-info/create`, data })
  },

  // 修改上线模块信息
  updateOnlineModuleInfo: async (data: OnlineModuleInfoVO) => {
    return await request.put({ url: `/tts/online-module-info/update`, data })
  },

  // 删除上线模块信息
  deleteOnlineModuleInfo: async (id: number) => {
    return await request.delete({ url: `/tts/online-module-info/delete?id=` + id })
  },

  // 导出上线模块信息 Excel
  exportOnlineModuleInfo: async (params) => {
    return await request.download({ url: `/tts/online-module-info/export-excel`, params })
  }
}