import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme/theme';

export default function BulletItem({ text, color }) {
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color || colors.primary }]} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.xs + 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: spacing.sm,
  },
  text: {
    color: colors.text,
    fontSize: 13.5,
    flex: 1,
    lineHeight: 19,
  },
});
