<template>
  <div class="early-repayment-page">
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
          <h1 class="header-title">提前还款计算器</h1>
        </div>
        <button class="back-btn" @click="goBack">← 返回</button>
      </div>
    </div>

    <div class="content">
      <div class="card">
        <div class="card-title">贷款类型</div>
        <div class="radio-group">
          <div
            v-for="(item, index) in loanTypes"
            :key="index"
            class="radio-item"
            :class="{ active: loanTypeIndex === index }"
            @click="handleLoanTypeChange(index)"
          >
            <span class="radio-dot"></span>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">还款方式</div>
        <div class="radio-group">
          <div
            v-for="(item, index) in repaymentTypes"
            :key="index"
            class="radio-item"
            :class="{ active: repaymentTypeIndex === index }"
            @click="handleRepaymentTypeChange(index)"
          >
            <span class="radio-dot"></span>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">贷款信息</div>
        <div class="input-group">
          <input
            type="number"
            v-model="loanAmount"
            placeholder="请输入贷款金额"
          />
          <span class="unit">万</span>
        </div>

        <div class="input-group">
          <input
            type="number"
            v-model="loanRate"
            placeholder="请输入贷款利率"
          />
          <span class="unit">%</span>
        </div>

        <div class="year-section">
          <div class="card-title" style="margin-bottom: 12px;">贷款年限</div>
          <div class="year-quick">
            <div
              v-for="y in [10, 20, 30]"
              :key="y"
              class="year-btn"
              :class="{ active: loanYears === y }"
              @click="setLoanYears(y)"
            >
              {{ y }}年
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            v-model="loanYears"
            class="year-slider"
          />
          <div class="year-display">{{ loanYears }}年 ({{ loanYears * 12 }}期)</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">还款时间</div>
        <div class="form-item">
          <label>首期还款时间</label>
          <el-date-picker
            v-model="firstRepaymentDate"
            type="month"
            placeholder="选择月份"
            format="YYYY-MM"
            value-format="YYYY-MM"
            class="date-picker-full"
          />
        </div>
        <div class="form-item">
          <label>提前还款时间</label>
          <el-date-picker
            v-model="prepaymentDate"
            type="month"
            placeholder="选择月份"
            format="YYYY-MM"
            value-format="YYYY-MM"
            class="date-picker-full"
          />
        </div>
      </div>

      <div class="card">
        <div class="card-title">提前还款方式</div>
        <div class="radio-group">
          <div
            v-for="(item, index) in prepaymentTypes"
            :key="index"
            class="radio-item"
            :class="{ active: prepaymentTypeIndex === index }"
            @click="handlePrepaymentTypeChange(index)"
          >
            <span class="radio-dot"></span>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>

      <div v-if="prepaymentTypeIndex === 0" class="card">
        <div class="card-title">提前还款金额</div>
        <div class="input-group">
          <input
            type="number"
            v-model="prepaymentAmount"
            placeholder="请输入提前还款金额"
          />
          <span class="unit">元</span>
        </div>
      </div>

      <div v-if="prepaymentTypeIndex === 1" class="tip-card">
        <span>💡</span>
        <span>温馨提示：全额还款无需输入还款金额，系统会自动使用剩余本金作为还款金额</span>
      </div>

      <div class="btn-group">
        <button class="btn btn-secondary" @click="handleReset">清空</button>
        <button class="btn btn-primary" @click="handleCalculate" :disabled="!isFormValid">开始计算</button>
      </div>
    </div>

    <div v-if="showResult && result" class="result-overlay" @click.self="closeResult">
      <div class="result-page">
        <div class="header">
          <button class="back-btn" @click="closeResult">← 返回</button>
          <span class="title">计算结果</span>
        </div>

        <div class="content">
          <div class="card">
            <div class="card-title">还款概览</div>
            <div class="result-summary">
              <div class="summary-item">
                <div class="label">贷款剩余本金</div>
                <div class="value primary">{{ formatMoney(result.remainingPrincipal) }} 元</div>
              </div>
              <div class="summary-item">
                <div class="label">当月需还款</div>
                <div class="value">{{ formatMoney(result.currentMonthPayment) }} 元</div>
              </div>
              <div class="summary-item">
                <div class="label">已还利息</div>
                <div class="value warning">{{ formatMoney(result.paidInterest) }} 元</div>
              </div>
              <div class="summary-item">
                <div class="label">已还本金</div>
                <div class="value">{{ formatMoney(result.paidPrincipal) }} 元</div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-title">还款方案对比</div>
            <div class="method-cards">
              <div class="method-card method1">
                <div class="method-title">{{ result.method1.name }}</div>
                <div class="method-content">
                  <div class="result-row">
                    <span>次月还款额</span>
                    <span class="amount">{{ formatMoney(result.method1.newMonthlyPayment) }} 元</span>
                  </div>
                  <div class="result-row">
                    <span>节省利息</span>
                    <span class="amount savings">{{ formatMoney(result.method1.savings) }} 元</span>
                  </div>
                  <div class="result-row">
                    <span>新还款期限</span>
                    <span class="amount">{{ result.method1.newTerm > 0 ? result.method1.newTerm + ' 个月' : '已结清' }}</span>
                  </div>
                  <div class="result-row">
                    <span>最后还款日</span>
                    <span class="amount">{{ result.method1.finalRepaymentDate }}</span>
                  </div>
                </div>
              </div>

              <div class="method-card method2">
                <div class="method-title">{{ result.method2.name }}</div>
                <div class="method-content">
                  <div class="result-row">
                    <span>次月还款额</span>
                    <span class="amount">{{ formatMoney(result.method2.newMonthlyPayment) }} 元</span>
                  </div>
                  <div class="result-row">
                    <span>月供减少额</span>
                    <span class="amount savings">{{ formatMoney(result.method2.monthlyReduction) }} 元</span>
                  </div>
                  <div class="result-row">
                    <span>节省利息</span>
                    <span class="amount savings">{{ formatMoney(result.method2.savings) }} 元</span>
                  </div>
                  <div class="result-row">
                    <span>最后还款日</span>
                    <span class="amount">{{ result.method2.finalRepaymentDate }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="card info-card">
            <div class="card-title">贷款类型提示</div>
            <div class="info-text">
              当前计算基于{{ loanTypeIndex === 0 ? '商业贷款' : '公积金贷款' }}（{{ repaymentTypeIndex === 0 ? '等额本息' : '等额本金' }}）
            </div>
          </div>

          <div class="card notice-card">
            <div class="notice-title">计算结果说明</div>
            <div class="notice-content">
              <p>1. "月供不变，期限缩短"：保持每月还款额不变，但减少还款月数</p>
              <p>2. "期限不变，月供减少"：保持还款期限不变，但降低每月还款额</p>
              <p>3. 节省利息 = 原还款计划利息 - 提前还款后利息</p>
              <p>4. 所有计算结果仅供参考，具体以银行实际计算结果为准</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRateStore } from '@/stores/rate'
import { calculateEarlyRepayment } from '@/utils/earlyRepaymentCalculator'
import { formatMoney } from '@/utils/format'

const router = useRouter()
const rateStore = useRateStore()

const loanTypes = ['商业贷款', '公积金贷款']
const repaymentTypes = ['等额本息', '等额本金']
const prepaymentTypes = ['部分还款', '全额还款']

const loanTypeIndex = ref(0)
const repaymentTypeIndex = ref(0)
const prepaymentTypeIndex = ref(0)

const loanAmount = ref('')
const loanYears = ref(30)
const loanRate = ref('')
const firstRepaymentDate = ref('')
const prepaymentDate = ref('')
const prepaymentAmount = ref('')

const showResult = ref(false)
const result = ref(null)

const isFormValid = computed(() => {
  const basicValid = loanAmount.value && loanYears.value && loanRate.value &&
                    firstRepaymentDate.value && prepaymentDate.value
  let amountValid = true
  if (prepaymentTypeIndex.value === 0) {
    amountValid = prepaymentAmount.value && parseFloat(prepaymentAmount.value) > 0
  }
  return basicValid && amountValid
})

const handleLoanTypeChange = (index) => {
  loanTypeIndex.value = index
  if (index === 0) {
    loanRate.value = rateStore.lprList.standardrate || ''
  } else {
    loanRate.value = rateStore.lprList.gjjrate || ''
  }
}

const handleRepaymentTypeChange = (index) => {
  repaymentTypeIndex.value = index
}

const handlePrepaymentTypeChange = (index) => {
  prepaymentTypeIndex.value = index
}

const setLoanYears = (years) => {
  loanYears.value = years
}

const handleReset = () => {
  loanAmount.value = ''
  loanYears.value = 30
  firstRepaymentDate.value = ''
  prepaymentDate.value = ''
  prepaymentAmount.value = ''
  prepaymentTypeIndex.value = 0
  repaymentTypeIndex.value = 0
  loanTypeIndex.value = 0
  loanRate.value = rateStore.lprList.standardrate || ''
  showResult.value = false
  result.value = null
}

const handleCalculate = () => {
  const formData = {
    loanAmount: loanAmount.value,
    loanYears: loanYears.value,
    loanRate: loanRate.value,
    repaymentType: repaymentTypeIndex.value === 0 ? 'equal' : 'principal',
    prepaymentType: prepaymentTypeIndex.value === 0 ? 'partial' : 'full',
    prepaymentAmount: prepaymentAmount.value,
    firstRepaymentDate: firstRepaymentDate.value,
    prepaymentDate: prepaymentDate.value
  }

  const calcResult = calculateEarlyRepayment(formData)

  if (calcResult.success) {
    result.value = calcResult.data
    showResult.value = true
  } else {
    alert(calcResult.error)
  }
}

const closeResult = () => {
  showResult.value = false
}

const goBack = () => {
  router.push('/')
}

const initRate = () => {
  if (rateStore.lprList && rateStore.lprList.standardrate) {
    loanRate.value = rateStore.lprList.standardrate
  }
}

initRate()
</script>

<style scoped lang="scss">
.early-repayment-page {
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
  margin-bottom: $spacing-md;
  box-shadow: $box-shadow;
}

.card-title {
  font-size: $font-size-base;
  color: $text-color;
  margin-bottom: $spacing-md;
  font-weight: 500;
  border-left: 3px solid $primary-color;
  padding-left: $spacing-sm;
}

.input-group {
  display: flex;
  align-items: center;
  border: 1px solid $border-color;
  border-radius: $border-radius-sm;
  padding: $spacing-sm $spacing-md;
  margin-bottom: $spacing-md;

  input {
    flex: 1;
    border: none;
    outline: none;
    font-size: $font-size-lg;
  }

  .unit {
    color: $text-color-secondary;
  }
}

.radio-group {
  display: flex;
  gap: $spacing-md;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  cursor: pointer;
  color: $text-color-secondary;

  .radio-dot {
    width: 16px;
    height: 16px;
    border: 2px solid $border-color;
    border-radius: 50%;
  }

  &.active {
    color: $primary-color;

    .radio-dot {
      border-color: $primary-color;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        width: 8px;
        height: 8px;
        background-color: $primary-color;
        border-radius: 50%;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }
  }
}

.year-section {
  margin-top: $spacing-sm;
}

.year-quick {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}

.year-btn {
  flex: 1;
  padding: $spacing-sm;
  text-align: center;
  border: 1px solid $border-color;
  border-radius: $border-radius-sm;
  cursor: pointer;
  color: $text-color-secondary;

  &.active {
    border-color: $primary-color;
    color: $primary-color;
    background-color: rgba(22, 120, 255, 0.05);
  }
}

.year-slider {
  width: 100%;
  margin-bottom: $spacing-sm;
}

.year-display {
  text-align: center;
  color: $text-color-secondary;
  font-size: $font-size-sm;
}

.form-item {
  margin-bottom: $spacing-md;

  label {
    display: block;
    font-size: $font-size-sm;
    color: $text-color-secondary;
    margin-bottom: $spacing-xs;
  }
}

.date-picker-full {
  width: 100%;

  :deep(.el-input__wrapper) {
    padding: 8px 12px;
  }

  :deep(.el-input__inner) {
    font-size: $font-size-base;
  }
}

.date-input {
  width: 100%;
  padding: $spacing-sm $spacing-md;
  border: 1px solid $border-color;
  border-radius: $border-radius-sm;
  font-size: $font-size-base;
}

.tip-card {
  background-color: #e6f7ff;
  border-radius: $border-radius-md;
  padding: $spacing-md;
  margin-bottom: $spacing-md;
  font-size: $font-size-sm;
  color: #0066cc;
  border-left: 4px solid #0066cc;
  display: flex;
  gap: $spacing-sm;
}

.btn-group {
  display: flex;
  gap: $spacing-md;
  margin-top: $spacing-lg;
}

.btn {
  flex: 1;
  padding: $spacing-md;
  border: none;
  border-radius: $border-radius-md;
  font-size: $font-size-lg;
  cursor: pointer;
  transition: all 0.3s;

  &.btn-primary {
    background-color: $primary-color;
    color: #fff;

    &:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    &:active:not(:disabled) {
      opacity: 0.9;
    }
  }

  &.btn-secondary {
    background-color: #fff;
    color: $text-color;
    border: 1px solid $border-color;
  }
}

.result-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  overflow-y: auto;
}

.result-page {
  min-height: 100vh;
  background-color: $bg-color;
}

.result-summary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-md;
}

.summary-item {
  text-align: center;
  padding: $spacing-sm;
  background-color: rgba(22, 120, 255, 0.03);
  border-radius: $border-radius-sm;
}

.summary-item .label {
  color: $text-color-secondary;
  font-size: $font-size-sm;
  margin-bottom: $spacing-xs;
}

.summary-item .value {
  font-size: $font-size-lg;
  font-weight: 500;
  color: $text-color;

  &.primary {
    color: $primary-color;
    font-size: 20px;
  }

  &.warning {
    color: $error-color;
  }
}

.method-cards {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.method-card {
  background-color: #fff;
  border-radius: $border-radius-md;
  overflow: hidden;
  box-shadow: $box-shadow;

  &.method1 {
    border-top: 4px solid $primary-color;
  }

  &.method2 {
    border-top: 4px solid #4CAF50;
  }
}

.method-title {
  font-weight: bold;
  font-size: $font-size-base;
  text-align: center;
  padding: $spacing-md;
  background-color: rgba(22, 120, 255, 0.03);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background-color: $primary-color;
    border-radius: 2px;
  }

  .method2 & {
    background-color: rgba(76, 175, 80, 0.03);

    &::after {
      background-color: #4CAF50;
    }
  }
}

.method-content {
  padding: $spacing-md;
}

.result-row {
  display: flex;
  justify-content: space-between;
  padding: $spacing-sm 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: $font-size-sm;

  &:last-child {
    border-bottom: none;
  }

  .amount {
    font-weight: bold;
    color: $text-color;
  }

  .savings {
    color: #4CAF50;
  }
}

.info-card {
  background: linear-gradient(135deg, rgba(22, 120, 255, 0.05) 0%, rgba(76, 175, 80, 0.05) 100%);
}

.info-text {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  text-align: center;
  padding: $spacing-sm;
}

.notice-card {
  background-color: #fff;
}

.notice-title {
  font-weight: bold;
  font-size: $font-size-base;
  text-align: center;
  padding-bottom: $spacing-md;
  margin-bottom: $spacing-md;
  border-bottom: 1px solid $border-color;
}

.notice-content {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  line-height: 1.8;

  p {
    margin-bottom: $spacing-sm;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

@media (max-width: 768px) {
  .result-summary {
    grid-template-columns: repeat(2, 1fr);
  }

  .summary-item .value {
    font-size: $font-size-base;

    &.primary {
      font-size: 18px;
    }
  }
}
</style>
