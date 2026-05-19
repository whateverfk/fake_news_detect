import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Gọi API phân tích tin giả
 * @param {string} content - Nội dung bài báo (bắt buộc)
 * @param {string} title   - Tiêu đề bài báo (tuỳ chọn)
 * @returns {Promise<{ label, confidence, probability_fake, probability_real }>}
 */
export const analyzeNews = async (content, title = '') => {
  const response = await apiClient.post('/api/v1/news/predict', {
    title,
    content,
  })
  return response.data
}

/**
 * Kiểm tra backend có online không
 */
export const checkHealth = async () => {
  const response = await apiClient.get('/')
  return response.data
}

export default apiClient
