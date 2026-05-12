import { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { PRIMARY, SECONDARY } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import ProfileScreen    from './ProfileScreen';
import ChallengesScreen from './ChallengesScreen';
import JourneyScreen    from './JourneyScreen';

// ── Tab icons (SVG) ───────────────────────────────────────────────────────────
function HomeIcon({ color, size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V16H9V21H4C3.45 21 3 20.55 3 20V10.5Z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function JourneyIcon({ color, size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 17L9 11L13 15L21 7"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16 7H21V12"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function CoachIcon({ color, size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M21 15C21 15.55 20.55 16 20 16H7L3 20V4C3 3.45 3.45 3 4 3H20C20.55 3 21 3.45 21 4V15Z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function TasksIcon({ color, size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2C9.5 5.5 7 8.5 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 8.5 14.5 5.5 12 2Z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M9.5 14.5C9.5 14.5 10 16.5 12 16.5"
        stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

function ProfileIcon({ color, size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8" />
      <Path d="M4 20C4 16.69 7.58 14 12 14C16.42 14 20 16.69 20 20"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

// ── Tab config ────────────────────────────────────────────────────────────────
const TABS = [
  { key: 'home',    label: 'Home',    Icon: HomeIcon    },
  { key: 'journey', label: 'Journey', Icon: JourneyIcon },
  { key: 'coach',   label: 'Coach',   Icon: CoachIcon   },
  { key: 'tasks',   label: 'Tasks',   Icon: TasksIcon   },
  { key: 'profile', label: 'Profile', Icon: ProfileIcon },
];

// ── Bottom tab bar ────────────────────────────────────────────────────────────
function BottomTabBar({ active, onPress }) {
  return (
    <View style={styles.barWrap}>
      <View style={styles.bar}>
        {TABS.map(({ key, label, Icon }) => {
          const isActive = active === key;
          return (
            <TouchableOpacity
              key={key}
              style={styles.tabBtn}
              onPress={() => onPress(key)}
              activeOpacity={1}
            >
              <View style={[styles.tabInner, isActive && styles.tabInnerActive]}>
                <Icon color={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.5)'} size={21} />
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                  {label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ── Date / greeting helpers ───────────────────────────────────────────────────
const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function getDateString() {
  const d = new Date();
  return `${DAYS[d.getDay()]} · ${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

// ── Screen ────────────────────────────────────────────────────────────────────
export default function HomeScreen({ userName = 'Andy', streakDay = 4 }) {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('home');
  const goHome = () => setActiveTab('home');

  // ── Profile tab ──
  if (activeTab === 'profile') {
    return (
      <View style={[styles.screen, { backgroundColor: PRIMARY }]}>
        <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
          <ProfileScreen onBack={goHome} />
        </SafeAreaView>
      </View>
    );
  }

  // ── Journey tab ──
  if (activeTab === 'journey') {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <SafeAreaView style={styles.safeArea}>
          <JourneyScreen onBack={goHome} />
        </SafeAreaView>
      </View>
    );
  }

  // ── Tasks / Challenges tab ──
  if (activeTab === 'tasks') {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <SafeAreaView style={styles.safeArea}>
          <ChallengesScreen onBack={goHome} />
        </SafeAreaView>
      </View>
    );
  }

  // ── Other tabs (Journey / Coach / Tasks) — no tab bar, back button at top ──
  if (activeTab !== 'home') {
    const label = TABS.find(t => t.key === activeTab)?.label ?? '';
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />
        <SafeAreaView style={styles.safeArea}>
          <View style={[styles.subHeader, { borderBottomColor: theme.border }]}>
            <TouchableOpacity
              style={[styles.backBtn, { backgroundColor: theme.backBtnBg }]}
              onPress={goHome}
              activeOpacity={0.75}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M15 18L9 12L15 6" stroke={theme.text} strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </TouchableOpacity>
            <Text style={[styles.subTitle, { color: theme.text }]}>{label}</Text>
            <View style={styles.subSpacer} />
          </View>
          <View style={styles.body}>
            <Text style={[styles.placeholder, { color: theme.textSub }]}>
              {label} — coming soon
            </Text>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  // ── Home tab — full header + floating tab bar ──
  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />
      <SafeAreaView style={styles.safeArea}>

        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <View style={styles.headerLeft}>
            <Text style={[styles.dateText, { color: theme.textSub }]}>{getDateString()}</Text>
            <Text style={[styles.greeting, { color: theme.text }]}>
              {getGreeting()}, {userName}
            </Text>
          </View>
          <View style={styles.streakPill}>
            <Text style={styles.streakFlame}>🔥</Text>
            <Text style={styles.streakLabel}>DAY {streakDay}</Text>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={[styles.placeholder, { color: theme.textSub }]}>
            Home content coming soon
          </Text>
        </View>

      </SafeAreaView>

      {/* Floating tab bar — home only */}
      <BottomTabBar active={activeTab} onPress={setActiveTab} />
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen:   { flex: 1 },
  safeArea: { flex: 1 },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerLeft: { flex: 1, gap: 3 },
  dateText:   { fontSize: 13, fontWeight: '500', letterSpacing: 0.2 },
  greeting:   { fontSize: 26, fontWeight: '800', letterSpacing: -0.3 },

  streakPill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: SECONDARY, borderRadius: 50,
    paddingHorizontal: 14, paddingVertical: 8,
  },
  streakFlame: { fontSize: 16 },
  streakLabel: { fontSize: 13, fontWeight: '800', color: PRIMARY, letterSpacing: 0.5 },

  /* Sub-screen header (Journey / Coach / Tasks) */
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    gap: 12,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  subTitle: { fontSize: 18, fontWeight: '800', flex: 1 },
  subSpacer: { width: 38 },

  /* Body */
  body: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  placeholder: { fontSize: 14, letterSpacing: 0.3 },

  /* Tab bar wrapper */
  barWrap: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 28 : 16,
    left: 16,
    right: 16,
  },

  /* Bar container */
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    backgroundColor: '#161D18',
    borderRadius: 26,
    paddingHorizontal: 6,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },

  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Shared tab inner — icon on top, label below */
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  tabInnerActive: {
    backgroundColor: PRIMARY,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.45)',
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
