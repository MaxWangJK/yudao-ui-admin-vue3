import { store } from '@/store'
import { defineStore } from 'pinia'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
import { getSimpleUserList } from '@/api/system/user'
import type { UserVO } from '@/api/system/user'

const { wsCache } = useCache()

interface UserListState {
  userList: UserVO[]
  isSetUserList: boolean
}

export const useUserListStore = defineStore('admin-userList', {
  state: (): UserListState => ({
    userList: [],
    isSetUserList: false
  }),
  getters: {
    getUserList(): UserVO[] {
      return this.userList
    },
    getIsSetUserList(): boolean {
      return this.isSetUserList
    }
  },
  actions: {
    /**
     * 设置用户列表信息
     */
    async setUserListAction() {
      let userListInfo = wsCache.get(CACHE_KEY.USER_LIST)
      if (!userListInfo) {
        const userList = await getSimpleUserList()
        userListInfo = {
          userList
        }
        wsCache.set(CACHE_KEY.USER_LIST, userListInfo)
      } else {
        // 有缓存时，尝试更新用户列表信息
        try {
          const userList = await getSimpleUserList()
          userListInfo = { userList }
        } catch (error) {
          // 更新失败时使用缓存数据
        }
      }
      this.userList = userListInfo.userList
      this.isSetUserList = true
      wsCache.set(CACHE_KEY.USER_LIST, userListInfo)
    },
    /**
     * 更新用户列表信息
     */
    async updateUserListAction() {
      // 强制更新用户列表信息，不使用缓存
      const userList = await getSimpleUserList()
      this.userList = userList
      this.isSetUserList = true
      const userListInfo = { userList }
      wsCache.set(CACHE_KEY.USER_LIST, userListInfo)
    },
    /**
     * 重置用户列表状态
     */
    resetUserListState() {
      this.userList = []
      this.isSetUserList = false
      wsCache.delete(CACHE_KEY.USER_LIST)
    }
  },
  persist: false
})

/**
 * 在组件外部使用用户列表 store
 */
export const useUserListStoreWithOut = () => {
  return useUserListStore(store)
}