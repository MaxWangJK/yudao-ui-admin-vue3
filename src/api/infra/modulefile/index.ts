import request from '@/config/axios'

// 模块文件管理 VO
export interface ModuleFileVO {
  id: number // 主键Id
  fileName: string // 文件名称
  fileType: string // 文件类型
  revision: number // 乐观锁
  moduleId: number // 模块id
  required: boolean // 是否为必传
  fileSize: number // 文件大小
}

// 模块文件管理 API
export const ModuleFileApi = {
  // 查询模块文件管理分页
  getModuleFilePage: async (params: any) => {
    return await request.get({ url: `/infra/module-file/page`, params })
  },

  // 查询模块文件管理详情
  getModuleFile: async (id: number) => {
    return await request.get({ url: `/infra/module-file/get?id=` + id })
  },

  // 新增模块文件管理
  createModuleFile: async (data: ModuleFileVO) => {
    return await request.post({ url: `/infra/module-file/create`, data })
  },

  // 修改模块文件管理
  updateModuleFile: async (data: ModuleFileVO) => {
    return await request.put({ url: `/infra/module-file/update`, data })
  },

  // 删除模块文件管理
  deleteModuleFile: async (id: number) => {
    return await request.delete({ url: `/infra/module-file/delete?id=` + id })
  },

  // 导出模块文件管理 Excel
  exportModuleFile: async (params) => {
    return await request.download({ url: `/infra/module-file/export-excel`, params })
  }
}