
import request from '@/config/axios'
export const register = (data: any) => {
  return request.post({
    url: '/api/flow/register',
    method: 'post',
    data
  })
}
