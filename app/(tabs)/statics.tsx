import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <View>
      <Text>This statics screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
