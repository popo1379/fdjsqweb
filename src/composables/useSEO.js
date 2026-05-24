/**
 * SEO 元信息管理工具
 * 用于动态设置页面标题、描述、关键词等
 */

import { ref, computed, watch } from 'vue'

// SEO 数据配置
const seoConfig = {
  default: {
    title: '房贷计算器2026 - 商业贷款/公积金贷款/组合贷款在线计算',
    description: '专业房贷计算器2026，支持商业贷款、公积金贷款、组合贷款在线计算，提供等额本息/等额本金对比，实时LPR利率数据。',
    keywords: '房贷计算器,房贷计算器2026,商业贷款计算器,公积金贷款计算器,组合贷款计算器'
  },
  '/mortgage': {
    title: '房贷计算器2026 - 商业贷款/公积金贷款/组合贷款在线计算',
    description: '专业房贷计算器2026，支持商业贷款、公积金贷款、组合贷款在线计算，提供等额本息/等额本金对比，实时LPR利率数据。',
    keywords: '房贷计算器,房贷计算器2026,商业贷款计算器,公积金贷款计算器,组合贷款计算器,贷款计算,等额本息,等额本金'
  },
  '/mortgage/detail': {
    title: '房贷计算详情页 - 月供明细/还款计划表',
    description: '房贷计算器2026提供详细的月供明细和还款计划表，让您清晰了解每月还款构成。',
    keywords: '月供明细,还款计划表,房贷详情,贷款计算'
  },
  '/early-repayment': {
    title: '提前还款计算器 - 省钱计算与方案对比',
    description: '提前还款计算器2026，帮您计算提前还款能省多少钱，月供不变期限缩短或期限不变月供减少，两种方案对比。',
    keywords: '提前还款计算器,提前还款,房贷提前还款,省钱计算'
  },
  '/house-tax': {
    title: '房屋税费计算器 - 购房税费明细计算',
    description: '房屋税费计算器2026，帮您计算购房所需的契税、印花税、维修基金等各种税费，提供详细的税费明细。',
    keywords: '房屋税费计算器,购房税费,契税,印花税,维修基金'
  },
  '/policy': {
    title: '房贷政策资讯 - 2026最新房贷政策解读',
    description: '房贷计算器2026提供最新的房贷政策资讯、LPR利率变动、购房政策解读等。',
    keywords: '房贷政策,2026房贷政策,LPR利率,购房政策'
  }
}

// 当前页面 SEO 数据
const currentSEO = ref({ ...seoConfig.default })

/**
 * 设置当前页面的 SEO 信息
 * @param {Object} seoData - SEO 数据对象 { title, description, keywords }
 */
export function setSEO(seoData) {
  if (seoData.title) {
    document.title = seoData.title
    updateMeta('og:title', seoData.title, 'property')
    updateMeta('twitter:title', seoData.title)
  }
  
  if (seoData.description) {
    updateMeta('description', seoData.description)
    updateMeta('og:description', seoData.description, 'property')
    updateMeta('twitter:description', seoData.description)
  }
  
  if (seoData.keywords) {
    updateMeta('keywords', seoData.keywords)
  }
  
  currentSEO.value = { ...seoConfig.default, ...seoData }
}

/**
 * 根据路由路径设置 SEO 信息
 * @param {string} path - 路由路径
 */
export function setSEOByPath(path) {
  const seoData = seoConfig[path] || seoConfig.default
  setSEO(seoData)
}

/**
 * 更新 meta 标签内容
 * @param {string} name - meta 标签的 name 或 property 属性值
 * @param {string} content - meta 标签的内容
 * @param {string} type - 属性类型 ('name' 或 'property')，默认为 'name'
 */
function updateMeta(name, content, type = 'name') {
  let meta = document.querySelector(`meta[${type}="${name}"]`)
  
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(type, name)
    document.head.appendChild(meta)
  }
  
  meta.setAttribute('content', content)
}

/**
 * Composable: 页面 SEO 管理
 */
export function useSEO(seoData = null) {
  if (seoData) {
    setSEO(seoData)
  }
  
  return {
    currentSEO: computed(() => currentSEO.value),
    setSEO,
    setSEOByPath
  }
}

export default useSEO
