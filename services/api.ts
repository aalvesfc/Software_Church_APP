import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import * as SecureStore from 'expo-secure-store'
import { API_BASE_URL, API_TIMEOUT } from '@/constants/api'

const KEYS = {
  ACCESS: 'access_token',
  REFRESH: 'refresh_token',
} as const

export const tokenStorage = {
  getAccess: () => SecureStore.getItemAsync(KEYS.ACCESS),
  getRefresh: () => SecureStore.getItemAsync(KEYS.REFRESH),
  setAccess: (v: string) => SecureStore.setItemAsync(KEYS.ACCESS, v),
  setRefresh: (v: string) => SecureStore.setItemAsync(KEYS.REFRESH, v),
  clear: async () => {
    await SecureStore.deleteItemAsync(KEYS.ACCESS)
    await SecureStore.deleteItemAsync(KEYS.REFRESH)
  },
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
})

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = await tokenStorage.getAccess()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let isRefreshing = false
let pendingQueue: Array<{
  resolve: (value: string) => void
  reject: (reason: unknown) => void
}> = []

function processPendingQueue(error: unknown, token: string | null) {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error)
    else resolve(token!)
  })
  pendingQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const refreshToken = await tokenStorage.getRefresh()
        if (!refreshToken) throw new Error('No refresh token')

        const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refresh_token: refreshToken,
        })

        await tokenStorage.setAccess(data.access_token)
        await tokenStorage.setRefresh(data.refresh_token)

        processPendingQueue(null, data.access_token)
        originalRequest.headers.Authorization = `Bearer ${data.access_token}`
        return api(originalRequest)
      } catch (refreshError) {
        processPendingQueue(refreshError, null)
        await tokenStorage.clear()
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
