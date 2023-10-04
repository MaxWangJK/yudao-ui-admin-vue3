import request from '@/config/axios'

// 同步公众号模板
export const syncTemplate = (accountId) => {
  return request.post({
    url: '/mp/template/sync?accountId=' + accountId
  })
}

// 获得公众号模板分页
export const getTemplatePage = (query) => {
  return request.get({
    url: '/mp/template/page',
    params: query
  })
}

// 获得公众号模板
export const getTemplate = (id) => {
  return request.get({
    url: '/mp/template/get?id=' + id
  })
}

// 根据id获取模板
export const getTemplateContent = (id) => {
  return request.get({
    url: '/mp/template/contentGet?id=' + id
  })
}

// 更新公众号模板
export const updateTemplate = (data) => {
  return request.put({
    url: '/mp/template/update',
    data: data
  })
}

// 删除公众号模板
export const deleteTemplate = (id) => {
  return request.delete({
    url: '/mp/template/delete?id=' + id
  })
}

// 批量发送公众号模板
export const sendMsgBatchTemplate = (data) => {
  return request.post({
    url: '/mp/template/sendMsgBatch',
    data: data
  })
}
