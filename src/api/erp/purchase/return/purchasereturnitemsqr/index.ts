import request from '@/config/axios'

// ERP 销售退货项二维码 VO
export interface PurchaseReturnItemsQrVO {
  id: number // 主键
  qr: string // 二维码
  returnId: number // 采购退货编号
  orderItemId: number // 采购订单项编号
  orderReturnItemId: number // 采购退货单项编号
  warehouseId: number // 仓库编号
  productId: number // 产品编号
  productUnitId: number // 产品单位id
  productPrice: number // 产品单价
  taxPercent: number // 税率，百分比
  taxPrice: number // 税额，单位：元
  remark: string // 备注
}

// ERP 销售退货项二维码 API
export const PurchaseReturnItemsQrApi = {
  // 查询ERP 销售退货项二维码分页
  getPurchaseReturnItemsQrPage: async (params: any) => {
    return await request.get({ url: `/erp/purchase-return-items-qr/page`, params })
  },

  // 查询ERP 销售退货项二维码详情
  getPurchaseReturnItemsQr: async (id: number) => {
    return await request.get({ url: `/erp/purchase-return-items-qr/get?id=` + id })
  },

  // 新增ERP 销售退货项二维码
  createPurchaseReturnItemsQr: async (data: PurchaseReturnItemsQrVO) => {
    return await request.post({ url: `/erp/purchase-return-items-qr/create`, data })
  },

  // 修改ERP 销售退货项二维码
  updatePurchaseReturnItemsQr: async (data: PurchaseReturnItemsQrVO) => {
    return await request.put({ url: `/erp/purchase-return-items-qr/update`, data })
  },

  // 删除ERP 销售退货项二维码
  deletePurchaseReturnItemsQr: async (id: number) => {
    return await request.delete({ url: `/erp/purchase-return-items-qr/delete?id=` + id })
  },

  // 导出ERP 销售退货项二维码 Excel
  exportPurchaseReturnItemsQr: async (params) => {
    return await request.download({ url: `/erp/purchase-return-items-qr/export-excel`, params })
  }
}