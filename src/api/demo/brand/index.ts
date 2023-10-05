import request from '@/config/axios'

export interface BrandVO {
  id: number
  name: string
  brandSn: string
  productType: string
  startState: number
  brandState: number
  updator: string
  remark: string
}

// 查询品牌列表
export const getBrandPage = async (params) => {
  return await request.get({ url: `/demo/brand/page`, params })
}

// 查询品牌详情
export const getBrand = async (id: number) => {
  return await request.get({ url: `/demo/brand/get?id=` + id })
}

// 新增品牌
export const createBrand = async (data: BrandVO) => {
  return await request.post({ url: `/demo/brand/create`, data })
}

// 修改品牌
export const updateBrand = async (data: BrandVO) => {
  return await request.put({ url: `/demo/brand/update`, data })
}

// 删除品牌
export const deleteBrand = async (id: number) => {
  return await request.delete({ url: `/demo/brand/delete?id=` + id })
}

// 导出品牌 Excel
export const exportBrand = async (params) => {
  return await request.download({ url: `/demo/brand/export-excel`, params })
}
