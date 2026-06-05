import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useAuthStore } from '@/store/auth.store'
import { Loading } from '@/components/ui/Loading'

export default function RootLayout() {
  const { loadSession, isLoading } = useAuthStore()

  useEffect(() => {
    loadSession()
  }, [])

  if (isLoading) return <Loading fullScreen />

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="eventos/[id]" options={{ headerShown: true, title: 'Evento' }} />
        <Stack.Screen name="checkin/[eventId]" options={{ headerShown: true, title: 'Check-in' }} />
        <Stack.Screen name="notificacoes/index" options={{ headerShown: true, title: 'Notificações' }} />
        <Stack.Screen name="indisponibilidade/index" options={{ headerShown: true, title: 'Indisponibilidade' }} />
        <Stack.Screen name="disponibilidade/index" options={{ headerShown: true, title: 'Disponibilidade' }} />
      </Stack>
    </>
  )
}
