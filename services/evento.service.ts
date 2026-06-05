import api from './api'

export interface Evento {
  id: string
  name: string
  date: string
  time: string
  location?: string
  description?: string
  status: 'ativo' | 'cancelado' | 'encerrado'
  department?: string
}

export const eventoService = {
  async listar(): Promise<Evento[]> {
    const { data } = await api.get<Evento[]>('/event')
    return data
  },

  async buscar(id: string): Promise<Evento> {
    const { data } = await api.get<Evento>(`/event/${id}`)
    return data
  },
}
