import api from './api'

export interface Musica {
  id: string
  title: string
  artist: string
  key?: string
  bpm?: number
  cifra_url?: string
  youtube_url?: string
  deezer_url?: string
  status: 'ativa' | 'pendente'
}

export interface CreateMusicaPayload {
  title: string
  artist: string
  key?: string
  bpm?: number
  cifra_url?: string
  youtube_url?: string
  deezer_url?: string
}

export const musicaService = {
  async listar(): Promise<Musica[]> {
    const { data } = await api.get<Musica[]>('/musica')
    return data
  },

  async criar(payload: CreateMusicaPayload): Promise<Musica> {
    const { data } = await api.post<Musica>('/musica', payload)
    return data
  },
}
