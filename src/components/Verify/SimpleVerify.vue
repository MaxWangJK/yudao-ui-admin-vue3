<template>
  <div v-show="visible" class="verify-container">
    <div class="verify-mask" @click="closeVerify"></div>
    <div class="verify-box">
      <div class="verify-header">
        <span>{{ title }}</span>
        <el-icon class="verify-close" @click="closeVerify">
          <el-icon-close />
        </el-icon>
      </div>
      <div class="verify-body">
        <template v-if="captchaType === 'blockPuzzle'">
          <div class="verify-puzzle">
            <div class="verify-puzzle-img-wrap">
              <img v-if="bgImgUrl" :src="bgImgUrl" class="verify-puzzle-bg" alt="背景图" />
              <div v-else class="verify-loading">加载中...</div>
              <img
                v-if="puzzleImgUrl"
                :src="puzzleImgUrl"
                class="verify-puzzle-piece"
                :style="{ left: sliderLeft + 'px' }"
                alt="拼图"
              />
            </div>
            <div class="verify-puzzle-slider">
              <div class="verify-puzzle-slider-track" :style="{ width: sliderLeft + 'px' }"></div>
              <div
                class="verify-puzzle-slider-btn"
                :style="{ left: sliderLeft + 'px' }"
                @mousedown="startDrag"
                @touchstart="startDrag"
              >
                <el-icon><el-icon-d-arrow-right /></el-icon>
              </div>
              <div class="verify-puzzle-slider-text">{{ sliderText }}</div>
            </div>
          </div>
        </template>
        <template v-else-if="captchaType === 'clickWord'">
          <div class="verify-word">
            <div class="verify-word-img-wrap">
              <img v-if="bgImgUrl" :src="bgImgUrl" class="verify-word-bg" alt="文字点选" @click="onWordClick" />
              <div v-else class="verify-loading">加载中...</div>
              <div
                v-for="(point, index) in clickPoints"
                :key="index"
                class="verify-word-point"
                :style="{ left: point.x + 'px', top: point.y + 'px' }"
              >
                {{ index + 1 }}
              </div>
            </div>
            <div class="verify-word-tip">{{ wordTip }}</div>
          </div>
        </template>
      </div>
      <div class="verify-footer">
        <div class="verify-refresh" @click="refreshCaptcha">
          <el-icon><el-icon-refresh /></el-icon>
          <span>刷新验证</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onUnmounted, onMounted } from 'vue'
import * as LoginApi from '@/api/login'

const props = defineProps({
  captchaType: {
    type: String,
    default: 'blockPuzzle', // blockPuzzle 滑块 clickWord 点击文字
    validator: (value: string) => ['blockPuzzle', 'clickWord'].includes(value)
  },
  imgSize: {
    type: Object,
    default: () => ({ width: '310px', height: '155px' })
  },
  mode: {
    type: String,
    default: 'pop', // pop 弹出式 embed 嵌入式
    validator: (value: string) => ['pop', 'embed'].includes(value)
  }
})

const emit = defineEmits(['success'])

// 验证码状态
const visible = ref(false)
const title = ref('请完成安全验证')
const bgImgUrl = ref('')
const puzzleImgUrl = ref('')
const sliderLeft = ref(0)
const sliderText = ref('向右滑动完成拼图')
const wordTip = ref('请依次点击: ')
const captchaVerification = ref('')
const clickPoints = reactive<{ x: number; y: number }[]>([])
const isFetchingCaptcha = ref(false)

// 滑动状态
const isDragging = ref(false)
const startX = ref(0)
const originLeft = ref(0)
const maxLeft = ref(240) // 滑块最大移动距离

onMounted(() => {
  console.log('验证码组件已挂载');
})

// 显示验证码
const show = () => {
  console.log('显示验证码组件');
  visible.value = true
  refreshCaptcha()
}

// 关闭验证码
const closeVerify = () => {
  visible.value = false
  resetSlider()
}

// 重置滑块
const resetSlider = () => {
  sliderLeft.value = 0
  isDragging.value = false
  clickPoints.length = 0
}

// 刷新验证码
const refreshCaptcha = async () => {
  // 防止重复请求
  if (isFetchingCaptcha.value) return
  
  isFetchingCaptcha.value = true
  bgImgUrl.value = '' // 清空图片，避免显示旧图片
  puzzleImgUrl.value = ''
  
  try {
    console.log('开始获取验证码, 类型:', props.captchaType);
    resetSlider()
    
    // 添加请求开始时间戳，用于计算请求耗时
    const startTime = Date.now()
    
    // 发送请求前记录网络状态
    console.log('网络状态:', navigator.onLine ? '在线' : '离线');
    
    const res = await LoginApi.getCode({
      captchaType: props.captchaType
    })
    
    // 计算请求耗时
    const requestTime = Date.now() - startTime
    console.log(`验证码请求耗时: ${requestTime}ms`);
    console.log('验证码接口返回状态:', res ? '成功' : '失败');
    console.log('验证码完整响应:', res);
    
    if (!res) {
      console.error('验证码接口返回为空');
      return;
    }
    
    // 直接使用返回的数据
    if (res.repCode === '0000' && res.repData) {
      const repData = res.repData;
      console.log('验证码数据:', repData);
      
      if (props.captchaType === 'blockPuzzle') {
        // 确保originalImageBase64存在且不为空
        if (repData.originalImageBase64) {
          const imgData = `data:image/png;base64,${repData.originalImageBase64}`
          console.log('背景图数据长度:', repData.originalImageBase64.length);
          bgImgUrl.value = imgData
          console.log('设置背景图URL成功');
        } else {
          console.error('背景图数据为空');
        }
        
        // 确保jigsawImageBase64存在且不为空
        if (repData.jigsawImageBase64) {
          const imgData = `data:image/png;base64,${repData.jigsawImageBase64}`
          console.log('拼图数据长度:', repData.jigsawImageBase64.length);
          puzzleImgUrl.value = imgData
          console.log('设置拼图URL成功');
        } else {
          console.error('拼图数据为空');
        }
      } else {
        // 确保originalImageBase64存在且不为空
        if (repData.originalImageBase64) {
          const imgData = `data:image/png;base64,${repData.originalImageBase64}`
          console.log('文字验证背景图数据长度:', repData.originalImageBase64.length);
          bgImgUrl.value = imgData
          console.log('设置文字验证背景图URL成功');
        } else {
          console.error('文字验证背景图数据为空');
        }
        
        wordTip.value = `请依次点击: ${repData.wordList ? repData.wordList.join(',') : ''}`
      }
      
      if (repData.token) {
        captchaVerification.value = repData.token
        console.log('验证码token设置成功');
      } else {
        console.error('验证码token为空');
      }
    } else {
      console.error('验证码接口返回数据异常:', res);
    }
  } catch (error) {
    console.error('获取验证码失败', error);
    
    // 详细记录错误信息
    if (error instanceof Error) {
      console.error('错误名称:', error.name);
      console.error('错误消息:', error.message);
      console.error('错误堆栈:', error.stack);
    }
  } finally {
    isFetchingCaptcha.value = false
  }
}

// 开始拖动
const startDrag = (e: MouseEvent | TouchEvent) => {
  e.preventDefault()
  if (props.captchaType !== 'blockPuzzle') return

  isDragging.value = true
  startX.value = 'touches' in e ? e.touches[0].clientX : e.clientX
  originLeft.value = sliderLeft.value
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('touchmove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchend', stopDrag)
}

// 拖动中
const onDrag = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value) return

  const eventClientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  const moveX = eventClientX - startX.value
  let newLeft = originLeft.value + moveX

  // 限制滑块的移动范围
  if (newLeft < 0) newLeft = 0
  if (newLeft > maxLeft.value) newLeft = maxLeft.value

  sliderLeft.value = newLeft
}

// 停止拖动
const stopDrag = async () => {
  if (!isDragging.value) return

  isDragging.value = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchend', stopDrag)

  // 验证滑块
  if (props.captchaType === 'blockPuzzle') {
    try {
      console.log('开始验证滑块, 位置:', sliderLeft.value);
      console.log('使用的token:', captchaVerification.value);
      
      if (!captchaVerification.value) {
        console.error('验证token为空，无法进行验证');
        sliderText.value = '验证失败，请刷新重试'
        resetSlider()
        refreshCaptcha()
        return;
      }
      
      // 添加请求开始时间戳，用于计算请求耗时
      const startTime = Date.now()
      
      const requestData = {
        captchaType: props.captchaType,
        pointJson: JSON.stringify({ x: sliderLeft.value, y: 5 }),
        token: captchaVerification.value
      };
      
      console.log('发送验证请求数据:', JSON.stringify(requestData));
      
      const res = await LoginApi.reqCheck(requestData)
      
      // 计算请求耗时
      const requestTime = Date.now() - startTime
      console.log(`验证请求耗时: ${requestTime}ms`);
      console.log('验证接口返回状态:', res ? '成功' : '失败');
      
      // 详细记录验证结果
      console.log('验证结果完整数据:', res);
      console.log('验证结果data属性:', res.data);
      if (res.data) {
        console.log('验证结果data.repCode:', res.data.repCode);
        console.log('验证结果data.repData:', res.data.repData);
        if (res.data.repData) {
          console.log('验证结果data.repData.captchaVerification:', res.data.repData.captchaVerification);
        }
      }
      
      // 尝试多种可能的数据结构
      let isSuccess = false;
      let captchaVerificationValue = null;
      
      // 检查标准格式：res.data.repData
      if (res.data?.repCode === '0000' && res.data?.repData?.captchaVerification) {
        isSuccess = true;
        captchaVerificationValue = res.data.repData.captchaVerification;
      }
      // 检查其他可能的格式
      else if (res.data?.success && res.data?.captchaVerification) {
        isSuccess = true;
        captchaVerificationValue = res.data.captchaVerification;
      }
      // 检查直接返回的数据（通过类型断言）
      else {
        try {
          // 尝试将res作为任意类型处理
          const anyRes = res as any;
          if (anyRes.repCode === '0000' && anyRes.repData?.captchaVerification) {
            isSuccess = true;
            captchaVerificationValue = anyRes.repData.captchaVerification;
          }
        } catch (e) {
          console.error('尝试访问res的repCode/repData属性时出错:', e);
        }
      }
      
      if (isSuccess && captchaVerificationValue) {
        // 验证成功
        console.log('验证成功，captchaVerification:', captchaVerificationValue);
        sliderText.value = '验证成功'
        
        // 发送成功事件
        emit('success', { captchaVerification: captchaVerificationValue })
        
        // 延迟关闭验证码
        setTimeout(() => {
          closeVerify()
        }, 500)
      } else {
        // 验证失败
        console.error('验证失败或captchaVerification为空');
        sliderText.value = '验证失败，请重试'
        resetSlider()
        refreshCaptcha()
      }
    } catch (error) {
      console.error('验证失败', error);
      
      // 详细记录错误信息
      if (error instanceof Error) {
        console.error('错误名称:', error.name);
        console.error('错误消息:', error.message);
        console.error('错误堆栈:', error.stack);
        
        // 如果是网络错误，提供更多信息
        if (error.name === 'NetworkError' || error.message.includes('Network Error')) {
          console.error('网络错误，请检查网络连接或后端服务是否可用');
          sliderText.value = '网络错误，请重试'
        } else {
          sliderText.value = '验证失败，请重试'
        }
      } else {
        sliderText.value = '验证失败，请重试'
      }
      
      resetSlider()
      refreshCaptcha()
    }
  }
}

// 点击文字验证
const onWordClick = async (e: MouseEvent) => {
  if (props.captchaType !== 'clickWord') return

  const imgRect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = e.clientX - imgRect.left
  const y = e.clientY - imgRect.top

  console.log(`点击位置: (${x}, ${y})`);
  clickPoints.push({ x, y })
  console.log(`当前点击次数: ${clickPoints.length}`);

  // 点击完成后验证
  if (clickPoints.length === 4) {
    try {
      console.log('开始验证点击文字');
      console.log('使用的token:', captchaVerification.value);
      
      if (!captchaVerification.value) {
        console.error('验证token为空，无法进行验证');
        resetSlider()
        refreshCaptcha()
        return;
      }
      
      // 添加请求开始时间戳，用于计算请求耗时
      const startTime = Date.now()
      
      const requestData = {
        captchaType: props.captchaType,
        pointJson: JSON.stringify(clickPoints),
        token: captchaVerification.value
      };
      
      console.log('发送验证请求数据:', JSON.stringify(requestData));
      
      const res = await LoginApi.reqCheck(requestData)
      
      // 计算请求耗时
      const requestTime = Date.now() - startTime
      console.log(`验证请求耗时: ${requestTime}ms`);
      console.log('验证接口返回状态:', res ? '成功' : '失败');
      
      // 详细记录验证结果
      console.log('验证结果完整数据:', res);
      console.log('验证结果data属性:', res.data);
      if (res.data) {
        console.log('验证结果data.repCode:', res.data.repCode);
        console.log('验证结果data.repData:', res.data.repData);
        if (res.data.repData) {
          console.log('验证结果data.repData.captchaVerification:', res.data.repData.captchaVerification);
        }
      }
      
      // 尝试多种可能的数据结构
      let isSuccess = false;
      let captchaVerificationValue = null;
      
      // 检查标准格式：res.data.repData
      if (res.data?.repCode === '0000' && res.data?.repData?.captchaVerification) {
        isSuccess = true;
        captchaVerificationValue = res.data.repData.captchaVerification;
      }
      // 检查其他可能的格式
      else if (res.data?.success && res.data?.captchaVerification) {
        isSuccess = true;
        captchaVerificationValue = res.data.captchaVerification;
      }
      // 检查直接返回的数据（通过类型断言）
      else {
        try {
          // 尝试将res作为任意类型处理
          const anyRes = res as any;
          if (anyRes.repCode === '0000' && anyRes.repData?.captchaVerification) {
            isSuccess = true;
            captchaVerificationValue = anyRes.repData.captchaVerification;
          }
        } catch (e) {
          console.error('尝试访问res的repCode/repData属性时出错:', e);
        }
      }
      
      if (isSuccess && captchaVerificationValue) {
        // 验证成功
        console.log('验证成功，captchaVerification:', captchaVerificationValue);
        
        // 发送成功事件
        emit('success', { captchaVerification: captchaVerificationValue })
        
        // 延迟关闭验证码
        setTimeout(() => {
          closeVerify()
        }, 500)
      } else {
        // 验证失败
        console.error('验证失败或captchaVerification为空');
        resetSlider()
        refreshCaptcha()
      }
    } catch (error) {
      console.error('验证失败', error);
      
      // 详细记录错误信息
      if (error instanceof Error) {
        console.error('错误名称:', error.name);
        console.error('错误消息:', error.message);
        console.error('错误堆栈:', error.stack);
        
        // 如果是网络错误，提供更多信息
        if (error.name === 'NetworkError' || error.message.includes('Network Error')) {
          console.error('网络错误，请检查网络连接或后端服务是否可用');
        }
      }
      
      resetSlider()
      refreshCaptcha()
    }
  }
}

// 清理事件监听
onUnmounted(() => {
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchend', stopDrag)
})

// 暴露方法
defineExpose({
  show
})
</script>

<style lang="scss" scoped>
.verify-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.verify-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

.verify-box {
  position: relative;
  width: 320px;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.verify-header {
  height: 40px;
  line-height: 40px;
  padding: 0 15px;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  justify-content: space-between;
  align-items: center;

  span {
    font-size: 16px;
    font-weight: 500;
    color: #303133;
  }

  .verify-close {
    cursor: pointer;
    color: #909399;
    font-size: 16px;

    &:hover {
      color: #409eff;
    }
  }
}

.verify-body {
  padding: 15px;
}

.verify-loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 155px;
  background-color: #f5f7fa;
  color: #909399;
  font-size: 14px;
}

.verify-puzzle {
  &-img-wrap {
    position: relative;
    width: 100%;
    height: 155px;
    margin-bottom: 15px;
    background-color: #f5f7fa;
    overflow: hidden;
  }

  &-bg {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &-piece {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
  }

  &-slider {
    position: relative;
    width: 100%;
    height: 40px;
    background-color: #f5f7fa;
    border-radius: 20px;

    &-track {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      border-radius: 20px;
      background-color: rgba(64, 158, 255, 0.1);
    }

    &-btn {
      position: absolute;
      top: 0;
      left: 0;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #409eff;
      color: #fff;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      z-index: 1;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    }

    &-text {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #909399;
      font-size: 14px;
    }
  }
}

.verify-word {
  &-img-wrap {
    position: relative;
    width: 100%;
    height: 155px;
    margin-bottom: 15px;
    background-color: #f5f7fa;
    overflow: hidden;
    cursor: pointer;
  }

  &-bg {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &-point {
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #409eff;
    color: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    transform: translate(-50%, -50%);
  }

  &-tip {
    height: 40px;
    display: flex;
    align-items: center;
    color: #303133;
    font-size: 14px;
  }
}

.verify-footer {
  height: 40px;
  padding: 0 15px;
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: flex-end;
  align-items: center;

  .verify-refresh {
    display: flex;
    align-items: center;
    cursor: pointer;
    color: #909399;
    font-size: 14px;
    
    .el-icon {
      margin-right: 5px;
    }

    &:hover {
      color: #409eff;
    }
  }
}
</style>