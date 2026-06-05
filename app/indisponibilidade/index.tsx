import { useEffect, useState } from 'react'
import { Alert, Pressable, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuthStore } from '@/store/auth.store'
import { indisponibilidadeService, Indisponibilidade } from '@/services/disponibilidade.service'
import { Card } from '@/components/ui/Card'
import { Loading } from '@/components/ui/Loading'
import { Colors } from '@/constants/colors'
import { formatarData } from '@/utils/formatters'

export default function IndisponibilidadeScreen() {
  const { user } = useAuthStore()
  const [items, setItems] = useState<Indisponibilidade[]>([])
  const [loading, setLoading] = useState(true)

  async function carregar() {
    if (!user) return
    try {
      const data = await indisponibilidadeService.listar(user.id)
      setItems(data)
    } finally {
      setLoading(false)
    }
  }

  async function remover(id: string) {
    if (!user) return
    Alert.alert('Remover', 'Remover esta indisponibilidade?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          await indisponibilidadeService.remover(user.id, id)
          setItems((prev) => prev.filter((i) => i.id !== id))
        },
      },
    ])
  }

  useEffect(() => { carregar() }, [user])

  if (loading) return <Loading fullScreen />

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: Colors.dark, marginBottom: 4 }}>
          Indisponibilidade
        </Text>

        {items.length === 0 && (
          <Card>
            <Text style={{ color: Colors.gray600, textAlign: 'center', padding: 8 }}>
              Nenhuma indisponibilidade registrada.
            </Text>
          </Card>
        )}

        {items.map((item) => (
          <Card key={item.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ fontSize: 15, fontWeight: '600', color: Colors.dark }}>
                  {formatarData(item.date)}
                </Text>
                {item.reason && (
                  <Text style={{ fontSize: 13, color: Colors.gray600, marginTop: 2 }}>{item.reason}</Text>
                )}
              </View>
              <Pressable onPress={() => remover(item.id)}>
                <Text style={{ fontSize: 20, color: Colors.danger }}>✕</Text>
              </Pressable>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}
