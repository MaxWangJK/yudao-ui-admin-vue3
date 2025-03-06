import request from '@/config/axios'

// ERP 产品分类部位 VO
export interface ProductCategoryPartVO {
  id: number // 编号
  productCategoryId: number // 类别
  productFaultPart: string // 部位
  productFaultPartStr: string|undefined // 部位
}

// ERP 产品分类部位 API
export const ProductCategoryPartApi = {
  // 查询ERP 产品分类部位分页
  getProductCategoryPartPage: async (params: any) => {
    return await request.get({ url: `/erp/product-category-part/page`, params })
  },

  // 查询ERP 产品分类部位详情
  getProductCategoryPart: async (id: number) => {
    return await request.get({ url: `/erp/product-category-part/get?id=` + id })
  },

  // 新增ERP 产品分类部位
  createProductCategoryPart: async (data: ProductCategoryPartVO) => {
    return await request.post({ url: `/erp/product-category-part/create`, data })
  },

  // 修改ERP 产品分类部位
  updateProductCategoryPart: async (data: ProductCategoryPartVO) => {
    return await request.put({ url: `/erp/product-category-part/update`, data })
  },

  // 删除ERP 产品分类部位
  deleteProductCategoryPart: async (id: number) => {
    return await request.delete({ url: `/erp/product-category-part/delete?id=` + id })
  },

  // 导出ERP 产品分类部位 Excel
  exportProductCategoryPart: async (params) => {
    return await request.download({ url: `/erp/product-category-part/export-excel`, params })
  }
}