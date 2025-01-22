<template>
  <div class="home-default">
    <!-- Hero Section -->
    <main class="hero">
      <div class="hero-overlay">
        <img src="@/assets/examples/hero-bg.svg" class="hero-bg" alt="background" />
      </div>
      <div class="hero-content">
        <h1>专业的流程图设计工具</h1>
        <p>简单易用的在线流程图绘制工具，帮助您快速创建流程图、思维导图、UML图等</p>
        <router-link to="/files" class="btn btn-large">立即开始</router-link>
      </div>
    </main>

    <!-- Examples Section -->
    <section class="examples">
      <div class="examples-content">
        <h2>流程图案例展示</h2>
        <p class="section-desc">适用于各种场景的流程图模板，帮助您快速开始</p>

        <div class="example-grid">
          <div class="example-card">
            <div class="example-image">
              <img src="@/assets/examples/business-process.svg" alt="业务流程图" />
              <div class="example-overlay">
                <router-link to="/flow-edit" class="btn-try">立即尝试</router-link>
              </div>
            </div>
            <h3>业务流程图</h3>
            <p>清晰展示业务流程，优化工作效率</p>
          </div>

          <div class="example-card">
            <div class="example-image">
              <img src="@/assets/examples/mind-map.svg" alt="思维导图" />
              <div class="example-overlay">
                <router-link to="/flow-edit" class="btn-try">立即尝试</router-link>
              </div>
            </div>
            <h3>思维导图</h3>
            <p>梳理思路结构，激发创意灵感</p>
          </div>

          <div class="example-card">
            <div class="example-image">
              <img src="@/assets/examples/uml.svg" alt="UML图" />
              <div class="example-overlay">
                <router-link to="/flow-edit" class="btn-try">立即尝试</router-link>
              </div>
            </div>
            <h3>UML类图</h3>
            <p>规范软件设计，提升开发效率</p>
          </div>

          <div class="example-card">
            <div class="example-image">
              <img src="@/assets/examples/org-chart.svg" alt="组织架构图" />
              <div class="example-overlay">
                <router-link to="/flow-edit" class="btn-try">立即尝试</router-link>
              </div>
            </div>
            <h3>组织架构图</h3>
            <p>直观展示组织结构，明确职责分工</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-default {
  display: flex;
  flex-direction: column;
  background: #fff;
  width: 100%;
}

.hero {
  margin-top: 64px;
  min-height: 600px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 移除背景图片相关样式 */
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.hero h1 {
  font-size: 56px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 24px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.hero p {
  font-size: 22px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 40px;
  line-height: 1.6;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.btn-large {
  padding: 16px 48px;
  font-size: 18px;
  background: #409eff;
  color: #fff;
  border: 2px solid transparent;
}

.btn-large:hover {
  background: transparent;
  border-color: #fff;
  transform: translateY(-2px);
}

.examples {
  padding: 80px 24px;
  background: #fff;
  width: 100%;
}

.examples-content {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.examples h2 {
  font-size: 36px;
  font-weight: 600;
  color: #1a1a1a;
  text-align: center;
  margin-bottom: 16px;
}

.section-desc {
  text-align: center;
  color: #666;
  font-size: 18px;
  margin-bottom: 48px;
}

.example-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
}

.example-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.example-card:hover {
  transform: translateY(-4px);
}

.example-image {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}

.example-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.example-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.example-card:hover .example-overlay {
  opacity: 1;
}

.example-card:hover .example-image img {
  transform: scale(1.05);
}

.btn-try {
  padding: 8px 24px;
  background: #409eff;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.3s;
}

.btn-try:hover {
  background: #66b1ff;
}

.example-card h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 16px;
}

.example-card p {
  font-size: 14px;
  color: #666;
  margin: 0 16px 16px;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .example-grid {
    grid-template-columns: 1fr;
  }

  .examples {
    padding: 40px 16px;
  }

  .hero {
    min-height: 500px;
  }

  .hero h1 {
    font-size: 40px;
  }

  .hero p {
    font-size: 18px;
  }
}

.hero-bg {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  object-fit: cover;
}
</style>
