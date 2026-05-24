<template>
  <div class="early-repayment-form">
    <div class="card">
      <div class="card-title">贷款信息</div>
      <div class="field">
        <label class="field-label">贷款类型</label>
        <div class="select-group">
          <button 
            v-for="(type, index) in loanTypes" 
            :key="index"
            :class="['select-btn', { active: loanTypeIndex === index }]"
            @click="loanTypeIndex = index"
          >
            {{ type }}
          </button>
        </div>
      </div>
      <div class="field">
        <label class="field-label">贷款金额</label>
        <div class="input-group">
          <input v-model="loanAmount" type="number" class="input" placeholder="请输入金额">
          <span class="input-suffix">万元</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label">贷款期限</label>
        <div class="input-group">
          <input v-model="loanYears" type="number" class="input" placeholder="请输入年限">
          <span class="input-suffix">年</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label">贷款利率</label>
        <div class="input-group">
          <input v-model="loanRate" type="number" class="input" placeholder="请输入利率">
          <span class="input-suffix">%</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label">还款方式</label>
        <div class="select-group">
          <button 
            v-for="(type, index) in repaymentTypes" 
            :key="index"
            :class="['select-btn', { active: repaymentTypeIndex === index }]"
            @click="repaymentTypeIndex = index"
          >
            {{ type }}
          </button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">还款日期</div>
      <div class="field">
        <label class="field-label">首次还款日期</label>
        <el-date-picker
          v-model="firstRepaymentDate"
          type="month"
          placeholder="选择月份"
          format="YYYY年MM月"
          value-format="YYYY-MM"
          class="date-picker-full"
        />
      </div>
      <div class="field">
        <label class="field-label">提前还款日期</label>
        <el-date-picker
          v-model="prepaymentDate"
          type="month"
          placeholder="选择月份"
          format="YYYY年MM月"
          value-format="YYYY-MM"
          class="date-picker-full"
        />
      </div>
    </div>

    <div class="card">
      <div class="card-title">提前还款</div>
      <div class="field">
        <label class="field-label">还款类型</label>
        <div class="select-group">
          <button 
            v-for="(type, index) in prepaymentTypes" 
            :key="index"
            :class="['select-btn', { active: prepaymentTypeIndex === index }]"
            @click="prepaymentTypeIndex = index"
          >
            {{ type }}
          </button>
        </div>
      </div>
      <div v-if="prepaymentTypeIndex === 0" class="field">
        <label class="field-label">还款金额</label>
        <div class="input-group">
          <input v-model="prepaymentAmount" type="number" class="input" placeholder="请输入金额">
          <span class="input-suffix">万元</span>
        </div>
      </div>
    </div>

    <div class="button-group">
      <button v-if="!showResult" class="btn-calculate" @click="handleCalculate">开始计算</button>
      <button v-if="showResult" class="btn-reset" @click="closeResult">重新计算</button>
    </div>

    <!-- 结果展示部分 -->
    <div v-if="showResult" class="result-section">
      <div class="card">
        <div class="card-title">当前还款状态</div>
        <div class="result-row">
          <span>剩余本金</span>
          <span class="amount">{{ formatMoney(result.remainingPrincipal) }} 元</span>
        </div>
        <div class="result-row">
          <span>已还总额</span>
          <span class="amount">{{ formatMoney(result.paidTotal) }} 元</span>
        </div>
        <div class="result-row">
          <span>已还本金</span>
          <span class="amount">{{ formatMoney(result.paidPrincipal) }} 元</span>
        </div>
        <div class="result-row">
          <span>已还利息</span>
          <span class="amount">{{ formatMoney(result.paidInterest) }} 元</span>
        </div>
        <div class="result-row highlight">
          <span>本次还款额</span>
          <span class="amount highlight">{{ formatMoney(result.currentMonthPayment) }} 元</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">还款方案对比</div>
        <div class="method-cards">
          <div class="method-card method1">
            <div class="method-title">{{ result.method1?.name }}</div>
            <div class="method-content">
              <div class="result-row">
                <span>次月还款额</span>
                <span class="amount">{{ formatMoney(result.method1?.newMonthlyPayment) }} 元</span>
              </div>
              <div class="result-row">
                <span>节省利息</span>
                <span class="amount savings">{{ formatMoney(result.method1?.savings) }} 元</span>
              </div>
              <div class="result-row">
                <span>新还款期限</span>
                <span class="amount">{{ result.method1?.newTerm > 0 ? result.method1.newTerm + ' 个月' : '已结清' }}</span>
              </div>
              <div class="result-row">
                <span>最后还款日</span>
                <span class="amount">{{ result.method1?.finalRepaymentDate }}</span>
              </div>
            </div>
          </div>

          <div class="method-card method2">
            <div class="method-title">{{ result.method2?.name }}</div>
            <div class="method-content">
              <div class="result-row">
                <span>次月还款额</span>
                <span class="amount">{{ formatMoney(result.method2?.newMonthlyPayment) }} 元</span>
              </div>
              <div class="result-row">
                <span>月供减少</span>
                <span class="amount savings">{{ formatMoney(result.method2?.monthlyReduction) }} 元</span>
              </div>
              <div class="result-row">
                <span>节省利息</span>
                <span class="amount savings">{{ formatMoney(result.method2?.savings) }} 元</span>
              </div>
              <div class="result-row">
                <span>最后还款日</span>
                <span class="amount">{{ result.method2?.finalRepaymentDate }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { calculateEarlyRepayment } from '@/utils/earlyRepaymentCalculator'
import { useRateStore } from '@/stores/rate'

const rateStore = useRateStore()

const loanTypes = ['商业贷款', '公积金贷款', '组合贷款']
const repaymentTypes = ['等额本息', '等额本金']
const prepaymentTypes = ['部分还款', '一次性结清']

const loanTypeIndex = ref(0)
const repaymentTypeIndex = ref(0)
const prepaymentTypeIndex = ref(0)
const loanAmount = ref('')
const loanYears = ref('')
const loanRate = ref('')
const firstRepaymentDate = ref('')
const prepaymentDate = ref('')
const prepaymentAmount = ref('')

const showResult = ref(false)
const result = ref(null)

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
  result.value = null
}

const formatMoney = (money) => {
  if (!money) return '0.00'
  const num = typeof money === 'string' ? parseFloat(money) : money
  return num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const initRate = () => {
  if (rateStore.lprList && rateStore.lprList.standardrate) {
    loanRate.value = rateStore.lprList.standardrate
  }
}

onMounted(() => {
  initRate()
})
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
    font-weight: 600;
    color: $text-color-primary;
    margin-bottom: $spacing-md;
  }

  .field {
    margin-bottom: $spacing-md;
    
    &:last-child {
      margin-bottom: 0;
    }
  }

  .field-label {
    display: block;
    font-size: $font-size-sm;
    color: $text-color-secondary;
    margin-bottom: $spacing-xs;
  }

  .input-group {
    display: flex;
    align-items: center;
    border: 1px solid $border-color-light;
    border-radius: $border-radius-sm;
    overflow: hidden;
  }

  .input {
    flex: 1;
    padding: $spacing-sm;
    border: none;
    outline: none;
    font-size: $font-size-base;
  }

  .input-suffix {
    padding: $spacing-sm;
    background-color: $bg-color-light;
    color: $text-color-secondary;
    font-size: $font-size-sm;
  }

  .select-group {
    display: flex;
    gap: $spacing-sm;
  }

  .select-btn {
    flex: 1;
    padding: $spacing-sm;
    border: 1px solid $border-color-light;
    border-radius: $border-radius-sm;
    background-color: $bg-color-white;
    color: $text-color-secondary;
    font-size: $font-size-sm;
    cursor: pointer;
    
    &.active {
      border-color: $primary-color;
      background-color: $primary-color;
      color: white;
    }
  }

  .button-group {
    margin-bottom: $spacing-md;
  }

  .btn-calculate,
  .btn-reset {
    width: 100%;
    padding: $spacing-md;
    background: linear-gradient(135deg, $primary-color 0%, #4096ff 100%);
    color: white;
    border: none;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-reset {
    background: linear-gradient(135deg, $success-color 0%, #73d13d 100%);
  }

  .date-picker-full {
    width: 100%;
  }

  .result-section {
    .result-row {
      display: flex;
      justify-content: space-between;
      padding: $spacing-sm 0;
      border-bottom: 1px solid $border-color-light;
      
      &:last-child {
        border-bottom: none;
      }
      
      &.highlight {
        color: $primary-color;
        font-weight: 600;
      }
    }
    
    .amount {
      font-weight: 600;
      color: $text-color-primary;
      
      &.savings {
        color: $success-color;
      }
      
      &.highlight {
        color: $primary-color;
        font-size: $font-size-xl;
      }
    }
    
    .method-cards {
      display: flex;
      gap: $spacing-md;
    }
    
    .method-card {
      flex: 1;
      padding: $spacing-md;
      border-radius: $border-radius-sm;
      
      &.method1 {
        background-color: rgba(24, 144, 255, 0.1);
      }
      
      &.method2 {
        background-color: rgba(82, 196, 26, 0.1);
      }
    }
    
    .method-title {
      text-align: center;
      font-weight: 600;
      margin-bottom: $spacing-md;
      
      .method1 & {
        color: $primary-color;
      }
      
      .method2 & {
        color: $success-color;
      }
    }
    
    .method-content {
      .result-row {
        font-size: $font-size-sm;
      }
    }
  }
}

:deep(.el-date-picker) {
  width: 100%;
}

:deep(.el-input__wrapper) {
  padding: $spacing-sm;
}
</style>
