<template>
  <div class="page">
    <div class="header">
      <div class="header-content">
        <div class="header-left">
          <!-- Logo -->
          <div class="logo">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="36" height="36" rx="8" fill="white"/>
              <path d="M6 21V13C6 11.8954 6.89543 11 8 11H28C29.1046 11 30 11.8954 30 13V21" stroke="#1678FF" stroke-width="2" stroke-linecap="round"/>
              <rect x="10" y="18" width="16" height="12" rx="1" fill="#1678FF"/>
              <rect x="13" y="21" width="4" height="4" fill="white"/>
              <path d="M18 13V8" stroke="#1678FF" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <!-- H1标题 -->
          <h1 class="header-title">房屋税费计算器</h1>
        </div>
        <button class="back-btn" @click="goBack">← 返回</button>
      </div>
    </div>
    
    <div class="content">
      <div class="card">
        <div class="card-title">功能开发中...</div>
        <div class="placeholder">敬请期待</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.push('/')
}
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background-color: $bg-color;
}

.header {
  background: linear-gradient(135deg, $primary-color 0%, #4096ff 100%);
  padding: $spacing-md 0;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 $spacing-md;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-lg;
}

.header-left {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-title {
  font-size: $font-size-lg;
  color: #fff;
  margin: 0;
  font-weight: 600;
  line-height: 1.2;
}

.back-btn {
  background: none;
  border: none;
  color: #fff;
  font-size: $font-size-lg;
  cursor: pointer;
  flex-shrink: 0;
}

.content {
  padding: $spacing-md;
}

.card {
  background-color: $bg-color-white;
  border-radius: $border-radius-md;
  padding: $spacing-md;
  text-align: center;
  box-shadow: $box-shadow;
}

.card-title {
  font-size: $font-size-lg;
  color: $text-color;
  margin-bottom: $spacing-md;
  font-weight: 500;
}

.placeholder {
  color: $text-color-secondary;
  padding: $spacing-xl;
}
</style>
