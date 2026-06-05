import { useEffect, useState } from 'react'
import { Alert, Linking, Pressable, ScrollView, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { musicaService, Musica } from '@/services/musica.service'
import { Card } from '@/components/ui/Card'
import { Loading } from '@/components/ui/Loading'
import { Colors } from '@/constants/colors'

export default function MusicasScreen() {
  const [musicas, setMusicas] = useState<Musica[]>([])
  const [loading, setLoading] = useState(true)
  const [busca, setBusca] = useState('')

  async function carregar() {
    try {
      const data = await musicaService.listar()
      setMusicas(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { carregar() }, [])

  const filtradas = musicas.filter(
    (m) =>
      m.title.toLowerCase().includes(busca.toLowerCase()) ||
      m.artist.toLowerCase().includes(busca.toLowerCase())
  )

  if (loading) return <Loading fullScreen />

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: Colors.dark, marginBottom: 4 }}>
          Músicas
        </Text>

        <TextInput
          placeholder="Buscar por título ou artista..."
          placeholderTextColor={Colors.gray400}
          value={busca}
          onChangeText={setBusca}
          style={{
            backgroundColor: Colors.white,
            borderRadius: 12,
            borderWidth: 1.5,
            borderColor: Colors.gray200,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 15,
            color: Colors.carbon,
          }}
        />

        {filtradas.length === 0 && (
          <Card>
            <Text style={{ color: Colors.gray600, textAlign: 'center', padding: 8 }}>
              Nenhuma música encontrada.
            </Text>
          </Card>
        )}

        {filtradas.map((musica) => (
          <Card key={musica.id}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: Colors.dark }}>{musica.title}</Text>
            <Text style={{ fontSize: 13, color: Colors.gray600, marginTop: 2, marginBottom: 10 }}>
              {musica.artist}
              {musica.key ? ` • Tom: ${musica.key}` : ''}
              {musica.bpm ? ` • ${musica.bpm} BPM` : ''}
            </Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              {musica.cifra_url && (
                <Pressable onPress={() => Linking.openURL(musica.cifra_url!)}>
                  <Text style={{ fontSize: 13, color: Colors.primary, fontWeight: '600' }}>Cifra</Text>
                </Pressable>
              )}
              {musica.youtube_url && (
                <Pressable onPress={() => Linking.openURL(musica.youtube_url!)}>
                  <Text style={{ fontSize: 13, color: Colors.danger, fontWeight: '600' }}>YouTube</Text>
                </Pressable>
              )}
              {musica.deezer_url && (
                <Pressable onPress={() => Linking.openURL(musica.deezer_url!)}>
                  <Text style={{ fontSize: 13, color: Colors.successDark, fontWeight: '600' }}>Deezer</Text>
                </Pressable>
              )}
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}
