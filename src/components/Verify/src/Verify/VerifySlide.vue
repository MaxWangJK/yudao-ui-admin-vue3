<template>
  <div class="verify-slide">
    <div class="verify-img-panel" :style="{ width: imgSize.width, height: imgSize.height }">
      <img v-if="backImgBase" :src="backImgBase" alt="背景图" class="back-img" />
      <div v-else class="verify-loading">加载中...</div>
      <div class="verify-refresh" @click="refresh">
        <i class="iconfont icon-refresh"></i>
      </div>
      <div
        class="verify-gap"
        :style="{
          width: blockSize.width + 'px',
          height: blockSize.height + 'px',
          top: top + 'px',
          left: left + 'px'
        }"
        v-if="backImgBase"
      ></div>
      <div
        class="verify-sub-block"
        :style="{
          width: blockSize.width + 'px',
          height: blockSize.height + 'px',
          top: top + 'px',
          background: `url(${blockImgBase})`,
          backgroundSize: `${imgSize.width} ${imgSize.height}`,
          backgroundPosition: `-${left}px -${top}px`
        }"
        v-if="blockImgBase"
      ></div>
    </div>
    <div
      class="verify-bar-area"
      :style="{ width: imgSize.width, height: barSize.height }"
      @mouseover="showTips"
      @mouseout="hideTips"
    >
      <span class="verify-msg" v-text="text"></span>
      <div
        class="verify-left-bar"
        :style="{
          width: leftBarWidth,
          height: barSize.height,
          borderTopLeftRadius: barSize.height / 2 + 'px',
          borderBottomLeftRadius: barSize.height / 2 + 'px'
        }"
      >
        <span class="verify-msg" v-text="finishText"></span>
        <div
          class="verify-move-block"
          @touchstart="start"
          @mousedown="start"
          :style="{
            width: barSize.height,
            height: barSize.height,
            left: moveBlockLeft,
            borderRadius: barSize.height / 2 + 'px'
          }"
        >
          <i :class="iconClass" :style="{ lineHeight: barSize.height + 'px' }"></i>
          <div class="verify-sub-block" :style="{ transform: `translate(${moveBlockLeft}px, ${-top}px)` }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import * as LoginApi from '@/api/login'

const props = defineProps({
  captchaType: {
    type: String,
    default: 'blockPuzzle'
  },
  mode: {
    type: String,
    default: 'fixed'
  },
  vSpace: {
    type: Number,
    default: 5
  },
  explain: {
    type: String,
    default: '向右滑动完成验证'
  },
  imgSize: {
    type: Object,
    default: () => ({
      width: '310px',
      height: '155px'
    })
  },
  blockSize: {
    type: Object,
    default: () => ({
      width: 50,
      height: 50
    })
  },
  barSize: {
    type: Object,
    default: () => ({
      width: 310,
      height: 40
    })
  }
})

const emit = defineEmits(['success', 'error', 'ready'])

const { t } = useI18n()

// 验证码状态
const backImgBase = ref('')
const blockImgBase = ref('')
const moveBlockLeft = ref(0)
const leftBarWidth = ref(0)
const status = ref(false)
const text = ref(props.explain)
const finishText = ref('')
const top = ref(0)
const left = ref(0)
const moveBlockBackgroundPosition = ref('')

// 滑动状态
const startMoveTime = ref(null)
const endMovetime = ref(null)
const startX = ref(0)
const oldX = ref(0)
const currX = ref(0)
const isMove = ref(false)
const trail = reactive([])

// 样式计算
const iconClass = computed(() => {
  return status.value ? 'iconfont icon-check' : 'iconfont icon-right'
})

// 初始化
onMounted(() => {
  init()
  window.addEventListener('touchmove', move)
  window.addEventListener('mousemove', move)
  window.addEventListener('touchend', end)
  window.addEventListener('mouseup', end)
})

// 清理事件监听
onBeforeUnmount(() => {
  window.removeEventListener('touchmove', move)
  window.removeEventListener('mousemove', move)
  window.removeEventListener('touchend', end)
  window.removeEventListener('mouseup', end)
})

// 初始化验证码
const init = async () => {
  console.log('验证码初始化开始，类型:', props.captchaType)
  try {
    console.log('开始请求验证码API')
    const res = await LoginApi.getCode({ captchaType: props.captchaType })
    console.log('验证码API响应:', res)
    
    if (res && res.repCode === '0000') {
      const { repData } = res
      console.log('验证码数据:', {
        x: repData.x,
        y: repData.y,
        hasOriginalImage: !!repData.originalImageBase64,
        hasJigsawImage: !!repData.jigsawImageBase64
      })
      
      backImgBase.value = 'data:image/png;base64,' + repData.originalImageBase64
      blockImgBase.value = 'data:image/png;base64,' + repData.jigsawImageBase64
      top.value = repData.y
      left.value = repData.x
      
      // 保存token
      window.sessionStorage.setItem('token', repData.token)
      
      text.value = props.explain
      finishText.value = ''
      moveBlockLeft.value = 0
      leftBarWidth.value = 0
      status.value = false
      
      console.log('验证码初始化成功')
      emit('ready', true)
    } else {
      console.error('验证码API返回错误:', res)
      text.value = t('captcha.loadFailed')
      emit('error', res)
    }
  } catch (error) {
    console.error('验证码初始化失败', error)
    text.value = t('captcha.loadFailed')
    emit('error', error)
  }
}

// 刷新验证码
const refresh = () => {
  init()
}

// 显示提示
const showTips = () => {
  if (!status.value) {
    text.value = props.explain
  }
}

// 隐藏提示
const hideTips = () => {
  if (!status.value) {
    text.value = props.explain
  }
}

// 开始滑动
const start = (e) => {
  if (status.value) return
  text.value = ''
  startMoveTime.value = new Date().getTime()
  isMove.value = true
  startX.value = e.clientX || e.touches[0].clientX
  oldX.value = moveBlockLeft.value
  trail.length = 0
}

// 滑动中
const move = (e) => {
  if (!isMove.value) return
  
  const eventX = e.clientX || (e.touches ? e.touches[0].clientX : 0)
  if (eventX === 0) return
  
  const moveX = eventX - startX.value
  const newMoveBlockLeft = oldX.value + moveX
  
  // 限制滑块移动范围
  if (newMoveBlockLeft < 0) {
    moveBlockLeft.value = 0
  } else if (newMoveBlockLeft > props.barSize.width - props.barSize.height) {
    moveBlockLeft.value = props.barSize.width - props.barSize.height
  } else {
    moveBlockLeft.value = newMoveBlockLeft
    leftBarWidth.value = newMoveBlockLeft + props.barSize.height / 2
  }
  
  trail.push(moveBlockLeft.value)
}

// 结束滑动
const end = async () => {
  if (!isMove.value) return
  isMove.value = false
  endMovetime.value = new Date().getTime()
  
  try {
    // 验证
    const res = await LoginApi.reqCheck({
      captchaType: props.captchaType,
      pointJson: JSON.stringify({
        x: Math.round(moveBlockLeft.value),
        y: 5
      }),
      token: window.sessionStorage.getItem('token')
    })
    
    if (res && res.repCode === '0000') {
      status.value = true
      text.value = ''
      finishText.value = t('captcha.verifySuccess')
      setTimeout(() => {
        if (props.mode === 'pop') {
          // 成功回调
          emit('success', {
            captchaVerification: res.repData.captchaVerification
          })
        }
      }, 500)
    } else {
      status.value = false
      text.value = t('captcha.verifyFail')
      setTimeout(() => {
        refresh()
      }, 1000)
    }
  } catch (error) {
    console.error('验证失败', error)
    status.value = false
    text.value = t('captcha.verifyError')
    setTimeout(() => {
      refresh()
    }, 1000)
  }
}
</script>

<style scoped>
.verify-slide {
  position: relative;
}

.verify-img-panel {
  margin: 0;
  position: relative;
  background-color: #f5f5f5;
  overflow: hidden;
}

.verify-img-panel .back-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.verify-img-panel .verify-refresh {
  position: absolute;
  right: 0;
  top: 0;
  width: 34px;
  height: 34px;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 20px;
  z-index: 10;
}

.verify-img-panel .verify-gap {
  position: absolute;
  background-color: #fff;
  z-index: 1;
}

.verify-bar-area {
  position: relative;
  text-align: center;
  color: #88949d;
  background-color: #f5f5f5;
  border-radius: 4px;
  line-height: 40px;
  margin-top: 5px;
}

.verify-bar-area .verify-msg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  text-align: center;
  z-index: 2;
  color: #88949d;
  font-size: 14px;
}

.verify-bar-area .verify-left-bar {
  position: absolute;
  top: 0;
  left: 0;
  background-color: #d1e9fe;
  height: 40px;
  border-radius: 4px;
  z-index: 1;
}

.verify-bar-area .verify-move-block {
  position: absolute;
  top: 0;
  left: 0;
  background-color: #1890ff;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 0 2px #1890ff;
  transition: background 0.2s;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
}

.verify-bar-area .verify-move-block:hover {
  background-color: #0c7ad9;
}

.verify-bar-area .verify-move-block .verify-sub-block {
  position: absolute;
  width: 50px;
  height: 50px;
  top: -55px;
  box-shadow: 0 0 2px #1890ff;
}

.verify-loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-color: #f5f5f5;
  color: #88949d;
}

.iconfont {
  font-family: "iconfont" !important;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>