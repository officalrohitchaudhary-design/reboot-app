import { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated, StatusBar } from 'react-native';
import { PRIMARY, SECONDARY, COLORS } from '../constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';

const STEPS = [
  { n: '1', title: '6 quick questions',      sub: 'Helps your coach tailor your plan' },
  { n: '2', title: 'Personal recovery plan', sub: 'Built within 24 hours' },
  { n: '3', title: 'Daily challenges',        sub: 'Small wins, big change' },
];

export default function CoachIntroScreen({ onContinue }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <Animated.View style={[styles.inner, { opacity: fade, paddingTop: insets.top + 16 }]}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          {/* Coach card */}
          <View style={[styles.coachCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={[styles.coachAvatar, { backgroundColor: theme.avatarInnerBg }]}>
              <Text style={styles.coachAvatarEmoji}>👤</Text>
            </View>
            <View style={styles.coachInfo}>
              <Text style={styles.yourCoachLabel}>YOUR COACH</Text>
              <Text style={[styles.coachName, { color: theme.text }]}>Dr. Priya Mehta</Text>
              <View style={styles.statusRow}>
                <View style={styles.onlineDot} />
                <Text style={[styles.statusText, { color: theme.textSub }]}>Online · replies in &lt; 4h</Text>
              </View>
            </View>
          </View>

          {/* Section label */}
          <Text style={[styles.sectionLabel, { color: theme.sectionLabel }]}>MESSAGE FROM PRIYA</Text>

          {/* Message card */}
          <View style={[styles.messageCard, { backgroundColor: theme.cardAlt, borderColor: theme.border }]}>
            <Text style={[styles.messageText, { color: theme.text }]}>
              "Hi — I'm Priya. What you're doing right now,{'\n'}
              simply being here, is the hardest step.{'\n\n'}
              We'll go at your pace. No judgment, just{' '}
              <Text style={styles.highlight}>real progress</Text>
              {', '}one day at a time."
            </Text>
            <View style={styles.voiceRow}>
              <View style={styles.playBtn}>
                <Text style={styles.playIcon}>▶</Text>
              </View>
              <Text style={[styles.voiceLabel, { color: theme.textSub }]}>voice note · 0:42 available</Text>
            </View>
          </View>

          {/* Section label */}
          <Text style={[styles.sectionLabel, { color: theme.sectionLabel }]}>WHAT'S NEXT</Text>

          {/* Steps */}
          <View style={[styles.stepsList, { backgroundColor: theme.cardAlt, borderColor: theme.border }]}>
            {STEPS.map((s, i) => (
              <View
                key={s.n}
                style={[
                  styles.stepRow,
                  i < STEPS.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.borderSubtle },
                ]}
              >
                <View style={[styles.stepNum, { backgroundColor: theme.card }, i === 0 && styles.stepNumActive]}>
                  <Text style={[styles.stepNumText, { color: theme.textSub }, i === 0 && styles.stepNumTextActive]}>
                    {s.n}
                  </Text>
                </View>
                <View style={styles.stepText}>
                  <Text style={[styles.stepTitle, { color: theme.text }]}>{s.title}</Text>
                  <Text style={[styles.stepSub,   { color: theme.textSub }]}>{s.sub}</Text>
                </View>
              </View>
            ))}
          </View>

        </ScrollView>

        {/* CTA */}
        <TouchableOpacity style={styles.btn} onPress={onContinue} activeOpacity={0.88}>
          <Text style={styles.btnText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  inner:  { flex: 1, paddingHorizontal: 20, paddingBottom: 32 },
  scroll: { gap: 20, paddingBottom: 16 },

  coachCard: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 18, padding: 14, borderWidth: 1 },
  coachAvatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderWidth: 2, borderColor: COLORS.coach },
  coachAvatarEmoji: { fontSize: 26, marginTop: 6 },
  coachInfo: { flex: 1, gap: 3 },
  yourCoachLabel: { fontSize: 9, fontWeight: '800', color: COLORS.coach, letterSpacing: 2 },
  coachName: { fontSize: 16, fontWeight: '800' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4ADE80' },
  statusText: { fontSize: 11 },

  sectionLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 2.5, textTransform: 'uppercase', marginTop: 4 },

  messageCard: { borderRadius: 18, padding: 20, gap: 16, borderWidth: 1 },
  messageText: { fontSize: 15, lineHeight: 24, fontStyle: 'italic' },
  highlight: { backgroundColor: '#C8FF6A', color: '#0A2A00', fontWeight: '800', fontStyle: 'normal', borderRadius: 4, paddingHorizontal: 4 },
  voiceRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  playBtn:  { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.coach, alignItems: 'center', justifyContent: 'center' },
  playIcon: { color: '#fff', fontSize: 11, marginLeft: 2 },
  voiceLabel: { fontSize: 12 },

  stepsList: { borderRadius: 18, overflow: 'hidden', borderWidth: 1 },
  stepRow:   { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  stepNum:   { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  stepNumActive: { backgroundColor: COLORS.coach },
  stepNumText:       { fontSize: 14, fontWeight: '800' },
  stepNumTextActive: { color: '#FFFFFF' },
  stepText:  { flex: 1, gap: 3 },
  stepTitle: { fontSize: 14, fontWeight: '700' },
  stepSub:   { fontSize: 12 },

  btn:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: SECONDARY, borderRadius: 50, height: 58, marginTop: 8 },
  btnText: { color: PRIMARY, fontSize: 16, fontWeight: '700' },
});
