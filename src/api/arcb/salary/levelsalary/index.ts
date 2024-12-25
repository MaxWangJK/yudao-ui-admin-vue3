import request from '@/config/axios'

// 基本工资档级 VO
export interface LevelSalaryVO {
  id: string // 唯一标识符
  level: number // 职级
  gear1: number // 档位1
  gear2: number // 档位2
  gear3: number // 档位3
  gear4: number // 档位4
  gear5: number // 档位5
  gear6: number // 档位6
  gear7: number // 档位7
  gear8: number // 档位8
  gear9: number // 档位9
  gear10: number // 档位10
  gear11: number // 档位11
  gear12: number // 档位12
  gear13: number // 档位13
  gearDiff: number // 档差
}

// 基本工资档级 API
export const LevelSalaryApi = {
  // 查询基本工资档级分页
  getLevelSalaryPage: async (params: any) => {
    return await request.get({ url: `/arcb/level-salary/page`, params })
  },

  // 查询基本工资档级详情
  getLevelSalary: async (id: number) => {
    return await request.get({ url: `/arcb/level-salary/get?id=` + id })
  },

  // 新增基本工资档级
  createLevelSalary: async (data: LevelSalaryVO) => {
    return await request.post({ url: `/arcb/level-salary/create`, data })
  },

  // 修改基本工资档级
  updateLevelSalary: async (data: LevelSalaryVO) => {
    return await request.put({ url: `/arcb/level-salary/update`, data })
  },

  // 删除基本工资档级
  deleteLevelSalary: async (id: number) => {
    return await request.delete({ url: `/arcb/level-salary/delete?id=` + id })
  },

  // 导出基本工资档级 Excel
  exportLevelSalary: async (params) => {
    return await request.download({ url: `/arcb/level-salary/export-excel`, params })
  },
}
