import { useEffect, useState } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNotifStore } from '@/store/notif.store'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Colors } from '@/constants/colors'
import { formatarDataHora } from '@/utils/formatters'

export default function NotificacoesScreen() {
  const { notificacoes, load, marcarLida, marcarTodasLidas, unreadCount } = useNotifStore()

  useEffect(() => {
    load()
  }, [])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        {unreadCount > 0 && (
          <Button label="Marcar todas como lidas" onPress={marcarTodasLidas} variant="ghost" />
        )}

        {notificacoes.length === 0 && (
          <Card>
            <Text style={{ color: Colors.gray600, textAlign: 'center', padding: 8 }}>
              Nenhuma notificação.
            </Text>
          </Card>
        )}

        {notificacoes.map((notif) => (
          <Pressable key={notif.id} onPress={() => !notif.read && marcarLida(notif.id)}>
            <Card style={{ borderLeftWidth: notif.read ? 0 : 3, borderLeftColor: Colors.primary }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: notif.read ? '500' : '700',
                    color: Colors.dark,
                    flex: 1,
                  }}
                >
                  {notif.title}
                </Text>
                {!notif.read && (
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: Colors.primary,
                      marginTop: 4,
                    }}
                  />
                )}
              </View>
              <Text style={{ fontSize: 13, color: Colors.gray600, marginBottom: 6 }}>{notif.body}</Text>
              <Text style={{ fontSize: 11, color: Colors.gray400 }}>
                {formatarDataHora(notif.created_at)}
              </Text>
            </Card>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}
