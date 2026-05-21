<template>
  <div class="article-content">
    <div class="article-header" @click="toggleExpand">
      <div class="header-title">
        <span class="icon">📰</span>
        <span class="title">房贷资讯</span>
      </div>
      <span class="expand-icon" :class="{ expanded: isExpanded }">▼</span>
    </div>

    <div class="article-body" :class="{ expanded: isExpanded }">
      <div class="category-tabs">
        <div
          v-for="cat in categories"
          :key="cat.key"
          class="category-tab"
          :class="{ active: activeCategory === cat.key }"
          @click.stop="handleCategoryChange(cat.key)"
        >
          {{ cat.label }}
        </div>
      </div>

      <div class="article-list">
        <div
          v-for="article in articles"
          :key="article._id"
          class="article-item"
          :class="{ active: selectedArticle?._id === article._id }"
          @click.stop="handleArticleClick(article)"
        >
          <h3 class="article-title">{{ article.title }}</h3>
          <p class="article-summary">{{ article.summary }}</p>
          <span class="read-more">阅读全文 →</span>
        </div>
      </div>

      <div v-if="selectedArticle" class="article-detail">
        <div class="detail-header">
          <h2>{{ selectedArticle.title }}</h2>
          <span class="close-btn" @click.stop="selectedArticle = null">×</span>
        </div>
        <div class="detail-content" v-html="selectedArticle.content"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getArticleList } from '@/cloud/database'

const isExpanded = ref(false)
const activeCategory = ref('')
const articles = ref([])
const selectedArticle = ref(null)

const categories = [
  { key: '', label: '全部' },
  { key: 'policy', label: '房贷政策' },
  { key: 'guide', label: '购房攻略' },
  { key: 'knowledge', label: '贷款知识' }
]

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

const handleCategoryChange = (category) => {
  activeCategory.value = category
  loadArticles(category)
}

const handleArticleClick = (article) => {
  selectedArticle.value = selectedArticle.value?._id === article._id ? null : article
}

const loadArticles = async (category = '') => {
  const data = await getArticleList(category)
  articles.value = data
}

onMounted(() => {
  loadArticles()
})
</script>

<style scoped lang="scss">
.article-content {
  background-color: $bg-color-white;
  border-radius: $border-radius-md;
  box-shadow: $box-shadow;
  overflow: hidden;
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-md;
  cursor: pointer;
  border-bottom: 1px solid $border-color;

  .header-title {
    display: flex;
    align-items: center;
    gap: $spacing-sm;

    .icon {
      font-size: 18px;
    }

    .title {
      font-size: $font-size-base;
      font-weight: 500;
      color: $text-color;
    }
  }

  .expand-icon {
    font-size: $font-size-sm;
    color: $text-color-secondary;
    transition: transform 0.3s;
    transform: rotate(0deg);

    &.expanded {
      transform: rotate(180deg);
    }
  }
}

.article-body {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;

  &.expanded {
    max-height: 1000px;
  }
}

.category-tabs {
  display: flex;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-md 0;
  border-bottom: 1px solid $border-color;
  padding-bottom: $spacing-md;
  flex-wrap: wrap;
}

.category-tab {
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;
  color: $text-color-secondary;
  cursor: pointer;
  transition: all 0.3s;
  background-color: $bg-color;

  &.active {
    background-color: $primary-color;
    color: #fff;
  }
}

.article-list {
  padding: $spacing-md;
}

.article-item {
  padding: $spacing-md;
  border-radius: $border-radius-sm;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: $spacing-md;
  border: 1px solid transparent;

  &:hover, &.active {
    background-color: rgba(22, 120, 255, 0.05);
    border-color: rgba(22, 120, 255, 0.2);
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.article-title {
  font-size: $font-size-base;
  font-weight: 500;
  color: $text-color;
  margin-bottom: $spacing-sm;
  line-height: 1.4;
}

.article-summary {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  line-height: 1.5;
  margin-bottom: $spacing-sm;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.read-more {
  font-size: $font-size-xs;
  color: $primary-color;
}

.article-detail {
  margin-top: $spacing-md;
  padding-top: $spacing-md;
  border-top: 1px dashed $border-color;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: $spacing-md;

  h2 {
    font-size: $font-size-lg;
    font-weight: 600;
    color: $text-color;
    flex: 1;
    line-height: 1.4;
  }

  .close-btn {
    font-size: 24px;
    color: $text-color-light;
    cursor: pointer;
    padding: 0 $spacing-sm;
  }
}

.detail-content {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  line-height: 1.8;

  img {
    max-width: 100%;
    height: auto;
    border-radius: $border-radius-sm;
    margin: $spacing-sm 0;
  }

  p {
    margin-bottom: $spacing-md;
  }

  h3, h4 {
    color: $text-color;
    font-weight: 500;
    margin: $spacing-lg 0 $spacing-md;
  }

  ul, ol {
    padding-left: $spacing-lg;
    margin-bottom: $spacing-md;
  }

  li {
    margin-bottom: $spacing-sm;
  }
}

@media (min-width: 769px) {
  .article-content {
    position: sticky;
    top: $spacing-md;

    .article-header {
      display: none;
    }

    .article-body {
      max-height: none;
      overflow: visible;
    }

    .article-list {
      max-height: calc(100vh - 200px);
      overflow-y: auto;
    }
  }
}
</style>