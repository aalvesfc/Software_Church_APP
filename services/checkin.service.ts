import api from './api'

export interface CheckinPayload {
  event_id: string
  latitude: number
  longitude: number
  method: 'gps' | 'qrcode'
  qr_code?: string
}

export interface CheckinStatus {
  checked_in: boolean
  checked_in_at?: string
  checked_out_at?: string
  event_id: string
}

export interface PresencaEvento {
  member_id: string
  member_name: string
  checked_in_at: string
  checked_out_at?: string
}

export const checkinService = {
  async meuEvento(): Promise<CheckinStatus | null> {
    const { data } = await api.get<CheckinStatus | null>('/checkin/meu-evento')
    return data
  },

  async checkin(payload: CheckinPayload): Promise<CheckinStatus> {
    const { data } = await api.post<CheckinStatus>('/checkin', payload)
    return data
  },

  async checkout(eventId: string): Promise<CheckinStatus> {
    const { data } = await api.post<CheckinStatus>('/checkin/checkout', { event_id: eventId })
    return data
  },

  async presenca(eventId: string): Promise<PresencaEvento[]> {
    const { data } = await api.get<PresencaEvento[]>(`/checkin/presenca/${eventId}`)
    return data
  },
}
