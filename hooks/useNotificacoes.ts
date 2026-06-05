import { useEffect } from 'react'
import { useNotifStore } from '@/store/notif.store'

export function useNotificacoes() {
  const store = useNotifStore()

  useEffect(() => {
    store.load()
  }, [])

  return store
}
