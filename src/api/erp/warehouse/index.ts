import request from '@/config/axios'

// ERP 仓库 VO
export interface WarehouseVO {
  id: number // 仓库编号
  name: string // 仓库名称
  address: string // 仓库地址
  sort: number // 排序
  remark: string // 备注
  principal: string // 负责人
  warehousePrice: number // 仓储费，单位：元
  truckagePrice: number // 搬运费，单位：元
  status: number // 开启状态
  defaultStatus: boolean // 是否默认
}

export interface WarehouseLocationVO {
  id: number // 仓库编号
  name: string // 仓库名称
  sort: number // 排序
  warehouseId: number //仓库编号
  remark: string // 备注
  principal: string // 负责人
  warehousePrice: number // 仓储费，单位：元
  truckagePrice: number // 搬运费，单位：元
  status: number // 开启状态
  defaultStatus: boolean // 是否默认
}

// ERP 仓库 API
export const WarehouseApi = {
  // 查询ERP 仓库分页
  getWarehousePage: async (params: any) => {
    return await request.get({ url: `/erp/warehouse/page`, params })
  },

  // 查询ERP 仓库详情
  getWarehouse: async (id: number) => {
    return await request.get({ url: `/erp/warehouse/get?id=` + id })
  },

  // 新增ERP 仓库
  createWarehouse: async (data: WarehouseVO) => {
    return await request.post({ url: `/erp/warehouse/create`, data })
  },

  // 修改ERP 仓库
  updateWarehouse: async (data: WarehouseVO) => {
    return await request.put({ url: `/erp/warehouse/update`, data })
  },

// 修改仓库默认状态
updateWarehouseDefaultStatus: async (id: number, defaultStatus: boolean) => {
  return await request.put({
    url: `/erp/warehouse/update-default-status`,
    params: {
      id,
      defaultStatus
    }
  })
},

  // 删除ERP 仓库
  deleteWarehouse: async (id: number) => {
    return await request.delete({ url: `/erp/warehouse/delete?id=` + id })
  },

  // 导出ERP 仓库 Excel
  exportWarehouse: async (params) => {
    return await request.download({ url: `/erp/warehouse/export-excel`, params })
  },

// ==================== 子表（ERP 仓库货位） ====================

  // 获得ERP 仓库货位分页
  getWarehouseLocationPage: async (params) => {
    return await request.get({ url: `/erp/warehouse/warehouse-location/page`, params })
  },
  // 新增ERP 仓库货位
  createWarehouseLocation: async (data) => {
    return await request.post({ url: `/erp/warehouse/warehouse-location/create`, data })
  },

  // 修改ERP 仓库货位
  updateWarehouseLocation: async (data) => {
    return await request.put({ url: `/erp/warehouse/warehouse-location/update`, data })
  },

  // 删除ERP 仓库货位
  deleteWarehouseLocation: async (id: number) => {
    return await request.delete({ url: `/erp/warehouse/warehouse-location/delete?id=` + id })
  },

  // 获得ERP 仓库货位
  getWarehouseLocation: async (id: number) => {
    return await request.get({ url: `/erp/warehouse/warehouse-location/get?id=` + id })
  }
}