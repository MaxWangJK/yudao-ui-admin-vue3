import request from '@/config/axios'

/**
 * 项目通用API（详情和评论）
 */

// 查询上报详情
export const getMyReportDetail = (id: string) => {
  return request.get({
    url: `/submit/myReporting/get`,
    params: { id }
  })
}

// 保存评论
export const saveComment = (reportingId: string, commentVO: any) => {
  return request.post({
    url: `/submit/comment/${reportingId}`,
    data: commentVO
  })
}

// 删除评论
export const deleteComment = (commentId: string) => {
  return request.delete({
    url: `/submit/comment/${commentId}`
  })
}