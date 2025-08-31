import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** webhook信息 */
export interface Webhook {
          id: number; // ID
          bizName?: string; // 群名称
          accessToken?: string; // 通证
          secret?: string; // 加签密钥
          type?: number; // 类型（0:钉钉,1:企微,2:飞书）
          status?: number; // 状态（0正常 1关闭）
  }

// webhook API
export const WebhookApi = {
  // 查询webhook分页
  getWebhookPage: async (params: any) => {
    return await request.get({ url: `/system/webhook/page`, params })
  },

  // 查询webhook详情
  getWebhook: async (id: number) => {
    return await request.get({ url: `/system/webhook/get?id=` + id })
  },

  // 新增webhook
  createWebhook: async (data: Webhook) => {
    return await request.post({ url: `/system/webhook/create`, data })
  },

  // 修改webhook
  updateWebhook: async (data: Webhook) => {
    return await request.put({ url: `/system/webhook/update`, data })
  },

  // 删除webhook
  deleteWebhook: async (id: number) => {
    return await request.delete({ url: `/system/webhook/delete?id=` + id })
  },

  /** 批量删除webhook */
  deleteWebhookList: async (ids: number[]) => {
    return await request.delete({ url: `/system/webhook/delete-list?ids=${ids.join(',')}` })
  },

  // 导出webhook Excel
  exportWebhook: async (params) => {
    return await request.download({ url: `/system/webhook/export-excel`, params })
  }
}