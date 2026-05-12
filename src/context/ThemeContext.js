import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { Text, StyleSheet, Animated, Modal } from 'react-native';
import { DARK_THEME, LIGHT_THEME, PRIMARY, SECONDARY } from '../constants/theme';

const ThemeContext = createContext(null);

// ── Theme transition overlay (Zomato / Blinkit style) ────────────────────────
function TransitionOverlay({ visible }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale   = useRef(new Animated.Value(0.82)).current;
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    if (visible) {
      setRendered(true);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(scale,   { toValue: 1, friction: 7, tension: 110, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true })
        .start(() => setRendered(false));
    }
  }, [visible]);

  return (
    <Modal transparent visible={rendered} statusBarTranslucent animationType="none">
      <Animated.View style={[styles.overlay, { opacity }]}>
        <Animated.View style={[styles.badge, { transform: [{ scale }] }]}>
          <Text style={styles.badgeText}>REBOOT</Text>
        </Animated.View>
        <Text style={styles.switchingText}>Switching theme…</Text>
      </Animated.View>
    </Modal>
  );
}

// ── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [overlay, setOverlay] = useState(false);

  const toggleTheme = () => {
    setOverlay(true);
    // Apply theme at the peak of the overlay
    setTimeout(() => setIsDark(d => !d), 350);
    // Dismiss overlay after theme has settled
    setTimeout(() => setOverlay(false), 800);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: isDark ? DARK_THEME : LIGHT_THEME,
        isDark,
        toggleTheme,
      }}
    >
      {children}
      <TransitionOverlay visible={overlay} />
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  badge: {
    backgroundColor: SECONDARY,
    borderRadius: 20,
    paddingHorizontal: 36,
    paddingVertical: 18,
  },
  badgeText: {
    fontSize: 36,
    fontWeight: '900',
    color: PRIMARY,
    letterSpacing: 10,
  },
  switchingText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 0.5,
  },
});
