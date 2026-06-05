import { useState } from 'react'
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native'
import { useAuthStore } from '@/store/auth.store'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Colors } from '@/constants/colors'

export default function LoginScreen() {
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    if (!email.trim() || !password) {
      Alert.alert('Atenção', 'Preencha email e senha.')
      return
    }
    setLoading(true)
    try {
      await login(email.trim().toLowerCase(), password)
    } catch (e: unknown) {
      const axiosError = e as { response?: { status: number; data?: { message?: string } }; message?: string }
      const status = axiosError?.response?.status
      const serverMsg = axiosError?.response?.data?.message
      const networkMsg = axiosError?.message

      let msg = 'Erro desconhecido.'
      if (!status) msg = `Sem conexão com o servidor.\n\n${networkMsg ?? ''}`
      else if (status === 401) msg = 'Email ou senha incorretos.'
      else if (status === 404) msg = 'Usuário não encontrado.'
      else msg = `Erro ${status}: ${serverMsg ?? networkMsg ?? ''}`

      Alert.alert('Erro no login', msg)
    } finally {
      setLoading(false)
    }
  }

  function handleGoogle() {
    Alert.alert(
      'Google Sign-In',
      'Disponível no build de produção (EAS Build). Para testar agora, use email e senha.',
      [{ text: 'OK' }]
    )
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: Colors.background }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ marginBottom: 40 }}>
          <Text style={{ fontSize: 28, fontWeight: '700', color: Colors.dark, marginBottom: 6 }}>
            Bem-vindo 👋
          </Text>
          <Text style={{ fontSize: 15, color: Colors.gray600 }}>
            Entre com sua conta Hug Software
          </Text>
        </View>

        <View style={{ gap: 16 }}>
          <Input
            label="Email"
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />
          <Input
            label="Senha"
            placeholder="••••••••"
            secureTextEntry
            secureToggle
            value={password}
            onChangeText={setPassword}
          />
          <Button label="Entrar" onPress={handleLogin} loading={loading} fullWidth />

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: Colors.gray200 }} />
            <Text style={{ fontSize: 12, color: Colors.gray400 }}>ou</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: Colors.gray200 }} />
          </View>

          <Pressable
            onPress={handleGoogle}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              backgroundColor: Colors.white,
              borderRadius: 12,
              borderWidth: 1.5,
              borderColor: Colors.gray200,
              paddingVertical: 14,
              opacity: pressed ? 0.6 : 1,
            })}
          >
            <Text style={{ fontSize: 20 }}>G</Text>
            <Text style={{ fontSize: 15, fontWeight: '600', color: Colors.carbon }}>
              Continuar com Google
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
