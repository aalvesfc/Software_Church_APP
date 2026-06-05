import { ActivityIndicator, View } from 'react-native'
import { Colors } from '@/constants/colors'

interface LoadingProps {
  size?: 'small' | 'large'
  fullScreen?: boolean
}

export function Loading({ size = 'large', fullScreen }: LoadingProps) {
  if (fullScreen) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background }}>
        <ActivityIndicator size={size} color={Colors.primary} />
      </View>
    )
  }
  return <ActivityIndicator size={size} color={Colors.primary} />
}
