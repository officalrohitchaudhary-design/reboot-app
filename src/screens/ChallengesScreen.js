import { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, StatusBar,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

function BackIcon({ color, size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M15 18L9 12L15 6" stroke={color}
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
import { PRIMARY, PRIMARY_LIGHT, SECONDARY } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const TABS       = ['Challenge', 'Exercise', 'Tips'];

function CheckIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12l5 5L19 7" stroke={PRIMARY_LIGHT}
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function getWeekDays() {
  const now = new Date();
  const dow = now.getDay(); // 0=Sun
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dow === 0 ? 6 : dow - 1));
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function isToday(d) {
  return d.toDateString() === new Date().toDateString();
}

function isPast(d) {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return d < t;
}

export default function ChallengesScreen({ onBack }) {
  const { theme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('Challenge');
  const weekDays = getWeekDays();

  const pastDayBg   = isDark ? '#1A3A24' : '#E8F5EE';
  const futureDayBg = isDark ? '#1E1E1E' : '#F0F0F0';

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={[styles.backBtn, { backgroundColor: theme.backBtnBg }]}
              onPress={onBack}
              activeOpacity={0.75}
            >
              <BackIcon color={theme.text} size={20} />
            </TouchableOpacity>
            <View style={styles.headerText}>
              <Text style={[styles.title, { color: theme.text }]}>Challenges</Text>
              <Text style={[styles.subtitle, { color: theme.textSub }]}>
                Day 4 of 21 · planned by Priya
              </Text>
            </View>
          </View>
        </View>

        {/* ── Tabs ── */}
        <View style={[styles.tabsWrap, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {TABS.map(tab => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, active && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.82}
              >
                <Text style={[styles.tabText, { color: active ? '#FFFFFF' : theme.textSub }]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── This Week ── */}
        <View style={[styles.weekCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.weekLabel, { color: theme.textSub }]}>THIS WEEK</Text>

          <View style={styles.weekRow}>
            {weekDays.map((day, i) => {
              const today  = isToday(day);
              const past   = isPast(day) && !today;
              return (
                <View key={i} style={styles.dayCol}>
                  <Text style={[styles.dayLetter, { color: theme.textSub }]}>
                    {DAY_LABELS[i]}
                  </Text>

                  <View style={[
                    styles.dayBox,
                    { backgroundColor: futureDayBg },
                    past  && { backgroundColor: pastDayBg },
                    today && { backgroundColor: SECONDARY },
                  ]}>
                    {past  && <CheckIcon />}
                    {today && (
                      <Text style={[styles.dayBoxNum, { color: PRIMARY }]}>
                        {day.getDate()}
                      </Text>
                    )}
                  </View>

                  <Text style={[
                    styles.dayNum,
                    { color: today ? theme.text : theme.textSub },
                    today && { fontWeight: '800' },
                  ]}>
                    {day.getDate()}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── Tab content (placeholder) ── */}
        <View style={[styles.contentCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.contentText, { color: theme.textSub }]}>
            {activeTab}
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { paddingBottom: 110 },

  /* Header */
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  headerText: { gap: 4 },
  title:    { fontSize: 34, fontWeight: '900', letterSpacing: -0.5 },
  subtitle: { fontSize: 13, fontWeight: '400' },

  /* Tabs */
  tabsWrap: {
    flexDirection: 'row',
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: { backgroundColor: PRIMARY },
  tabText:   { fontSize: 14, fontWeight: '700' },

  /* Week card */
  weekCard: {
    marginHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    gap: 14,
  },
  weekLabel: {
    fontSize: 11, fontWeight: '800',
    letterSpacing: 2, textTransform: 'uppercase',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  dayCol:   { alignItems: 'center', gap: 7 },
  dayLetter:{ fontSize: 12, fontWeight: '600' },
  dayBox: {
    width: 40, height: 40, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
  },
  dayBoxNum:{ fontSize: 17, fontWeight: '900' },
  dayNum:   { fontSize: 12, fontWeight: '500' },

  /* Content placeholder */
  contentCard: {
    marginHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  contentText: { fontSize: 16, fontWeight: '600', letterSpacing: 0.3 },
});
