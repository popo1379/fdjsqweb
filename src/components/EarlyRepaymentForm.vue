<template>
  <div class="early-repayment-form">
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
    </div>

    <div class="card">
      <div class="card-title">利率设置</div>
      <div class="input-group">
        <input
          type="number"
          step="0.01"
          v-model="loanRate"
          placeholder="请输入贷款利率"
        />
        <span class="unit">%</span>
      </div>
    </div>

    <div class="card">
      <div class="card-title">贷款年限</div>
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

    <div v-if="prepaymentTypeIndex === 1" class="card">
      <div class="card-title">温馨提示</div>
      <div class="tip-text">
        全额还款无需输入还款金额，系统会自动使用剩余本金作为还款金额
      </div>
    </div>

    <div class="btn-group">
      <button class="btn btn-secondary" @click="handleReset">清空</button>
      <button class="btn btn-primary" @click="handleCalculate" :disabled="!isFormValid">开始计算</button>
    </div>

    <div v-if="showResult && result" class="result-section">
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
                <span>节省利息</span>
                <span class="amount savings">{{ formatMoney(result.method2.savings) }} 元</span>
              </div>
              <div class="result-row">
                <span>新还款期限</span>
                <span class="amount">{{ result.method2.newTerm > 0 ? result.method2.newTerm + ' 个月' : '已结清' }}</span>
              </div>
              <div class="result-row">
                <span>最后还款日</span>
                <span class="amount">{{ result.method2.finalRepaymentDate }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="btn-group">
        <button class="btn btn-secondary" @click="closeResult">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { calculateEarlyRepayment } from '@/utils/earlyRepaymentCalculator'

const loanTypes = ['商业贷款', '公积金贷款', '组合贷款']
const repaymentTypes = ['等额本息', '等额本金']
const prepaymentTypes = ['部分还款', '全额还款']

const loanTypeIndex = ref(0)
const repaymentTypeIndex = ref(0)
const loanAmount = ref('')
const loanRate = ref('')
const loanYears = ref(30)
const firstRepaymentDate = ref('')
const prepaymentDate = ref('')
const prepaymentTypeIndex = ref(0)
const prepaymentAmount = ref('')
const showResult = ref(false)
const result = ref(null)

const isFormValid = computed(() => {
  return loanAmount.value &&
    loanRate.value &&
    firstRepaymentDate.value &&
    prepaymentDate.value &&
    (prepaymentTypeIndex.value === 1 || prepaymentAmount.value)
})

const handleLoanTypeChange = (index) => {
  loanTypeIndex.value = index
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
  loanRate.value = ''
  loanYears.value = 30
  firstRepaymentDate.value = ''
  prepaymentDate.value = ''
  prepaymentTypeIndex.value = 0
  prepaymentAmount.value = ''
  showResult.value = false
  result.value = null
}

const handleCalculate = () => {
  result.value = calculateEarlyRepayment({
    loanType: loanTypes[loanTypeIndex.value],
    repaymentType: repaymentTypes[repaymentTypeIndex.value],
    loanAmount: parseFloat(loanAmount.value) * 10000,
    loanRate: parseFloat(loanRate.value) / 100,
    loanYears: loanYears.value,
    firstRepaymentDate: firstRepaymentDate.value,
    prepaymentDate: prepaymentDate.value,
    prepaymentType: prepaymentTypes[prepaymentTypeIndex.value],
    prepaymentAmount: prepaymentTypeIndex.value === 0 ? parseFloat(prepaymentAmount.value) : 0
  })
  showResult.value = true
}

const closeResult = () => {
  showResult.value = false
}

const formatMoney = (money) => {
  if (!money) return '0.00'
  return money.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>

<style scoped lang="scss">
.early-repayment-form {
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

  .input-group {
    display: flex;
    align-items: center;
    border: 1px solid $border-color;
    border-radius: $border-radius-sm;
    padding: $spacing-sm $spacing-md;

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
      padding: $spacing-sm $spacing-md;
      border: 1px solid $border-color;
      border-radius: $border-radius-sm;
    }

    :deep(.el-input__inner) {
      font-size: $font-size-lg;
    }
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

  .tip-text {
    color: $text-color-secondary;
    font-size: $font-size-sm;
    line-height: 1.6;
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

      &:active {
        opacity: 0.9;
      }

      &:disabled {
        background-color: $border-color;
        cursor: not-allowed;
      }
    }

    &.btn-secondary {
      background-color: #fff;
      color: $text-color;
      border: 1px solid $border-color;
    }
  }

  .result-section {
    margin-top: $spacing-lg;
  }

  .result-summary {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-md;
  }

  .summary-item {
    .label {
      color: $text-color-secondary;
      font-size: $font-size-sm;
      margin-bottom: $spacing-xs;
    }

    .value {
      font-size: $font-size-lg;
      font-weight: 600;

      &.primary {
        color: $primary-color;
      }

      &.warning {
        color: $warning-color;
      }
    }
  }

  .method-cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-md;
  }

  .method-card {
    padding: $spacing-md;
    border-radius: $border-radius-md;
    border: 2px solid $border-color;

    &.method1 {
      border-color: $primary-color;
      background-color: rgba(22, 120, 255, 0.05);
    }

    &.method2 {
      border-color: $success-color;
      background-color: rgba(82, 196, 26, 0.05);
    }

    .method-title {
      font-size: $font-size-base;
      font-weight: 600;
      margin-bottom: $spacing-md;
      color: $text-color;
    }

    .method-content {
      .result-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: $spacing-sm 0;
        font-size: $font-size-sm;

        &:not(:last-child) {
          border-bottom: 1px solid $border-color-light;
        }

        .amount {
          font-weight: 500;

          &.savings {
            color: $success-color;
          }
        }
      }
    }
  }
}
</style>
