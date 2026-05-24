<template>
  <div class="lpr-widget">
    <div class="lpr-header">
      <h3 class="lpr-title">央行{{ currentYearMonth }}LPR基准利率</h3>
    </div>
    <div class="lpr-content">
      <div class="lpr-item">
        <span class="lpr-label">1年期</span>
        <span class="lpr-value">{{ formatRate(rateStore.lprList.oneyearlpr || rateStore.lprList.standardrate) }}%</span>
      </div>
      <div class="lpr-divider"></div>
      <div class="lpr-item">
        <span class="lpr-label">5年期</span>
        <span class="lpr-value primary">{{ formatRate(rateStore.lprList.fiveyearlpr || rateStore.lprList.standardrate) }}%</span>
      </div>
    </div>
    <div class="lpr-footer">
      <span class="lpr-time">数据更新时间：{{ rateStore.lprList.lprTimeStr || rateStore.lprList.year }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRateStore } from '@/stores/rate'

const rateStore = useRateStore()

const currentYearMonth = computed(() => {
  if (rateStore.lprList.year) {
    return rateStore.lprList.year.replace('年', '年').replace('月', '月')
  }
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `${year}年${month}月`
})

const formatRate = (rate) => {
  if (!rate) return '0.00'
  const numRate = typeof rate === 'string' ? parseFloat(rate) : rate
  return numRate.toFixed(2)
}
</script>

<style scoped lang="scss">
.lpr-widget {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: $border-radius-md;
  padding: $spacing-md;
  margin-bottom: $spacing-md;
  box-shadow: $box-shadow;
  color: #fff;
}

.lpr-header {
  margin-bottom: $spacing-md;
}

.lpr-title {
  font-size: $font-size-base;
  font-weight: 600;
  margin: 0;
  color: #fff;
}

.lpr-content {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: $spacing-md;
}

.lpr-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.lpr-label {
  font-size: $font-size-sm;
  opacity: 0.9;
  margin-bottom: $spacing-xs;
}

.lpr-value {
  font-size: 24px;
  font-weight: 700;
  
  &.primary {
    color: #ffd700;
  }
}

.lpr-divider {
  width: 1px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.3);
}

.lpr-footer {
  text-align: center;
  padding-top: $spacing-sm;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.lpr-time {
  font-size: $font-size-xs;
  opacity: 0.8;
}
</style>
