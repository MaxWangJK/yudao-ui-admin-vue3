<template>
  <div :class="[prefixCls, 'login-bg']" class="relative h-[100%] flex items-center justify-center bg-white">
    <transition-group name="bg-fade" tag="div">
      <img
        v-for="img in [bgImages[currentBgIndex]]"
        :key="img + currentBgIndex"
        :src="img"
        class="bg-img"
      />
    </transition-group>
    <div class="login-center-box flex flex-col items-center justify-center w-full max-w-500px p-30px relative">
      <!-- 右上角主题、语言选择 -->
      <div class="absolute top-0 right-0 mt-10px mr-10px flex items-center space-x-10px z-10">
        <!-- <ThemeSwitch />
        <LocaleDropdown /> -->
      </div>
      <!-- 顶部系统标题 -->
      <div class="flex items-center justify-center mb-30px mt-30px">
        <img alt="logo" class="mr-10px h-22px w-22px" src="/favicon.ico" />
        <span class="text-xl font-bold">{{ underlineToHump(appStore.getTitle) }}</span>
      </div>
      <!-- 登录表单 -->
      <LoginForm class="m-auto h-auto p-20px w-full rounded-3xl light:bg-white shadow-lg" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { underlineToHump } from '@/utils'
import { useDesign } from '@/hooks/web/useDesign'
import { useAppStore } from '@/store/modules/app'
import { ThemeSwitch } from '@/layout/components/ThemeSwitch'
import { LocaleDropdown } from '@/layout/components/LocaleDropdown'
import { LoginForm } from './components'
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineOptions({ name: 'Login' })

const { t } = useI18n()
const appStore = useAppStore()
const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('login')

const bgImages = ['/bg1.jpg', '/bg2.jpg']
const currentBgIndex = ref(0)
let timer: number | undefined

function startBgLoop() {
  timer = window.setInterval(() => {
    currentBgIndex.value = (currentBgIndex.value + 1) % bgImages.length
  }, 6000) // 每张图显示 6s
}

onMounted(() => {
  startBgLoop()
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.login-bg {
  min-height: 100vh;
  width: 100vw;
  position: relative;
  overflow: hidden;
}
.bg-img {
  position: absolute;
  left: 0; top: 0;
  width: 100vw;
  height: 100vh;
  object-fit: cover;
  z-index: 0;
  opacity: 1;
  transform: scale(1.08);
}
.bg-fade-enter-active, .bg-fade-leave-active {
  transition: opacity 1s, transform 6s linear;
}
.bg-fade-enter-from {
  opacity: 0;
  transform: scale(1.02);
}
.bg-fade-enter-to {
  opacity: 1;
  transform: scale(1.08);
}
.bg-fade-leave-from {
  opacity: 1;
  transform: scale(1.08);
}
.bg-fade-leave-to {
  opacity: 0;
  transform: scale(1.02);
}
.login-center-box {
  background: rgba(255, 255, 255, 0.2); // 半透明白色
  border-radius: 16px;
  box-shadow: 0 4px 24px 0 rgba(0,0,0,0.08);
  min-height: 400px;
  max-width: 400px;
  position: relative;
  z-index: 1;
  backdrop-filter: blur(8px); // 毛玻璃效果（可选）
}
</style>