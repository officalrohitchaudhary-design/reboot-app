import { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, StatusBar } from 'react-native';
import { PRIMARY, SECONDARY, COLORS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const AVATAR = 120;
const TAGS = ['CBT certified', 'Confidential', 'NLP'];

export default function CoachAssignedScreen({ onStart }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const badgeFade   = useRef(new Animated.Value(0)).current;
  const avatarScale = useRef(new Animated.Value(0.6)).current;
  const contentFade = useRef(new Animated.Value(0)).current;
  const cardSlide   = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(badgeFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.delay(100),
      Animated.spring(avatarScale, { toValue: 1, friction: 6, tension: 120, useNativeDriver: true }),
      Animated.delay(100),
      Animated.parallel([
        Animated.timing(contentFade, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(cardSlide,   { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Top blob */}
      <View style={styles.topBlob} />

      {/* MATCH FOUND badge */}
      <Animated.View style={[styles.matchBadge, { opacity: badgeFade, backgroundColor: theme.matchBadgeBg, marginTop: insets.top + 16 }]}>
        <View style={styles.matchDot} />
        <Text style={styles.matchText}>MATCH FOUND</Text>
      </Animated.View>

      {/* Coach avatar */}
      <Animated.View style={[styles.avatarRing, { backgroundColor: theme.avatarRingBg, transform: [{ scale: avatarScale }] }]}>
        <View style={[styles.avatarInner, { backgroundColor: theme.avatarInnerBg }]}>
          <Text style={styles.avatarEmoji}>👤</Text>
        </View>
      </Animated.View>

      {/* Coach details */}
      <Animated.View style={[styles.details, { opacity: contentFade }]}>
        <Text style={styles.yourCoach}>YOUR COACH</Text>
        <Text style={[styles.coachName, { color: theme.text }]}>Dr. Priya Mehta</Text>
        <Text style={[styles.coachMeta, { color: theme.textSub }]}>Behavioral therapist · 10 yrs</Text>
        <View style={styles.tagsRow}>
          {TAGS.map(tag => (
            <View key={tag} style={[styles.tag, { backgroundColor: theme.tagBg, borderColor: theme.border }]}>
              <Text style={[styles.tagText, { color: theme.textSub }]}>{tag}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Success card */}
      <Animated.View
        style={[
          styles.successCard,
          {
            opacity: contentFade,
            transform: [{ translateY: cardSlide }],
            backgroundColor: theme.successCardBg,
            borderColor: theme.successCardBorder,
          },
        ]}
      >
        <View style={styles.checkCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>
        <View style={styles.successText}>
          <Text style={[styles.successTitle, { color: theme.text }]}>Coach assigned successfully</Text>
          <Text style={[styles.successSub, { color: theme.textSub }]}>You can chat anytime, fully private.</Text>
        </View>
      </Animated.View>

      {/* CTA */}
      <Animated.View style={[styles.btnWrap, { opacity: contentFade }]}>
        <TouchableOpacity style={styles.btn} onPress={onStart} activeOpacity={0.88}>
          <Text style={styles.btnText}>Start now</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  topBlob: {
    position: 'absolute',
    top: -80,
    width: width + 80,
    height: 320,
    backgroundColor: COLORS.coach,
    borderBottomLeftRadius: (width + 80) / 2,
    borderBottomRightRadius: (width + 80) / 2,
    opacity: 0.18,
  },
  matchBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderRadius: 50, paddingHorizontal: 18, paddingVertical: 9,
    marginBottom: 28,
    borderWidth: 1, borderColor: COLORS.coach,
  },
  matchDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.coach },
  matchText: { color: COLORS.coach, fontSize: 12, fontWeight: '800', letterSpacing: 2 },
  avatarRing: {
    width: AVATAR + 16, height: AVATAR + 16,
    borderRadius: (AVATAR + 16) / 2,
    borderWidth: 3, borderColor: COLORS.coach,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 24,
  },
  avatarInner: {
    width: AVATAR, height: AVATAR,
    borderRadius: AVATAR / 2,
    alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarEmoji: { fontSize: 58, marginTop: 16 },
  details: { alignItems: 'center', gap: 8, marginBottom: 24 },
  yourCoach: { fontSize: 11, fontWeight: '700', color: COLORS.coach, letterSpacing: 2.5, textTransform: 'uppercase' },
  coachName: { fontSize: 30, fontWeight: '900', letterSpacing: 0.2 },
  coachMeta: { fontSize: 14 },
  tagsRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 },
  tag: { borderRadius: 50, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1 },
  tagText: { fontSize: 12, fontWeight: '500' },
  successCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderRadius: 16, padding: 16, width: '100%',
    borderWidth: 1, marginBottom: 24,
  },
  checkCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.coach, alignItems: 'center', justifyContent: 'center' },
  checkMark: { color: '#fff', fontSize: 18, fontWeight: '700' },
  successText: { flex: 1, gap: 3 },
  successTitle: { fontSize: 14, fontWeight: '700' },
  successSub:   { fontSize: 12 },
  btnWrap: { width: '100%', marginTop: 'auto' },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: SECONDARY, borderRadius: 50, height: 58 },
  btnText: { color: PRIMARY, fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
});
