import './src/localization/i18n';   // initialise i18next before anything else

import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import SplashScreen              from './src/screens/SplashScreen';
import LanguageSelectScreen      from './src/screens/LanguageSelectScreen';
import LoginScreen               from './src/screens/LoginScreen';
import AssigningCoachScreen      from './src/screens/AssigningCoachScreen';
import CoachAssignedScreen       from './src/screens/CoachAssignedScreen';
import CoachIntroScreen          from './src/screens/CoachIntroScreen';
import OnboardingQuestionsScreen from './src/screens/OnboardingQuestionsScreen';
import WelcomeScreen             from './src/screens/WelcomeScreen';
import HomeScreen                from './src/screens/HomeScreen';

function AppContent() {
  const [screen, setScreen] = useState('splash');

  if (screen === 'splash')     return <SplashScreen              onFinish={() => setScreen('language')} />;
  if (screen === 'language')   return <LanguageSelectScreen      onContinue={() => setScreen('login')} />;
  if (screen === 'login')      return <LoginScreen               onLogin={() => setScreen('assigning')} />;
  if (screen === 'assigning')  return <AssigningCoachScreen      onDone={() => setScreen('assigned')} />;
  if (screen === 'assigned')   return <CoachAssignedScreen       onStart={() => setScreen('intro')} />;
  if (screen === 'intro')      return <CoachIntroScreen          onContinue={() => setScreen('questions')} />;
  if (screen === 'questions')  return (
    <OnboardingQuestionsScreen
      onBack={() => setScreen('intro')}
      onComplete={() => setScreen('welcome')}
    />
  );
  if (screen === 'welcome') return <WelcomeScreen onContinue={() => setScreen('home')} />;
  if (screen === 'home')    return <HomeScreen />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

