import request from '@/config/axios'

// ERP 销售出库项二维码 VO
export interface SaleOutItemsQrVO {
  id: number // 编号
  outId: number // 销售出库编号
  orderItemId: number // 销售订单项编号
  outItemId: number // 销售出库单项编号
  warehouseId: number // 仓库编号
  productId: number // 产品编号
  productUnitId: number // 产品单位单位
  productPrice: number // 产品单价
  count: number // 数量
  totalPrice: number // 总价
  taxPercent: number // 税率，百分比
  taxPrice: number // 税额，单位：元
  remark: string // 备注
}

// ERP 销售出库项二维码 API
export const SaleOutItemsQrApi = {
  // 查询ERP 销售出库项二维码分页
  getSaleOutItemsQrPage: async (params: any) => {
    return await request.get({ url: `/erp/sale-out-items-qr/page`, params })
  },

  // 查询ERP 销售出库项二维码详情
  getSaleOutItemsQr: async (id: number) => {
    return await request.get({ url: `/erp/sale-out-items-qr/get?id=` + id })
  },

  // 新增ERP 销售出库项二维码
  createSaleOutItemsQr: async (data: SaleOutItemsQrVO) => {
    return await request.post({ url: `/erp/sale-out-items-qr/create`, data })
  },

  // 修改ERP 销售出库项二维码
  updateSaleOutItemsQr: async (data: SaleOutItemsQrVO) => {
    return await request.put({ url: `/erp/sale-out-items-qr/update`, data })
  },

  // 删除ERP 销售出库项二维码
  deleteSaleOutItemsQr: async (id: number) => {
    return await request.delete({ url: `/erp/sale-out-items-qr/delete?id=` + id })
  },

  // 导出ERP 销售出库项二维码 Excel
  exportSaleOutItemsQr: async (params) => {
    return await request.download({ url: `/erp/sale-out-items-qr/export-excel`, params })
  }
}