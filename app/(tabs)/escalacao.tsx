import { useEffect, useState } from 'react'
import { RefreshControl, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { escalaService, EventoEscalado } from '@/services/escala.service'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Loading } from '@/components/ui/Loading'
import { Colors } from '@/constants/colors'
import { formatarData } from '@/utils/formatters'

const statusVariant: Record<EventoEscalado['status'], 'success' | 'warning' | 'danger'> = {
  confirmado: 'success',
  pendente: 'warning',
  recusado: 'danger',
}

const statusLabel: Record<EventoEscalado['status'], string> = {
  confirmado: 'Confirmado',
  pendente: 'Pendente',
  recusado: 'Recusado',
}

export default function EscalacaoScreen() {
  const [escalas, setEscalas] = useState<EventoEscalado[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  async function carregar() {
    try {
      const data = await escalaService.meusEventos()
      setEscalas(data)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { carregar() }, [])

  if (loading) return <Loading fullScreen />

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); carregar() }} tintColor={Colors.primary} />}
        contentContainerStyle={{ padding: 20, gap: 12 }}
      >
        <Text style={{ fontSize: 22, fontWeight: '700', color: Colors.dark, marginBottom: 4 }}>
          Minhas Escalas
        </Text>

        {escalas.length === 0 && (
          <Card>
            <Text style={{ color: Colors.gray600, textAlign: 'center', padding: 8 }}>
              Nenhuma escala encontrada.
            </Text>
          </Card>
        )}

        {escalas.map((escala) => (
          <Card key={escala.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 13, color: Colors.primary, fontWeight: '600' }}>
                {formatarData(escala.event_date)} • {escala.event_time}
              </Text>
              <Badge label={statusLabel[escala.status]} variant={statusVariant[escala.status]} />
            </View>
            <Text style={{ fontSize: 16, fontWeight: '700', color: Colors.dark, marginBottom: 6 }}>
              {escala.event_name}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Badge label={escala.department} variant="primary" />
              <Badge label={escala.role} variant="neutral" />
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}
