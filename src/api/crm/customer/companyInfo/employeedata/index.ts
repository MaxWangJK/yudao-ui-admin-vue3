import request from '@/config/axios'

// 董事会成员 API
export const EmployeeDataApi = {
  // 查询董事会成员分页
  getEmployeeDataPage: async (params: any) => {
    return await request.get({ url: `/crm/employee-data/page`, params })
  },
}