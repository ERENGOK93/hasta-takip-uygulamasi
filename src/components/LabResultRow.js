import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/theme';

// status: 'normal' | 'high' | 'low'
const STATUS_MAP = {
  normal: { icon: 'checkmark-circle', color: colors.accent, label: 'Normal' },
  high: { icon: 'arrow-up-circle', color: colors.danger, label: 'Yüksek' },
  low: { icon: 'arrow-down-circle', color: colors.warning, label: 'Düşük' },
};

export default function LabResultRow({ name, value, unit, range, status }) {
  const meta = STATUS_MAP[status] || STATUS_MAP.normal;

  return (
    <View style={styles.row}>
      <Ionicons name={meta.icon} size={20} color={meta.color} style={styles.icon} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.range}>Referans Aralığı: {range}</Text>
      </View>
      <View style={styles.valueWrap}>
        <Text style={[styles.value, { color: meta.color }]}>
          {value}
          {unit ? ` ${unit}` : ''}
        </Text>
        <Text style={[styles.statusLabel, { color: meta.color }]}>{meta.label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  icon: { marginRight: spacing.sm },
  name: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  range: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  valueWrap: { alignItems: 'flex-end', marginLeft: spacing.sm },
  value: { fontSize: 14, fontWeight: '700' },
  statusLabel: { fontSize: 10.5, fontWeight: '600', marginTop: 1 },
});
