import { AxiosResponse, InternalAxiosRequestConfig } from './types'
import { ElMessage } from 'element-plus'
import qs from 'qs'
import { SUCCESS_CODE, TRANSFORM_REQUEST_DATA } from '@/constants'
import { useUserStoreWithOut } from '@/store/modules/user'
import { objToFormData } from '@/utils'
import { getTenantId } from '@/utils/auth'

const defaultRequestInterceptors = (config: InternalAxiosRequestConfig) => {
  // 添加租户ID请求头
  const tenantId = getTenantId()
  if (tenantId) {
    config.headers['Tenant-Id'] = tenantId
  }
  if (
    config.method === 'post' &&
    config.headers['Content-Type'] === 'application/x-www-form-urlencoded'
  ) {
    config.data = qs.stringify(config.data)
  } else if (
    TRANSFORM_REQUEST_DATA &&
    config.method === 'post' &&
    config.headers['Content-Type'] === 'multipart/form-data' &&
    !(config.data instanceof FormData)
  ) {
    config.data = objToFormData(config.data)
  }
  if (config.method === 'get' && config.params) {
    let url = config.url as string
    url += '?'
    const keys = Object.keys(config.params)
    for (const key of keys) {
      if (config.params[key] !== void 0 && config.params[key] !== null) {
        url += `${key}=${encodeURIComponent(config.params[key])}&`
      }
    }
    url = url.substring(0, url.length - 1)
    config.params = {}
    config.url = url
  }
  return config
}

const defaultResponseInterceptors = (response: AxiosResponse) => {
  // 添加调试日志
  console.log('响应URL:', response.config.url);
  console.log('响应状态:', response.status);
  console.log('响应数据类型:', typeof response.data);
  
  // 验证码接口特殊处理
  if (response.config.url?.includes('/system/captcha')) {
    console.log('验证码接口响应:', response.data);
    return response.data;
  }
  
  if (response?.config?.responseType === 'blob') {
    // 如果是文件流，直接过
    return response
  } else if (response.data.code === SUCCESS_CODE) {
    return response.data
  } else {
    // 添加更详细的错误日志
    console.error('响应错误:', response.data);
    console.error('错误代码:', response.data.code);
    console.error('错误消息:', response.data.message);
    
    ElMessage.error(response?.data?.message || '请求失败')
    if (response?.data?.code === 401) {
      const userStore = useUserStoreWithOut()
      userStore.logout()
    }
    
    // 返回响应数据，让调用方处理错误
    return response.data;
  }
}

export { defaultResponseInterceptors, defaultRequestInterceptors }
