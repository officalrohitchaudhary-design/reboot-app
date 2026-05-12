import { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, StatusBar, Dimensions,
} from 'react-native';
import Svg, { Rect, Path, Circle, Ellipse, Line } from 'react-native-svg';
import { useTranslation } from 'react-i18next';
import { PRIMARY, PRIMARY_LIGHT, SECONDARY } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// ── English icon — Roman script lines inside a rounded square ────────────────
function EnglishIcon({ size = 60 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      {/* bg */}
      <Rect width="60" height="60" rx="16" fill="#DBEAFE" />
      {/* Open book shape */}
      <Path d="M10 20 Q30 16 50 20 L50 46 Q30 42 10 46 Z" fill="#BFDBFE" />
      <Line x1="30" y1="18" x2="30" y2="46" stroke="#1D4ED8" strokeWidth="1.5" />
      {/* Text lines — left page */}
      <Rect x="14" y="26" width="12" height="2.5" rx="1.25" fill="#1D4ED8" />
      <Rect x="14" y="31" width="10" height="2.5" rx="1.25" fill="#1D4ED8" />
      <Rect x="14" y="36" width="12" height="2.5" rx="1.25" fill="#1D4ED8" />
      {/* Text lines — right page */}
      <Rect x="34" y="26" width="12" height="2.5" rx="1.25" fill="#1D4ED8" />
      <Rect x="34" y="31" width="10" height="2.5" rx="1.25" fill="#1D4ED8" />
      <Rect x="34" y="36" width="12" height="2.5" rx="1.25" fill="#1D4ED8" />
      {/* Spine arc */}
      <Path d="M30 18 Q27 32 30 46" stroke="#1D4ED8" strokeWidth="1.5" fill="none" />
    </Svg>
  );
}

// ── Hindi icon — Devanagari script style inside a rounded square ─────────────
function HindiIcon({ size = 60 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      {/* bg */}
      <Rect width="60" height="60" rx="16" fill="#FEF3C7" />
      {/* शिरोरेखा — the characteristic top headline of Devanagari */}
      <Rect x="9" y="18" width="42" height="4" rx="2" fill="#B45309" />
      {/* Three vertical strokes hanging from the headline */}
      <Rect x="12" y="22" width="5" height="14" rx="2.5" fill="#B45309" />
      <Rect x="27.5" y="22" width="5" height="14" rx="2.5" fill="#B45309" />
      <Rect x="43" y="22" width="5" height="14" rx="2.5" fill="#B45309" />
      {/* Bottom matra curve */}
      <Path
        d="M12 34 Q20 42 30 38 Q40 34 48 38"
        stroke="#B45309"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Horizontal crossbar on middle stroke (like "ट" style) */}
      <Rect x="24" y="28" width="12" height="2.5" rx="1.25" fill="#B45309" />
    </Svg>
  );
}

// ── Selection radio indicator ─────────────────────────────────────────────────
function RadioIndicator({ selected }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Circle
        cx="12" cy="12" r="11"
        stroke={selected ? PRIMARY : '#D1D5DB'}
        strokeWidth="2"
        fill={selected ? PRIMARY : 'transparent'}
      />
      {selected && (
        <Path
          d="M7 12 L10.5 15.5 L17 8.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}

// ── Main screen ───────────────────────────────────────────────────────────────
const LANGUAGES = [
  {
    code:    'en',
    name:    'English',
    native:  'English',
    tagline: 'Global language',
    Icon:    EnglishIcon,
  },
  {
    code:    'hi',
    name:    'हिंदी',
    native:  'Hindi',
    tagline: 'भारत की भाषा',
    Icon:    HindiIcon,
  },
];

export default function LanguageSelectScreen({ onContinue }) {
  const { theme } = useTheme();
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState(i18n.language === 'hi' ? 'hi' : 'en');

  const handleSelect = async (code) => {
    setSelected(code);
    await i18n.changeLanguage(code);
  };

  const handleContinue = () => onContinue?.();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Brand mark */}
      <View style={[styles.top, { paddingTop: insets.top + 24 }]}>
        {/* <Text style={styles.brand}>REBOOT</Text> */}
      </View>

      {/* Heading */}
      <View style={styles.headingBlock}>
        <Text style={[styles.heading, { color: theme.text }]}>
          {t('language_screen.heading')}
        </Text>
        <Text style={[styles.headingSub, { color: theme.textSub }]}>
          {t('language_screen.sub')}
        </Text>
      </View>

      {/* Language cards */}
      <View style={styles.cardsList}>
        {LANGUAGES.map(({ code, name, native, tagline, Icon }) => {
          const isSelected = selected === code;
          return (
            <TouchableOpacity
              key={code}
              style={[
                styles.card,
                {
                  backgroundColor: isSelected ? PRIMARY + '0D' : theme.card,
                  borderColor:     isSelected ? PRIMARY         : theme.border,
                },
              ]}
              onPress={() => handleSelect(code)}
              activeOpacity={0.85}
            >
              {/* Icon */}
              <View style={styles.iconWrap}>
                <Icon size={60} />
              </View>

              {/* Text */}
              <View style={styles.cardText}>
                <Text style={[styles.langName, { color: theme.text }]}>{name}</Text>
                <Text style={[styles.langNative, { color: theme.textSub }]}>
                  {native} · {tagline}
                </Text>
              </View>

              {/* Radio */}
              <RadioIndicator selected={isSelected} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Continue */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.btn}
          onPress={handleContinue}
          activeOpacity={0.88}
        >
          <Text style={styles.btnText}>{t('continue')}</Text>
        </TouchableOpacity>

        <Text style={[styles.hint, { color: theme.textSub }]}>
          {t('language_screen.hint')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 24,
  },

  /* Top brand */
  top: {
    marginBottom: 40,
  },
  brand: {
    fontSize: 15,
    fontWeight: '900',
    color: PRIMARY,
    letterSpacing: 5,
  },

  /* Heading */
  headingBlock: {
    marginBottom: 36,
    gap: 6,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 38,
  },
  headingSub: {
    fontSize: 16,
    fontWeight: '500',
  },

  /* Cards */
  cardsList: {
    gap: 14,
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 18,
  },
  iconWrap: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  cardText: {
    flex: 1,
    gap: 4,
  },
  langName: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  langNative: {
    fontSize: 13,
    fontWeight: '500',
  },

  /* Footer */
  footer: {
    paddingBottom: 44,
    gap: 14,
    alignItems: 'center',
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: SECONDARY,
    borderRadius: 50,
    height: 58,
    width: '100%',
  },
  btnText: {
    color: PRIMARY,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  hint: {
    fontSize: 12,
    letterSpacing: 0.2,
  },
});
