import { Image, Text, View } from 'react-native'
import { Colors } from '@/constants/colors'
import { iniciais } from '@/utils/formatters'

interface AvatarProps {
  name: string
  uri?: string
  size?: number
}

export function Avatar({ name, uri, size = 40 }: AvatarProps) {
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    )
  }

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: Colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontSize: size * 0.35, fontWeight: '600', color: Colors.primary }}>
        {iniciais(name)}
      </Text>
    </View>
  )
}
