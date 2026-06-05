import Constants from 'expo-constants'

const extra = Constants.expoConfig?.extra as Record<string, string> | undefined

export const API_BASE_URL =
  extra?.API_BASE_URL ?? process.env.EXPO_PUBLIC_API_URL ?? 'http://2.24.72.135:3000/api'

export const API_TIMEOUT = 10_000
