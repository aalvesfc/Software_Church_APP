import { Alert, Pressable, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useAuthStore } from '@/store/auth.store'
import { Avatar } from '@/components/Avatar'
import { Card } from '@/components/ui/Card'
import { Colors } from '@/constants/colors'

interface MenuItemProps {
  label: string
  emoji: string
  onPress: () => void
  danger?: boolean
}

function MenuItem({ label, emoji, onPress, danger }: MenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        opacity: pressed ? 0.6 : 1,
        borderBottomWidth: 1,
        borderBottomColor: Colors.gray100,
      })}
    >
      <Text style={{ fontSize: 18, marginRight: 12 }}>{emoji}</Text>
      <Text style={{ fontSize: 15, color: danger ? Colors.danger : Colors.carbon, fontWeight: '500', flex: 1 }}>
        {label}
      </Text>
      <Text style={{ color: Colors.gray400 }}>›</Text>
    </Pressable>
  )
}

export default function PerfilScreen() {
  const { user, logout } = useAuthStore()
  const router = useRouter()

  async function handleLogout() {
    Alert.alert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await logout()
        },
      },
    ])
  }

  if (!user) return null

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: Colors.dark }}>Perfil</Text>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Avatar name={user.name} uri={user.avatar_url} size={56} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 17, fontWeight: '700', color: Colors.dark }}>{user.name}</Text>
              <Text style={{ fontSize: 13, color: Colors.gray600 }}>{user.email}</Text>
              {user.department && (
                <Text style={{ fontSize: 12, color: Colors.primary, marginTop: 2, fontWeight: '500' }}>
                  {user.department}
                </Text>
              )}
            </View>
          </View>
        </Card>

        <Card padding={0}>
          <MenuItem emoji="✏️" label="Editar perfil" onPress={() => {}} />
          <MenuItem emoji="📅" label="Disponibilidade semanal" onPress={() => router.push('/disponibilidade')} />
          <MenuItem emoji="🚫" label="Indisponibilidade" onPress={() => router.push('/indisponibilidade')} />
          <MenuItem emoji="🔔" label="Notificações" onPress={() => router.push('/notificacoes')} />
          <MenuItem emoji="🚪" label="Sair" onPress={handleLogout} danger />
        </Card>
      </ScrollView>
    </SafeAreaView>
  )
}
