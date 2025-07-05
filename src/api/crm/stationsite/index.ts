import request from '@/config/axios'
import { TransferReqVO } from '@/api/crm/permission'

// 场地信息 VO
export interface StationSiteVO {
  id: number // 主键ID
  name: string // 场地名称
  areaId: number // 地区
  areaName?: string // 地区
  detailAddress?: string // 地址
  locationLng: number // 定位经度
  locationLat: number // 定位纬度
  locationName: string // 定位名称
  estimatedPiles: number // 可建充电桩数
  parkingSpace: number //总车位数
  siteType: number // 场地类型
  siteStatus: number // 场地状态
  ownerUserId: number // 责任人编号
  ownerUserName?: string // 责任人名称
  ownerId: number // 关联的业主方
  ownerName: string // 业主方名称
  managementId: number // 关联的物管方
  managementName: string // 物管方名称
  recommenderName: string // 推荐人姓名
  recommenderContact: string // 推荐人联系方式
  picUrls?: string[] // 图片
  fileUrls?: string[] // 附件
  parkingSpaces: number // 车位数
  rentPrice: number // 租金价格
  lastFollowTime?: number // 未跟进天数
  creator: string // 填报人
  params: string // 参数
}

// 场地信息 API
export function getStationSitePage(params: any) {
  return request.get({ url: `/crm/station-site/page`, params })
}

export function getStationSite(id: number) {
  return request.get({ url: `/crm/station-site/get?id=` + id })
}

export function createStationSite(data: StationSiteVO) {
  return request.post({ url: `/crm/station-site/create`, data })
}

export function updateStationSite(data: StationSiteVO) {
  return request.put({ url: `/crm/station-site/update`, data })
}

export function deleteStationSite(id: number) {
  return request.delete({ url: `/crm/station-site/delete?id=` + id })
}

export function exportStationSite(params: any) {
  return request.download({ url: `/crm/station-site/export-excel`, params })
}

export function getStationSiteSimpleList() {
  return request.get({ url: `/crm/station-site/simple-list` })
}

// ======================= 业务操作 =======================
export async function transferStationSite(data: TransferReqVO) {
  return await request.put({ url: `/crm/station-site/transfer`, data })
}

