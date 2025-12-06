import request from '@/config/axios'

// 用户积分API接口
export const userScoreApi = {
  // 查询用户积分排行
  getUserScoreStatic: (params: any) => {
    return request.get({ url: '/submit/userScore/static', params })
  },
  // 同步用户积分数据
  syncUserScore: () => {
    return request.get({ url: '/submit/userScore/init' })
  },
  // 导出用户积分排行
  exportUserScoreStatic: (params: any) => {
    return request.download({ url: '/submit/userScore/static/export', params })
  },
  // 查询用户积分明细
  getUserScoreList: (params: any) => {
    return request.get({ url: '/submit/userScore/list', params })
  },
  // 导出用户积分明细
  exportUserScoreList: (params: any) => {
    return request.download({ url: '/submit/userScore/export', params })
  }
}