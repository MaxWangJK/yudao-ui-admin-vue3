<template>
  <div class="verify-slide">
    <!-- 验证码图片面板 -->
    <div class="verify-img-panel" :style="{ width: imgSize.width, height: imgSize.height }">
      <!-- 背景图片 -->
      <img v-if="backImgBase" :src="backImgBase" alt="背景图" class="back-img" />
      <div v-else class="verify-loading">加载中...</div>
      
      <!-- 刷新按钮 -->
      <div class="verify-refresh" @click="refresh">
        <i class="iconfont icon-refresh"></i>
      </div>
      
      <!-- 缺口 -->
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
      
      <!-- 拼图块 -->
      <div
        class="verify-sub-block"
        :style="{
          width: blockSize.width + 'px',
          height: blockSize.height + 'px',
          top: top + 'px',
          left: moveBlockLeft + 'px',
          background: `url(${blockImgBase})`,
          backgroundSize: `${imgSize.width} ${imgSize.height}`,
          backgroundPosition: `-${left}px -${top}px`
        }"
        v-if="blockImgBase"
      ></div>
    </div>
    
    <!-- 滑动条区域 -->
    <div
      class="verify-bar-area"
      :style="{ width: imgSize.width, height: barSize.height }"
    >
      <!-- 提示文本 -->
      <span class="verify-msg">{{ text }}</span>
      
      <!-- 已滑动的进度条 -->
      <div
        class="verify-left-bar"
        :style="{
          width: leftBarWidth + 'px',
          height: barSize.height + 'px'
        }"
      >
        <span class="verify-msg">{{ finishText }}</span>
      </div>
      
      <!-- 滑块 -->
      <div
        class="verify-move-block"
        @mousedown="start"
        :style="{
          width: barSize.height + 'px',
          height: barSize.height + 'px',
          left: moveBlockLeft + 'px'
        }"
      >
        <i :class="iconClass"></i>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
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

// 滑动状态
const startX = ref(0)
const isMove = ref(false)

// 样式计算
const iconClass = computed(() => {
  return status.value ? 'iconfont icon-check' : 'iconfont icon-right'
})

// 初始化
onMounted(() => {
  console.log('验证码组件挂载')
  init()
  
  // 添加全局事件监听
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
  document.addEventListener('touchmove', handleTouchMove)
  document.addEventListener('touchend', handleTouchEnd)
})

// 初始化验证码
const init = async () => {
  console.log('验证码初始化开始')
  try {
    const res = await LoginApi.getCode({ captchaType: props.captchaType })
    console.log('验证码API响应:', res)
    
    if (res && res.repCode === '0000') {
      const { repData } = res
      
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

// 开始滑动
const start = (e) => {
  if (status.value) return
  
  console.log('开始滑动')
  isMove.value = true
  startX.value = e.clientX || (e.touches && e.touches[0].clientX)
}

// 鼠标移动
const handleMouseMove = (e) => {
  if (!isMove.value) return
  moveSlider(e.clientX)
}

// 触摸移动
const handleTouchMove = (e) => {
  if (!isMove.value) return
  moveSlider(e.touches[0].clientX)
}

// 移动滑块
const moveSlider = (clientX) => {
  const moveX = clientX - startX.value
  const newLeft = Math.max(0, Math.min(moveX, parseInt(props.barSize.width) - parseInt(props.barSize.height)))
  
  moveBlockLeft.value = newLeft
  leftBarWidth.value = newLeft
}

// 鼠标松开
const handleMouseUp = () => {
  if (!isMove.value) return
  endSlide()
}

// 触摸结束
const handleTouchEnd = () => {
  if (!isMove.value) return
  endSlide()
}

// 结束滑动
const endSlide = async () => {
  if (!isMove.value) return
  
  console.log('结束滑动')
  isMove.value = false
  
  if (moveBlockLeft.value === 0) return
  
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
    
    console.log('验证结果:', res)
    
    if (res && res.repCode === '0000') {
      status.value = true
      text.value = ''
      finishText.value = t('captcha.verifySuccess')
      
      setTimeout(() => {
        if (props.mode === 'pop') {
          emit('success', {
            captchaVerification: res.repData.captchaVerification
          })
        }
      }, 500)
    } else {
      status.value = false
      text.value = t('captcha.verifyFail')
      
      // 失败动画
      moveBlockLeft.value = 0
      leftBarWidth.value = 0
      
      setTimeout(() => {
        refresh()
      }, 1000)
    }
  } catch (error) {
    console.error('验证失败:', error)
    status.value = false
    text.value = t('captcha.verifyError')
    
    // 错误动画
    moveBlockLeft.value = 0
    leftBarWidth.value = 0
    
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
  border-radius: 4px;
}

.verify-img-panel .back-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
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
  border-radius: 0 4px 0 4px;
}

.verify-img-panel .verify-gap {
  position: absolute;
  background-color: rgba(255, 255, 255, 0.7);
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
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
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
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
  user-select: none;
}

.verify-bar-area .verify-left-bar {
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(to right, #1890ff, #36a6ff);
  height: 40px;
  border-radius: 4px;
  z-index: 1;
  transition: width 0.2s;
}

.verify-bar-area .verify-move-block {
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(135deg, #1890ff, #36a6ff);
  color: #fff;
  cursor: grab;
  box-shadow: 0 0 4px rgba(24, 144, 255, 0.5);
  transition: all 0.2s;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}

.verify-bar-area .verify-move-block:hover {
  background: linear-gradient(135deg, #0c7ad9, #1890ff);
  box-shadow: 0 0 8px rgba(24, 144, 255, 0.5);
}

.verify-bar-area .verify-move-block:active {
  cursor: grabbing;
}

.verify-bar-area .verify-move-block .verify-sub-block {
  position: absolute;
  width: 50px;
  height: 50px;
  top: -55px;
  background-size: 100% !important;
  box-shadow: 0 0 8px rgba(24, 144, 255, 0.5);
  border-radius: 2px;
  overflow: hidden;
  transition: transform 0.2s;
}

.verify-loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-color: #f5f5f5;
  color: #88949d;
  border-radius: 4px;
}

.iconfont {
  font-family: "iconfont" !important;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  pointer-events: none;
  font-size: 20px;
}

/* 增强拼图块样式 */
.verify-img-panel .verify-sub-block {
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5) !important;
  border: 1px solid rgba(255, 255, 255, 0.8) !important;
  z-index: 10 !important;
}

/* 添加图标备用样式 */
.icon-refresh::before {
  content: "↻";
}

.icon-right::before {
  content: "→";
}

.icon-check::before {
  content: "✓";
}

/* 增强滑块样式 */
.verify-bar-area .verify-move-block {
  border-radius: 4px !important;
  border: 1px solid rgba(255, 255, 255, 0.8) !important;
  box-shadow: 0 0 8px rgba(24, 144, 255, 0.8) !important;
}
</style>