import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import LabResultRow from '../components/LabResultRow';
import { colors, spacing, radius, shadow } from '../theme/theme';
import { patient } from '../data/patientData';

export default function LabResultsScreen() {
  const { labResults, doctorComment, onlinePrescription } = patient;
  const [filter, setFilter] = useState('all'); // 'all' | 'abnormal'

  const bloodItems = labResults?.bloodTest?.items || [];
  const urineItems = labResults?.urineTest?.items || [];

  const filteredBlood =
    filter === 'all' ? bloodItems : bloodItems.filter((i) => i.status !== 'normal');
  const filteredUrine =
    filter === 'all' ? urineItems : urineItems.filter((i) => i.status !== 'normal');

  const abnormalCount =
    bloodItems.filter((i) => i.status !== 'normal').length +
    urineItems.filter((i) => i.status !== 'normal').length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>Tahlil Sonuçları</Text>

        {/* YENİ: Hızlı Filtreleme Sekmeleri */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
            onPress={() => setFilter('all')}
          >
            <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
              Tüm Değerler ({bloodItems.length + urineItems.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterTab, filter === 'abnormal' && styles.filterTabActive]}
            onPress={() => setFilter('abnormal')}
          >
            <View style={styles.abnormalTabRow}>
              <View style={styles.redDot} />
              <Text style={[styles.filterText, filter === 'abnormal' && styles.filterTextActive]}>
                Referans Dışı ({abnormalCount})
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Doktor Yorumu (En üstte hemen göze çarpsın) */}
        {doctorComment && (
          <Card style={styles.commentCard}>
            <SectionTitle icon="chatbubble-ellipses-outline" title="Doktorunuzun Değerlendirmesi" />
            <View style={styles.doctorRow}>
              <View style={styles.doctorIconWrap}>
                <Ionicons name="person-outline" size={16} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.doctorName}>{doctorComment.doctor}</Text>
                <Text style={styles.doctorDate}>{doctorComment.date}</Text>
              </View>
            </View>
            <Text style={styles.commentText}>{doctorComment.text}</Text>
          </Card>
        )}

        {/* Kan Tahlili */}
        {filteredBlood.length > 0 && (
          <Card>
            <SectionTitle icon="water-outline" title="Kan Tahlili (Biyokimya & Hemogram)" />
            <View style={styles.metaRow}>
              <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
              <Text style={styles.metaText}>{labResults.bloodTest.date}</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>{labResults.bloodTest.lab}</Text>
            </View>
            {filteredBlood.map((item, i) => (
              <LabResultRow
                key={i}
                name={item.name}
                value={item.value}
                unit={item.unit}
                range={item.range}
                status={item.status}
              />
            ))}
          </Card>
        )}

        {/* İdrar Tahlili */}
        {filteredUrine.length > 0 && (
          <Card>
            <SectionTitle icon="flask-outline" title="İdrar Tahlili" />
            <View style={styles.metaRow}>
              <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
              <Text style={styles.metaText}>{labResults.urineTest.date}</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>{labResults.urineTest.lab}</Text>
            </View>
            {filteredUrine.map((item, i) => (
              <LabResultRow
                key={i}
                name={item.name}
                value={item.value}
                unit={item.unit}
                range={item.range}
                status={item.status}
              />
            ))}
          </Card>
        )}

        {/* Online Reçete */}
        {onlinePrescription && (
          <Card style={styles.prescriptionCard}>
            <View style={styles.prescriptionHeader}>
              <View style={styles.prescriptionTitleRow}>
                <Ionicons name="document-text-outline" size={20} color="#fff" />
                <Text style={styles.prescriptionTitle}>Online e-Reçete</Text>
              </View>
              <View style={styles.statusPill}>
                <Ionicons name="checkmark-circle" size={13} color={colors.accent} />
                <Text style={styles.statusPillText}>{onlinePrescription.status}</Text>
              </View>
            </View>

            {/* YENİ: Eczane e-Reçete Kodu Kutusu */}
            {onlinePrescription.code && (
              <View style={styles.rxCodeBox}>
                <Text style={styles.rxCodeLabel}>E-REÇETE KODU:</Text>
                <Text style={styles.rxCodeValue}>{onlinePrescription.code}</Text>
              </View>
            )}

            <Text style={styles.prescriptionBasedOn}>{onlinePrescription.basedOn}</Text>

            {onlinePrescription.items.map((item, i) => (
              <View key={i} style={styles.prescriptionItemRow}>
                <View style={styles.prescriptionDot} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.prescriptionItemName}>{item.name}</Text>
                  <Text style={styles.prescriptionItemInstruction}>{item.instruction}</Text>
                </View>
              </View>
            ))}

            <View style={styles.noVisitBanner}>
              <Ionicons name="home-outline" size={16} color="#fff" />
              <Text style={styles.noVisitText}>{onlinePrescription.note}</Text>
            </View>

            <View style={styles.prescriptionFooter}>
              <Text style={styles.prescriptionFooterText}>
                {onlinePrescription.doctor} • {onlinePrescription.date}
              </Text>
            </View>
          </Card>
        )}

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md },
  headerTitle: { fontSize: 24, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },

  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: radius.sm + 2,
    padding: 4,
    marginBottom: spacing.md,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: radius.sm - 2,
  },
  filterTabActive: {
    backgroundColor: colors.card,
    ...shadow,
  },
  abnormalTabRow: { flexDirection: 'row', alignItems: 'center' },
  redDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.danger, marginRight: 6 },
  filterText: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted },
  filterTextActive: { color: colors.text, fontWeight: '700' },

  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm, flexWrap: 'wrap' },
  metaText: { fontSize: 11.5, color: colors.textMuted, marginLeft: 4 },
  metaDot: { fontSize: 11.5, color: colors.textMuted, marginHorizontal: 6 },

  commentCard: { borderLeftWidth: 4, borderLeftColor: colors.primary },
  doctorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  doctorIconWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  doctorName: { fontSize: 13.5, fontWeight: '700', color: colors.text },
  doctorDate: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  commentText: { fontSize: 13, color: colors.text, lineHeight: 20 },

  prescriptionCard: { backgroundColor: colors.primaryDark, padding: 0, overflow: 'hidden' },
  prescriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  prescriptionTitleRow: { flexDirection: 'row', alignItems: 'center' },
  prescriptionTitle: { color: '#fff', fontWeight: '700', fontSize: 16, marginLeft: 8 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  statusPillText: { fontSize: 11, color: colors.accent, fontWeight: '700', marginLeft: 4 },

  rxCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 4,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  rxCodeLabel: { color: '#C9D6F5', fontSize: 11, fontWeight: '700' },
  rxCodeValue: { color: '#fff', fontSize: 15, fontWeight: '800', letterSpacing: 1 },

  prescriptionBasedOn: {
    color: '#EAF0FE',
    fontSize: 11.5,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    fontStyle: 'italic',
  },

  prescriptionItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.sm,
  },
  prescriptionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 6,
    marginRight: spacing.sm,
  },
  prescriptionItemName: { fontSize: 13.5, fontWeight: '700', color: colors.text },
  prescriptionItemInstruction: { fontSize: 12, color: colors.textMuted, marginTop: 1 },

  noVisitBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    marginHorizontal: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  noVisitText: { color: '#EAF0FE', fontSize: 11.5, marginLeft: spacing.sm, flex: 1, lineHeight: 16 },

  prescriptionFooter: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  prescriptionFooterText: { color: '#C9D6F5', fontSize: 11, fontWeight: '600' },
});