import { Pressable, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { Colors } from '@/constants/colors'
import { useNotifStore } from '@/store/notif.store'

export function NotifBell() {
  const { unreadCount } = useNotifStore()
  const router = useRouter()

  return (
    <Pressable
      onPress={() => router.push('/notificacoes')}
      style={{ position: 'relative', padding: 8 }}
    >
      <Text style={{ fontSize: 22 }}>🔔</Text>
      {unreadCount > 0 && (
        <View
          style={{
            position: 'absolute',
            top: 6,
            right: 4,
            backgroundColor: Colors.danger,
            borderRadius: 99,
            minWidth: 18,
            height: 18,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 4,
          }}
        >
          <Text style={{ fontSize: 10, fontWeight: '700', color: Colors.white }}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </Text>
        </View>
      )}
    </Pressable>
  )
}
