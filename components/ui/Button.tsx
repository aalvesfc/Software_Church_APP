import { ActivityIndicator, Pressable, Text } from 'react-native'
import { Colors } from '@/constants/colors'

interface ButtonProps {
  label: string
  onPress: () => void
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
}

const styles = {
  primary: {
    container: { backgroundColor: Colors.primary, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 24 },
    text: { color: Colors.white, fontWeight: '600' as const, fontSize: 15, textAlign: 'center' as const },
  },
  outline: {
    container: { backgroundColor: 'transparent', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 24, borderWidth: 1.5, borderColor: Colors.primary },
    text: { color: Colors.primary, fontWeight: '600' as const, fontSize: 15, textAlign: 'center' as const },
  },
  ghost: {
    container: { backgroundColor: 'transparent', paddingVertical: 10, paddingHorizontal: 16 },
    text: { color: Colors.primary, fontWeight: '500' as const, fontSize: 15, textAlign: 'center' as const },
  },
  danger: {
    container: { backgroundColor: Colors.danger, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 24 },
    text: { color: Colors.white, fontWeight: '600' as const, fontSize: 15, textAlign: 'center' as const },
  },
}

export function Button({ label, onPress, variant = 'primary', loading, disabled, fullWidth }: ButtonProps) {
  const s = styles[variant]
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        s.container,
        fullWidth && { width: '100%' },
        (disabled || loading) && { opacity: 0.5 },
        pressed && { opacity: 0.75 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? Colors.primary : Colors.white} />
      ) : (
        <Text style={s.text}>{label}</Text>
      )}
    </Pressable>
  )
}
