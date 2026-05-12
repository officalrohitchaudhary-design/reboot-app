import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTranslation } from 'react-i18next';
import { PRIMARY } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { height } = Dimensions.get('window');

// ── Official Google "G" SVG logo ──────────────────────────────────────────────
function GoogleLogo({ size = 24 }) {
  return (
    <Svg width={size} height={size} viewBox="-3 0 262 262" preserveAspectRatio="xMidYMid">
      <Path
        d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
        fill="#4285F4"
      />
      <Path
        d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
        fill="#34A853"
      />
      <Path
        d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"
        fill="#FBBC05"
      />
      <Path
        d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
        fill="#EB4335"
      />
    </Svg>
  );
}

export default function LoginScreen({ onLogin }) {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={PRIMARY} />

      {/* ── Top PRIMARY area ── */}
      <View style={styles.topArea}>
        <View style={styles.blob1} />
        <View style={styles.blob2} />
        <View style={styles.blob3} />

        <View style={styles.brandCenter}>
          <Text style={styles.brandName}>REBOOT</Text>
          <Text style={styles.brandSub}>{t('login.tagline')}</Text>
        </View>
      </View>

      {/* ── Bottom card ── */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.heading, { color: theme.text }]}>{t('login.heading')}</Text>
        <Text style={[styles.sub, { color: theme.textSub }]}>{t('login.sub')}</Text>

        {/* Google Sign-In */}
        <TouchableOpacity
          style={[styles.googleBtn, { borderColor: theme.border }]}
          onPress={onLogin}
          activeOpacity={0.86}
        >
          <GoogleLogo size={22} />
          <Text style={[styles.googleBtnText, { color: theme.text }]}>
            {t('login.google_btn')}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.terms, { color: theme.textSub }]}>
          {t('login.terms')}
          <Text style={{ color: PRIMARY, fontWeight: '600' }}>
            {t('login.terms_link')}
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:  { flex: 1, backgroundColor: PRIMARY },

  /* Top */
  topArea: {
    flex: 1,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  blob1: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(255,255,255,0.06)', top: -80, right: -80 },
  blob2: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.05)', bottom: 20, left: -60 },
  blob3: { position: 'absolute', width: 120, height: 120, borderRadius: 60,  backgroundColor: 'rgba(255,255,255,0.04)', top: height * 0.12, left: 30 },

  brandCenter: { alignItems: 'center', gap: 14 },
  brandName: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 14,
  },
  brandSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 2,
    textAlign: 'center',
  },

  /* Card */
  card: {
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 52,
    gap: 16,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: 2,
  },
  sub: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 6,
  },

  /* Google button */
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    height: 58,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  googleBtnText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  /* Terms */
  terms: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 2,
  },
});
