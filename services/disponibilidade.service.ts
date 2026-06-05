import api from './api'

export interface Disponibilidade {
  day_of_week: 0 | 1 | 2 | 3 | 4 | 5 | 6
  available: boolean
  time_start?: string
  time_end?: string
}

export interface Indisponibilidade {
  id: string
  member_id: string
  date: string
  reason?: string
}

export const disponibilidadeService = {
  async buscar(memberId: string): Promise<Disponibilidade[]> {
    const { data } = await api.get<Disponibilidade[]>(`/disponibilidade/${memberId}`)
    return data
  },

  async salvar(memberId: string, payload: Disponibilidade[]): Promise<void> {
    await api.post(`/disponibilidade/${memberId}`, payload)
  },
}

export const indisponibilidadeService = {
  async listar(memberId: string): Promise<Indisponibilidade[]> {
    const { data } = await api.get<Indisponibilidade[]>(`/indisponibilidade/${memberId}`)
    return data
  },

  async criar(memberId: string, date: string, reason?: string): Promise<Indisponibilidade> {
    const { data } = await api.post<Indisponibilidade>(`/indisponibilidade/${memberId}`, {
      date,
      reason,
    })
    return data
  },

  async remover(memberId: string, id: string): Promise<void> {
    await api.delete(`/indisponibilidade/${memberId}/${id}`)
  },
}
