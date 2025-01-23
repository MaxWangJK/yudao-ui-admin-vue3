<template>
  <div class="features">
    <div class="features-content">
      <h2>功能特点</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h3>丰富的图形库</h3>
          <p>提供大量预设图形和模板，满足各类图表绘制需求</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔄</div>
          <h3>实时协作</h3>
          <p>支持多人同时编辑，实时同步变更</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💾</div>
          <h3>自动保存</h3>
          <p>自动保存所有更改，永不丢失工作进度</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📱</div>
          <h3>跨平台支持</h3>
          <p>支持桌面和移动设备，随时随地访问</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.features-content {
  max-width: 1200px;
  margin: 0 auto;
}

h2 {
  font-size: 36px;
  font-weight: 600;
  color: #1a1a1a;
  text-align: center;
  margin-bottom: 48px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
}

.feature-card {
  background: #fff;
  padding: 32px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 16px;
}

h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 16px;
}

p {
  color: #666;
  line-height: 1.6;
}
</style> 