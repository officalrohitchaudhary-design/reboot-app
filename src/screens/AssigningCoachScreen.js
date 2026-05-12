import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PRIMARY_LIGHT, COLORS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');
const AVATAR_SIZE = 100;

export default function AssigningCoachScreen({ onDone }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const ring1    = useRef(new Animated.Value(1)).current;
  const ring2    = useRef(new Animated.Value(1)).current;
  const textFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ripple = (anim, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, { toValue: 1.12, duration: 1200, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 1,    duration: 1200, useNativeDriver: true }),
        ])
      );
    ripple(ring1, 0).start();
    ripple(ring2, 600).start();
    Animated.timing(textFade, { toValue: 1, duration: 700, useNativeDriver: true }).start();
    const timer = setTimeout(() => onDone?.(), 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.screen, { backgroundColor: theme.assignBg, paddingTop: insets.top + 16 }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.assignBg} />

      <Text style={[styles.topLabel, { color: theme.textMuted }]}>SETTING THINGS UP</Text>

      <View style={styles.ringArea}>
        <Animated.View style={[styles.ring, styles.ring3, { borderColor: PRIMARY_LIGHT + '30', transform: [{ scale: ring2 }] }]} />
        <Animated.View style={[styles.ring, styles.ring2, { borderColor: PRIMARY_LIGHT + '55', transform: [{ scale: ring1 }] }]} />
        <View style={[styles.ring, styles.ring1, { borderColor: PRIMARY_LIGHT + '90', backgroundColor: PRIMARY_LIGHT + '18' }]} />

        <View style={[styles.avatar, { backgroundColor: theme.avatarInnerBg }]}>
          <Text style={styles.avatarEmoji}>👤</Text>
        </View>

        <View style={styles.plusBadge}>
          <Text style={styles.plusText}>+</Text>
        </View>
      </View>

      <Animated.View style={[styles.textBlock, { opacity: textFade }]}>
        <Text style={[styles.heading, { color: theme.text }]}>
          Assigning your{'\n'}personal coach...
        </Text>
        <Text style={[styles.sub, { color: theme.textSub }]}>
          Matching you with a certified expert{'\n'}based on your profile.
        </Text>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, { backgroundColor: theme.optionBorder }]} />
          <View style={[styles.dot, { backgroundColor: COLORS.coach, width: 20 }]} />
          <View style={[styles.dot, { backgroundColor: theme.optionBorder }]} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 52,
  },
  topLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 48,
  },
  ringArea: {
    width: width * 0.72,
    height: width * 0.72,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  ring: {
    position: 'absolute',
    borderRadius: 9999,
    borderWidth: 1,
  },
  ring3: { width: width * 0.72, height: width * 0.72 },
  ring2: { width: width * 0.54, height: width * 0.54 },
  ring1: { width: width * 0.38, height: width * 0.38 },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.coach,
  },
  avatarEmoji: { fontSize: 44, marginTop: 8 },
  plusBadge: {
    position: 'absolute',
    bottom: width * 0.72 / 2 - AVATAR_SIZE / 2 - 4,
    right:  width * 0.72 / 2 - AVATAR_SIZE / 2 - 4,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.coach,
    alignItems: 'center', justifyContent: 'center',
  },
  plusText: { color: '#fff', fontSize: 20, fontWeight: '700', lineHeight: 22 },
  textBlock: { alignItems: 'center', gap: 12, paddingHorizontal: 32 },
  heading: { fontSize: 28, fontWeight: '800', textAlign: 'center', lineHeight: 36 },
  sub:     { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  dotsRow: { flexDirection: 'row', gap: 6, marginTop: 8, alignItems: 'center' },
  dot:     { width: 7, height: 7, borderRadius: 4 },
});
