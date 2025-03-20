import request from '@/config/axios'

// ERP 产品分类故障 VO
export interface ProductCategoryFaultVO {
  id: number // 类别故障编号
  productCategoryId: number // 类别id
  productFaultPart: string // 故障部位
  productFault: string // 具体故障
  ifAffectSale: boolean // 影响销售
  affectSalePercentage: string // 影响销售%
  affectSaleMoney: number // 影响销售金额
  ifAffectRecycle: boolean // 影响回收
  affectRecyclePercentage: string // 影响回收%
  affectRecycleMoney: number // 影响回收金额
}

// ERP 产品分类故障 API
export const ProductCategoryFaultApi = {
  // 查询ERP 产品分类故障分页
  getProductCategoryFaultPage: async (params: any) => {
    return await request.get({ url: `/erp/product-category-fault/page`, params })
  },

  // 查询ERP 产品分类故障详情
  getProductCategoryFault: async (id: number) => {
    return await request.get({ url: `/erp/product-category-fault/get?id=` + id })
  },

  // 新增ERP 产品分类故障
  createProductCategoryFault: async (data: ProductCategoryFaultVO) => {
    return await request.post({ url: `/erp/product-category-fault/create`, data })
  },

  // 修改ERP 产品分类故障
  updateProductCategoryFault: async (data: ProductCategoryFaultVO) => {
    return await request.put({ url: `/erp/product-category-fault/update`, data })
  },

  // 删除ERP 产品分类故障
  deleteProductCategoryFault: async (id: number) => {
    return await request.delete({ url: `/erp/product-category-fault/delete?id=` + id })
  },

  // 导出ERP 产品分类故障 Excel
  exportProductCategoryFault: async (params) => {
    return await request.download({ url: `/erp/product-category-fault/export-excel`, params })
  }
}