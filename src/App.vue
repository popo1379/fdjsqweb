<template>
  <div id="app">
    <div class="app-container">
      <router-view />
    </div>
    <Analytics />
  </div>
</template>

<script setup>
import { Analytics } from '@vercel/analytics/vue';
</script>

<style scoped lang="scss">
.app-container {
  width: 100%;
  min-height: 100vh;
  background-color: $bg-color;
}

@media (max-width: 768px) {
  .app-container {
    max-width: 768px;
    margin: 0 auto;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  }
}
</style>
