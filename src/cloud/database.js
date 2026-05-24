import { getDb } from './cloudbase'

export const getRateData = async () => {
  try {
    const db = await getDb()
    if (!db) {
      console.error('数据库实例为空')
      return null
    }
    const res = await db.collection('LPRlist').orderBy('time', 'desc').limit(1).get()
    return res.data[0] || null
  } catch (err) {
    console.error('获取利率数据失败:', err)
    return null
  }
}

export const getPolicyList = async () => {
  try {
    const db = await getDb()
    if (!db) {
      console.error('数据库实例为空')
      return []
    }
    const res = await db.collection('policy_news').orderBy('sort', 'asc').get()
    return res.data
  } catch (err) {
    console.error('获取政策资讯失败:', err)
    return []
  }
}

export const getArticleList = async (category = '') => {
  try {
    let articles = []
    try {
      const response = await fetch('/data/articles.json')
      if (response.ok) {
        const data = await response.json()
        articles = Array.isArray(data) ? data : []
      }
    } catch (e) {
      console.warn('读取本地文章数据失败，尝试云数据库', e)
    }
    
    const db = await getDb()
    if (db && articles.length === 0) {
      let query = db.collection('articles').where({ status: 1 }).orderBy('sort', 'asc')
      if (category) {
        query = query.where({ category })
      }
      const res = await query.get()
      return res.data
    }
    
    if (articles.length > 0) {
      articles = articles.filter(article => article.status === 1)
      if (category) {
        articles = articles.filter(article => article.category === category)
      }
      articles.sort((a, b) => a.sort - b.sort)
    }
    
    return articles
  } catch (err) {
    console.error('获取文章列表失败:', err)
    return []
  }
}

export const getArticleDetail = async (id) => {
  try {
    let article = null
    try {
      const response = await fetch('/data/articles.json')
      if (response.ok) {
        const data = await response.json()
        if (Array.isArray(data)) {
          article = data.find(item => item.id === id)
        }
      }
    } catch (e) {
      console.warn('从本地读取文章详情失败，尝试云数据库', e)
    }
    
    if (article) {
      return article
    }
    
    const db = await getDb()
    if (!db) {
      return null
    }
    const res = await db.collection('articles').doc(id).get()
    return res.data[0] || null
  } catch (err) {
    console.error('获取文章详情失败:', err)
    return null
  }
}

export default {
  getRateData,
  getPolicyList,
  getArticleList,
  getArticleDetail
}
