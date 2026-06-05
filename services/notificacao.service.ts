import api from './api'

export interface Notificacao {
  id: string
  type: number
  title: string
  body: string
  read: boolean
  created_at: string
  data?: Record<string, unknown>
}

export const notificacaoService = {
  async listar(): Promise<Notificacao[]> {
    const { data } = await api.get<Notificacao[]>('/notificacao')
    return data
  },

  async naoLidas(): Promise<Notificacao[]> {
    const { data } = await api.get<Notificacao[]>('/notificacao/nao-lidas')
    return data
  },

  async marcarLida(id: string): Promise<void> {
    await api.put(`/notificacao/${id}/lida`)
  },

  async marcarTodasLidas(): Promise<void> {
    await api.put('/notificacao/marcar-todas-lidas')
  },
}
