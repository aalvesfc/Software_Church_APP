import { useEffect, useState } from 'react'
import { FlatList, RefreshControl, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuthStore } from '@/store/auth.store'
import { escalaService, EventoEscalado } from '@/services/escala.service'
import { eventoService, Evento } from '@/services/evento.service'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Loading } from '@/components/ui/Loading'
import { NotifBell } from '@/components/NotifBell'
import { Colors } from '@/constants/colors'
import { formatarData, formatarHora, saudacao } from '@/utils/formatters'

export default function DashboardScreen() {
  const { user } = useAuthStore()
  const [escalas, setEscalas] = useState<EventoEscalado[]>([])
  const [eventos, setEventos] = useState<Evento[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  async function carregar() {
    try {
      const [e, ev] = await Promise.all([escalaService.meusEventos(), eventoService.listar()])
      setEscalas(e)
      setEventos(ev)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { carregar() }, [])

  const proximaEscala = escalas[0]

  if (loading) return <Loading fullScreen />

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); carregar() }} tintColor={Colors.primary} />}
        contentContainerStyle={{ padding: 20, gap: 20 }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: Colors.dark }}>
            {saudacao(user?.name?.split(' ')[0] ?? '')}
          </Text>
          <NotifBell />
        </View>

        {proximaEscala && (
          <Card>
            <Text style={{ fontSize: 12, fontWeight: '600', color: Colors.gray400, marginBottom: 8, letterSpacing: 0.5 }}>
              PRÓXIMA ESCALA
            </Text>
            <Text style={{ fontSize: 18, fontWeight: '700', color: Colors.dark, marginBottom: 4 }}>
              {proximaEscala.event_name}
            </Text>
            <Text style={{ fontSize: 14, color: Colors.gray600, marginBottom: 12 }}>
              {formatarData(proximaEscala.event_date)} • {proximaEscala.event_time}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Badge label={proximaEscala.department} variant="primary" />
              <Badge label={proximaEscala.role} variant="neutral" />
            </View>
          </Card>
        )}

        {eventos.length > 0 && (
          <View>
            <Text style={{ fontSize: 16, fontWeight: '700', color: Colors.dark, marginBottom: 12 }}>
              Próximos Eventos
            </Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={eventos.slice(0, 10)}
              keyExtractor={(item) => item.id}
              ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
              renderItem={({ item }) => (
                <Card style={{ width: 180 }} padding={14}>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: Colors.primary, marginBottom: 4 }}>
                    {formatarData(item.date)}
                  </Text>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: Colors.dark, marginBottom: 8 }} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Badge
                    label={item.status === 'ativo' ? 'Ativo' : item.status === 'cancelado' ? 'Cancelado' : 'Encerrado'}
                    variant={item.status === 'ativo' ? 'success' : item.status === 'cancelado' ? 'danger' : 'neutral'}
                  />
                </Card>
              )}
            />
          </View>
        )}

        {escalas.length === 0 && (
          <Card>
            <Text style={{ color: Colors.gray600, textAlign: 'center', padding: 8 }}>
              Nenhuma escala agendada.
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}
