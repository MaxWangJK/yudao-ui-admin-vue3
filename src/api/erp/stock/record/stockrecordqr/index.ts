import request from '@/config/axios'

// ERP 产品库存明细二维码 VO
export interface StockRecordQrVO {
  id: number // 编号
  recordId: number // 明细编号
  productId: number // 产品编号
  warehouseId: number // 仓库编号
  warehouseLocationId: number // 货位编号
  bizType: number // 业务类型
  bizId: number // 业务编号
  bizItemId: number // 业务项编号
  bizNo: string // 业务单号
}

// ERP 产品库存明细二维码 API
export const StockRecordQrApi = {
  // 查询ERP 产品库存明细二维码分页
  getStockRecordQrPage: async (params: any) => {
    return await request.get({ url: `/erp/stock-record-qr/page`, params })
  },

  // 查询ERP 产品库存明细二维码详情
  getStockRecordQr: async (id: number) => {
    return await request.get({ url: `/erp/stock-record-qr/get?id=` + id })
  },

  // 新增ERP 产品库存明细二维码
  createStockRecordQr: async (data: StockRecordQrVO) => {
    return await request.post({ url: `/erp/stock-record-qr/create`, data })
  },

  // 修改ERP 产品库存明细二维码
  updateStockRecordQr: async (data: StockRecordQrVO) => {
    return await request.put({ url: `/erp/stock-record-qr/update`, data })
  },

  // 删除ERP 产品库存明细二维码
  deleteStockRecordQr: async (id: number) => {
    return await request.delete({ url: `/erp/stock-record-qr/delete?id=` + id })
  },

  // 导出ERP 产品库存明细二维码 Excel
  exportStockRecordQr: async (params) => {
    return await request.download({ url: `/erp/stock-record-qr/export-excel`, params })
  }
}