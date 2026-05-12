import { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, Animated, StatusBar,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { PRIMARY, PRIMARY_LIGHT, SECONDARY, COLORS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ── Icons ─────────────────────────────────────────────────────────────────────
function LightbulbIcon({ color = '#fff', size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2a7 7 0 0 1 4 12.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26A7 7 0 0 1 12 2z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      />
      <Path d="M9 21h6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M10 18v1m4-1v1" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

function BellIcon({ color = '#fff', size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 10a6 6 0 1 1 12 0v3.5l1.7 1.7a1 1 0 0 1-.7 1.8H5a1 1 0 0 1-.7-1.8L6 13.5V10z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      />
      <Path d="M10 19a2 2 0 0 0 4 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

function CheckIcon({ color = '#fff', size = 14 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12l5 5L19 7" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────
const ACTIONS = [
  { Icon: LightbulbIcon, label: 'Read 3 quick recovery tips' },
  { Icon: BellIcon,      label: 'Enable check-in reminders' },
];

export default function WelcomeScreen({ userName = 'Andy', onContinue }) {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const progressAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim     = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(progressAnim, { toValue: 0.62, duration: 1400, delay: 500, useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.background} />

<Animated.View style={[styles.inner, { opacity: fadeAnim }]}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 20 }]}>

          {/* ALL SET badge */}
          <View style={styles.badge}>
            <CheckIcon color="#FFFFFF" size={13} />
            <Text style={styles.badgeText}>ALL SET</Text>
          </View>

          {/* Heading */}
          <Text style={[styles.heading, { color: isDark ? '#FFFFFF' : theme.text }]}>Welcome,{'\n'}{userName}.</Text>
          <Text style={[styles.subtitle, { color: isDark ? 'rgba(255,255,255,0.65)' : theme.textSub }]}>
            Dr. Priya is reviewing your details and will{'\n'}connect with you shortly.
          </Text>

          {/* Coach status card */}
          <View style={[styles.coachCard, { backgroundColor: isDark ? '#151F18' : theme.card, borderColor: isDark ? '#1E3A28' : theme.border }]}>
            {/* Top row */}
            <View style={styles.coachRow}>
              <View style={[styles.avatarCircle, { backgroundColor: isDark ? '#1A3A24' : COLORS.coachDimL }]}>
                <Text style={styles.avatarEmoji}>👤</Text>
              </View>
              <View style={styles.coachMeta}>
                <Text style={[styles.coachName, { color: isDark ? '#FFFFFF' : theme.text }]}>Dr. Priya Mehta</Text>
                <Text style={[styles.coachStatus, { color: PRIMARY_LIGHT }]}>Reviewing your responses</Text>
              </View>
              <View style={[styles.plusBtn, { backgroundColor: isDark ? '#0B3D2E' : PRIMARY + '20' }]}>
                <Text style={[styles.plusText, { color: PRIMARY_LIGHT }]}>+</Text>
              </View>
            </View>

            {/* Progress bar */}
            <View style={[styles.progressTrack, { backgroundColor: isDark ? '#1E3A28' : theme.border }]}>
              <Animated.View
                style={[
                  styles.progressFill,
                  { width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) },
                ]}
              />
            </View>

            {/* Progress label */}
            <View style={styles.progressRow}>
              <Text style={[styles.progressLabel, { color: isDark ? 'rgba(255,255,255,0.55)' : theme.textSub }]}>
                Building your plan
              </Text>
              <Text style={[styles.progressEta, { color: isDark ? 'rgba(255,255,255,0.4)' : theme.textSub }]}>
                ~ 2 hours
              </Text>
            </View>
          </View>

          {/* While you wait */}
          <Text style={[styles.sectionLabel, { color: isDark ? 'rgba(255,255,255,0.35)' : theme.textSub }]}>
            WHILE YOU WAIT
          </Text>

          <View style={styles.actionsList}>
            {ACTIONS.map(({ Icon, label }) => (
              <TouchableOpacity
                key={label}
                style={[styles.actionItem, { backgroundColor: isDark ? '#161616' : theme.card, borderColor: isDark ? '#222' : theme.border }]}
                activeOpacity={0.78}
              >
                <View style={[styles.actionIcon, { backgroundColor: isDark ? '#0B2A1C' : PRIMARY + '15' }]}>
                  <Icon color={PRIMARY_LIGHT} size={20} />
                </View>
                <Text style={[styles.actionLabel, { color: isDark ? '#FFFFFF' : theme.text }]}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>

        </ScrollView>

        {/* CTA */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.btn} onPress={onContinue} activeOpacity={0.88}>
            <Text style={styles.btnText}>Go to Home</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

  inner: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingBottom: 16 },

  /* Badge */
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#0B3D2E',
    borderRadius: 50,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: PRIMARY_LIGHT + '50',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  /* Heading */
  heading: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 58,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 32,
  },

  /* Coach card */
  coachCard: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    marginBottom: 32,
    gap: 14,
  },
  coachRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.coach,
  },
  avatarEmoji: { fontSize: 26, marginTop: 6 },
  coachMeta:   { flex: 1, gap: 3 },
  coachName:   { fontSize: 15, fontWeight: '800' },
  coachStatus: { fontSize: 12, fontWeight: '500' },
  plusBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  plusText: { fontSize: 22, fontWeight: '300', lineHeight: 24 },

  /* Progress */
  progressTrack: {
    height: 5,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: PRIMARY_LIGHT,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: { fontSize: 13, fontWeight: '500' },
  progressEta:   { fontSize: 12 },

  /* Section */
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 14,
  },

  /* Actions */
  actionsList: { gap: 10 },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  actionIcon: {
    width: 44, height: 44, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  actionLabel: { fontSize: 15, fontWeight: '600', flex: 1 },

  /* Footer */
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 44,
    paddingTop: 12,
  },
  btn: {
    backgroundColor: SECONDARY,
    borderRadius: 50,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: PRIMARY,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
