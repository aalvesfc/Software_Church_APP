import { useState } from 'react'
import { Alert, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams } from 'expo-router'
import { useCheckin } from '@/hooks/useCheckin'
import { useLocation } from '@/hooks/useLocation'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useCheckinStore } from '@/store/checkin.store'
import { Colors } from '@/constants/colors'
import { formatarHora } from '@/utils/formatters'

export default function CheckinScreen() {
  const { eventId } = useLocalSearchParams<{ eventId: string }>()
  const { fazerCheckin, fazerCheckout } = useCheckin()
  const { status } = useCheckinStore()
  const { coords, error: locationError } = useLocation()
  const [loading, setLoading] = useState(false)

  async function handleCheckin() {
    if (!eventId) return
    setLoading(true)
    try {
      await fazerCheckin(eventId)
      Alert.alert('✅ Check-in realizado!', 'Sua presença foi registrada.')
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Não foi possível fazer check-in.'
      Alert.alert('Erro', msg)
    } finally {
      setLoading(false)
    }
  }

  async function handleCheckout() {
    if (!eventId) return
    setLoading(true)
    try {
      await fazerCheckout(eventId)
      Alert.alert('✅ Check-out realizado!', 'Até a próxima!')
    } catch {
      Alert.alert('Erro', 'Não foi possível fazer check-out.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <View style={{ padding: 20, gap: 16 }}>
        <Card>
          <Text style={{ fontSize: 13, fontWeight: '600', color: Colors.gray400, marginBottom: 4 }}>GPS</Text>
          {locationError ? (
            <Text style={{ color: Colors.danger }}>{locationError}</Text>
          ) : coords ? (
            <Text style={{ color: Colors.successDark, fontWeight: '600' }}>
              Precisão: {coords.accuracy?.toFixed(0) ?? '?'}m
            </Text>
          ) : (
            <Text style={{ color: Colors.gray400 }}>Obtendo localização...</Text>
          )}
        </Card>

        {status?.checked_in && !status.checked_out_at && (
          <Card>
            <Text style={{ color: Colors.successDark, fontWeight: '600', fontSize: 15 }}>
              Presente desde {formatarHora(status.checked_in_at!)}
            </Text>
          </Card>
        )}

        {!status?.checked_in ? (
          <Button
            label="Fazer Check-in"
            onPress={handleCheckin}
            loading={loading}
            disabled={!coords}
            fullWidth
          />
        ) : !status?.checked_out_at ? (
          <Button
            label="Fazer Check-out"
            onPress={handleCheckout}
            loading={loading}
            variant="outline"
            fullWidth
          />
        ) : (
          <Card>
            <Text style={{ color: Colors.gray600, textAlign: 'center' }}>
              Check-out realizado às {formatarHora(status.checked_out_at)}
            </Text>
          </Card>
        )}
      </View>
    </SafeAreaView>
  )
}
