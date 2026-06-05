import api, { tokenStorage } from './api'

export interface LoginPayload {
  email: string
  password: string
}

export interface AuthResponse {
  access_token: string
  refresh_token: string
  user: {
    id: string
    name: string
    email: string
    role: string
    department?: string
    avatar_url?: string
    church_id: string
  }
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    await tokenStorage.setAccess(data.access_token)
    await tokenStorage.setRefresh(data.refresh_token)
    return data
  },

  async loginWithGoogle(idToken: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/google', { id_token: idToken })
    await tokenStorage.setAccess(data.access_token)
    await tokenStorage.setRefresh(data.refresh_token)
    return data
  },

  async me(): Promise<AuthResponse['user']> {
    const { data } = await api.get<AuthResponse['user']>('/auth/me')
    return data
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } finally {
      await tokenStorage.clear()
    }
  },

  async refreshSession(): Promise<string | null> {
    const refreshToken = await tokenStorage.getRefresh()
    if (!refreshToken) return null

    const { data } = await api.post<{ access_token: string; refresh_token: string }>(
      '/auth/refresh',
      { refresh_token: refreshToken }
    )

    await tokenStorage.setAccess(data.access_token)
    await tokenStorage.setRefresh(data.refresh_token)
    return data.access_token
  },
}
