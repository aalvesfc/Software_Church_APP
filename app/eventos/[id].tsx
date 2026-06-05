import { useEffect, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { eventoService, Evento } from '@/services/evento.service'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Loading } from '@/components/ui/Loading'
import { Colors } from '@/constants/colors'
import { formatarDataHora } from '@/utils/formatters'

export default function EventoDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const [evento, setEvento] = useState<Evento | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    eventoService
      .buscar(id)
      .then(setEvento)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loading fullScreen />
  if (!evento) return null

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <Card>
          <Text style={{ fontSize: 22, fontWeight: '700', color: Colors.dark, marginBottom: 8 }}>
            {evento.name}
          </Text>
          <Text style={{ fontSize: 14, color: Colors.gray600, marginBottom: 12 }}>
            {formatarDataHora(evento.date)}
          </Text>
          {evento.location && (
            <Text style={{ fontSize: 14, color: Colors.gray600, marginBottom: 12 }}>
              📍 {evento.location}
            </Text>
          )}
          <Badge
            label={evento.status === 'ativo' ? 'Ativo' : evento.status === 'cancelado' ? 'Cancelado' : 'Encerrado'}
            variant={evento.status === 'ativo' ? 'success' : evento.status === 'cancelado' ? 'danger' : 'neutral'}
          />
          {evento.description && (
            <Text style={{ fontSize: 14, color: Colors.gray600, marginTop: 12, lineHeight: 20 }}>
              {evento.description}
            </Text>
          )}
        </Card>

        {evento.status === 'ativo' && (
          <Button
            label="Fazer Check-in"
            onPress={() => router.push(`/checkin/${evento.id}`)}
            fullWidth
          />
        )}
      </ScrollView>
    </SafeAreaView>
  )
}
