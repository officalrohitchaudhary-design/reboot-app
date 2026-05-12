import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, StatusBar, Dimensions,
} from 'react-native';
import Svg, { Path, Circle, Line, Rect } from 'react-native-svg';
import { PRIMARY, PRIMARY_LIGHT, SECONDARY } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { width: SW } = Dimensions.get('window');

// ── Icons ─────────────────────────────────────────────────────────────────────
function BackIcon({ color, size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M15 18L9 12L15 6" stroke={color} strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function CalendarIcon({ color, size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8" />
      <Path d="M3 9h18" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M8 2v4M16 2v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Circle cx="8"  cy="14" r="1.2" fill={color} />
      <Circle cx="12" cy="14" r="1.2" fill={color} />
      <Circle cx="16" cy="14" r="1.2" fill={color} />
    </Svg>
  );
}

function FlameIcon({ color = PRIMARY, size = 28 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C9 6 7 9.5 7 13a5 5 0 0 0 10 0c0-3-2-6-5-11z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      />
      <Path d="M10 16.5c.5 1 1.5 1.5 2 1.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

function CheckIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12l5 5L19 7" stroke={PRIMARY_LIGHT}
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ── Line chart ─────────────────────────────────────────────────────────────────
const MOOD_DATA   = [42, 55, 48, 63, 70, 65, 75, 85];
const ENERGY_DATA = [28, 40, 58, 52, 60, 68, 73, 80];
const X_LABELS    = ['Wed','Thu','Fri','Sat','Sun','Mon','Tue','Today'];

function LineChart({ isDark }) {
  const W = SW - 48;
  const H = 140;
  const PAD = { t: 10, b: 28, l: 8, r: 8 };
  const cw = W - PAD.l - PAD.r;
  const ch = H - PAD.t - PAD.b;
  const n  = MOOD_DATA.length;

  const x = i => PAD.l + (i / (n - 1)) * cw;
  const y = v => PAD.t + (1 - v / 100) * ch;

  const moodPath   = MOOD_DATA.map((v, i)   => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const energyPath = ENERGY_DATA.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');

  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const labelColor = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
    <View>
      <Svg width={W} height={H}>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map(r => (
          <Line key={r}
            x1={PAD.l} y1={PAD.t + r * ch}
            x2={W - PAD.r} y2={PAD.t + r * ch}
            stroke={gridColor} strokeWidth="1"
          />
        ))}

        {/* Mood — solid green line */}
        <Path d={moodPath} stroke={PRIMARY_LIGHT} strokeWidth="2.2"
          fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* Energy — dashed yellow line */}
        <Path d={energyPath} stroke={SECONDARY} strokeWidth="2.2"
          fill="none" strokeDasharray="5,4"
          strokeLinecap="round" strokeLinejoin="round" />

        {/* End dots */}
        <Circle cx={x(n - 1)} cy={y(MOOD_DATA[n - 1])}   r="5" fill={PRIMARY_LIGHT} />
        <Circle cx={x(n - 1)} cy={y(ENERGY_DATA[n - 1])} r="5" fill={SECONDARY} />
      </Svg>

      {/* X-axis labels */}
      <View style={[chart.xRow, { width: W }]}>
        {X_LABELS.map((lbl, i) => (
          <Text key={i} style={[chart.xLabel, { color: labelColor }]}>{lbl}</Text>
        ))}
      </View>
    </View>
  );
}

const chart = StyleSheet.create({
  xRow:   { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4, marginTop: 4 },
  xLabel: { fontSize: 9, fontWeight: '500' },
});

// ── Week helpers ──────────────────────────────────────────────────────────────
const DAY_LABELS = ['M','T','W','T','F','S','S'];

function getWeekDays() {
  const now = new Date();
  const dow = now.getDay();
  const mon = new Date(now);
  mon.setDate(now.getDate() - (dow === 0 ? 6 : dow - 1));
  mon.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon); d.setDate(mon.getDate() + i); return d;
  });
}
const isToday = d => d.toDateString() === new Date().toDateString();
const isPast  = d => { const t = new Date(); t.setHours(0,0,0,0); return d < t; };

// ── Screen ────────────────────────────────────────────────────────────────────
export default function JourneyScreen({ onBack }) {
  const { theme, isDark } = useTheme();
  const weekDays = getWeekDays();

  const pastDayBg   = isDark ? '#1A3A24' : '#E8F5EE';
  const futureDayBg = isDark ? '#1E1E1E' : '#F0F0F0';

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[styles.backBtn, { backgroundColor: theme.backBtnBg }]}
            onPress={onBack} activeOpacity={0.75}
          >
            <BackIcon color={theme.text} size={20} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: theme.text }]}>My journey</Text>

          <TouchableOpacity style={[styles.calBtn, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <CalendarIcon color={theme.text} size={20} />
          </TouchableOpacity>
        </View>

        {/* ── Streak card ── */}
        <View style={styles.streakCard}>
          {/* Background decorative rings */}
          <View style={styles.ring1} />
          <View style={styles.ring2} />

          {/* Top section */}
          <View style={styles.streakTop}>
            <View style={styles.streakIconWrap}>
              <FlameIcon color={PRIMARY} size={28} />
            </View>
            <View style={styles.streakInfo}>
              <Text style={styles.streakLabel}>CURRENT STREAK</Text>
              <View style={styles.streakCountRow}>
                <Text style={styles.streakCount}>4</Text>
                <Text style={styles.streakDays}> days clean</Text>
              </View>
            </View>
          </View>

          {/* Stats row */}
          <View style={styles.statsRow}>
            {[
              { label: 'Longest ever', value: '12 days' },
              { label: 'Total clean',  value: '23 days' },
              { label: 'Saved',        value: '14 hrs'  },
            ].map((s, i) => (
              <View key={s.label} style={[styles.statItem, i < 2 && styles.statBorder]}>
                <Text style={styles.statLabel}>{s.label}</Text>
                <Text style={styles.statValue}>{s.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── This Week ── */}
        <Text style={[styles.sectionLabel, { color: theme.textSub }]}>THIS WEEK</Text>
        <View style={[styles.weekCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.weekRow}>
            {weekDays.map((day, i) => {
              const today = isToday(day);
              const past  = isPast(day) && !today;
              return (
                <View key={i} style={styles.dayCol}>
                  <Text style={[styles.dayLetter, { color: theme.textSub }]}>{DAY_LABELS[i]}</Text>
                  <View style={[
                    styles.dayBox, { backgroundColor: futureDayBg },
                    past  && { backgroundColor: pastDayBg },
                    today && { backgroundColor: SECONDARY },
                  ]}>
                    {past  && <CheckIcon />}
                    {today && <Text style={[styles.dayNum2, { color: PRIMARY }]}>{day.getDate()}</Text>}
                  </View>
                  <Text style={[styles.dayNum, { color: today ? theme.text : theme.textSub },
                    today && { fontWeight: '800' }]}>
                    {day.getDate()}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── Mood & Energy ── */}
        <View style={styles.moodHeader}>
          <Text style={[styles.sectionLabel, { color: theme.textSub, marginBottom: 0 }]}>MOOD & ENERGY</Text>
          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>7 days ▾</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.chartCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: PRIMARY_LIGHT }]} />
              <Text style={[styles.legendText, { color: theme.textSub }]}>Mood</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDash, { backgroundColor: SECONDARY }]} />
              <Text style={[styles.legendText, { color: theme.textSub }]}>Energy</Text>
            </View>
          </View>
          <LineChart isDark={isDark} />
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { flex: 1, fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  calBtn: {
    width: 42, height: 42, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1,
  },

  /* Streak card */
  streakCard: {
    marginHorizontal: 20,
    backgroundColor: PRIMARY,
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
    overflow: 'hidden',
    gap: 20,
  },
  ring1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    top: -40, right: -40,
  },
  ring2: {
    position: 'absolute', width: 140, height: 140, borderRadius: 70,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)',
    top: 10, right: 20,
  },
  streakTop: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  streakIconWrap: {
    width: 68, height: 68, borderRadius: 18,
    backgroundColor: SECONDARY,
    alignItems: 'center', justifyContent: 'center',
  },
  streakInfo: { gap: 4 },
  streakLabel: {
    fontSize: 11, fontWeight: '800',
    color: SECONDARY, letterSpacing: 1.5,
  },
  streakCountRow: { flexDirection: 'row', alignItems: 'flex-end' },
  streakCount: { fontSize: 52, fontWeight: '900', color: '#FFFFFF', lineHeight: 58 },
  streakDays:  { fontSize: 20, fontWeight: '600', color: 'rgba(255,255,255,0.75)', marginBottom: 6 },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 14,
    paddingVertical: 14,
  },
  statItem:   { flex: 1, alignItems: 'center', gap: 4 },
  statBorder: { borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.12)' },
  statLabel:  { fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: '500' },
  statValue:  { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },

  /* Section label */
  sectionLabel: {
    fontSize: 11, fontWeight: '800',
    letterSpacing: 2, textTransform: 'uppercase',
    marginHorizontal: 20, marginBottom: 10,
  },

  /* Week */
  weekCard: {
    marginHorizontal: 20,
    borderRadius: 18, borderWidth: 1,
    padding: 16, marginBottom: 24,
  },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 },
  dayCol:  { alignItems: 'center', gap: 7 },
  dayLetter: { fontSize: 12, fontWeight: '600' },
  dayBox: {
    width: 40, height: 40, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
  },
  dayNum2: { fontSize: 17, fontWeight: '900' },
  dayNum:  { fontSize: 12, fontWeight: '500' },

  /* Mood & Energy */
  moodHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20, marginBottom: 10,
  },
  filterBtn: { padding: 4 },
  filterText: { fontSize: 13, fontWeight: '700', color: SECONDARY },

  chartCard: {
    marginHorizontal: 20,
    borderRadius: 18, borderWidth: 1,
    padding: 16, gap: 8,
  },
  legend:     { flexDirection: 'row', gap: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot:  { width: 8, height: 8, borderRadius: 4 },
  legendDash: { width: 14, height: 3, borderRadius: 2 },
  legendText: { fontSize: 12, fontWeight: '600' },
});
