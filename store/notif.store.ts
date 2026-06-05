import { create } from 'zustand'
import { Notificacao, notificacaoService } from '@/services/notificacao.service'

interface NotifState {
  notificacoes: Notificacao[]
  unreadCount: number
  load: () => Promise<void>
  marcarLida: (id: string) => Promise<void>
  marcarTodasLidas: () => Promise<void>
}

export const useNotifStore = create<NotifState>((set, get) => ({
  notificacoes: [],
  unreadCount: 0,

  load: async () => {
    const notificacoes = await notificacaoService.listar()
    set({
      notificacoes,
      unreadCount: notificacoes.filter((n) => !n.read).length,
    })
  },

  marcarLida: async (id) => {
    await notificacaoService.marcarLida(id)
    set((state) => ({
      notificacoes: state.notificacoes.map((n) => (n.id === id ? { ...n, read: true } : n)),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }))
  },

  marcarTodasLidas: async () => {
    await notificacaoService.marcarTodasLidas()
    set((state) => ({
      notificacoes: state.notificacoes.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }))
  },
}))
