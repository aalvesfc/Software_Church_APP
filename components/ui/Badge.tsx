import { Text, View } from 'react-native'
import { Colors } from '@/constants/colors'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'primary' | 'neutral'

const variantStyles: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: Colors.success, text: Colors.successDark },
  warning: { bg: '#FEF3C7', text: Colors.warningDark },
  danger: { bg: '#FCE7E9', text: Colors.dangerDark },
  primary: { bg: Colors.primaryLight, text: Colors.primaryDark },
  neutral: { bg: Colors.gray200, text: Colors.gray600 },
}

interface BadgeProps {
  label: string
  variant?: BadgeVariant
}

export function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const { bg, text } = variantStyles[variant]
  return (
    <View style={{ backgroundColor: bg, borderRadius: 99, paddingVertical: 3, paddingHorizontal: 10, alignSelf: 'flex-start' }}>
      <Text style={{ color: text, fontSize: 12, fontWeight: '600' }}>{label}</Text>
    </View>
  )
}
