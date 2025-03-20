import request from '@/config/axios'

// ERP 产品库存二维码 VO
export interface StockQrVO {
  id: number // 编号
  qr: string // 二维码
  productId: number // 产品编号
  warehouseId: number // 仓库编号
}

// ERP 产品库存二维码 API
export const StockQrApi = {
  // 查询ERP 产品库存二维码分页
  getStockQrPage: async (params: any) => {
    return await request.get({ url: `/erp/stock-qr/page`, params })
  },

  // 查询ERP 产品库存二维码详情
  getStockQr: async (id: number) => {
    return await request.get({ url: `/erp/stock-qr/get?id=` + id })
  },

  // 新增ERP 产品库存二维码
  createStockQr: async (data: StockQrVO) => {
    return await request.post({ url: `/erp/stock-qr/create`, data })
  },

  // 修改ERP 产品库存二维码
  updateStockQr: async (data: StockQrVO) => {
    return await request.put({ url: `/erp/stock-qr/update`, data })
  },

  // 删除ERP 产品库存二维码
  deleteStockQr: async (id: number) => {
    return await request.delete({ url: `/erp/stock-qr/delete?id=` + id })
  },

  // 导出ERP 产品库存二维码 Excel
  exportStockQr: async (params) => {
    return await request.download({ url: `/erp/stock-qr/export-excel`, params })
  }
}