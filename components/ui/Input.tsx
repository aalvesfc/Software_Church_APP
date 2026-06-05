import { useState } from 'react'
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native'
import { Colors } from '@/constants/colors'

interface InputProps extends TextInputProps {
  label?: string
  error?: string
  secureToggle?: boolean
}

export function Input({ label, error, secureToggle, secureTextEntry, style, ...props }: InputProps) {
  const [secure, setSecure] = useState(secureTextEntry ?? false)

  return (
    <View style={{ gap: 6 }}>
      {label && (
        <Text style={{ fontSize: 13, fontWeight: '500', color: Colors.gray600 }}>{label}</Text>
      )}
      <View style={{ position: 'relative' }}>
        <TextInput
          {...props}
          secureTextEntry={secure}
          placeholderTextColor={Colors.gray400}
          style={[
            {
              backgroundColor: Colors.white,
              borderRadius: 12,
              borderWidth: 1.5,
              borderColor: error ? Colors.danger : Colors.gray200,
              paddingVertical: 13,
              paddingHorizontal: 16,
              paddingRight: secureToggle ? 48 : 16,
              fontSize: 15,
              color: Colors.carbon,
            },
            style,
          ]}
        />
        {secureToggle && (
          <Pressable
            onPress={() => setSecure((v) => !v)}
            style={{ position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' }}
          >
            <Text style={{ fontSize: 12, color: Colors.gray400 }}>{secure ? 'Mostrar' : 'Ocultar'}</Text>
          </Pressable>
        )}
      </View>
      {error && <Text style={{ fontSize: 12, color: Colors.danger }}>{error}</Text>}
    </View>
  )
}
