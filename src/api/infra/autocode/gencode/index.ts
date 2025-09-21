import request from '@/config/axios'

// 自动生成编码规则 API
export const genCodeApi = {
  genCodeApi: async (ruleCode: string) => {
    return await request.get({ url: `/infra/auto-code/get/` + ruleCode })  }
}
