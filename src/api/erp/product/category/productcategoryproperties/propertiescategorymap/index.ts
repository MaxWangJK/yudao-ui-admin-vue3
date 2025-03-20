import request from '@/config/axios'

// ERP 产品分类属性绑定 VO
export interface ProductCategoryPropertiesCategoryMapVO {
  id: number // 编号
  productCategoryPropertiesId: number // 类别属性
  productCategoryId: number // 产品分类
  productCategoryPropertiesValue: string // 类别属性值
}

// ERP 产品分类属性绑定 API
export const ProductCategoryPropertiesCategoryMapApi = {
  // 查询ERP 产品分类属性绑定分页
  getProductCategoryPropertiesCategoryMapPage: async (params: any) => {
    return await request.get({ url: `/erp/product-category-properties-category-map/page`, params })
  },

  // 查询ERP 产品分类属性绑定详情
  getProductCategoryPropertiesCategoryMap: async (id: number) => {
    return await request.get({ url: `/erp/product-category-properties-category-map/get?id=` + id })
  },

  // 新增ERP 产品分类属性绑定
  createProductCategoryPropertiesCategoryMap: async (data: ProductCategoryPropertiesCategoryMapVO) => {
    return await request.post({ url: `/erp/product-category-properties-category-map/create`, data })
  },

  // 修改ERP 产品分类属性绑定
  updateProductCategoryPropertiesCategoryMap: async (data: ProductCategoryPropertiesCategoryMapVO) => {
    return await request.put({ url: `/erp/product-category-properties-category-map/update`, data })
  },

  // 删除ERP 产品分类属性绑定
  deleteProductCategoryPropertiesCategoryMap: async (id: number) => {
    return await request.delete({ url: `/erp/product-category-properties-category-map/delete?id=` + id })
  },

  // 导出ERP 产品分类属性绑定 Excel
  exportProductCategoryPropertiesCategoryMap: async (params) => {
    return await request.download({ url: `/erp/product-category-properties-category-map/export-excel`, params })
  }
}