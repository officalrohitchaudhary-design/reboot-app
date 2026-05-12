import { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, StatusBar } from 'react-native';
import { PRIMARY, SECONDARY } from '../constants/theme';

export default function SplashScreen({ onFinish }) {
  const fade  = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade,  { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 7, tension: 100, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => onFinish?.(), 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={PRIMARY} />
      <Animated.View style={[styles.badge, { opacity: fade, transform: [{ scale }] }]}>
        <Animated.Text style={styles.brand}>REBOOT</Animated.Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRIMARY,       // Deep Jungle — fixed, never changes with theme
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: SECONDARY,     // Turmeric badge — fixed, never changes with theme
    borderRadius: 20,
    paddingHorizontal: 36,
    paddingVertical: 18,
  },
  brand: {
    fontSize: 40,
    fontWeight: '900',
    color: PRIMARY,                  // Deep Jungle text on Turmeric bg
    letterSpacing: 12,
  },
});
