<template>
  <div class="house-tax-form">
    <div class="card">
      <div class="card-title">房屋基本信息</div>
      <div class="form-item">
        <label>房屋类型</label>
        <div class="radio-group">
          <div
            v-for="(item, index) in houseTypes"
            :key="index"
            class="radio-item"
            :class="{ active: houseTypeIndex === index }"
            @click="handleHouseTypeChange(index)"
          >
            <span class="radio-dot"></span>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">房屋面积</div>
      <div class="input-group">
        <input
          type="number"
          v-model="houseArea"
          placeholder="请输入房屋面积"
        />
        <span class="unit">㎡</span>
      </div>
    </div>

    <div class="card">
      <div class="card-title">房屋单价</div>
      <div class="input-group">
        <input
          type="number"
          v-model="unitPrice"
          placeholder="请输入房屋单价"
        />
        <span class="unit">元/㎡</span>
      </div>
    </div>

    <div class="card">
      <div class="card-title">卖方信息</div>
      <div class="form-item">
        <label>卖方持有时间</label>
        <div class="radio-group">
          <div
            v-for="(item, index) in holdingPeriods"
            :key="index"
            class="radio-item"
            :class="{ active: holdingPeriodIndex === index }"
            @click="handleHoldingPeriodChange(index)"
          >
            <span class="radio-dot"></span>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">买方信息</div>
      <div class="form-item">
        <label>是否为首套房</label>
        <div class="radio-group">
          <div
            v-for="(item, index) in isFirstHouseOptions"
            :key="index"
            class="radio-item"
            :class="{ active: isFirstHouseIndex === index }"
            @click="handleFirstHouseChange(index)"
          >
            <span class="radio-dot"></span>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="btn-group">
      <button class="btn btn-secondary" @click="handleReset">清空</button>
      <button class="btn btn-primary" @click="handleCalculate" :disabled="!isFormValid">开始计算</button>
    </div>

    <div v-if="showResult && result" class="result-section">
      <div class="card">
        <div class="card-title">税费明细</div>
        <div class="tax-list">
          <div v-for="(tax, index) in result.taxes" :key="index" class="tax-item">
            <div class="tax-name">{{ tax.name }}</div>
            <div class="tax-amount">{{ formatMoney(tax.amount) }} 元</div>
          </div>
        </div>
        <div class="total-amount">
          <span>税费总计</span>
          <span class="amount">{{ formatMoney(result.totalTax) }} 元</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">费用汇总</div>
        <div class="summary-item">
          <div class="label">房屋总价</div>
          <div class="value primary">{{ formatMoney(result.housePrice) }} 元</div>
        </div>
        <div class="summary-item">
          <div class="label">税费总额</div>
          <div class="value warning">{{ formatMoney(result.totalTax) }} 元</div>
        </div>
        <div class="summary-item">
          <div class="label">最终总价</div>
          <div class="value success">{{ formatMoney(result.finalPrice) }} 元</div>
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

const houseTypes = ['新房', '二手房']
const holdingPeriods = ['不满2年', '满2年', '满5年']
const isFirstHouseOptions = ['是', '否']

const houseTypeIndex = ref(0)
const houseArea = ref('')
const unitPrice = ref('')
const holdingPeriodIndex = ref(1)
const isFirstHouseIndex = ref(0)
const showResult = ref(false)
const result = ref(null)

const isFormValid = computed(() => {
  return houseArea.value && unitPrice.value
})

const handleHouseTypeChange = (index) => {
  houseTypeIndex.value = index
}

const handleHoldingPeriodChange = (index) => {
  holdingPeriodIndex.value = index
}

const handleFirstHouseChange = (index) => {
  isFirstHouseIndex.value = index
}

const handleReset = () => {
  houseArea.value = ''
  unitPrice.value = ''
  holdingPeriodIndex.value = 1
  isFirstHouseIndex.value = 0
  showResult.value = false
  result.value = null
}

const handleCalculate = () => {
  const housePrice = parseFloat(houseArea.value) * parseFloat(unitPrice.value)
  const taxes = []

  // 契税
  const deedTaxRate = isFirstHouseIndex.value === 0 ? 0.015 : 0.03
  const deedTax = housePrice * deedTaxRate
  taxes.push({ name: '契税', amount: deedTax })

  // 二手房税费
  if (houseTypeIndex.value === 1) {
    if (holdingPeriodIndex.value === 0) {
      // 不满2年：营业税 + 个人所得税
      const businessTax = housePrice * 0.05
      taxes.push({ name: '营业税', amount: businessTax })

      const individualIncomeTax = housePrice * 0.01
      taxes.push({ name: '个人所得税', amount: individualIncomeTax })
    } else if (holdingPeriodIndex.value === 1) {
      // 满2年：只收个人所得税
      const individualIncomeTax = housePrice * 0.01
      taxes.push({ name: '个人所得税', amount: individualIncomeTax })
    }

    // 印花税
    const stampDuty = housePrice * 0.0005
    taxes.push({ name: '印花税', amount: stampDuty })
  }

  const totalTax = taxes.reduce((sum, tax) => sum + tax.amount, 0)

  result.value = {
    housePrice,
    taxes,
    totalTax,
    finalPrice: housePrice + totalTax
  }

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
.house-tax-form {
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

  .form-item {
    margin-bottom: $spacing-md;

    label {
      display: block;
      margin-bottom: $spacing-xs;
      color: $text-color-secondary;
      font-size: $font-size-sm;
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

  .tax-list {
    margin-bottom: $spacing-md;
  }

  .tax-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-sm 0;
    border-bottom: 1px solid $border-color-light;

    &:last-child {
      border-bottom: none;
    }

    .tax-name {
      color: $text-color;
    }

    .tax-amount {
      font-weight: 600;
      color: $primary-color;
    }
  }

  .total-amount {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-md;
    background-color: rgba(22, 120, 255, 0.05);
    border-radius: $border-radius-md;
    font-weight: 600;

    .amount {
      font-size: $font-size-xl;
      color: $primary-color;
    }
  }

  .summary-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-sm 0;

    &:not(:last-child) {
      border-bottom: 1px solid $border-color-light;
    }

    .label {
      color: $text-color-secondary;
    }

    .value {
      font-weight: 600;

      &.primary {
        color: $primary-color;
      }

      &.warning {
        color: $warning-color;
      }

      &.success {
        color: $success-color;
      }
    }
  }
}
</style>
