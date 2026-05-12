import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { PRIMARY } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function OtpScreen({ phone, onVerified, onBack }) {
  const { theme } = useTheme();
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRefs = useRef([]);

  const filled = otp.filter(Boolean).length;
  const isComplete = filled === OTP_LENGTH;

  // Countdown timer
  useEffect(() => {
    if (countdown === 0) return;
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleChange = (text, index) => {
    if (!/^\d*$/.test(text)) return;
    const next = [...otp];
    next[index] = text.slice(-1);
    setOtp(next);
    if (text && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setActiveIndex(index - 1);
    }
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setCountdown(RESEND_SECONDS);
    setActiveIndex(0);
    inputRefs.current[0]?.focus();
  };

  const maskedPhone = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
        <Text style={[styles.backArrow, { color: theme.text }]}>←</Text>
      </TouchableOpacity>

      {/* Brand */}
      <Text style={styles.brand}>REBOOT</Text>

      {/* Heading */}
      <View style={styles.headingBlock}>
        <Text style={[styles.heading, { color: theme.text }]}>Verify your{'\n'}number</Text>
        <Text style={[styles.sub, { color: theme.textSub }]}>
          OTP sent to{' '}
          <Text style={[styles.phoneHighlight, { color: theme.text }]}>{maskedPhone}</Text>
        </Text>
      </View>

      {/* OTP boxes */}
      <View style={styles.otpRow}>
        {otp.map((digit, i) => (
          <TextInput
            key={i}
            ref={el => (inputRefs.current[i] = el)}
            style={[
              styles.otpBox,
              {
                backgroundColor: theme.card,
                borderColor: activeIndex === i ? PRIMARY : theme.border,
                color: theme.text,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChange(text, i)}
            onKeyPress={e => handleKeyPress(e, i)}
            onFocus={() => setActiveIndex(i)}
            autoFocus={i === 0}
            caretHidden
          />
        ))}
      </View>

      {/* Resend */}
      <View style={styles.resendRow}>
        <Text style={[styles.resendLabel, { color: theme.textSub }]}>
          Didn't receive it?{' '}
        </Text>
        <TouchableOpacity onPress={handleResend} disabled={countdown > 0} activeOpacity={0.7}>
          <Text
            style={[
              styles.resendBtn,
              { color: countdown > 0 ? theme.textSub : PRIMARY },
            ]}
          >
            {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Verify button */}
      <TouchableOpacity
        style={[styles.btn, { opacity: isComplete ? 1 : 0.4 }]}
        onPress={() => isComplete && onVerified(otp.join(''))}
        disabled={!isComplete}
        activeOpacity={0.85}
      >
        <Text style={styles.btnText}>Verify & Continue</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  backBtn: {
    marginBottom: 24,
    alignSelf: 'flex-start',
    padding: 4,
  },
  backArrow: {
    fontSize: 24,
    fontWeight: '600',
  },
  brand: {
    fontSize: 16,
    fontWeight: '900',
    color: PRIMARY,
    letterSpacing: 5,
    marginBottom: 40,
  },
  headingBlock: {
    marginBottom: 40,
    gap: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 38,
  },
  sub: {
    fontSize: 14,
    lineHeight: 20,
  },
  phoneHighlight: {
    fontWeight: '700',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  otpBox: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    borderWidth: 1.5,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 36,
  },
  resendLabel: {
    fontSize: 13,
  },
  resendBtn: {
    fontSize: 13,
    fontWeight: '700',
  },
  btn: {
    backgroundColor: PRIMARY,
    borderRadius: 14,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
