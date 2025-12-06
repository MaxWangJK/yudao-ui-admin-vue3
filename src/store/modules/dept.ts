import { store } from '@/store'
import { defineStore } from 'pinia'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
import { getSimpleDeptList } from '@/api/system/dept'
import { handleTree } from '@/utils/tree'
import type { DeptVO } from '@/api/system/dept'

const { wsCache } = useCache()

interface DeptState {
  deptList: DeptVO[]
  deptTree: DeptVO[]
  isSetDept: boolean
}

export const useDeptStore = defineStore('admin-dept', {
  state: (): DeptState => ({
    deptList: [],
    deptTree: [],
    isSetDept: false
  }),
  getters: {
    getDeptList(): DeptVO[] {
      return this.deptList
    },
    getDeptTree(): DeptVO[] {
      return this.deptTree
    },
    getIsSetDept(): boolean {
      return this.isSetDept
    }
  },
  actions: {
    /**
     * 设置部门信息
     */
    async setDeptInfoAction() {
      let deptInfo = wsCache.get(CACHE_KEY.DEPT)
      if (!deptInfo) {
        const deptList = await getSimpleDeptList()
        const deptTree = handleTree(deptList)
        deptInfo = {
          deptList,
          deptTree
        }
        wsCache.set(CACHE_KEY.DEPT, deptInfo)
      } else {
        // 有缓存时，尝试更新部门信息
        try {
          const deptList = await getSimpleDeptList()
          const deptTree = handleTree(deptList)
          deptInfo = { deptList, deptTree }
        } catch (error) {
          // 更新失败时使用缓存数据
        }
      }
      this.deptList = deptInfo.deptList
      this.deptTree = deptInfo.deptTree
      this.isSetDept = true
      wsCache.set(CACHE_KEY.DEPT, deptInfo)
    },
    /**
     * 更新部门信息
     */
    async updateDeptInfoAction() {
      // 强制更新部门信息，不使用缓存
      const deptList = await getSimpleDeptList()
      const deptTree = handleTree(deptList)
      this.deptList = deptList
      this.deptTree = deptTree
      this.isSetDept = true
      const deptInfo = { deptList, deptTree }
      wsCache.set(CACHE_KEY.DEPT, deptInfo)
    },
    /**
     * 重置部门状态
     */
    resetDeptState() {
      this.deptList = []
      this.deptTree = []
      this.isSetDept = false
      wsCache.delete(CACHE_KEY.DEPT)
    }
  },
  persist: false
})

/**
 * 在组件外部使用部门 store
 */
export const useDeptStoreWithOut = () => {
  return useDeptStore(store)
}