import request from '@/config/axios'

// 物品管理 VO
export interface ItemVO {
  id: number // 唯一主键
  itemCode: string // 物品编码
  itemCategory: number // 物品分类（办公用品、办公设备等）
  itemName: string // 物品名称
  itemCount: number // 目前库存数量
  itemType: number // 规格
  remark: string // 备注
}

// 物品管理 API
export const ItemApi = {
  // 查询物品管理分页
  getItemPage: async (params: any) => {
    return await request.get({ url: `/hrm/item/page`, params })
  },

  // 查询物品管理详情
  getItem: async (id: number) => {
    return await request.get({ url: `/hrm/item/get?id=` + id })
  },

  // 新增物品管理
  createItem: async (data: ItemVO) => {
    return await request.post({ url: `/hrm/item/create`, data })
  },

  // 修改物品管理
  updateItem: async (data: ItemVO) => {
    return await request.put({ url: `/hrm/item/update`, data })
  },

  // 删除物品管理
  deleteItem: async (id: number) => {
    return await request.delete({ url: `/hrm/item/delete?id=` + id })
  },

  // 导出物品管理 Excel
  exportItem: async (params) => {
    return await request.download({ url: `/hrm/item/export-excel`, params })
  }
}