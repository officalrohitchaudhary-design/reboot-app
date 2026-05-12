import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Switch, StatusBar,
} from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { useTranslation } from 'react-i18next';
import { PRIMARY, PRIMARY_LIGHT, SECONDARY, COLORS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

// ── Row icons ─────────────────────────────────────────────────────────────────
function GlobeIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
      <Path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" stroke={color} strokeWidth="1.8" />
    </Svg>
  );
}
function SunIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.8" />
      <Path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}
function BellIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M6 10a6 6 0 1 1 12 0v3.5l1.7 1.7a1 1 0 0 1-.7 1.8H5a1 1 0 0 1-.7-1.8L6 13.5V10z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M10 19a2 2 0 0 0 4 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}
function ShieldIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3L4 7v6c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V7l-8-4z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
function SupportIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
      <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Circle cx="12" cy="17" r="0.8" fill={color} />
    </Svg>
  );
}
function BookIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}
function ChevronIcon({ color, size = 16 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ── Pref row ──────────────────────────────────────────────────────────────────
function PrefRow({ icon, iconBg, label, sub, right, last, theme }) {
  return (
    <>
      <View style={styles.row}>
        <View style={[styles.rowIconWrap, { backgroundColor: iconBg }]}>
          {icon}
        </View>
        <View style={styles.rowText}>
          <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
          {!!sub && <Text style={[styles.rowSub, { color: theme.textSub }]}>{sub}</Text>}
        </View>
        <View style={styles.rowRight}>{right}</View>
      </View>
      {!last && <View style={[styles.rowDivider, { backgroundColor: theme.border }]} />}
    </>
  );
}

function BackIcon({ size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M15 18L9 12L15 6" stroke="#FFFFFF" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function LogoutIcon({ color, size = 18 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16 17l5-5-5-5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M21 12H9" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────
export default function ProfileScreen({ onBack }) {
  const { theme, isDark, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const [notifs, setNotifs] = useState(true);
  // Read from i18n.language inside render — useTranslation re-renders
  // this component whenever changeLanguage() is called
  const isHindi = i18n.language === 'hi';

  const iconBgDark  = isDark ? '#0B2A1C' : PRIMARY + '18';
  const iconColor   = PRIMARY_LIGHT;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" backgroundColor={PRIMARY} />

      {/* ── Header card ── */}
      <View style={styles.headerCard}>
        {/* Decorative circles */}
        <View style={styles.decor1} />
        <View style={styles.decor2} />

        {/* Top row — back icon + title + edit */}
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.headerBackBtn} onPress={onBack} activeOpacity={0.75}>
            <BackIcon size={20} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('profile.title')}</Text>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>{t('profile.edit')}</Text>
          </TouchableOpacity>
        </View>

        {/* User row */}
        <View style={styles.userRow}>
          {/* Avatar + streak badge */}
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>👤</Text>
            </View>
            <View style={styles.streakBadge}>
              <Text style={styles.streakNum}>4</Text>
            </View>
          </View>

          {/* Name + meta + pills */}
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Andy Patel</Text>
            <Text style={styles.userMeta}>28 yrs · joined May 3</Text>
            <View style={styles.pillsRow}>
              <View style={styles.planPill}>
                <Text style={styles.planPillText}>21-DAY</Text>
              </View>
              <View style={styles.dayPill}>
                <Text style={styles.dayPillText}>DAY 4</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* ── Program progress ── */}
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.progressHeader}>
          <Text style={[styles.progressTitle, { color: theme.text }]}>{t('profile.program_progress')}</Text>
          <Text style={[styles.progressPlan, { color: PRIMARY_LIGHT }]}>21-day</Text>
        </View>
        <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
          <View style={styles.progressFill} />
          <View style={styles.progressTip} />
        </View>
        <View style={styles.progressFooter}>
          <Text style={[styles.progressLabel, { color: theme.textSub }]}>{t('profile.day_label', { n: 4 })}</Text>
          <Text style={[styles.progressLabel, { color: theme.textSub }]}>{t('profile.days_to_go', { n: 17 })}</Text>
        </View>
      </View>

      {/* ── PREFERENCES ── */}
      <Text style={[styles.sectionLabel, { color: theme.textSub }]}>{t('profile.preferences')}</Text>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {/* Language */}
        <PrefRow
          theme={theme}
          icon={<GlobeIcon color={iconColor} size={18} />}
          iconBg={iconBgDark}
          label={t('profile.language')}
          right={
            <View style={styles.langToggle}>
              <TouchableOpacity
                style={[styles.langSeg, !isHindi && styles.langSegActive]}
                onPress={async () => { await i18n.changeLanguage('en'); }}
              >
                <Text style={[styles.langSegText, !isHindi && styles.langSegTextActive]}>EN</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.langSeg, isHindi && styles.langSegActive]}
                onPress={async () => { await i18n.changeLanguage('hi'); }}
              >
                <Text style={[styles.langSegText, isHindi && styles.langSegTextActive]}>हि</Text>
              </TouchableOpacity>
            </View>
          }
        />

        {/* Theme */}
        <PrefRow
          theme={theme}
          icon={<SunIcon color={iconColor} size={18} />}
          iconBg={iconBgDark}
          label={t('profile.theme')}
          right={
            <View style={styles.langToggle}>
              <TouchableOpacity
                style={[styles.langSeg, !isDark && styles.langSegActive]}
                onPress={() => { if (isDark) toggleTheme(); }}
              >
                <Text style={[styles.langSegText, !isDark && styles.langSegTextActive]}>{t('profile.theme_light')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.langSeg, isDark && styles.langSegActive]}
                onPress={() => { if (!isDark) toggleTheme(); }}
              >
                <Text style={[styles.langSegText, isDark && styles.langSegTextActive]}>{t('profile.theme_dark')}</Text>
              </TouchableOpacity>
            </View>
          }
        />

        {/* Notifications */}
        <PrefRow
          theme={theme}
          icon={<BellIcon color={iconColor} size={18} />}
          iconBg={iconBgDark}
          label={t('profile.notifications')}
          sub={notifs ? t('profile.notifs_on', { n: 3 }) : t('profile.notifs_off')}
          right={
            <Switch
              value={notifs}
              onValueChange={setNotifs}
              trackColor={{ false: theme.border, true: PRIMARY_LIGHT }}
              thumbColor={notifs ? SECONDARY : theme.textSub}
              ios_backgroundColor={theme.border}
            />
          }
        />

        {/* Privacy */}
        <PrefRow
          theme={theme}
          icon={<ShieldIcon color={iconColor} size={18} />}
          iconBg={iconBgDark}
          label={t('profile.privacy')}
          sub={t('profile.privacy_sub')}
          last
          right={<ChevronIcon color={theme.textSub} size={18} />}
        />
      </View>

      {/* ── SUPPORT ── */}
      <Text style={[styles.sectionLabel, { color: theme.textSub }]}>{t('profile.support')}</Text>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <PrefRow
          theme={theme}
          icon={<SupportIcon color={iconColor} size={18} />}
          iconBg={SECONDARY}
          label={t('profile.talk_support')}
          sub={t('profile.talk_support_sub')}
          right={<ChevronIcon color={theme.textSub} size={18} />}
        />
        <PrefRow
          theme={theme}
          icon={<BookIcon color={iconColor} size={18} />}
          iconBg={iconBgDark}
          label={t('profile.faqs')}
          sub={t('profile.faqs_sub')}
          last
          right={<ChevronIcon color={theme.textSub} size={18} />}
        />
      </View>

      {/* ── Logout ── */}
      <TouchableOpacity
        style={[styles.logoutBtn, { backgroundColor: isDark ? '#1A0A0A' : '#FEF2F2', borderColor: '#EF444430' }]}
        activeOpacity={0.8}
      >
        <LogoutIcon color="#EF4444" size={18} />
        <Text style={styles.logoutText}>{t('profile.logout')}</Text>
      </TouchableOpacity>

      <Text style={[styles.logoutHint, { color: theme.textSub }]}>
        {t('profile.logout_confirm')}
      </Text>

    </ScrollView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { paddingBottom: 110 },

  /* Header card */
  headerCard: {
    backgroundColor: PRIMARY,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    overflow: 'hidden',
    marginBottom: 16,
  },
  decor1: {
    position: 'absolute',
    width: 180, height: 180, borderRadius: 90,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    top: -40, right: -30,
  },
  decor2: {
    position: 'absolute',
    width: 120, height: 120, borderRadius: 60,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)',
    top: 20, right: 60,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  headerBackBtn: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', flex: 1 },
  editBtn: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 50,
    paddingHorizontal: 16, paddingVertical: 7,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  editText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },

  /* User row */
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: PRIMARY_LIGHT + '40',
    borderWidth: 2, borderColor: PRIMARY_LIGHT,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  avatarEmoji: { fontSize: 36, marginTop: 8 },
  streakBadge: {
    position: 'absolute', bottom: -2, right: -2,
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: SECONDARY,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: PRIMARY,
  },
  streakNum: { fontSize: 11, fontWeight: '900', color: PRIMARY },
  userInfo: { flex: 1, gap: 4 },
  userName: { fontSize: 22, fontWeight: '900', color: '#FFFFFF' },
  userMeta: { fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  pillsRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  planPill: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 50, paddingHorizontal: 12, paddingVertical: 5,
  },
  planPillText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  dayPill: {
    backgroundColor: 'transparent',
    borderRadius: 50, paddingHorizontal: 12, paddingVertical: 5,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)',
  },
  dayPillText: { color: 'rgba(255,255,255,0.85)', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },

  /* Cards */
  card: {
    borderRadius: 18, borderWidth: 1,
    marginHorizontal: 16, marginBottom: 8,
    overflow: 'hidden',
  },

  /* Progress */
  progressHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12,
  },
  progressTitle: { fontSize: 15, fontWeight: '700' },
  progressPlan:  { fontSize: 13, fontWeight: '600' },
  progressTrack: {
    flexDirection: 'row', alignItems: 'center',
    height: 8, marginHorizontal: 16,
    borderRadius: 4, overflow: 'visible',
  },
  progressFill: {
    width: '17%', height: 8,
    backgroundColor: PRIMARY_LIGHT, borderRadius: 4,
  },
  progressTip: {
    width: 14, height: 14,
    borderRadius: 7, marginLeft: -4,
    backgroundColor: SECONDARY,
    borderWidth: 2, borderColor: PRIMARY,
  },
  progressFooter: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingTop: 10, paddingBottom: 16,
  },
  progressLabel: { fontSize: 12 },

  /* Section label */
  sectionLabel: {
    fontSize: 11, fontWeight: '800', letterSpacing: 2,
    textTransform: 'uppercase',
    marginHorizontal: 20, marginTop: 16, marginBottom: 8,
  },

  /* Pref rows */
  row: {
    flexDirection: 'row', alignItems: 'center',
    gap: 12, paddingHorizontal: 16, paddingVertical: 14,
  },
  rowIconWrap: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  rowText: { flex: 1, gap: 2 },
  rowLabel: { fontSize: 15, fontWeight: '600' },
  rowSub:   { fontSize: 12 },
  rowRight: { alignItems: 'flex-end' },
  rowDivider: { height: 1, marginLeft: 68 },

  /* Language / theme segment toggle */
  langToggle: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: PRIMARY + '18',
    borderRadius: 50, padding: 3,
    borderWidth: 1, borderColor: PRIMARY + '30',
  },
  langSeg: {
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: 50,
  },
  langSegActive: { backgroundColor: PRIMARY },
  langSegText: {
    fontSize: 12, fontWeight: '700',
    color: PRIMARY_LIGHT, letterSpacing: 0.3,
  },
  langSegTextActive: { color: '#FFFFFF' },

  /* Logout */
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    height: 54,
    marginHorizontal: 16,
    marginTop: 20,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
    letterSpacing: 0.2,
  },
  logoutHint: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 10,
    marginHorizontal: 16,
    lineHeight: 16,
  },
});
