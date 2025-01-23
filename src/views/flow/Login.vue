<template>
  <div class="login-container">
    <!-- 左侧广告区域 -->
    <div class="login-banner">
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
      <img src="@/assets/images/flow-banner.svg" alt="Flow Design Banner" class="banner-image">
    </div>

    <!-- 右侧登录区域 -->
    <div class="login-content">
      <div class="login-box">
        <div class="login-header">
          <img src="@/assets/logo.svg" alt="Flow Design" class="logo">
          <h2>欢迎使用 Flow Design</h2>
          <p class="subtitle">打造专业的流程设计工具</p>
        </div>
        <el-form 
          ref="formRef"
          :model="form"
          :rules="rules"
          class="login-form"
        >
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              placeholder="用户名/邮箱"
              :prefix-icon="User"
            />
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
          
          <el-form-item>
            <div class="form-options">
              <el-checkbox v-model="form.rememberMe">记住我</el-checkbox>
              <el-link type="primary" href="#" class="forgot-password">忘记密码？</el-link>
            </div>
          </el-form-item>
          
          <el-form-item>
            <el-button 
              type="primary" 
              class="login-button"
              :loading="loading"
              @click="submitForm(formRef)"
            >
              登 录
            </el-button>
          </el-form-item>
          
          <div class="form-footer">
            <span>还没有账号？</span>
            <router-link to="/register" class="register-link">立即注册</router-link>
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
import type { FormInstance, FormRules } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { login } from '@/api/auth'  // 导入 login 方法

const router = useRouter()
const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
  rememberMe: false
})

const rules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能小于6位', trigger: 'blur' }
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
      login({
        username: form.username,
        password: form.password,
        rememberMe: form.rememberMe
      })
      .then(res => {
        localStorage.setItem('token', res.data.token)
        ElMessage({
          message: '登录成功！',
          type: 'success',
          duration: 1500
        })
        router.push('/files')
        resolve()
      })
      .catch(error => {
        console.error('登录失败:', error)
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
.login-container {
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

.login-banner {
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

.login-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  padding: 20px;
}

.login-box {
  width: 400px;
  max-width: 90%;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 40px;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.login-header .logo {
  height: 48px;
  margin-bottom: 16px;
}

.login-header h2 {
  font-size: 24px;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.login-header .subtitle {
  font-size: 14px;
  color: #909399;
}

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
  content: "👤";
}

.icon-lock::before {
  content: "🔒";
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

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #606266;
  font-size: 14px;
  cursor: pointer;
}

.forgot-password {
  font-size: 14px;
  color: #409eff;
  text-decoration: none;
}

.login-button {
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

.login-button:hover {
  background: #66b1ff;
}

.form-footer {
  margin-top: 24px;
  text-align: center;
  font-size: 14px;
  color: #606266;
}

.register-link {
  color: #409eff;
  text-decoration: none;
  margin-left: 4px;
}

.register-link:hover {
  color: #66b1ff;
}

@media screen and (max-width: 768px) {
  .login-container {
    flex-direction: column;
  }

  .login-banner {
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

  .login-content {
    height: 70vh;
  }

  .login-box {
    padding: 20px;
  }
}

.login-form {
  width: 100%;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.login-button {
  width: 100%;
}

:deep(.el-input__wrapper) {
  padding-left: 11px;
}

:deep(.el-input__prefix) {
  font-size: 16px;
}
</style> 