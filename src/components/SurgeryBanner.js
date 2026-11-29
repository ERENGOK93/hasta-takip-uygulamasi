import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme/theme';

export default function SurgeryBanner({ surgery, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          <Ionicons name="cut" size={20} color="#fff" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Yaklaşan Ameliyatınız Var</Text>
          <Text style={styles.name}>{surgery.name}</Text>
        </View>
      </View>

      <View style={styles.dateRow}>
        <Ionicons name="calendar-outline" size={15} color="#fff" />
        <Text style={styles.dateText}>
          {surgery.date} — Saat {surgery.time}
        </Text>
      </View>

      <View style={styles.ctaRow}>
        <Text style={styles.ctaText}>Ameliyat Hazırlık Bilgilerini Gör</Text>
        <Ionicons name="arrow-forward-circle" size={20} color="#fff" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.danger,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  label: { color: 'rgba(255,255,255,0.85)', fontSize: 11.5, fontWeight: '600' },
  name: { color: '#fff', fontSize: 15.5, fontWeight: '700', marginTop: 1 },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: radius.sm,
    paddingVertical: 8,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.sm,
  },
  dateText: { color: '#fff', fontSize: 12.5, fontWeight: '600', marginLeft: 6 },
  ctaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ctaText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});
