import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import DietFoodItem from '../components/DietFoodItem';
import { colors, spacing, radius, shadow } from '../theme/theme';
import { patient } from '../data/patientData';

export default function HealthScreen() {
  // Üst Sekme: 'act' (Aldığı-Çıkardığı) | 'care' (Evde Bakım) | 'diet' (Nötropenik Diyet)
  const [activeTab, setActiveTab] = useState('act');

  // AÇT (Aldığı - Çıkardığı) State'leri
  const [logs, setLogs] = useState(patient.intakeOutput.initialLogs);
  const [customTitle, setCustomTitle] = useState('');
  const [customPortion, setCustomPortion] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [customCategory, setCustomCategory] = useState('intake'); // 'intake' | 'output'

  // Evde Bakım Açılır/Kapanır Detay ve Video State'i
  const [expandedCareId, setExpandedCareId] = useState('stoma');

  // Toplam Aldığı ve Çıkardığı Hesaplaması
  const totalIntake = logs
    .filter((l) => l.category === 'intake')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalOutput = logs
    .filter((l) => l.category === 'output')
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIntake - totalOutput;

  const getCurrentTime = () => {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  };

  // Porsiyon Butonuna Basınca Hızlı Ekleme
  const addPresetLog = (preset, category) => {
    const newEntry = {
      id: String(Date.now()),
      category,
      title: preset.label,
      portion: preset.portion,
      amount: preset.amount,
      time: getCurrentTime(),
    };
    setLogs([newEntry, ...logs]);
  };

  // Manuel Porsiyon Veri Girişi
  const addCustomLog = () => {
    const numericAmount = parseInt(customAmount, 10);
    if (!customTitle.trim() || !numericAmount || numericAmount <= 0) {
      Alert.alert('Eksik Bilgi', 'Lütfen besin/sıvı adını ve miktarını (ml) girin.');
      return;
    }
    const newEntry = {
      id: String(Date.now()),
      category: customCategory,
      title: customTitle.trim(),
      portion: customPortion.trim() || '1 Porsiyon',
      amount: numericAmount,
      time: getCurrentTime(),
    };
    setLogs([newEntry, ...logs]);
    setCustomTitle('');
    setCustomPortion('');
    setCustomAmount('');
  };

  const removeLog = (id) => {
    setLogs(logs.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>Takip & Evde Bakım</Text>

        {/* 3'lü Sekme Menüsü */}
        <View style={styles.topTabs}>
          <TouchableOpacity
            style={[styles.topTabBtn, activeTab === 'act' && styles.topTabBtnActive]}
            onPress={() => setActiveTab('act')}
          >
            <Ionicons
              name="water-outline"
              size={15}
              color={activeTab === 'act' ? '#fff' : colors.textMuted}
            />
            <Text style={[styles.topTabText, activeTab === 'act' && styles.topTabTextActive]}>
              Aldığı-Çıkardığı
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.topTabBtn, activeTab === 'care' && styles.topTabBtnActive]}
            onPress={() => setActiveTab('care')}
          >
            <Ionicons
              name="bandage-outline"
              size={15}
              color={activeTab === 'care' ? '#fff' : colors.textMuted}
            />
            <Text style={[styles.topTabText, activeTab === 'care' && styles.topTabTextActive]}>
              Evde Bakım
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.topTabBtn, activeTab === 'diet' && styles.topTabBtnActive]}
            onPress={() => setActiveTab('diet')}
          >
            <Ionicons
              name="nutrition-outline"
              size={15}
              color={activeTab === 'diet' ? '#fff' : colors.textMuted}
            />
            <Text style={[styles.topTabText, activeTab === 'diet' && styles.topTabTextActive]}>
              Beslenme
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= 1. SEKME: ALDIĞI - ÇIKARDIĞI TAKİBİ (AÇT) ================= */}
        {activeTab === 'act' && (
          <>
            {/* Günlük Özet Kartı */}
            <Card style={styles.summaryCard}>
              <Text style={styles.summaryHeader}>Günlük Sıvı ve Besin Dengesi (AÇT)</Text>
              <View style={styles.summaryRow}>
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Toplam Aldığı</Text>
                  <Text style={[styles.summaryVal, { color: '#60A5FA' }]}>+{totalIntake} ml</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Toplam Çıkardığı</Text>
                  <Text style={[styles.summaryVal, { color: '#F87171' }]}>-{totalOutput} ml</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Net Denge</Text>
                  <Text style={[styles.summaryVal, { color: '#34D399' }]}>
                    {balance >= 0 ? `+${balance}` : balance} ml
                  </Text>
                </View>
              </View>
              <Text style={styles.summaryNote}>
                Kemoterapi ilaçlarının böbreklere zarar vermemesi için aldığınız ve çıkardığınız
                porsiyonları düzenli kaydedin.
              </Text>
            </Card>

            {/* Hızlı Porsiyon Ekleme: ALDIĞI */}
            <Card>
              <SectionTitle icon="add-circle-outline" title="Aldığı Ekle (Porsiyon Seçin)" />
              <Text style={styles.presetSub}>
                Tükettiğiniz porsiyona dokunarak anında tabloya ekleyin:
              </Text>
              <View style={styles.presetGrid}>
                {patient.intakeOutput.intakePresets.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.intakePresetBtn}
                    onPress={() => addPresetLog(item, 'intake')}
                    activeOpacity={0.75}
                  >
                    <View style={styles.presetTopRow}>
                      <Ionicons name="cafe-outline" size={16} color={colors.primary} />
                      <Text style={styles.intakeAmountTag}>+{item.amount} ml</Text>
                    </View>
                    <Text style={styles.presetLabel}>{item.label}</Text>
                    <Text style={styles.presetPortion}>{item.portion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Card>

            {/* Hızlı Porsiyon Ekleme: ÇIKARDIĞI */}
            <Card>
              <SectionTitle icon="remove-circle-outline" title="Çıkardığı Ekle (İdrar / Stoma / Kusma)" />
              <Text style={styles.presetSub}>
                Çıkardığınız miktarı porsiyon/ölçüm olarak seçin:
              </Text>
              <View style={styles.presetGrid}>
                {patient.intakeOutput.outputPresets.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.outputPresetBtn}
                    onPress={() => addPresetLog(item, 'output')}
                    activeOpacity={0.75}
                  >
                    <View style={styles.presetTopRow}>
                      <Ionicons name="water-outline" size={16} color={colors.danger} />
                      <Text style={styles.outputAmountTag}>-{item.amount} ml</Text>
                    </View>
                    <Text style={styles.presetLabel}>{item.label}</Text>
                    <Text style={styles.presetPortion}>{item.portion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Card>

            {/* Manuel Veri Giriş Formu */}
            <Card>
              <SectionTitle icon="create-outline" title="Özel Porsiyon / Miktar Girişi" />
              <View style={styles.typeSwitchRow}>
                <TouchableOpacity
                  style={[
                    styles.typeSwitchBtn,
                    customCategory === 'intake' && styles.typeSwitchIntakeActive,
                  ]}
                  onPress={() => setCustomCategory('intake')}
                >
                  <Text
                    style={[
                      styles.typeSwitchText,
                      customCategory === 'intake' && { color: '#fff' },
                    ]}
                  >
                    + Aldığı (Besin / Sıvı)
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeSwitchBtn,
                    customCategory === 'output' && styles.typeSwitchOutputActive,
                  ]}
                  onPress={() => setCustomCategory('output')}
                >
                  <Text
                    style={[
                      styles.typeSwitchText,
                      customCategory === 'output' && { color: '#fff' },
                    ]}
                  >
                    - Çıkardığı (İdrar / Stoma)
                  </Text>
                </TouchableOpacity>
              </View>

              <TextInput
                style={styles.input}
                placeholder="Ne alındı / çıkarıldı? (Örn: Ihlamur, Komposto, İdrar)"
                placeholderTextColor={colors.textMuted}
                value={customTitle}
                onChangeText={setCustomTitle}
              />
              <View style={styles.inputRow}>
                <TextInput
                  style={[styles.input, { flex: 1, marginRight: 8 }]}
                  placeholder="Porsiyon (Örn: Yarım Kase)"
                  placeholderTextColor={colors.textMuted}
                  value={customPortion}
                  onChangeText={setCustomPortion}
                />
                <TextInput
                  style={[styles.input, { width: 110 }]}
                  placeholder="Miktar (ml)"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="numeric"
                  value={customAmount}
                  onChangeText={setCustomAmount}
                />
              </View>
              <TouchableOpacity style={styles.saveBtn} onPress={addCustomLog}>
                <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                <Text style={styles.saveBtnText}>Kaydı Tabloya Ekle</Text>
              </TouchableOpacity>
            </Card>

            {/* Günlük Kayıt Geçmişi Tablosu */}
            <Card>
              <SectionTitle icon="list-outline" title="Bugünkü AÇT Kayıt Çizelgesi" />
              {logs.map((log, index) => {
                const isIntake = log.category === 'intake';
                return (
                  <View
                    key={log.id}
                    style={[styles.logRow, index !== logs.length - 1 && styles.logBorder]}
                  >
                    <View
                      style={[
                        styles.logIndicator,
                        { backgroundColor: isIntake ? colors.primaryLight : '#FEE2E2' },
                      ]}
                    >
                      <Ionicons
                        name={isIntake ? 'arrow-down' : 'arrow-up'}
                        size={15}
                        color={isIntake ? colors.primary : colors.danger}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.logTitle}>{log.title}</Text>
                      <Text style={styles.logSub}>
                        {log.portion} • Saat {log.time}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.logAmount,
                        { color: isIntake ? colors.primary : colors.danger },
                      ]}
                    >
                      {isIntake ? `+${log.amount}` : `-${log.amount}`} ml
                    </Text>
                    <TouchableOpacity
                      onPress={() => removeLog(log.id)}
                      style={styles.deleteBtn}
                    >
                      <Ionicons name="trash-outline" size={16} color={colors.textMuted} />
                    </TouchableOpacity>
                  </View>
                );
              })}
            </Card>
          </>
        )}

        {/* ================= 2. SEKME: EVDE BAKIM & VİDEO REHBERİ ================= */}
        {activeTab === 'care' && (
          <>
            <Text style={styles.careIntro}>
              Evde uygulamanız gereken bakım türünü seçerek adım adım talimatları okuyabilir ve
              uygulama videosunu izleyebilirsiniz:
            </Text>

            {patient.homeCareGuides.map((guide) => {
              const isExpanded = expandedCareId === guide.id;
              return (
                <Card key={guide.id} style={styles.careCard}>
                  <TouchableOpacity
                    style={styles.careHeaderRow}
                    onPress={() => setExpandedCareId(isExpanded ? null : guide.id)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.careIconWrap}>
                      <Ionicons name={guide.icon} size={22} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.careTitle}>{guide.title}</Text>
                      <Text style={styles.careSubtitle}>{guide.subtitle}</Text>
                    </View>
                    <Ionicons
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color={colors.textMuted}
                    />
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.careBody}>
                      {/* VİDEO OYNATICI ALANI (Sonradan gerçek video bağlanacak yer) */}
                      <TouchableOpacity
                        style={styles.videoPlaceholder}
                        activeOpacity={0.85}
                        onPress={() =>
                          Alert.alert(
                            'Video Eğitim Modülü',
                            `"${guide.videoTitle}" videosu buraya eklenecektir.`
                          )
                        }
                      >
                        <View style={styles.playCircle}>
                          <Ionicons name="play" size={26} color="#fff" style={{ marginLeft: 3 }} />
                        </View>
                        <Text style={styles.videoTitleText}>{guide.videoTitle}</Text>
                        <View style={styles.videoBadge}>
                          <Ionicons name="videocam-outline" size={13} color="#fff" />
                          <Text style={styles.videoBadgeText}>
                            Eğitim Videosu • {guide.videoDuration}
                          </Text>
                        </View>
                      </TouchableOpacity>

                      {/* Adım Adım Bakım Talimatları */}
                      <Text style={styles.stepsHeader}>Uygulama Adımları:</Text>
                      {guide.steps.map((step, idx) => (
                        <View key={idx} style={styles.stepRow}>
                          <View style={styles.stepNumberCircle}>
                            <Text style={styles.stepNumberText}>{idx + 1}</Text>
                          </View>
                          <Text style={styles.stepText}>{step}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </Card>
              );
            })}
          </>
        )}

        {/* ================= 3. SEKME: NÖTROPENİK BESLENME & İLAÇ YAN ETKİLERİ ================= */}
        {activeTab === 'diet' && (
          <>
            <Card>
              <SectionTitle icon="nutrition-outline" title="Onkoloji (Nötropenik) Beslenme Planı" />
              <Text style={styles.dietSummary}>{patient.diet.summary}</Text>

              <Text style={styles.dietSubHeader}>Güvenle Tüketilebilecek Besinler</Text>
              {patient.diet.recommended.map((food, i) => (
                <DietFoodItem key={`rec-${i}`} text={food} type="recommended" />
              ))}

              <Text style={[styles.dietSubHeader, { marginTop: spacing.sm }]}>
                Kesinlikle Kaçınılması Gerekenler
              </Text>
              {patient.diet.avoid.map((food, i) => (
                <DietFoodItem key={`avoid-${i}`} text={food} type="avoid" />
              ))}
            </Card>

            <SectionTitle icon="medkit-outline" title="Onkoloji İlaçları ve Yan Etkileri" />
            {patient.medications.map((med, i) => (
              <Card key={i} style={styles.medCard}>
                <View style={styles.medHeader}>
                  <Text style={styles.medName}>{med.name}</Text>
                </View>
                <Text style={styles.medDosageText}>{med.dosage}</Text>
                <Text style={styles.medPurpose}>
                  <Ionicons name="checkmark-circle-outline" size={13} color={colors.accent} />{' '}
                  {med.purpose}
                </Text>

                <Text style={styles.sideEffectHeader}>Olası Yan Etkiler:</Text>
                <View style={styles.sideEffectWrap}>
                  {med.sideEffects.map((se, j) => (
                    <View key={j} style={styles.sideEffectPill}>
                      <Text style={styles.sideEffectText}>{se}</Text>
                    </View>
                  ))}
                </View>
              </Card>
            ))}
          </>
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

  topTabs: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: radius.sm + 2,
    padding: 4,
    marginBottom: spacing.md,
  },
  topTabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: radius.sm - 2,
  },
  topTabBtnActive: { backgroundColor: colors.primary, ...shadow },
  topTabText: { fontSize: 12, fontWeight: '700', color: colors.textMuted, marginLeft: 5 },
  topTabTextActive: { color: '#fff' },

  summaryCard: { backgroundColor: '#0F172A' },
  summaryHeader: { color: '#94A3B8', fontSize: 12, fontWeight: '700', marginBottom: 10 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryBox: { flex: 1, alignItems: 'center' },
  summaryDivider: { width: 1, height: 34, backgroundColor: 'rgba(255,255,255,0.15)' },
  summaryLabel: { color: '#CBD5E1', fontSize: 11, marginBottom: 4 },
  summaryVal: { fontSize: 17, fontWeight: '800' },
  summaryNote: {
    color: '#94A3B8',
    fontSize: 11.5,
    marginTop: 12,
    lineHeight: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 8,
  },

  presetSub: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.sm },
  presetGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  intakePresetBtn: {
    width: '48.5%',
    backgroundColor: colors.primaryLight,
    borderRadius: radius.sm,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  outputPresetBtn: {
    width: '48.5%',
    backgroundColor: '#FEF2F2',
    borderRadius: radius.sm,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  presetTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  intakeAmountTag: { fontSize: 12, fontWeight: '800', color: colors.primary },
  outputAmountTag: { fontSize: 12, fontWeight: '800', color: colors.danger },
  presetLabel: { fontSize: 13, fontWeight: '700', color: colors.text },
  presetPortion: { fontSize: 11, color: colors.textMuted, marginTop: 2 },

  typeSwitchRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  typeSwitchBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  typeSwitchIntakeActive: { backgroundColor: colors.primary },
  typeSwitchOutputActive: { backgroundColor: colors.danger },
  typeSwitchText: { fontSize: 12, fontWeight: '700', color: colors.textMuted },

  input: {
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
  },
  inputRow: { flexDirection: 'row' },
  saveBtn: {
    flexDirection: 'row',
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  saveBtnText: { color: '#fff', fontSize: 13.5, fontWeight: '700', marginLeft: 6 },

  logRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  logBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  logIndicator: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logTitle: { fontSize: 13.5, fontWeight: '700', color: colors.text },
  logSub: { fontSize: 11.5, color: colors.textMuted, marginTop: 1 },
  logAmount: { fontSize: 14, fontWeight: '800', marginRight: 10 },
  deleteBtn: { padding: 4 },

  careIntro: { fontSize: 13, color: colors.textMuted, marginBottom: spacing.sm, lineHeight: 18 },
  careCard: { padding: spacing.md },
  careHeaderRow: { flexDirection: 'row', alignItems: 'center' },
  careIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  careTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  careSubtitle: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  careBody: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  videoPlaceholder: {
    backgroundColor: '#0F172A',
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  playCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  videoTitleText: {
    color: '#fff',
    fontSize: 13.5,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  videoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  videoBadgeText: { color: '#E2E8F0', fontSize: 11, fontWeight: '600', marginLeft: 5 },

  stepsHeader: { fontSize: 13.5, fontWeight: '800', color: colors.text, marginBottom: 8 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  stepNumberCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  stepNumberText: { fontSize: 11.5, fontWeight: '800', color: colors.primary },
  stepText: { flex: 1, fontSize: 13, color: colors.text, lineHeight: 19 },

  dietSummary: { fontSize: 12.5, color: colors.textMuted, marginBottom: spacing.sm, lineHeight: 18 },
  dietSubHeader: { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: spacing.xs + 2 },

  medCard: { borderLeftWidth: 4, borderLeftColor: colors.primary },
  medHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  medName: { fontSize: 15, fontWeight: '700', color: colors.text },
  medDosageText: { fontSize: 12, color: colors.primary, fontWeight: '600', marginVertical: 4 },
  medPurpose: { fontSize: 12.5, color: colors.textMuted, marginBottom: spacing.sm },
  sideEffectHeader: { fontSize: 12, fontWeight: '700', color: colors.text, marginBottom: 6 },
  sideEffectWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  sideEffectPill: {
    backgroundColor: '#FDECEC',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    marginRight: 6,
    marginBottom: 6,
  },
  sideEffectText: { fontSize: 11, color: colors.danger, fontWeight: '600' },
});