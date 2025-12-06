<script lang="ts" setup>
import { isDark } from '@/utils/is'
import { useAppStore } from '@/store/modules/app'
import { useDeptStore } from '@/store/modules/dept'
import { useUserListStore } from '@/store/modules/userList'
import { useRewardsPunishReasonStore } from '@/store/modules/rewardsPunishReason'
import { useDesign } from '@/hooks/web/useDesign'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
import routerSearch from '@/components/RouterSearch/index.vue'

defineOptions({ name: 'APP' })

const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('app')
const appStore = useAppStore()
const deptStore = useDeptStore()
const currentSize = computed(() => appStore.getCurrentSize)
const greyMode = computed(() => appStore.getGreyMode)
const { wsCache } = useCache()

// 初始化部门信息
const initDeptInfo = async () => {
  await deptStore.setDeptInfoAction()
}
initDeptInfo()

// 初始化用户列表信息
const userListStore = useUserListStore()
const initUserListInfo = async () => {
   await userListStore.setUserListAction()
}
initUserListInfo()

// 初始化奖惩原因信息
const rewardsPunishReasonStore = useRewardsPunishReasonStore()
const initRewardsPunishReasonInfo = async () => {
  await rewardsPunishReasonStore.setRewardsPunishReasonAction()
}
initRewardsPunishReasonInfo()

// 根据浏览器当前主题设置系统主题色
const setDefaultTheme = () => {
  let isDarkTheme = wsCache.get(CACHE_KEY.IS_DARK)
  if (isDarkTheme === null) {
    isDarkTheme = isDark()
  }
  appStore.setIsDark(isDarkTheme)
}
setDefaultTheme()
</script>
<template>
  <ConfigGlobal :size="currentSize">
    <RouterView :class="greyMode ? `${prefixCls}-grey-mode` : ''" />
    <routerSearch />
  </ConfigGlobal>
</template>
<style lang="scss">
$prefix-cls: #{$namespace}-app;

.size {
  width: 100%;
  height: 100%;
}

html,
body {
  @extend .size;

  padding: 0 !important;
  margin: 0;
  overflow: hidden;

  #app {
    @extend .size;
  }
}

.#{$prefix-cls}-grey-mode {
  filter: grayscale(100%);
}
</style>
