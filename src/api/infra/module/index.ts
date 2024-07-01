import request from '@/config/axios'

// 模块-阶段管理 VO
export interface ModuleVO {
  id: number // 主键Id
  moduleName: string // 模块名称
  stage: string // 阶段
  revision: number // 乐观锁
}

// 模块-阶段管理 API
export const ModuleApi = {
  // 查询模块-阶段管理分页
  getModulePage: async (params: any) => {
    return await request.get({ url: `/infra/module/page`, params })
  },

  // 查询模块-阶段管理详情
  getModule: async (id: number) => {
    return await request.get({ url: `/infra/module/get?id=` + id })
  },

  // 新增模块-阶段管理
  createModule: async (data: ModuleVO) => {
    return await request.post({ url: `/infra/module/create`, data })
  },

  // 修改模块-阶段管理
  updateModule: async (data: ModuleVO) => {
    return await request.put({ url: `/infra/module/update`, data })
  },

  // 删除模块-阶段管理
  deleteModule: async (id: number) => {
    return await request.delete({ url: `/infra/module/delete?id=` + id })
  },

  // 导出模块-阶段管理 Excel
  exportModule: async (params) => {
    return await request.download({ url: `/infra/module/export-excel`, params })
  }
}