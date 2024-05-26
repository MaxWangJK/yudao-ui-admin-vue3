<script setup lang="ts">
import { UserStatus } from '@/components/Im/UserStatus'
import { messageType } from '@/constant/im'
/* 组件 */
import MessageList from './components/messageList/index.vue'
import InputBox from './components/inputBox/index.vue'
import * as MessageApi from '@/api/im/message'

const { query } = useRoute() // 查询参数

const { CHAT_TYPE, ALL_MESSAGE_TYPE } = messageType
/* header 操作 */
const drawer = ref(false) //抽屉显隐
const handleDrawer = () => {
  drawer.value = !drawer.value
}
//删除好友
const delTheFriend = () => {
  console.log(nowPickInfo.value)
  if (nowPickInfo.value?.id) {
    const targetId = nowPickInfo.value.id
    // EaseChatClient.deleteContact(targetId)
    // ElMessage({ type: 'success', center: true, message: '好友已删除~' })
  }
}
// 当前聊天对象信息
const nowPickInfo = ref({
  id: 1,
  chatType: CHAT_TYPE.SINGLE,
  userInfo: {
    nickname: '芋道源码',
    userStatus: '1'
  },
  groupDetail: {
    name: '',
    affiliations_count: '',
    custom: ''
  }
})

//获取群组详情
const groupDetail = computed(() => {
  return nowPickInfo.value.groupDetail
})
//获取其id对应的消息内容
const messageData = computed(() => [
  {
    id: 1,
    type: ALL_MESSAGE_TYPE.TEXT,
    isRecall: false,
    time: '1711944110000',
    from: '1',
    msg: 'Hello, world!111',
    modifiedInfo: {
      operationCount: 1
    },
    customExts: {
      nickname: '芋道源码',
      avatar: 'https://avatars.githubusercontent.com/u/2?v=4'
    },
    customEvent: {
      type: '1',
      data: {
        type: '1',
        data: 'https://avatars.githubusercontent.com/u/2?v=4'
      }
    },
    file_length: 0
  },
  {
    id: 2,
    type: ALL_MESSAGE_TYPE.TEXT,
    isRecall: false,
    time: '1711944221000',
    from: '2',
    msg: 'Hi, there!222',
    modifiedInfo: {
      operationCount: 0
    },
    customExts: {
      nickname: '芋道源码',
      avatar: 'https://avatars.githubusercontent.com/u/2?v=4'
    },
    customEvent: {
      type: '1',
      data: {
        type: '1',
        data: 'https://avatars.githubusercontent.com/u/2?v=4'
      }
    },
    file_length: 0
  },
  {
    id: 3,
    type: ALL_MESSAGE_TYPE.TEXT,
    isRecall: false,
    time: '1711944332000',
    from: '1',
    msg: 'Hello, world!333',
    modifiedInfo: {
      operationCount: 0
    },
    customExts: {
      nickname: '芋道源码',
      avatar: 'https://avatars.githubusercontent.com/u/2?v=4'
    },
    customEvent: {
      type: '1',
      data: {
        type: '1',
        data: 'https://avatars.githubusercontent.com/u/2?v=4'
      }
    },
    file_length: 0
  }
])

/* 消息相关 */
const loadingHistoryMsg = ref(false) //是否正在加载中
const isMoreHistoryMsg = ref(true) //加载文案展示为加载更多还是已无更多。
const notScrollBottom = ref(false) //是否滚动置底
//获取历史记录
const fechHistoryMessage = (loadType) => {
  console.log(loadType)
  console.log('加载更多')
  loadingHistoryMsg.value = true
  setTimeout(() => {
    loadingHistoryMsg.value = false
  }, 1000)
}
//控制消息滚动
const scrollMessageList = (direction) => {
  console.log(direction)
}
//消息重新编辑
const inputBox = ref(null)
const reEditMessage = (msg) => (inputBox.value.textContent = msg)
//消息引用
const messageQuote = (msg) => inputBox.value.handleQuoteMessage(msg)
</script>

<template>
  <el-container class="app_container">
    <el-header class="chat_message_header">
      <template v-if="nowPickInfo.chatType === CHAT_TYPE.SINGLE">
        <div v-if="nowPickInfo.userInfo" class="chat_user_box">
          <span class="chat_user_name"> {{ nowPickInfo.userInfo.nickname || nowPickInfo.id }}</span>
          <UserStatus :userStatus="nowPickInfo.userInfo.userStatus" />
        </div>
        <div v-else> {{ nowPickInfo.id }}<span style="font-size: 10px">(非好友)</span> </div>
      </template>
    </el-header>
    <el-main class="chat_message_main">
      <el-scrollbar class="main_container" ref="messageContainer">
        <div class="innerRef">
          <div v-show="isMoreHistoryMsg" class="chat_message_tips">
            <div v-show="messageData?.length" class="load_more_msg">
              <el-link
                v-show="!loadingHistoryMsg"
                :disabled="!isMoreHistoryMsg"
                :underline="false"
                @click="fechHistoryMessage('loadFirst')"
              >
                加载更多
              </el-link>
              <el-link v-show="loadingHistoryMsg" disabled>消息加载中...</el-link>
            </div>
          </div>
          <MessageList :nowPickInfo="nowPickInfo" :messageData="messageData" />
        </div>
      </el-scrollbar>
    </el-main>
    <el-footer class="chat_message_input_bar">
      <InputBox ref="inputBox" :nowPickInfo="nowPickInfo" />
    </el-footer>
  </el-container>
</template>

<style scoped lang="scss">
@import './index.scss';
</style>
