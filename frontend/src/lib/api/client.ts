import axios from 'axios'

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  config.headers['Accept-Language'] = 'id'
  return config
})

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      const refreshed = await fetch('/api/auth/refresh', { method: 'POST' })
      if (refreshed.ok) {
        const data = await refreshed.json()
        localStorage.setItem('access_token', data.accessToken)
        error.config.headers.Authorization = `Bearer ${data.accessToken}`
        return axios(error.config)
      }
    }
    return Promise.reject(error)
  }
)
