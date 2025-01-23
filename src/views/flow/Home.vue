<template>
  <div class="home">
    <header class="header">
      <nav class="nav">
        <div class="logo">
          <img src="@/assets/logo.svg" alt="Flow Design"/>
        </div>
        <div class="nav-links">
          <router-link to="/flow">首页</router-link>
          <router-link to="/flow/features">功能</router-link>
          <router-link to="/flow/pricing">价格</router-link>
          <router-link to="/flow/contact">联系我们</router-link>
        </div>
        <div class="auth-buttons">
          <router-link to="/login2" class="login-btn">登录</router-link>
          <router-link to="/register" class="register-btn">注册</router-link>
          <router-link to="/files" class="register-btn">设计</router-link>
        </div>
      </nav>
    </header>
    <router-view/>
  </div>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  router.push('/flow/default')
  // localStorage.setItem('token', '123456')
  // const token = localStorage.getItem('token')
  // if (token) {
  //   router.push('/files')
  // }
  // console.log('onMounted')
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  z-index: 100;
}

.nav {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo img {
  height: 32px;
}

.logo span {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: #606266;
  text-decoration: none;
  font-size: 1rem;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #409eff;
}

.auth-buttons {
  display: flex;
  gap: 1rem;
}

.login-btn, .register-btn {
  padding: 0.5rem 1.5rem;
  border-radius: 4px;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.login-btn {
  color: #409eff;
  border: 1px solid #409eff;
}

.login-btn:hover {
  background: #ecf5ff;
}

.register-btn {
  background: #409eff;
  color: white;
  border: 1px solid #409eff;
}

.register-btn:hover {
  background: #66b1ff;
  border-color: #66b1ff;
}

/* 为了防止内容被固定头部遮挡 */
.home {
  padding-top: 72px;
}
</style> 