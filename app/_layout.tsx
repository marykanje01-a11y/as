import { useEffect, useState, useRef } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RegistrationProvider } from '@/context/RegistrationContext';
import { TripRequestProvider } from '@/context/IncomingRidesContext';
import GlobalTripRequestPanel from '@/components/GlobalTripRequestPanel';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { auth } from '@/config/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function AppSplashScreen({ onFinish }: { onFinish: () => void }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={splashStyles.container}>
      <Animated.View
        style={[
          splashStyles.logoContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Text style={splashStyles.logoTextMain}>Aletwende</Text>
        <Text style={splashStyles.logoTextSub}>Driver</Text>
      </Animated.View>
    </View>
  );
}

const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoTextMain: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  logoTextSub: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#00d9ff',
    letterSpacing: 4,
    marginTop: -8,
  },
});

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <AppSplashScreen onFinish={() => setShowSplash(false)} />
      </SafeAreaProvider>
    );
  }

  const driverUid = currentUser?.uid;
  const isAuthenticated = isAuthReady && !!driverUid;

  if (!isAuthenticated) {
    return (
      <SafeAreaProvider>
        <ErrorBoundary>
          <QueryClientProvider client={queryClient}>
            <GestureHandlerRootView style={{ flex: 1 }}>
              <RegistrationProvider>
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="registration-terms" />
                  <Stack.Screen name="personal-info" />
                  <Stack.Screen name="personal-picture" />
                  <Stack.Screen name="step2" />
                  <Stack.Screen name="step3" />
                  <Stack.Screen name="cyclist-step" />
                  <Stack.Screen name="bicycle-submit" />
                  <Stack.Screen name="license-step" />
                  <Stack.Screen name="driver-license-instructions" />
                  <Stack.Screen name="selfie-with-license-instructions" />
                  <Stack.Screen name="id-step" />
                  <Stack.Screen name="ridesDelivery" />
                  <Stack.Screen name="vehicle-information" />
                  <Stack.Screen name="chooseLocation" />
                  <Stack.Screen name="application-submitted" />
                  <Stack.Screen name="forgot-password" />
                  <Stack.Screen name="dashboard" />
                  <Stack.Screen name="+not-found" />
                </Stack>
                <StatusBar style="light" />
              </RegistrationProvider>
            </GestureHandlerRootView>
          </QueryClientProvider>
        </ErrorBoundary>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <RegistrationProvider>
              <TripRequestProvider>
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="registration-terms" />
                  <Stack.Screen name="dashboard" />
                  <Stack.Screen name="personal-info" />
                  <Stack.Screen name="personal-picture" />
                  <Stack.Screen name="step2" />
                  <Stack.Screen name="step3" />
                  <Stack.Screen name="cyclist-step" />
                  <Stack.Screen name="bicycle-submit" />
                  <Stack.Screen name="license-step" />
                  <Stack.Screen name="driver-license-instructions" />
                  <Stack.Screen name="selfie-with-license-instructions" />
                  <Stack.Screen name="id-step" />
                  <Stack.Screen name="ridesDelivery" />
                  <Stack.Screen name="vehicle-information" />
                  <Stack.Screen name="chooseLocation" />
                  <Stack.Screen name="application-submitted" />
                  <Stack.Screen name="forgot-password" />
                  <Stack.Screen name="+not-found" />
                </Stack>
                <GlobalTripRequestPanel />
                <StatusBar style="light" />
              </TripRequestProvider>
            </RegistrationProvider>
          </GestureHandlerRootView>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
