import request from '@/config/axios'

// ERP 产品属性映射 VO
export interface ProductPropertiesMapVO {
  id: number // 编号
  productId: number // 产品id
  productCategoryPropertiesId: number // 产品类别属性id
  productPropertiesProductId: number // 产品属性产品id
  productCategoryPropertiesValue: string // 产品类别属性值
}

// ERP 产品属性映射 API
export const ProductPropertiesMapApi = {
  // 查询ERP 产品属性映射分页
  getProductPropertiesMapPage: async (params: any) => {
    return await request.get({ url: `/erp/product-properties-map/page`, params })
  },

  // 查询ERP 产品属性映射详情
  getProductPropertiesMap: async (id: number) => {
    return await request.get({ url: `/erp/product-properties-map/get?id=` + id })
  },

  // 新增ERP 产品属性映射
  createProductPropertiesMap: async (data: ProductPropertiesMapVO) => {
    return await request.post({ url: `/erp/product-properties-map/create`, data })
  },

  // 修改ERP 产品属性映射
  updateProductPropertiesMap: async (data: ProductPropertiesMapVO) => {
    return await request.put({ url: `/erp/product-properties-map/update`, data })
  },

  // 删除ERP 产品属性映射
  deleteProductPropertiesMap: async (id: number) => {
    return await request.delete({ url: `/erp/product-properties-map/delete?id=` + id })
  },

  // 导出ERP 产品属性映射 Excel
  exportProductPropertiesMap: async (params) => {
    return await request.download({ url: `/erp/product-properties-map/export-excel`, params })
  }
}