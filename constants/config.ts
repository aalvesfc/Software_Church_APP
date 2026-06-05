export const CACHE_TTL = {
  eventos: 60 * 1000,
  escalas: 2 * 60 * 1000,
  musicas: 10 * 60 * 1000,
} as const

export const CHECKIN_RADIUS_METROS = 150

export const PUSH_NOTIFICATION_TYPES = {
  ESCALADO: 1,
  CONFIRMOU: 2,
  RECUSOU: 3,
  SUBSTITUICAO: 4,
  CONFLITO_ESCALA: 5,
  NOVO_CADASTRO: 6,
  NOVA_MUSICA: 7,
} as const
