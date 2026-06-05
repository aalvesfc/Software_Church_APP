import api from './api'

export interface EventoEscalado {
  id: string
  event_id: string
  event_name: string
  event_date: string
  event_time: string
  department: string
  role: string
  status: 'pendente' | 'confirmado' | 'recusado'
  local?: {
    name: string
    latitude: number
    longitude: number
    radius_metros: number
  }
}

export interface MembroEquipe {
  id: string
  name: string
  role: string
  avatar_url?: string
  status: 'confirmado' | 'pendente' | 'recusado'
}

export const escalaService = {
  async meusEventos(): Promise<EventoEscalado[]> {
    const { data } = await api.get<EventoEscalado[]>('/escala/meus-eventos')
    return data
  },

  async minhaEquipe(eventId: string): Promise<MembroEquipe[]> {
    const { data } = await api.get<MembroEquipe[]>(`/escala/${eventId}/minha-equipe`)
    return data
  },
}
