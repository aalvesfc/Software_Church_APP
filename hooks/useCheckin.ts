import * as Location from 'expo-location'
import { checkinService } from '@/services/checkin.service'
import { useCheckinStore } from '@/store/checkin.store'

export function useCheckin() {
  const { setStatus } = useCheckinStore()

  async function fazerCheckin(eventId: string) {
    const { status } = await Location.requestForegroundPermissionsAsync()
    if (status !== 'granted') throw new Error('Permissão de GPS negada.')

    const loc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    })

    const result = await checkinService.checkin({
      event_id: eventId,
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
      method: 'gps',
    })

    setStatus(result)
    return result
  }

  async function fazerCheckout(eventId: string) {
    const result = await checkinService.checkout(eventId)
    setStatus(result)
    return result
  }

  return { fazerCheckin, fazerCheckout }
}
