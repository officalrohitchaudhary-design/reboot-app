import { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Animated, StatusBar, Platform,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTranslation } from 'react-i18next';
import { PRIMARY, PRIMARY_LIGHT, SECONDARY, COLORS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function BackIcon({ color, size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18L9 12L15 6"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const TOTAL = 6;
const KEYS  = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

export default function OnboardingQuestionsScreen({ onComplete, onBack }) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [index,   setIndex]   = useState(0);
  const [answers, setAnswers] = useState({});
  const fadeAnim  = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const qKey    = KEYS[index];
  // returnObjects is unreliable in RN i18next — access each index directly
  const options = [0, 1, 2, 3].map(i => ({
    label: t(`questions.${qKey}.options.${i}.label`),
    sub:   t(`questions.${qKey}.options.${i}.sub`),
  }));
  const chosen  = answers[index];

  const transition = (next) => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 0,   duration: 160, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: -24, duration: 160, useNativeDriver: true }),
    ]).start(() => {
      next();
      slideAnim.setValue(24);
      Animated.parallel([
        Animated.timing(fadeAnim,  { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start();
    });
  };

  const handleSelect   = (i) => setAnswers(prev => ({ ...prev, [index]: i }));
  const handleContinue = () => {
    if (chosen === undefined) return;
    if (index === TOTAL - 1) { onComplete?.(answers); return; }
    transition(() => setIndex(i => i + 1));
  };
  const handleBack = () => {
    if (index === 0) { onBack?.(); return; }
    transition(() => setIndex(i => i - 1));
  };
  return (
    <View style={[styles.screen, { backgroundColor: theme.questionBg }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.questionBg} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: theme.backBtnBg }]} onPress={handleBack} activeOpacity={0.7}>
          <BackIcon color={theme.text} size={20} />
        </TouchableOpacity>
        <View style={[styles.progressTrack, { backgroundColor: theme.optionBorder }]}>
          <View style={[styles.progressFill, { width: `${((index + 1) / TOTAL) * 100}%` }]} />
        </View>
        <Text style={styles.progressCount}>{index + 1}/{TOTAL}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* Category pill */}
          <View style={styles.categoryPill}>
            <View style={styles.categoryDot} />
            <Text style={styles.categoryText}>{t(`questions.${qKey}.category`)}</Text>
          </View>

          {/* Question */}
          <Text style={[styles.question, { color: theme.text }]}>{t(`questions.${qKey}.question`)}</Text>
          <Text style={[styles.privacy,  { color: theme.textMuted }]}>{t(`questions.${qKey}.privacy`)}</Text>

          {/* Options */}
          <View style={styles.optionsList}>
            {options.map((opt, i) => {
              const sel = chosen === i;
              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.option,
                    { backgroundColor: theme.optionBg, borderColor: theme.optionBorder },
                    sel && { backgroundColor: PRIMARY_LIGHT + '22', borderColor: PRIMARY_LIGHT },
                  ]}
                  onPress={() => handleSelect(i)}
                  activeOpacity={0.82}
                >
                  <View style={[styles.radio, { borderColor: theme.border }, sel && styles.radioSelected]}>
                    {sel && <Text style={styles.checkIcon}>✓</Text>}
                  </View>
                  <View style={styles.optionTextBlock}>
                    <Text style={[styles.optionLabel, { color: theme.textSub }, sel && { color: theme.text, fontWeight: '700' }]}>
                      {opt.label}
                    </Text>
                    {!!opt.sub && (
                      <Text style={[styles.optionSub, { color: theme.textMuted }, sel && { color: theme.textSub }]}>
                        {opt.sub}
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

        </Animated.View>
      </ScrollView>

      {/* Continue */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.btn, chosen === undefined && styles.btnDisabled]}
          onPress={handleContinue}
          disabled={chosen === undefined}
          activeOpacity={0.88}
        >
          <Text style={styles.btnText}>{t('continue')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 10 },
  backBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  progressTrack: { flex: 1, height: 4, borderRadius: 2, overflow: 'hidden' },
  progressFill:  { height: '100%', borderRadius: 2, backgroundColor: COLORS.coach },
  progressCount: { color: COLORS.coach, fontSize: 13, fontWeight: '700', minWidth: 28, textAlign: 'right' },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  categoryPill: { flexDirection: 'row', alignItems: 'center', gap: 7, alignSelf: 'flex-start', backgroundColor: 'rgba(46,196,182,0.1)', borderRadius: 50, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: 'rgba(46,196,182,0.2)', marginBottom: 20 },
  categoryDot:  { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.coach },
  categoryText: { color: COLORS.coach, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase' },
  question: { fontSize: 28, fontWeight: '800', lineHeight: 36, marginBottom: 10 },
  privacy:  { fontSize: 13, lineHeight: 20, marginBottom: 28 },
  optionsList: { gap: 10 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 16 },
  radio: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioSelected: { backgroundColor: PRIMARY_LIGHT, borderColor: PRIMARY_LIGHT },
  checkIcon: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  optionTextBlock: { flex: 1, gap: 3 },
  optionLabel: { fontSize: 15, fontWeight: '600' },
  optionSub:   { fontSize: 12 },
  footer: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 12 },
  btn: { alignItems: 'center', justifyContent: 'center', backgroundColor: SECONDARY, borderRadius: 50, height: 58 },
  btnDisabled: { opacity: 0.35 },
  btnText: { color: PRIMARY, fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
});
