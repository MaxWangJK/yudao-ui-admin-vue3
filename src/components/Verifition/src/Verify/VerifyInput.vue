<template>
  <div style="position: relative">
    <div class="verify-img-out">
      <div
        :style="{
          width: setSize.imgWidth,
          height: setSize.imgHeight,
          'background-size': setSize.imgWidth + ' ' + setSize.imgHeight,
          'margin-bottom': vSpace + 'px'
        }"
        class="verify-img-panel"
      >
        <div v-show="showRefresh" class="verify-refresh" style="z-index: 3" @click="refresh">
          <i class="iconfont icon-refresh"></i>
        </div>
        <img
          ref="canvas"
          :src="'data:image/png;base64,' + inputBackImgBase"
          alt=""
          style="display: block; width: 100%; height: 100%"
        />
      </div>
    </div>
    <div
      :style="{
        width: setSize.imgWidth,
        border: 'none',
        'line-height': barSize.height
      }"
      class="verify-bar-area flex"
    >
      <el-text>{{ t('login.code') }}</el-text>
      <el-input v-model="userCode" :placeholder="t('login.codePlaceholder')" class="flex-1 ml-10px"/>
      <el-button type="primary" @click="doCheck" class="ml-10px">确定</el-button>
    </div>
  </div>
</template>
<script setup lang="ts">
/**
 * VerifyInput
 * @description 输入
 * */
import {resetSize} from '../utils/util'
import {getCode, reqCheck} from '@/api/login'
import {getCurrentInstance, nextTick, onMounted, reactive, ref, toRefs} from 'vue'

const props = defineProps({
  //弹出式-pop，固定-fixed
  mode: {
    type: String,
    default: 'fixed'
  },
  captchaType: {
    type: String
  },
  //间隔，单位px
  vSpace: {
    type: Number,
    default: 5
  },
  imgSize: {
    type: Object,
    default() {
      return {
        width: '310px',
        height: '155px'
      }
    }
  },
  barSize: {
    type: Object,
    default() {
      return {
        width: '310px',
        height: '40px'
      }
    }
  }
})

const { t } = useI18n()
const {mode, captchaType} = toRefs(props)
const {proxy} = getCurrentInstance()
let inputBackImgBase = ref('') //后端获取到的背景图片
let backToken = ref('') //后端返回的token值
let setSize = reactive({
  imgHeight: 0,
  imgWidth: 0,
  barHeight: 0,
  barWidth: 0
})
let userCode = ref('')
let showRefresh = ref(true)

const init = () => {
  //加载页面
  getPicture()
  nextTick(() => {
    let {imgHeight, imgWidth, barHeight, barWidth} = resetSize(proxy)
    setSize.imgHeight = imgHeight
    setSize.imgWidth = imgWidth
    setSize.barHeight = barHeight
    setSize.barWidth = barWidth
    proxy.$parent.$emit('ready', proxy)
  })
}
onMounted(() => {
  // 禁止拖拽
  init()
  proxy.$el.onselectstart = function () {
    return false
  }
})
const doCheck = () => {
  if (!userCode.value) {
    ElMessage.error(t('login.codePlaceholder'))
    return
  }
  //发送后端请求
  const captchaVerification = backToken.value + '---' + userCode.value
  let data = {
    captchaType: captchaType.value,
    pointJson: userCode.value,
    token: backToken.value
  }
  reqCheck(data).then((res) => {
    if (res.repCode === '0000') {
      ElMessage.success(t('captcha.success'))
      if (mode.value === 'pop') {
        setTimeout(() => {
          proxy.$parent.clickShow = false
          refresh()
        }, 1500)
      }
      proxy.$parent.$emit('success', {captchaVerification})
    } else {
      ElMessage.warning(res.repMsg)
      proxy.$parent.$emit('error', proxy)
      setTimeout(() => {
        refresh()
      }, 700)
    }
  })
}
const refresh = async function () {
  await getPicture()
  showRefresh.value = true
}

// 请求背景图片和验证图片
const getPicture = async () => {
  let data = {
    captchaType: captchaType.value
  }
  const res = await getCode(data)
  if (res.repCode === '0000') {
    inputBackImgBase.value = res.repData.originalImageBase64
    backToken.value = res.repData.token
    secretKey.value = res.repData.secretKey
  }
}
</script>
