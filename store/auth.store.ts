import { create } from 'zustand'
import { authService } from '@/services/auth.service'
import { tokenStorage } from '@/services/api'

interface User {
  id: string
  name: string
  email: string
  role: string
  department?: string
  avatar_url?: string
  church_id: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  loadSession: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email, password) => {
    const data = await authService.login({ email, password })
    set({ user: data.user, isAuthenticated: true })
  },

  logout: async () => {
    await authService.logout()
    set({ user: null, isAuthenticated: false })
  },

  loadSession: async () => {
    try {
      const token = await tokenStorage.getAccess()
      if (!token) {
        set({ isLoading: false })
        return
      }
      const user = await authService.me()
      set({ user, isAuthenticated: true, isLoading: false })
    } catch {
      await tokenStorage.clear()
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },
}))
