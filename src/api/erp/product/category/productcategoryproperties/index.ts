import request from '@/config/axios'

// ERP 产品分类属性 VO
export interface ProductCategoryPropertiesVO {
  id: number // 类别属性编号
  productCategoryId: number // 类别属性id
  ifSingleProperty: boolean // 是否单数属性
  productPropertiesEn: string // 设备属性英文
  productPropertiesCn: string // 设备属性中文
  productPropertiesCategory: string // 设备属性分类
  ifRequired: boolean // 是否必填
  ifSn: boolean // 是否允许记录sn
}

// ERP 产品分类属性 API
export const ProductCategoryPropertiesApi = {
  // 查询ERP 产品分类属性分页
  getProductCategoryPropertiesPage: async (params: any) => {
    return await request.get({ url: `/erp/product-category-properties/page`, params })
  },

  // 查询ERP 产品分类属性详情
  getProductCategoryProperties: async (id: number) => {
    return await request.get({ url: `/erp/product-category-properties/get?id=` + id })
  },

  // 新增ERP 产品分类属性
  createProductCategoryProperties: async (data: ProductCategoryPropertiesVO) => {
    return await request.post({ url: `/erp/product-category-properties/create`, data })
  },

  // 修改ERP 产品分类属性
  updateProductCategoryProperties: async (data: ProductCategoryPropertiesVO) => {
    return await request.put({ url: `/erp/product-category-properties/update`, data })
  },

  // 删除ERP 产品分类属性
  deleteProductCategoryProperties: async (id: number) => {
    return await request.delete({ url: `/erp/product-category-properties/delete?id=` + id })
  },

  // 导出ERP 产品分类属性 Excel
  exportProductCategoryProperties: async (params) => {
    return await request.download({ url: `/erp/product-category-properties/export-excel`, params })
  }
}