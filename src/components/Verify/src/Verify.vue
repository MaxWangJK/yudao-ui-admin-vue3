<template>
  <div v-show="showBox" :class="mode == 'pop' ? 'mask' : ''" @click.self="closeBox">
    <div
      :class="mode == 'pop' ? 'verifybox' : ''"
      :style="{ 'max-width': parseInt(imgSize.width) + 20 + 'px' }"
    >
      <div v-if="mode == 'pop'" class="verifybox-top">
        {{ t('captcha.verification') }}
        <span class="verifybox-close" @click="closeBox">
          <i class="iconfont icon-close"></i>
        </span>
      </div>
      <div :style="{ padding: mode == 'pop' ? '10px' : '0' }" class="verifybox-bottom">
        <!-- 验证码容器 -->
        <VerifySlide
          v-if="componentType === 'VerifySlide'"
          ref="instance"
          :captchaType="captchaType"
          :imgSize="imgSize"
          :barSize="barSize"
          :blockSize="blockSize"
          :mode="mode"
          :vSpace="vSpace"
          @success="success"
          @error="error"
          @ready="ready"
        />
        <VerifyPoints
          v-else-if="componentType === 'VerifyPoints'"
          ref="instance"
          :captchaType="captchaType"
          :imgSize="imgSize"
          :barSize="barSize"
          :blockSize="blockSize"
          :mode="mode"
          :vSpace="vSpace"
          @success="success"
          @error="error"
          @ready="ready"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, defineAsyncComponent, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'

// 动态导入验证码组件
const VerifySlide = defineAsyncComponent(() => import('./Verify/VerifySlide.vue'))
const VerifyPoints = defineAsyncComponent(() => import('./Verify/VerifyPoints.vue'))

// 注册组件
const components = {
  VerifySlide,
  VerifyPoints
}

const props = defineProps({
  captchaType: {
    type: String,
    default: 'blockPuzzle',
    validator: (value) => ['blockPuzzle', 'clickWord'].includes(value)
  },
  mode: {
    type: String,
    default: 'pop',
    validator: (value) => ['pop', 'fixed'].includes(value)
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

const clickShow = ref(false)
const verifyType = ref(undefined)
const componentType = ref(undefined)
const instance = ref({})

// 是否显示验证码
const showBox = computed(() => {
  if (props.mode == 'pop') {
    return clickShow.value
  } else {
    return true
  }
})

// 刷新验证码
const refresh = () => {
  if (instance.value.refresh) {
    instance.value.refresh()
  }
}

// 关闭验证码
const closeBox = () => {
  clickShow.value = false
  refresh()
}

// 显示验证码
const show = () => {
  if (props.mode == 'pop') {
    console.log('显示验证码弹窗')
    
    // 先设置组件类型
    switch (props.captchaType) {
      case 'blockPuzzle':
        console.log('设置组件类型为VerifySlide')
        componentType.value = 'VerifySlide'
        break
      case 'clickWord':
        console.log('设置组件类型为VerifyPoints')
        componentType.value = 'VerifyPoints'
        break
    }
    
    // 显示弹窗
    clickShow.value = true
    
    // 使用 nextTick 确保 DOM 更新后再初始化
    nextTick(() => {
      // 增加延时以确保动画完成和组件完全挂载
      setTimeout(() => {
        console.log('延时执行，验证码组件实例:', instance.value)
        if (instance.value && instance.value.init) {
          console.log('直接调用验证码组件init方法')
          instance.value.init()
        } else {
          console.error('验证码组件实例不存在或没有init方法')
          // 尝试强制刷新
          refresh()
        }
      }, 100) // 减少延时
    })
  }
}

// 成功回调
const success = (params) => {
  emit('success', params)
}

// 错误回调
const error = (params) => {
  emit('error', params)
}

// 准备完成回调
const ready = (params) => {
  emit('ready', params)
}

// 根据验证码类型设置组件类型
watch(
  () => props.captchaType,
  (val) => {
    switch (val) {
      case 'blockPuzzle':
        verifyType.value = '2'
        componentType.value = 'VerifySlide'
        break
      case 'clickWord':
        verifyType.value = ''
        componentType.value = 'VerifyPoints'
        break
    }
  },
  { immediate: true }
)

// 组件挂载时初始化
onMounted(() => {
  console.log('验证码容器组件已挂载')
  // 设置初始组件类型
  switch (props.captchaType) {
    case 'blockPuzzle':
      componentType.value = 'VerifySlide'
      break
    case 'clickWord':
      componentType.value = 'VerifyPoints'
      break
  }
})

// 暴露方法
defineExpose({
  show,
  refresh
})
</script>

<style>
.mask {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1001;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.3);
  transition: all 0.5s;
}

.verifybox {
  position: relative;
  top: 50%;
  left: 50%;
  background-color: #fff;
  border: 1px solid #e4e7eb;
  border-radius: 5px;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  box-sizing: border-box;
}

.verifybox-top {
  height: 40px;
  padding: 0 15px;
  font-size: 16px;
  line-height: 40px;
  color: #45494c;
  text-align: left;
  border-bottom: 1px solid #e4e7eb;
  box-sizing: border-box;
}

.verifybox-bottom {
  padding: 10px;
  box-sizing: border-box;
}

.verifybox-close {
  position: absolute;
  top: 13px;
  right: 9px;
  width: 24px;
  height: 24px;
  text-align: center;
  cursor: pointer;
}

.verify-tips {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 30px;
  line-height: 30px;
  color: #fff;
  text-indent: 10px;
}

.suc-bg {
  background-color: rgba(92, 184, 92, 0.5);
}

.err-bg {
  background-color: rgba(217, 83, 79, 0.5);
}

.tips-enter,
.tips-leave-to {
  bottom: -30px;
}

.tips-enter-active,
.tips-leave-active {
  transition: bottom 0.5s;
}

/* 图标样式 */
.iconfont {
  font-family: "iconfont" !important;
  font-size: 16px;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.icon-check::before,
.icon-close::before,
.icon-right::before,
.icon-refresh::before {
  position: absolute;
  z-index: 9999;
  display: block;
  width: 16px;
  height: 16px;
  margin: auto;
  background-size: contain;
  content: ' ';
  inset: 0;
}

.icon-check::before {
  background-image: url('data:image/svg+xml;base64,PHN2ZyB0PSIxNjE2MTQxMjE0Mzc2IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQxNjAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cGF0aCBkPSJNODk5LjkgMzk1LjRjLTEuNS0zLjQtMy44LTYuNi03LjEtOS4xLTYuOS01LjItMTYuOC00LjctMjMgMS4yTDQxNiA3OTQuOCAxNTMuMyA1MzJjLTYuMi01LjktMTYuMS02LjQtMjMtMS4yLTcuNSA1LjYtOS4xIDE2LjYtMy41IDI0LjFsMjc5LjkgMjc5LjljMy4xIDMuMSA3LjIgNC43IDExLjMgNC43czguMi0xLjYgMTEuMy00LjdsMzc2LjEtMzc2LjFjMi4xLTIuMSAzLjUtNC41IDQuMy03LjEgMS4xLTMuMyAxLjEtNi45IDAtMTAuMkw4OTkuOSAzOTUuNHoiIHAtaWQ9IjQxNjEiIGZpbGw9IiNmZmZmZmYiPjwvcGF0aD48L3N2Zz4=');
}

.icon-close::before {
  background-image: url('data:image/svg+xml;base64,PHN2ZyB0PSIxNjE2MTQxMjE0Mzc2IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQxNjAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cGF0aCBkPSJNNTcwLjUgNTEybDI1OS4yLTI1OS4yYzE2LjctMTYuNyAxNi43LTQzLjcgMC02MC4zLTE2LjctMTYuNy00My43LTE2LjctNjAuMyAwTDUxMiA0NTEuN2wtMjU5LjItMjU5LjJjLTE2LjctMTYuNy00My43LTE2LjctNjAuMyAwLTE2LjcgMTYuNy0xNi43IDQzLjcgMCA2MC4zTDQ1MS43IDUxMmwtMjU5LjIgMjU5LjJjLTE2LjcgMTYuNy0xNi43IDQzLjcgMCA2MC4zIDE2LjcgMTYuNyA0My43IDE2LjcgNjAuMyAwTDUxMiA1NzIuM2wyNTkuMiAyNTkuMmMxNi43IDE2LjcgNDMuNyAxNi43IDYwLjMgMCAxNi43LTE2LjcgMTYuNy00My43IDAtNjAuM0w1NzAuNSA1MTJ6IiBwLWlkPSI0MTYxIiBmaWxsPSIjZmZmZmZmIj48L3BhdGg+PC9zdmc+');
}

.icon-right::before {
  background-image: url('data:image/svg+xml;base64,PHN2ZyB0PSIxNjE2MTQxMjE0Mzc2IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQxNjAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cGF0aCBkPSJNNTc2LjggODEzLjZjLTEwLjggMC0yMS41LTQuMy0yOS4zLTEyLjgtMTUuNC0xNi4yLTE0LjgtNDEuOCAxLjQtNTcuMmwxOTYuNi0xODdINDEuOGMtMjIuNiAwLTQwLjktMTguMy00MC45LTQwLjlzMTguMy00MC45IDQwLjktNDAuOWg3MDMuN0w1NDguOSAyODAuM2MtMTYuMi0xNS40LTE2LjktNDEtMS40LTU3LjIgMTUuNC0xNi4yIDQxLTE2LjkgNTcuMi0xLjRsMjcyLjkgMjU5LjhjOC40IDggMTMuMSAxOC44IDEzLjEgMzAuM3MtNC43IDIyLjMtMTMuMSAzMC4zbC0yNzIuOSAyNTkuOGMtOCA3LjYtMTguMiAxMS43LTI3LjkgMTEuN3oiIHAtaWQ9IjQxNjEiIGZpbGw9IiNmZmZmZmYiPjwvcGF0aD48L3N2Zz4=');
}

.icon-refresh::before {
  background-image: url('data:image/svg+xml;base64,PHN2ZyB0PSIxNjE2MTQxMjE0Mzc2IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQxNjAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cGF0aCBkPSJNODU1LjkgNTM3LjVjLTEyLjQgMC0yMi40LTEwLTIyLjQtMjIuNCAwLTE4My44LTE0OS42LTMzMy40LTMzMy40LTMzMy40UzE2Ni42IDMzMS4zIDE2Ni42IDUxNS4xYzAgMTgzLjggMTQ5LjYgMzMzLjQgMzMzLjQgMzMzLjQgODYuMiAwIDE2Ny4xLTMzLjYgMjI4LjQtOTQuNSA4LjgtOC44IDIzLTguOCAzMS44IDAgOC44IDguOCA4LjggMjMgMCAzMS44LTY5LjQgNjkuMS0xNjEuNSAxMDcuMi0yNjAuMiAxMDcuMi0yMDguNiAwLTM3OC4zLTE2OS43LTM3OC4zLTM3OC4zczE2OS43LTM3OC4zIDM3OC4zLTM3OC4zIDM3OC4zIDE2OS43IDM3OC4zIDM3OC4zYzAgMTIuNC0xMC4xIDIyLjQtMjIuNCAyMi40eiIgcC1pZD0iNDE2MSIgZmlsbD0iI2ZmZmZmZiI+PC9wYXRoPjxwYXRoIGQ9Ik01MDAgMjk4LjVjLTEyLjQgMC0yMi40LTEwLTIyLjQtMjIuNHYtOTBjMC0xMi40IDEwLTIyLjQgMjIuNC0yMi40czIyLjQgMTAgMjIuNCAyMi40djkwYzAgMTIuNC0xMC4xIDIyLjQtMjIuNCAyMi40ek02NzEuOCAzNDcuNmMtNS43IDAtMTEuNS0yLjItMTUuOS02LjUtOS4zLTguOC05LjctMjMuNi0wLjktMzIuOWw2My43LTY3LjVjOC44LTkuMyAyMy42LTkuNyAzMi45LTAuOXM5LjcgMjMuNiAwLjkgMzIuOWwtNjMuNyA2Ny41Yy00LjUgNC45LTEwLjggNy40LTE3IDcuNHpNNzIwLjkgNTE1LjFjMCAxMi40LTEwIDIyLjQtMjIuNCAyMi40aC05MGMtMTIuNCAwLTIyLjQtMTAtMjIuNC0yMi40czEwLTIyLjQgMjIuNC0yMi40aDkwYzEyLjQgMCAyMi40IDEwIDIyLjQgMjIuNHpNNjcxLjggNjgyLjZjLTYuMiAwLTEyLjQtMi41LTE3LTcuNGwtNjMuNy02Ny41Yy04LjgtOS4zLTguNC0yNC4xIDAuOS0zMi45IDkuMy04LjggMjQuMS04LjQgMzIuOSAwLjlsNjMuNyA2Ny41YzguOCA5LjMgOC40IDI0LjEtMC45IDMyLjktNC40IDQuMy0xMC4xIDYuNS0xNS45IDYuNXpNNTAwIDczMS43Yy0xMi40IDAtMjIuNC0xMC0yMi40LTIyLjR2LTkwYzAtMTIuNCAxMC0yMi40IDIyLjQtMjIuNHMyMi40IDEwIDIyLjQgMjIuNHY5MGMwIDEyLjQtMTAuMSAyMi40LTIyLjQgMjIuNHpNMzI4LjIgNjgyLjZjLTUuNyAwLTExLjUtMi4yLTE1LjktNi41LTkuMy04LjgtOS43LTIzLjYtMC45LTMyLjlsNjMuNy02Ny41YzguOC05LjMgMjMuNi05LjcgMzIuOS0wLjkgOS4zIDguOCA5LjcgMjMuNiAwLjkgMzIuOWwtNjMuNyA2Ny41Yy00LjUgNC45LTEwLjggNy40LTE3IDcuNHpNMjc5LjEgNTE1LjFjMCAxMi40LTEwIDIyLjQtMjIuNCAyMi40aC05MGMtMTIuNCAwLTIyLjQtMTAtMjIuNC0yMi40czEwLTIyLjQgMjIuNC0yMi40aDkwYzEyLjQgMCAyMi40IDEwIDIyLjQgMjIuNHpNMzI4LjIgMzQ3LjZjLTYuMiAwLTEyLjQtMi41LTE3LTcuNGwtNjMuNy02Ny41Yy04LjgtOS4zLTguNC0yNC4xIDAuOS0zMi45IDkuMy04LjggMjQuMS04LjQgMzIuOSAwLjlsNjMuNyA2Ny41YzguOCA5LjMgOC40IDI0LjEtMC45IDMyLjktNC40IDQuMy0xMC4xIDYuNS0xNS45IDYuNXoiIHAtaWQ9IjQxNjIiIGZpbGw9IiNmZmZmZmYiPjwvcGF0aD48L3N2Zz4=');
}
</style>
