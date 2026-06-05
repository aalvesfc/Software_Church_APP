import { useEffect, useState } from 'react'
import { Alert, ScrollView, Switch, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuthStore } from '@/store/auth.store'
import { disponibilidadeService, Disponibilidade } from '@/services/disponibilidade.service'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Loading } from '@/components/ui/Loading'
import { Colors } from '@/constants/colors'

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

const DEFAULT_DISPONIBILIDADE: Disponibilidade[] = Array.from({ length: 7 }, (_, i) => ({
  day_of_week: i as 0 | 1 | 2 | 3 | 4 | 5 | 6,
  available: false,
}))

export default function DisponibilidadeScreen() {
  const { user } = useAuthStore()
  const [items, setItems] = useState<Disponibilidade[]>(DEFAULT_DISPONIBILIDADE)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user) return
    disponibilidadeService
      .buscar(user.id)
      .then((data) => {
        if (data.length > 0) setItems(data)
      })
      .finally(() => setLoading(false))
  }, [user])

  function toggle(day: number) {
    setItems((prev) =>
      prev.map((item) =>
        item.day_of_week === day ? { ...item, available: !item.available } : item
      )
    )
  }

  async function salvar() {
    if (!user) return
    setSaving(true)
    try {
      await disponibilidadeService.salvar(user.id, items)
      Alert.alert('Salvo!', 'Disponibilidade atualizada.')
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loading fullScreen />

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: Colors.dark, marginBottom: 4 }}>
          Disponibilidade Semanal
        </Text>

        <Card padding={0}>
          {items.map((item, index) => (
            <View
              key={item.day_of_week}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderBottomWidth: index < 6 ? 1 : 0,
                borderBottomColor: Colors.gray100,
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '500', color: Colors.carbon }}>
                {DIAS[item.day_of_week]}
              </Text>
              <Switch
                value={item.available}
                onValueChange={() => toggle(item.day_of_week)}
                trackColor={{ false: Colors.gray200, true: Colors.primaryLight }}
                thumbColor={item.available ? Colors.primary : Colors.gray400}
              />
            </View>
          ))}
        </Card>

        <Button label="Salvar" onPress={salvar} loading={saving} fullWidth />
      </ScrollView>
    </SafeAreaView>
  )
}
