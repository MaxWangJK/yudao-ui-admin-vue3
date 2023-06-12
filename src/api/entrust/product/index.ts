import request from '@/config/axios'

export interface ProductVO {
  id: number
  entrustId: number
  skuId: number
  spuId: number
  entrustNumber: number
}

// 查询委托商品列表
export const getProductPage = async (params) => {
  return await request.get({ url: `/entrust/product/page`, params })
}

// 查询委托商品详情
export const getProduct = async (id: number) => {
  return await request.get({ url: `/entrust/product/get?id=` + id })
}

// 新增委托商品
export const createProduct = async (data: ProductVO) => {
  return await request.post({ url: `/entrust/product/create`, data })
}

// 修改委托商品
export const updateProduct = async (data: ProductVO) => {
  return await request.put({ url: `/entrust/product/update`, data })
}

// 删除委托商品
export const deleteProduct = async (id: number) => {
  return await request.delete({ url: `/entrust/product/delete?id=` + id })
}

// 导出委托商品 Excel
export const exportProduct = async (params) => {
  return await request.download({ url: `/entrust/product/export-excel`, params })
}
