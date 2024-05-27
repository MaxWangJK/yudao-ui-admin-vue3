<script setup>
import { formatDate } from '@/utils/formatTime'
/* 默认头像 */
import defaultAvatar from '@/assets/imgs/avatar.gif'
import { useUserStore } from '@/store/modules/user'
import avatarImg from '@/assets/imgs/avatar.gif'
import paseLink from '@/utils/paseLink.ts'
import fileSizeFormat from '@/utils/fileSizeFormat'
import { messageType } from '@/constant/im'
const { ALL_MESSAGE_TYPE, CUSTOM_TYPE } = messageType
// 当前用户信息
const userStore = useUserStore()
const avatar = computed(() => userStore.user.avatar ?? avatarImg)
/* props */
const props = defineProps({
  messageData: {
    type: [Array, Object],
    default: () => []
  },
  nowPickInfo: {
    type: Object,
    default: () => ({}),
    required: true
  }
})
const { nowPickInfo } = toRefs(props)
const { messageData } = toRefs(props)
console.log('>>>>>messageData', messageData)
/* 处理时间显示间隔 */
const handleMsgTimeShow = (sendTime, index) => {
  const msgList = Array.from(messageData.value)
  if (index !== 0) {
    const lastTime = msgList[index - 1].sendTime
    return sendTime - lastTime > 50000 ? formatDate(sendTime, 'MM/DD/HH:mm') : ''
  } else {
    return formatDate(sendTime, 'MM/DD/HH:mm')
  }
}
/* computed-- 消息来源是否为自己 */
const isMyself = (msgBody) => {
  return msgBody.senderId === userStore.user.id || msgBody.receiverId === userStore.user.id
}
/* 文本中是否包含link */
const isLink = computed(() => {
  return (msg) => {
    return paseLink(msg).isLink
  }
})
/* 获取自己的用户信息 */
const loginUserInfo = {
  avatarurl: avatar.value
}
//处理聊天对方昵称展示
const handleNickName = (msgBody) => {
  return msgBody.senderId === userStore.user.id || msgBody.receiverId === userStore.user.id
    ? '我'
    : '对方'
}
//引用消息
let clickQuoteMsgId = ref('')
//音频播放状态
const audioPlayStatus = reactive({
  isPlaying: false, //是否在播放中
  playMsgId: '' //在播放的音频消息id,
})
//开始播放
const startplayAudio = (msgBody) => {
  const armRec = new BenzAMRRecorder()
  const src = msgBody.url
  audioPlayStatus.playMsgId = msgBody.id
  console.log('>>>>>开始播放音频', msgBody.url)
  //初始化音频源并调用播放
  armRec.initWithUrl(src).then(() => {
    if (!audioPlayStatus.isPlaying) {
      armRec.play()
    }
  })
  //播放开始监听
  armRec.onPlay(() => {
    audioPlayStatus.isPlaying = true
    audioPlayStatus.playMsgId = msgBody.id
  })
  //播放结束监听
  armRec.onStop(() => {
    audioPlayStatus.isPlaying = false
    audioPlayStatus.playMsgId = ''
  })
}
</script>
<template>
  <div>
    <div
      class="messageList_box"
      v-for="(msgBody, index) in messageData"
      :key="msgBody.id"
      :data-mid="msgBody.id"
    >
      <!-- 普通消息气泡 -->
      <div
        v-if="msgBody.conversationType !== ALL_MESSAGE_TYPE.OA_NOTIFICATION"
        class="message_box_item"
        :style="{
          flexDirection: isMyself(msgBody) ? 'row-reverse' : 'row'
        }"
      >
        <div class="message_item_time">
          {{ handleMsgTimeShow(msgBody.sendTime, index) }}
        </div>
        <el-avatar class="message_item_avator" :src="loginUserInfo.avatarurl" />
        <!-- 普通消息内容 -->
        <div class="message_box_card">
          <span v-show="!isMyself(msgBody)" class="message_box_nickname">{{
            handleNickName(msgBody)
          }}</span>
          <el-dropdown
            class="message_box_content"
            :class="[isMyself(msgBody) ? 'message_box_content_mine' : 'message_box_content_other']"
            trigger="contextmenu"
            placement="bottom-end"
          >
            <!-- 文本类型消息 -->
            <p
              style="padding: 10px; line-height: 20px"
              v-if="msgBody.contentType === ALL_MESSAGE_TYPE.TEXT"
            >
              <template v-if="!isLink(msgBody.content)">
                {{ msgBody.content }}
              </template>
              <template v-else> <span v-html="paseLink(msgBody.content).msg"> </span></template>
            </p>
            <!-- 图片类型消息 -->
            <!-- 语音类型消息 -->
            <!-- 文件类型消息 -->
          </el-dropdown>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import './index.scss';
</style>
