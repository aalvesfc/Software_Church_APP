import { useState, useEffect } from 'react'
import * as Location from 'expo-location'

export function useLocation() {
  const [coords, setCoords] = useState<Location.LocationObjectCoords | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null

    async function start() {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        setError('Permissão de GPS negada.')
        return
      }

      subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 5000 },
        (loc) => setCoords(loc.coords)
      )
    }

    start()
    return () => { subscription?.remove() }
  }, [])

  return { coords, error }
}
