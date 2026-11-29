import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/theme';

// type: 'recommended' (yeşil) | 'avoid' (kırmızı)
export default function DietFoodItem({ text, type }) {
  const isRecommended = type === 'recommended';
  const icon = isRecommended ? 'checkmark-circle' : 'close-circle';
  const color = isRecommended ? colors.accent : colors.danger;

  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={18} color={color} style={styles.icon} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs + 2,
  },
  icon: { marginRight: spacing.sm },
  text: { fontSize: 13.5, color: colors.text, flex: 1, lineHeight: 19 },
});
