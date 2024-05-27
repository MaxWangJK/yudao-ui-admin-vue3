<template>
  <el-container style="height: 100%">
    <el-aside class="contacts_box">
      <SearchInput :searchType="'contacts'" />
      <el-scrollbar class="contacts_collapse" tag="div" :always="false">
        <!-- 联系人群组列表 -->
        <el-collapse />
      </el-scrollbar>
    </el-aside>
    <el-main class="contacts_infors_main_box" />
  </el-container>
</template>
<script lang="ts" setup>
/* 相关组件 */
import { SearchInput } from '@/components/Im/SearchInput'
import * as UserApi from '@/api/system/user'

//好友列表
const friendList = computed(() => {})
const getUserList = async () => {
  const data = await UserApi.getSimpleUserList()
  console.log('data', data)
  friendList.value = data
}
/** 初始化 */
onMounted(() => {
  getUserList()
})
</script>
<style lang="scss" scoped></style>
