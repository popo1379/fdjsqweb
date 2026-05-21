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
    const db = await getDb()
    if (!db) {
      console.error('数据库实例为空')
      return []
    }
    let query = db.collection('articles').where({ status: 1 }).orderBy('sort', 'asc')
    if (category) {
      query = query.where({ category })
    }
    const res = await query.get()
    return res.data
  } catch (err) {
    console.error('获取文章列表失败:', err)
    return []
  }
}

export const getArticleDetail = async (id) => {
  try {
    const db = await getDb()
    if (!db) {
      console.error('数据库实例为空')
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
