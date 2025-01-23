<template>
  <div class="register-container">
    <!-- 左侧广告区域 -->
    <div class="register-banner">
      <div class="banner-content">
        <h1>Flow Design</h1>
        <p class="slogan">可视化流程设计工具</p>
        <div class="features">
          <div class="feature-item">
            <i class="feature-icon">🎯</i>
            <div class="feature-text">
              <h3>简单易用</h3>
              <p>拖拽式设计，快速上手</p>
            </div>
          </div>
          <div class="feature-item">
            <i class="feature-icon">🔄</i>
            <div class="feature-text">
              <h3>实时协作</h3>
              <p>多人在线，即时同步</p>
            </div>
          </div>
          <div class="feature-item">
            <i class="feature-icon">📊</i>
            <div class="feature-text">
              <h3>专业可靠</h3>
              <p>企业级流程解决方案</p>
            </div>
          </div>
        </div>
      </div>
      <img src="@/assets/images/flow-banner.svg" alt="Flow Design Banner" class="banner-image" />
    </div>

    <!-- 右侧注册区域 -->
    <div class="register-content">
      <div class="register-box">
        <div class="register-header">
          <img src="@/assets/logo.svg" alt="Flow Design" class="logo" />
          <h2>欢迎加入 Flow Design</h2>
          <p class="subtitle">开启您的流程设计之旅</p>
        </div>
        <el-form ref="formRef" :model="form" :rules="rules" class="register-form">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="用户名" :prefix-icon="User" />
          </el-form-item>

          <el-form-item prop="email">
            <el-input v-model="form.email" placeholder="邮箱" :prefix-icon="Message" />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="密码"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <el-form-item prop="confirmPassword">
            <el-input
              v-model="form.confirmPassword"
              type="password"
              placeholder="确认密码"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <el-form-item prop="agreeTerms">
            <el-checkbox v-model="form.agreeTerms">
              我已阅读并同意<el-link type="primary" href="#" class="terms-link">服务条款</el-link>
            </el-checkbox>
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              class="register-button"
              :loading="loading"
              :disabled="!form.agreeTerms"
              @click="submitForm(formRef)"
            >
              注 册
            </el-button>
          </el-form-item>

          <div class="form-footer">
            <span>已有账号？</span>
            <router-link to="/login" class="login-link">立即登录</router-link>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'
import type { FormInstance, FormRules } from 'element-plus'
import { User, Message, Lock } from '@element-plus/icons-vue'
import * as UserApi from '@/api/system/user'
const router = useRouter()
const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false
})

// 表单验证规则
const validatePass2 = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== form.password) {
    callback(new Error('两次输入密码不一致!'))
  } else {
    callback()
  }
}

const rules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能小于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validatePass2, trigger: 'blur' }
  ],
  agreeTerms: [
    {
      validator: (rule: any, value: any, callback: any) => {
        if (!value) {
          callback(new Error('请阅读并同意服务条款'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
})

const submitForm = (formEl: FormInstance | undefined): Promise<void> => {
  if (!formEl) return Promise.reject('表单不存在')

  return new Promise((resolve, reject) => {
    formEl.validate((valid) => {
      if (!valid) {
        reject('表单验证失败')
        return
      }

      loading.value = true
      const data ={
        username: form.username,
        email: form.email,
        sex: 1,
        nickname: form.username,
        deptId: 115,
        postIds: [],
        password: form.password,
        status: 1,
        remark: '',
        loginDate: new Date(),
        createTime: new Date(),
        id: undefined,
        mobile: '',
        avatar: '',
        loginIp: '',
      }  as UserApi.UserVO
      UserApi.createUser(data)
        .then(() => {
          ElMessage({
            message: '注册成功！正在跳转到登录页面...',
            type: 'success',
            duration: 1500
          })
          setTimeout(() => {
            router.push('/login')
          }, 1500)
          resolve()
        })
        .catch((error) => {
          console.error('注册失败:', error)
          reject(error)
        })
        .finally(() => {
          loading.value = false
        })
    })
  })
}
</script>

<style scoped>
/* 复用登录页面的基础样式，只修改类名 */
.register-container {
  min-height: 100vh;
  min-width: 100vw;
  display: flex;
  background: #fff;
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.register-banner {
  width: 30%;
  background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
  padding: 40px;
  position: relative;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  min-height: 100vh;
  box-sizing: border-box;
}

.banner-content {
  position: relative;
  z-index: 1;
  max-width: 460px;
  margin: auto 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.banner-content h1 {
  font-size: 32px;
  margin: 0;
}

.slogan {
  font-size: 18px;
  margin: 0 0 20px 0;
  opacity: 0.9;
}

.features {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 20px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.feature-icon {
  font-size: 20px;
  background: rgba(255, 255, 255, 0.2);
  padding: 10px;
  border-radius: 10px;
}

.feature-text h3 {
  font-size: 16px;
  margin-bottom: 2px;
}

.feature-text p {
  opacity: 0.8;
  font-size: 13px;
}

.banner-image {
  position: absolute;
  bottom: -10%;
  right: -10%;
  width: 120%;
  opacity: 0.1;
  pointer-events: none;
}

/* 其他样式保持与登录页一致，只需将 login 替换为 register */
.register-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  padding: 20px;
}

.register-box {
  width: 400px;
  max-width: 90%;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 40px;
}

/* 复用其他样式并添加邮箱图标 */
.icon-email::before {
  content: '📧';
}

/* 服务条款样式 */
.agree-terms {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #606266;
  font-size: 14px;
}

.terms-link {
  color: #409eff;
  text-decoration: none;
}

.terms-link:hover {
  color: #66b1ff;
}

/* 禁用状态的注册按钮 */
.register-button:disabled {
  background: #a0cfff;
  cursor: not-allowed;
}

/* 响应式设计 */
@media screen and (max-width: 768px) {
  .register-container {
    flex-direction: column;
  }

  .register-banner {
    width: 100%;
    height: 30vh;
    padding: 20px;
  }

  .banner-content {
    text-align: center;
  }

  .features {
    display: none;
  }

  .register-content {
    height: 70vh;
  }

  .register-box {
    padding: 20px;
  }
}

/* 添加缺失的输入框样式 */
.form-item {
  position: relative;
  margin-bottom: 24px;
}

.input-prefix {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #909399;
}

.icon-user::before {
  content: '👤';
}

.icon-lock::before {
  content: '🔒';
}

input {
  width: 100%;
  padding: 12px 12px 12px 36px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
}

input:focus {
  border-color: #409eff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

/* 注册按钮样式 */
.register-button {
  width: 100%;
  padding: 12px;
  background: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.register-button:hover:not(:disabled) {
  background: #66b1ff;
}

/* 注册框头部样式 */
.register-header {
  text-align: center;
  margin-bottom: 40px;
}

.register-header .logo {
  height: 48px;
  margin-bottom: 16px;
}

.register-header h2 {
  font-size: 24px;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.register-header .subtitle {
  font-size: 14px;
  color: #909399;
}

.form-footer {
  margin-top: 24px;
  text-align: center;
  font-size: 14px;
  color: #606266;
}

.login-link {
  color: #409eff;
  text-decoration: none;
  margin-left: 4px;
}

.login-link:hover {
  color: #66b1ff;
}

/* 修改表单相关样式 */
.register-form {
  width: 100%;
}

.register-button {
  width: 100%;
}

:deep(.el-input__wrapper) {
  padding-left: 11px;
}

:deep(.el-input__prefix) {
  font-size: 16px;
}

/* 其他样式保持不变... */
</style>
