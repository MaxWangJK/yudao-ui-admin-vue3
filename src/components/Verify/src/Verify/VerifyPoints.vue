<template>
  <div class="verify-points">
    <div class="verify-img-panel" :style="{ width: imgSize.width, height: imgSize.height }">
      <img v-if="backImgBase" :src="backImgBase" alt="背景图" class="back-img" @click="bindingClick" />
      <div v-else class="verify-loading">加载中...</div>
      <div class="verify-refresh" @click="refresh">
        <i class="iconfont icon-refresh"></i>
      </div>
      <div v-for="(item, index) in points" :key="index" class="point-area" :style="{ left: item.x + 'px', top: item.y + 'px' }">
        {{ index + 1 }}
      </div>
    </div>
    <div class="verify-bar-area" :style="{ width: imgSize.width, height: barSize.height }">
      <span class="verify-msg">{{ text }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import * as LoginApi from '@/api/login'

const props = defineProps({
  captchaType: {
    type: String,
    default: 'clickWord'
  },
  mode: {
    type: String,
    default: 'fixed'
  },
  vSpace: {
    type: Number,
    default: 5
  },
  imgSize: {
    type: Object,
    default: () => ({
      width: '310px',
      height: '155px'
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
const text = ref('')
const wordList = ref([])
const token = ref('')
const points = reactive([])
const isFinish = ref(false)

// 初始化
onMounted(() => {
  init()
})

// 初始化验证码
const init = async () => {
  try {
    const res = await LoginApi.getCode({ captchaType: props.captchaType })
    if (res && res.repCode === '0000') {
      const { repData } = res
      backImgBase.value = 'data:image/png;base64,' + repData.originalImageBase64
      wordList.value = repData.wordList || []
      token.value = repData.token
      
      // 保存token
      window.sessionStorage.setItem('token', repData.token)
      
      text.value = `请依次点击: ${wordList.value.join(',')}`
      points.length = 0
      isFinish.value = false
      
      emit('ready', true)
    } else {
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

// 点击图片
const bindingClick = (e) => {
  if (isFinish.value) return
  
  const imgPanel = e.currentTarget
  const rect = imgPanel.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  // 添加点击坐标
  points.push({ x, y })
  
  // 判断是否完成
  if (points.length === wordList.value.length) {
    isFinish.value = true
    checkAnswer()
  }
}

// 校验答案
const checkAnswer = async () => {
  try {
    const res = await LoginApi.reqCheck({
      captchaType: props.captchaType,
      pointJson: JSON.stringify(points),
      token: token.value
    })
    
    if (res && res.repCode === '0000') {
      text.value = t('captcha.verifySuccess')
      setTimeout(() => {
        if (props.mode === 'pop') {
          // 成功回调
          emit('success', {
            captchaVerification: res.repData.captchaVerification
          })
        }
      }, 500)
    } else {
      text.value = t('captcha.verifyFail')
      setTimeout(() => {
        refresh()
      }, 1000)
    }
  } catch (error) {
    console.error('验证失败', error)
    text.value = t('captcha.verifyError')
    setTimeout(() => {
      refresh()
    }, 1000)
  }
}
</script>

<style scoped>
.verify-points {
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
  cursor: pointer;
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

.verify-img-panel .point-area {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #1890ff;
  color: #fff;
  text-align: center;
  line-height: 20px;
  font-size: 12px;
  transform: translate(-50%, -50%);
  z-index: 9;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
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
  text-align: center;
  color: #88949d;
  font-size: 14px;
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